import {
  AdditiveBlending, BufferAttribute, BufferGeometry, ClampToEdgeWrapping, DataTexture, DataUtils, DynamicDrawUsage, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, Mesh, Points, RedFormat, RGFormat, ShaderMaterial, UnsignedByteType, type IUniform,
} from 'three';
import { clamp, rng, smooth } from '../game/rng';
import type { Terrain } from './beach-shape';
import { COMMON_GLSL } from './common.glsl';
import type { SharedUniforms } from './uniforms';

/** Areas covered by the lookup textures. */
export const HMAP = { x0: -240, w: 480, z0: -10, h: 180, nx: 640, nz: 420 };
const WMAP = { x0: -200, w: 400, z0: -4, h: 20, nx: 128, nz: 80 };

/** Height lookup for vertex shaders. */
export const HEIGHT_GLSL = /* glsl */ `
uniform sampler2D uHeights;
float sandY(vec2 p){ return texture2D(uHeights,(p-vec2(${HMAP.x0.toFixed(1)},${HMAP.z0.toFixed(1)}))/vec2(${HMAP.w.toFixed(1)},${HMAP.h.toFixed(1)})).r; }
`;

export function makeHeightTexture(t: Terrain): DataTexture {
  const { nx, nz } = HMAP, d = new Uint16Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) d[j * nx + i] = DataUtils.toHalfFloat(t.at(HMAP.x0 + ((i + 0.5) / nx) * HMAP.w, HMAP.z0 + ((j + 0.5) / nz) * HMAP.h));
  const x = new DataTexture(d, nx, nz, RedFormat, HalfFloatType);
  x.minFilter = x.magFilter = LinearFilter; x.needsUpdate = true;
  return x;
}

/** Remembers where water has been. R = shiny film (gone in seconds), G = damp dark sand (dries slowly). */
export class Wetness {
  readonly tex: DataTexture;
  private readonly data = new Uint8Array(WMAP.nx * WMAP.nz * 2);
  private readonly film = new Float32Array(WMAP.nx * WMAP.nz);
  private readonly damp = new Float32Array(WMAP.nx * WMAP.nz);
  readonly edge = new Float32Array(WMAP.nx);
  private odd = 0;
  constructor() {
    this.tex = new DataTexture(this.data, WMAP.nx, WMAP.nz, RGFormat, UnsignedByteType);
    this.tex.minFilter = this.tex.magFilter = LinearFilter; this.tex.wrapS = this.tex.wrapT = ClampToEdgeWrapping;
    this.tex.unpackAlignment = 1; this.tex.needsUpdate = true;
  }
  private static x(i: number) { return WMAP.x0 + ((i + 0.5) / WMAP.nx) * WMAP.w; }
  edgeAt(x: number): number {
    const f = clamp(((x - WMAP.x0) / WMAP.w) * WMAP.nx - 0.5, 0, WMAP.nx - 1.001), i = f | 0;
    return this.edge[i] + (this.edge[i + 1] - this.edge[i]) * (f - i);
  }
  update(dt: number, waterlineAt: (x: number) => number) {
    const { nx, nz } = WMAP;
    this.odd ^= 1;
    for (let i = this.odd; i < nx; i += 2) { const e = waterlineAt(Wetness.x(i)); this.edge[i] = Number.isFinite(e) ? e : 0; }
    const kf = Math.exp(-dt / 3.2), kd = Math.exp(-dt / 13);
    for (let j = 0, o = 0; j < nz; j++) {
      const z = WMAP.z0 + ((j + 0.5) / nz) * WMAP.h;
      for (let i = 0; i < nx; i++, o++) {
        const under = clamp((this.edge[i] - z) * 2.2 + 0.5);
        this.film[o] = Math.max(under, this.film[o] * kf); this.damp[o] = Math.max(under, this.damp[o] * kd);
        this.data[o * 2] = this.film[o] * 255; this.data[o * 2 + 1] = this.damp[o] * 255;
      }
    }
    this.tex.needsUpdate = true;
  }
}

