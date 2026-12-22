import { BackSide, BufferAttribute, BufferGeometry, Mesh, Points, ShaderMaterial, SphereGeometry, type PerspectiveCamera, type Scene } from 'three';
import { damp } from '../game/rng';
import type { SharedUniforms } from '../world/uniforms';

const N = 900, BOX = 5;
/** What the world looks like with your head under: murk below, light above, foam when the wave has you, bubbles that know which way is up. */
export class Underwater {
  private dome: Mesh; private bubbles: Points; private mat: ShaderMaterial; private bmat: ShaderMaterial; private foam = 0; private bp = new Float32Array(N * 3); private bs = new Float32Array(N).map(() => 0.22 + 1.5 * Math.pow(Math.random(), 2.6));
  constructor(shared: SharedUniforms, scene: Scene) {
    const u = shared.u;
    this.mat = new ShaderMaterial({
      side: BackSide, uniforms: { uTime: u.uTime, uNoise: u.uNoise, uPuffs: u.uPuffs, uDeep: u.uDeep, uMid: u.uMid, uGlow: u.uGlow, uSun: u.uSun, uFoamCol: u.uFoamCol, uFoamShade: u.uFoamShade, uFoam: { value: 0 }, uDepth: { value: 1 } },
      vertexShader: `varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
      fragmentShader: /* glsl */ `
        varying vec3 vD; uniform float uTime,uFoam,uDepth; uniform sampler2D uNoise,uPuffs; uniform vec3 uDeep,uMid,uGlow,uSun,uFoamCol,uFoamShade;
        void main(){ vec3 d=normalize(vD);
          float up=smoothstep(-.75,1.,d.y), dim=exp(-uDepth*.22);
          vec3 c=mix(uDeep*.35,uMid*.62,up*up)*(.35+.65*dim); c+=uGlow*pow(max(d.y,0.),2.2)*.75*dim; { float zen=max(d.y,0.); c+=(uGlow*.9+uSun*.5+.12)*pow(zen,9.)*(.55+.45*dim); }
          vec2 p=d.xz/(abs(d.y)+.35);
          float ray=texture2D(uNoise,vec2(atan(d.x,d.z)*.8,.1)+vec2(uTime*.012,0.)).r*texture2D(uNoise,vec2(atan(d.x,d.z)*2.1,.6)-vec2(uTime*.02,0.)).r;
          c+=(uGlow*.7+uSun*.25)*smoothstep(.20,.46,ray)*smoothstep(-.25,.75,d.y)*1.5*(.35+.65*dim);
          c+=uGlow*.10*smoothstep(.5,.75,texture2D(uNoise,p*.16+uTime*.015).r)*dim;
          if(uFoam>.01){ vec3 q=d*1.6; vec2 a=vec2(uTime*.23,-uTime*.31);
            float n=texture2D(uPuffs,q.xy*.42+a).z*.5+texture2D(uPuffs,q.zy*.75-a*1.3).z*.32+texture2D(uPuffs,q.xz*1.6+a*2.).z*.18;
            float k=smoothstep(.62-.42*uFoam,.95-.32*uFoam,n); vec3 f=mix(uFoamShade*.55,uFoamCol*.8,smoothstep(.45,.9,n)*(.45+.55*up)*dim); c=mix(c,f,k*min(1.,uFoam*1.1)); }
          gl_FragColor=vec4(c,1.); }`,
    });
    this.dome = new Mesh(new SphereGeometry(11, 48, 32), this.mat); this.dome.frustumCulled = false; this.dome.visible = false; this.dome.renderOrder = -5; scene.add(this.dome);
    for (let i = 0; i < N * 3; i++) this.bp[i] = (Math.random() * 2 - 1) * BOX;
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(this.bp, 3)); g.setAttribute('sz', new BufferAttribute(this.bs, 1));
    this.bmat = new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uRes: u.uRes, uGlow: u.uGlow, uA: { value: 0 } },
      vertexShader: `attribute float sz; varying float vA; uniform vec2 uRes; uniform float uA; void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(sz*sz*.034*projectionMatrix[1][1]*uRes.y/max(-mv.z,.4),1.5,uRes.y*.05); vA=uA*smoothstep(.35,.9,-mv.z)*(1.-smoothstep(3.5,5.2,-mv.z)); }`,
      fragmentShader: `varying float vA; uniform vec3 uGlow; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.) discard; float rim=smoothstep(.55,.92,r)*(1.-smoothstep(.92,1.,r)); float hi=exp(-dot(q-vec2(-.3,-.35),q-vec2(-.3,-.35))*14.); gl_FragColor=vec4(uGlow*.6+.55,(rim*.6+hi*.9+.10)*vA); }`,
    });
    this.bubbles = new Points(g, this.bmat); this.bubbles.frustumCulled = false; this.bubbles.visible = false; this.bubbles.renderOrder = 25; scene.add(this.bubbles);
  }
  /** turmoil 0..1: how much the wave is churning around you. */
  update(dt: number, cam: PerspectiveCamera, submerged: number, turmoil: number, depth: number) {
    const on = submerged > 0.5; this.dome.visible = this.bubbles.visible = on; this.foam = damp(this.foam, turmoil, turmoil > this.foam ? 9 : 1.6, dt);
    if (!on) return;
    const c = cam.position; this.dome.position.copy(c); this.mat.uniforms.uFoam.value = this.foam; this.mat.uniforms.uDepth.value = depth; this.bmat.uniforms.uA.value = 0.35 + 0.65 * Math.min(1, this.foam + 0.35);
    const p = this.bp, w = (v: number, o: number) => o + ((((v - o + BOX) % (2 * BOX)) + 2 * BOX) % (2 * BOX)) - BOX, t = this.mat.uniforms.uTime.value as number;
    for (let i = 0; i < N; i++) { const j = i * 3, k = this.foam; // bubbles rise, always
      p[j] = w(p[j] + (Math.sin(t * 3 + i) * 0.15 + Math.sin(t * 5 + i * 1.7) * 2.2 * k) * dt, c.x); p[j + 1] = w(p[j + 1] + (0.55 + this.bs[i] * 0.55 + Math.cos(t * 4 + i * 2.3) * 2 * k) * dt, c.y); p[j + 2] = w(p[j + 2] + (Math.cos(t * 2.6 + i) * 0.15 + Math.cos(t * 4.3 + i * 0.9) * 2.2 * k) * dt, c.z); }
    (this.bubbles.geometry.attributes.position as BufferAttribute).needsUpdate = true;
  }
}
