import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Mesh, PlaneGeometry, ShaderMaterial, type Scene } from 'three';
import { clamp, smooth } from '../game/rng';
import type { BoardSpec } from '../surfer/boards';
import type { Ride } from '../surfer/ride';
import { COMMON_GLSL } from '../world/common.glsl';
import { DECK_GLSL, type SharedUniforms } from '../world/uniforms';

const N = 44, LIFE = 1.5;
interface Mark { x: number; s: number; w: number; nx: number; ns: number; age: number; k: number }

/** Where a board meets the water: the white track it cuts, foam along its rails, and the shade underneath it. */
export class Wake {
  private marks: Mark[] = []; private due = 0; private speed = 0;
  private g = new BufferGeometry(); private pos = new Float32Array(N * 2 * 3); private info = new Float32Array(N * 2 * 4);
  private track: Mesh; readonly contact: Mesh; private cm: ShaderMaterial; private tm: ShaderMaterial;
  constructor(shared: SharedUniforms, scene: Scene, root: Group, private spec: BoardSpec) {
    const idx: number[] = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage)); this.g.setAttribute('info', new BufferAttribute(this.info, 4).setUsage(DynamicDrawUsage)); this.g.setIndex(idx);
    const base = { transparent: true, depthWrite: false, side: 2 as const, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -24 };
    this.tm = new ShaderMaterial({ ...base, uniforms: { ...shared.u },
      vertexShader: `attribute vec4 info; varying vec4 vI; varying vec3 vW; void main(){ vI=info; vW=position; vec4 mv=viewMatrix*vec4(position,1.); mv.xyz*=1.-.03/max(length(mv.xyz),.5); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `${COMMON_GLSL} ${DECK_GLSL} uniform vec3 uFoamCol,uFoamShade; varying vec4 vI; varying vec3 vW;
        void main(){ if(onDeck(vW)) discard; float a=vI.x, e=abs(vI.y); // age 0..1, distance from the middle of the track
          float n=texture2D(uNoise,vec2(vW.x,vW.z)*.33).g*.55+texture2D(uNoise,vec2(vW.x,vW.z)*1.1+.3).b*.45;
          float line=exp(-pow((e-.62)/.16,2.))*.9, mid=(1.-smoothstep(.2,.75,e))*.75, core=exp(-e*e*5.)*(1.-smoothstep(0.,.25,a));
          float f=max(core,line+mid*(1.-a*.5)); float al=smoothstep(.62+.35*a,.95+.3*a,f*.75+n*.75)*(1.-smoothstep(.35,1.,a))*smoothstep(.0,.09,a)*vI.z;
          if(al<.01) discard; vec3 c=mix(uFoamShade*1.1,uFoamCol,smoothstep(.35,.8,n+.25*(1.-a)))*(.82+.14*dot(uSun,vec3(.333)));
          gl_FragColor=vec4(applyHaze(c,vW),al*.92); }` });
    this.track = new Mesh(this.g, this.tm); this.track.frustumCulled = false; this.track.renderOrder = 12; scene.add(this.track);
    // The contact patch lies on the water, not on the board, so the board can lean out of it.
    this.cm = new ShaderMaterial({ ...base, uniforms: { ...shared.u, uK: { value: 0 }, uLean: { value: 0 }, uLen: { value: spec.len }, uWid: { value: spec.width }, uRipple: { value: 0 } },
      vertexShader: `varying vec2 vP; varying vec3 vW; void main(){ vP=vec2(position.x,-position.y); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; mv.xyz*=1.-.02/max(length(mv.xyz),.5); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `${COMMON_GLSL} uniform vec3 uFoamCol,uDeep; uniform float uK,uLean,uLen,uWid,uRipple; varying vec2 vP; varying vec3 vW;
        void main(){ float z=vP.y/(uLen*.5), half_=uWid*.5*sqrt(max(0.,1.-pow(abs(z),2.6)));
          float d=length(vec2(max(abs(vP.x)-half_,0.),max(abs(vP.y)-uLen*.5,0.))); // outside the board's outline
          float n=texture2D(uNoise,vP*.9+vec2(uTime*.2,uTime*1.3)).g*.6+texture2D(uNoise,vP*2.6+vec2(0.,uTime*2.1)).b*.4;
          float shade=exp(-d*d*26.)*.5*smoothstep(-.01,.02,d);
          float rail=mix(1.,smoothstep(-.1,.35,-vP.x*sign(uLean)),min(1.,abs(uLean)*1.6)); // more water off the rail that is down
          float aft=smoothstep(.75,-.35,z), foam=smoothstep(.55,.95,exp(-d*(11.-5.*aft))*(.55+.75*aft)*rail+n*.55-.16)*uK*smoothstep(.0,.035,d);
          float ring=sin(d*17.-uTime*3.+n*1.5); float rip=uRipple*smoothstep(.55,1.,ring)*smoothstep(.02,.12,d)*exp(-d*3.6)*smoothstep(.22,.66,n)*.30;
          float a=max(max(foam,shade*(1.-foam)),rip); if(a<.012) discard;
          vec3 c=mix(uDeep*.35,uFoamCol*.96,clamp((foam+rip)/max(a,.01),0.,1.)); gl_FragColor=vec4(applyHaze(c,vW),a); }` });
    this.contact = new Mesh(new PlaneGeometry(spec.width + 1.5, spec.len + 1.3), this.cm); this.contact.rotation.x = -Math.PI / 2; this.contact.renderOrder = 12; this.contact.position.y = 0.012; root.add(this.contact);
  }
  /** `onWater`: the board is floating or riding. */
  update(dt: number, ride: Ride | null, onWater: boolean, lean: number) {
    this.contact.visible = onWater; const riding = ride?.status === 'riding' || ride?.status === 'popup';
    this.speed += ((riding ? clamp((ride!.v - 2) / 4) : 0) - this.speed) * Math.min(1, dt * 7);
    this.cm.uniforms.uK.value = this.speed; this.cm.uniforms.uLean.value = lean; this.cm.uniforms.uRipple.value = onWater && !riding ? 1 : 0;
    for (const m of this.marks) m.age += dt; while (this.marks.length && this.marks[0].age > LIFE) this.marks.shift();
    if (riding && ride) {
      this.due -= dt; const sx = Math.sin(ride.heading), cs = Math.cos(ride.heading), back = this.spec.len * 0.36, k = clamp((ride.v - 1.5) / 3), w = 0.1 + 0.34 * Math.abs(ride.turn) + 0.2 * ride.slide;
      const m: Mark = { x: ride.x - sx * back, s: ride.s - cs * back, w, nx: cs, ns: -sx, age: 0, k };
      if (this.due <= 0 || !this.marks.length) { this.due = LIFE / (N - 4); this.marks.push(m); if (this.marks.length > N) this.marks.shift(); } else this.marks[this.marks.length - 1] = m;
    } else if (!this.marks.length) { this.track.visible = false; return; }
    const from = ride; if (!from) { this.marks.length = 0; this.track.visible = false; return; }
    this.track.visible = this.marks.length > 1; const M = this.marks, n = M.length;
    for (let i = 0; i < N; i++) {
      const m = M[Math.min(i, n - 1)], a = m.age / LIFE, gone = 1 - smooth(0.08, 0.4, from.shownAt(m.x)), // the falling lip wipes the track out
        w = m.w + 0.55 * Math.sqrt(a), o = i * 6, q = i * 8;
      for (let j = 0; j < 2; j++) {
        const e = j ? 1 : -1, x = m.x + m.nx * w * e, s = m.s + m.ns * w * e;
        this.pos[o + j * 3] = x; this.pos[o + j * 3 + 1] = from.surfaceAt(x, s) + 0.015; this.pos[o + j * 3 + 2] = -s;
        this.info[q + j * 4] = a; this.info[q + j * 4 + 1] = e; this.info[q + j * 4 + 2] = m.k * gone * Math.min(1, i / 5);
      }
    }
    this.g.setDrawRange(0, Math.max(0, n - 1) * 6); this.g.attributes.position.needsUpdate = true; this.g.attributes.info.needsUpdate = true;
  }
  dispose() { this.track.removeFromParent(); this.g.dispose(); this.tm.dispose(); this.contact.geometry.dispose(); this.cm.dispose(); }
}