/** Where the lowest sand stays wet, and the thin sheets of water sliding up and down it. Shared by the sand and its glints. */
const SHORE_GLSL = /* glsl */ `
float shoreLow(vec2 p,vec4 n1,vec4 n2){ return 1.-smoothstep(3.4,7.6,p.y+(n1.a-.5)*5.+(n2.r-.5)*1.8); }
float sheetZ(float x){
  float a=texture2D(uNoise,vec2(x*.0117,uTime*.0031)).a,b=texture2D(uNoise,vec2(x*.047,uTime*.006+.5)).r;
  return .5+4.6*(a-.32)+2.2*(b-.5)+.75*sin(uTime*.42+a*14.);
}
`;

const SAND_FRAG = /* glsl */ `
${COMMON_GLSL}
uniform vec3 uDeep,uSandDry,uSandWet,uShallow,uGlow,uFoamCol;
uniform sampler2D uWetMap,uOcc;
uniform float uLampOn;
varying vec3 vW,vN;
${SHORE_GLSL}
#ifdef FOOT
varying vec3 vFoot,vRot; // local metres + age fade; cos and sin of heading, side
float blob(vec2 p,vec2 c,vec2 r){ return length((p-c)/r)-1.; }
float printH(vec2 p){ // bare foot, toes towards +y, metres. Returns depth 0..1
  float d=min(blob(p,vec2(0.,-.085),vec2(.037,.046)),blob(p,vec2(-.004,.045),vec2(.050,.048)));
  float arch=max(abs(p.x+.012)-.024,abs(p.y+.02)-.075)/.03; d=min(d,arch);
  float m=1.-smoothstep(-.35,.35,d);
  float toes=1.-smoothstep(-.3,.6,blob(p,vec2(.031,.118),vec2(.0165,.020)));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(.004,.122),vec2(.0115,.0145))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.017,.115),vec2(.0105,.0135))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.036,.103),vec2(.0100,.0125))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.051,.087),vec2(.0090,.0115))));
  float lift=exp(-pow(max(d,-.2)-.75,2.)*7.)*.42; // sand pushed up round the edge
  return max(m,toes)-lift*(1.-toes);
}
#endif
void main(){
  vec2 p=vW.xz; vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float fp=max(length(dFdx(p)),length(dFdy(p))); // metres per pixel, so fine detail can bow out before it shimmers
  vec4 n1=texture2D(uNoise,p*.0091),n2=texture2D(uNoise,p*.043+.31);
  vec3 N=normalize(vN);

  // Water history. The lookup is wobbled so the wet edge has tongues in it.
  vec2 wob=vec2(0.,(n2.a-.5)*1.5+(texture2D(uNoise,p*.19).r-.5)*.8);
  vec2 wet=texture2D(uWetMap,(p+wob-vec2(${WMAP.x0}.,${WMAP.z0}.))/vec2(${WMAP.w}.,${WMAP.h}.)).rg;
  float low=shoreLow(p,n1,n2); // sand that never quite dries
  float inMap=1.-smoothstep(13.,15.5,p.y);
  float film=max(wet.r*inMap,low*.72), damp=max(wet.g*inMap,low);
  float lace=texture2D(uNoise,p*vec2(.21,.27)+vec2(0.,uTime*.006)).g*.6+texture2D(uNoise,p*.61).g*.4;
  float sh=sheetZ(p.x)-p.y+(lace-.35)*.35, sheetK=smoothstep(-.02,.10,sh); film=max(film,sheetK); damp=max(damp,smoothstep(-.9,.0,sh));
  float sea=smoothstep(.02,-.1,vW.y);

  // Wind ripples: crests along the shore, bending round the soft forms, in patches.
  vec2 q=p+vec2(2.4*(n1.r-.5),3.6*(n1.a-.5)+1.5*(n2.r-.5));
  float patchK=smoothstep(.36,.58,n1.r*.6+n2.a*.4)*smoothstep(4.5,10.,p.y)*(1.-damp);
  vec2 rd=normalize(vec2(.22,1.)); float ph=dot(q,rd)*6.2832/.24;
  float a1=(1.-smoothstep(.035,.085,fp))*patchK;
  float w1=cos(ph+.55*cos(ph)); // steep on one side, gentle on the other
  vec2 rd2=normalize(vec2(-.35,1.)); float ph2=dot(q,rd2)*6.2832/1.9+n2.a*5.;
  float a2=(1.-smoothstep(.3,.75,fp))*smoothstep(6.,14.,p.y)*(1.-damp);
  vec2 slope=rd*w1*a1*.34+rd2*cos(ph2)*a2*mix(.085,.17,smoothstep(50.,75.,p.y));
  vec2 lump=(texture2D(uNormals,p*.021).xy-.5)*.20+(texture2D(uNormals,p*.11).xy-.5)*.16*(1.-smoothstep(.15,.5,fp));
  slope+=lump*(1.-film)*(1.-sea*.6);
  float grain=(texture2D(uNoise,p*1.9).b-.5)*(1.-smoothstep(.006,.022,fp))+(texture2D(uNoise,p*.47).b-.5)*.7*(1.-smoothstep(.02,.09,fp));
  #ifdef FOOT
    float e=.006; vec2 fpn=vFoot.xy; float h0=printH(fpn),hx=printH(fpn+vec2(e,0.)),hy=printH(fpn+vec2(0.,e));
    vec2 g=vec2(hx-h0,hy-h0)/e*-.016; g.x*=vRot.z; vec2 gw=vec2(g.x*vRot.x+g.y*vRot.y,-g.x*vRot.y+g.y*vRot.x);
    float ow=1.-smoothstep(.08,.16,abs(fpn.x)), oh=1.-smoothstep(.14,.21,abs(fpn.y)); float mask=ow*oh*vFoot.z;
    slope=slope*(1.-max(h0,0.)*.9)+gw*1.25*(1.-.4*damp);
  #endif
  vec3 n=normalize(N+vec3(-slope.x,0.,-slope.y));

  // Dry sand: two tones by form, never grey.
  float nv=max(dot(n,V),0.);
  vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.30),uSunDir.z));
  float nl=dot(n,L), macro; { vec3 Lm=normalize(vec3(uSunDir.x*2.4,max(uSunDir.y,.34),uSunDir.z*.75)); macro=dot(N,Lm)-Lm.y; } // both measured against flat ground
  float lit=smoothstep(-.28,.40,nl-L.y), form=smoothstep(-.15,.16,macro+(n1.a-.5)*.10+(1.-smoothstep(0.,.3,uStars))*.04);
  float shade=smoothstep(.34,.66,n1.a*.55+n2.a*.25+n1.r*.2);
  vec3 base=mix(uSandDry*.80,uSandDry*1.18+vec3(.05,.02,.0)*dot(uSandDry,vec3(.4)),clamp(shade+grain*.5,0.,1.));
  float nightK=smoothstep(.5,.95,uStars),dayK=1.-smoothstep(0.,.3,uStars),riseK=1.-nightK-dayK; base*=vec3(1.)+nightK*vec3(1.2,.0,-.08)+riseK*vec3(-.38,-.06,.20)+dayK*vec3(.0,.02,.18); // violet, so the sand never reads as more sea
  vec3 dark=mix(uShadow*.9,uSandDry*.34,.42);
  vec3 dry=mix(mix(dark*mix(1.,.62,nightK),uSandDry*vec3(.44,.40,.78),dayK),base*(uAmbient*mix(.62,.27,dayK)+uSun*mix(.29,.215,dayK)),clamp(lit*.42+form*.66-.10+(shade-.5)*.34+dayK*.22,0.,1.));
  dry+=(uSun*uSandDry*.5+uSkyLow*uSun*.05)*pow(max(nl-L.y+.3,0.),2.5)*(.3+.7*form)*mix(.75,.12,dayK);
  dry+=mix(vec3(.30,.14,.03)*uSun*mix(.12,.05,dayK),vec3(.36,.13,.24)*uSun*.09,nightK)*pow(clamp(lit,0.,1.),3.)*form; // warm rose where light catches a crest
  dry*=mix(vec3(1.),vec3(.88,.74,1.12),nightK); dry*=1.+grain*mix(.34,.75,nightK);
  dry+=mix(1.,.30,dayK)*(uSkyLow*mix(.30,.20,nightK)+uSun*.05*(1.-nightK))*pow(1.-nv,3.5)*.55*(.4+.6*form); // light skimming over the crests
  // Lines the tide left: a thin pale thread, damp below it.
  float t1=p.y-(7.3+4.2*(n1.r-.5)*2.+1.1*(n2.r-.5)),t2=p.y-(11.2+3.4*(n1.a-.5)*2.+.9*(n2.a-.5));
  float line=exp(-pow(t1/.07,2.))*.8+exp(-pow(t2/.09,2.))*.55; line*=smoothstep(.42,.62,texture2D(uNoise,p*.9).g*.7+n2.b*.4)*(1.-smoothstep(.03,.12,fp))+.16*smoothstep(.02,.10,fp)*(1.-smoothstep(.2,.7,fp));
  float under=exp(-max(-t1,0.)*.9)*step(t1,0.)*.42+exp(-max(-t2,0.)*1.3)*step(t2,0.)*.22;
  dry*=1.-under; dry+=uFoamCol*line*mix(.22,.10,dayK);

  // Damp and wet.
  vec3 wetC=uSandWet*(uAmbient*mix(.62,.42,dayK)+uSun*mix(.20,.27,dayK))*(.75+.5*n2.a);
  vec3 col=mix(dry,wetC,damp*.88);
  vec3 wn=normalize(vec3(N.x-slope.x*.18+(n2.r-.5)*.02,N.y,N.z-slope.y*.18+(n2.a-.5)*.02));
  #ifdef FOOT
    wn=normalize(wn-vec3(gw.x,0.,gw.y)*.5);
  #endif
  vec3 R=reflect(-V,wn); R.y=abs(R.y)+.004; R=normalize(R);
  float wnv=max(dot(wn,V),0.); float fr=.05+.95*pow(1.-wnv,3.2);
  float mir=film*(.34+.66*fr)*(1.-sea)*mix(1.,.72,dayK);
  float gl=max(dot(R,uSunDir),0.);
  col=mix(col,skyBase(R)*mix(1.,.72,dayK),clamp(mir,0.,.94));
  // On wet sand the light stretches into a tall, broken column instead of a perfect disc.
  float az=atan(R.x,-R.z)-atan(uSunDir.x,-uSunDir.z)+(n2.r-.5)*.10+(n2.a-.5)*.05, el=asin(clamp(R.y,0.,1.))-asin(uSunDir.y);
  float column=exp(-az*az*420.-el*el*22.)*(.35+.9*smoothstep(.38,.68,texture2D(uNoise,vW.xz*vec2(.35,1.3)).r));
  col+=uSun*(column*.62+pow(gl,48.)*mix(.16,.06,dayK))*film*(1.-sea);
  col=mix(col,uShallow*(uAmbient*.35+uSun*.14)+skyBase(R)*.25,sheetK*.45*(1.-smoothstep(-.02,.13,vW.y))*(1.-sea)); // the sheet deepens into the sea
  float rimF=exp(-pow((sh-.05)/.07,2.))*.75+smoothstep(.0,.15,sh)*(1.-.75*smoothstep(.3,2.2,sh))*smoothstep(.42,.70,lace)*.75;
  col=mix(col,uFoamCol*mix(uAmbient*.35+uSun*.16+.18,vec3(.80,.86,.9),dayK),clamp(rimF,0.,1.)*(1.-smoothstep(.12,.5,fp)*.5)*smoothstep(-.09,-.02,vW.y));
  col+=uSkyLow*damp*(1.-film)*fr*.25;

  #ifdef FOOT
    col*=1.-.44*smoothstep(.0,.9,h0)*(1.-.5*film);
  #endif
  // Under water: light dancing on the bottom.
  if(sea>0.){
    float ca=texture2D(uNoise,p*.12+vec2(uTime*.012,uTime*.018)).g*texture2D(uNoise,p*.15-vec2(uTime*.016,uTime*.009)+.4).g;
    vec3 sc=mix(uSandWet,uSandDry,.35)*(uAmbient*mix(.6,.34,dayK)+uSun*mix(.22,.13,dayK));
    sc+=(uGlow*.35+uShallow*.4)*ca*1.6*exp(vW.y*.35);
    col=mix(col,sc*mix(vec3(1.),uShallow*1.3+.15,clamp(-vW.y*.7,0.,.8)),sea); col=mix(col,uDeep*.9,smoothstep(60.,105.,-vW.z)); // gone in the blue before the bed ends
  }
  // Soft contact shade under everything standing on the sand, and pools of lamp light.
  vec2 occ=texture2D(uOcc,(p-vec2(${HMAP.x0}.,${HMAP.z0}.))/vec2(${HMAP.w}.,${HMAP.h}.)).rg;
  col=mix(col,uShadow*.28,occ.r*.78);
  col+=vec3(1.,.46,.16)*uLampOn*occ.g*(uSandDry*.5+.22)*(.45+.75*lit)*1.15;
  // Plants take over behind the dunes.
  float veg=smoothstep(92.,140.,p.y+(n1.a-.5)*50.); if(veg>0.){ vec3 gc=mix(vec3(.004,.10,.09),vec3(.02,.24,.12),n2.a)*(uAmbient*.55+uSun*(.12+.3*lit)); col=mix(col,gc,veg*smoothstep(.30,.55,n2.r+veg*.35)); }
  col=applyHaze(col,vW);
  #ifdef FOOT
    gl_FragColor=vec4(col,mask*(1.-smoothstep(20.,70.,dist)));
  #else
    gl_FragColor=vec4(col,1.);
  #endif
}
`;

export interface SandUniforms { [k: string]: IUniform }
export function sandUniforms(shared: SharedUniforms, wet: DataTexture, occ: DataTexture, heights: DataTexture): SandUniforms {
  return { ...shared.u, uWetMap: { value: wet }, uOcc: { value: occ }, uHeights: { value: heights }, uLampOn: { value: 1 } };
}

export function makeSandMesh(t: Terrain, u: SandUniforms): Mesh {
  const g = new BufferGeometry(), nx = t.xs.length, pos = new Float32Array(t.y.length * 3);
  for (let i = 0; i < t.y.length; i++) { pos[i * 3] = t.xs[i % nx]; pos[i * 3 + 1] = t.y[i]; pos[i * 3 + 2] = t.zs[(i / nx) | 0]; }
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(t.nrm, 3)); g.setIndex(new BufferAttribute(t.index(), 1));
  const m = new Mesh(g, new ShaderMaterial({
    uniforms: u, vertexShader: `varying vec3 vW,vN; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`, fragmentShader: SAND_FRAG,
  }));
  m.frustumCulled = false;
  return m;
}

/** Footprints: a ring of small patches that shade themselves exactly like the sand, with the shape of a foot pressed in. */
export class Footprints {
  static readonly MAX = 360;
  readonly mesh: Mesh;
  private readonly place = new Float32Array(Footprints.MAX * 4); // x, z, yaw, side
  private readonly fade = new Float32Array(Footprints.MAX);
  private readonly age = new Float32Array(Footprints.MAX).fill(1e9);
  private readonly aPlace: InstancedBufferAttribute; private readonly aFade: InstancedBufferAttribute;
  private readonly tilt = new Float32Array(Footprints.MAX * 3); private readonly aTilt: InstancedBufferAttribute;
  private next = 0;
  constructor(private terrain: Terrain, u: SandUniforms) {
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([-0.16, 0, -0.21, 0.16, 0, -0.21, -0.16, 0, 0.21, 0.16, 0, 0.21]), 3)); g.setIndex([0, 2, 1, 1, 2, 3]);
    const dyn = (a: Float32Array, n: number) => { const b = new InstancedBufferAttribute(a, n); b.setUsage(DynamicDrawUsage); return b; };
    this.aPlace = dyn(this.place, 4); this.aFade = dyn(this.fade, 1); this.aTilt = dyn(this.tilt, 3);
    g.setAttribute('place', this.aPlace); g.setAttribute('fade', this.aFade); g.setAttribute('tilt', this.aTilt); g.instanceCount = 0;
    const mat = new ShaderMaterial({
      uniforms: u, defines: { FOOT: 1 }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: /* glsl */ `
        attribute vec4 place; attribute float fade; attribute vec3 tilt; // tilt = height and slopes of the sand here
        varying vec3 vW,vN,vFoot,vRot;
        void main(){
          float c=cos(place.z),s=sin(place.z); vec2 l=position.xz; vec2 w=vec2(l.x*c+l.y*s,-l.x*s+l.y*c);
          vRot=vec3(c,s,place.w); vFoot=vec3(l.x*place.w,l.y,fade);
          vW=vec3(place.x+w.x,tilt.x+dot(w,tilt.yz)+.004,place.y+w.y); vN=normalize(vec3(-tilt.y,1.,-tilt.z));
          gl_Position=fade<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);
        }`,
      fragmentShader: SAND_FRAG,
    });
    this.mesh = new Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -1;
  }
  add(x: number, z: number, yaw: number, left: boolean) {
    const i = this.next; this.next = (i + 1) % Footprints.MAX;
    this.place.set([x, z, yaw, left ? -1 : 1], i * 4); this.age[i] = 0;
    const e = 0.2, t = this.terrain;
    this.tilt.set([t.at(x, z), (t.at(x + e, z) - t.at(x - e, z)) / (2 * e), (t.at(x, z + e) - t.at(x, z - e)) / (2 * e)], i * 3);
    this.aPlace.needsUpdate = this.aTilt.needsUpdate = true;
    (this.mesh.geometry as InstancedBufferGeometry).instanceCount = Math.max((this.mesh.geometry as InstancedBufferGeometry).instanceCount as number, i + 1);
  }
  update(dt: number, wet: Wetness) {
    let any = false;
    for (let i = 0; i < Footprints.MAX; i++) {
      if (this.age[i] > 1e8) continue;
      any = true; this.age[i] += dt;
      // Water running over a print melts it in under a second.
      if (wet.edgeAt(this.place[i * 4]) > this.place[i * 4 + 1]) this.age[i] += dt * 160;
      this.fade[i] = 1 - smooth(110, 170, this.age[i]);
      if (this.fade[i] <= 0) this.age[i] = 1e9;
    }
    if (any) this.aFade.needsUpdate = true;
  }
}

/**
 * The reel's sparkling ground: star glints as points that keep their size on screen.
 * Nested square tiles follow the camera, each twice as wide and much sparser than the last, so the sand is evenly covered from your feet to the far end of the beach.
 */
export function makeGlints(u: SandUniforms): Points {
  const RINGS: [number, number][] = [[2.3, 15000], [4.6, 32000], [9, 24000], [18, 18000], [36, 14000], [72, 13000], [150, 9000]];
  const total = RINGS.reduce((s, r) => s + r[1], 0), seed = new Float32Array(total * 3), info = new Float32Array(total * 4), r = rng(4242);
  let o = 0;
  RINGS.forEach(([half, n]) => {
    for (let i = 0; i < n; i++, o++) {
      seed.set([r() * half * 2, 0, r() * half * 2], o * 3);
      info.set([half, r(), r(), r()], o * 4);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(seed, 3)); g.setAttribute('info', new BufferAttribute(info, 4));
  const mat = new ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec4 info; varying vec3 vC; varying float vBig,vR;
      uniform float uTime,uSparkle,uStars; uniform vec2 uRes; uniform sampler2D uWetMap,uNoise;
      ${HEIGHT_GLSL}
      ${SHORE_GLSL}
      void main(){
        float half_=info.x; vec2 p=mod(position.xz-cameraPosition.xz+half_,2.*half_)-half_+cameraPosition.xz;
        vec2 rel=abs(p-cameraPosition.xz)/half_; float edge=1.-smoothstep(.72,1.,max(rel.x,rel.y));
        // Inner tiles already cover the middle.
        float y=sandY(p); vec3 w=vec3(p.x,y+.012,p.y); vec3 toC=cameraPosition-w; float dist=length(toC); vec3 V=toC/dist;
        vec2 film=texture2D(uWetMap,(p-vec2(${WMAP.x0}.,${WMAP.z0}.))/vec2(${WMAP.w}.,${WMAP.h}.)).rg;
        vec4 n1=texture2D(uNoise,p*.0091),n2=texture2D(uNoise,p*.043+.31);
        float dryK=(1.-max(max(film.g*(1.-smoothstep(13.,15.,p.y)),smoothstep(-.8,.0,sheetZ(p.x)-p.y)),shoreLow(p,n1,n2))*.93)*step(.02,y)*(1.-smoothstep(105.,150.,p.y))*(1.-smoothstep(205.,238.,abs(p.x)));
        float a=info.y,b=info.z,c=info.w;
        float big=pow(a,80.); float mid=pow(a,7.);
        vec3 rv=vec3(fract(b*57.3),fract(c*91.7),fract(b*13.1+c*7.7))*2.-1.;
        float tw=.5+.5*sin(6.2832*(c*7.+dot(V,rv)*9.)+uTime*(.5+1.7*fract(c*31.)));
        tw=mix(.22,1.,pow(tw,mix(3.,1.6,big)));
        vec3 tint=b<.30?vec3(.92,.95,1.):b<.52?vec3(1.,.22,.72):b<.70?vec3(1.,.66,.20):b<.80?vec3(.25,1.,.62):b<.92?vec3(.36,.60,1.):vec3(1.,.28,.34);
        float clump=smoothstep(.25,.7,texture2D(uNoise,p*.031).r);
        float far=exp(-dist*.011);
        float R=(1.2+1.9*mid+15.*big)*mix(.8,1.,far);
        vBig=big; float px=R*2.6*min(uRes.y,uRes.x)/720.; vR=px*.5;
        float amt=tw*(.90+1.1*mid+1.6*big)*edge*dryK*uSparkle*mix(.45,1.,clump)*mix(.35,1.,far)*(.35+.65*smoothstep(.0,.5,V.y*6.));
        vC=mix(tint,vec3(1.),.06+.12*big)*amt;
        vec3 q=cameraPosition-toC*.988; // same pixel, a touch closer, so ripples in the mesh never cut a glint in half
        gl_Position=(amt<.012)?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.); gl_PointSize=px+1.;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vC; varying float vBig,vR;
      void main(){
        vec2 d=(gl_PointCoord-.5)*2.; float r2=dot(d,d); if(r2>1.) discard; vec2 a=abs(d);
        float core=exp(-r2*mix(6.,55.,smoothstep(.0,.25,vBig)));
        float halo=exp(-r2*9.)*.22*smoothstep(.02,.25,vBig);
        float star=(exp(-a.x*22.)*exp(-a.y*3.6)+exp(-a.y*22.)*exp(-a.x*3.6))*smoothstep(.01,.12,vBig)*.9;
        float f=(core*1.5+halo+star)*(1.-smoothstep(.7,1.,r2));
        gl_FragColor=vec4(mix(vC,vec3(dot(vC,vec3(.4))),core*(.12+.5*smoothstep(.05,.4,vBig)))*f,1.);
      }`,
  });
  const m = new Points(g, mat); m.frustumCulled = false; m.renderOrder = 2;
  return m;
}
