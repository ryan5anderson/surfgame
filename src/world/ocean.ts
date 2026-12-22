import {
  BufferAttribute, BufferGeometry, DataTexture, DoubleSide, FloatType, Group, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, Mesh, NearestFilter, RedFormat, RGBAFormat, ShaderMaterial, Vector3, Vector4, type IUniform, type WebGLRenderer,
} from 'three';
import { NX } from './bathymetry';
import { COMMON_GLSL, GLINTS_GLSL } from './common.glsl';
import { FoamMap, MAP, WAVE_TEX_GLSL } from './foammap';
import { PROFILE_GLSL } from './profile.glsl';
import { DECK_GLSL, type SharedUniforms } from './uniforms';
import { MAX_WAVES, type WaveField } from './waves';

const VERT_COMMON = /* glsl */ `
${COMMON_GLSL}
${PROFILE_GLSL}
${WAVE_TEX_GLSL}
uniform float uSheet[${MAX_WAVES}];
uniform float uHollow,uChopA;
varying vec3 vW,vN; varying vec4 vWave; // vWave: H, st, b, height fraction
varying vec3 vFace; // u (<0 behind crest), arc length down the face, sheet flag
varying float vHole;
float chopY(vec2 p){ // p=(x,s); mirrors WaveField.chop
  float x=p.x,s=p.y,t=uTime;
  return uChopA*(sin(x*.31+s*.52+t*1.7)+.7*sin(-x*.53+s*.41+t*2.1)+.5*sin(x*.9-s*.35+t*2.7))*smoothstep(0.,25.,s);
}
// How strongly a wave's strip claims a spot. Steep waves beat gentle swells, so strips never overlap.
float stake(vec4 w,float s){float xi=w.x-s; return min(xi/(1.2*backW(w.y,w.z))+1.,1.-xi/frontLen(w.y,w.z))*(.1+w.z);}
// Blend of the waves around a point: H, steepness, breaking stage, height up the face.
vec4 waveMix(vec2 p,out float own,int k0){
  vec4 sum=vec4(0.,0.,0.,.35)*.004; float tot=.004; own=0.;
  for(int k=0;k<${MAX_WAVES};k++){ vec4 w=waveSlice(p.x,k); if(w.y<.01) continue;
    float xi=w.x-p.y,L=frontLen(w.y,w.z),bk=1.2*backW(w.y,w.z); float q=xi/(xi>0.?L*.8:bk);
    float f=w.y*exp(-q*q*2.); f*=f*(.3+w.z); float yt=troughY(w.y,w.z),yc=crestY(w.y);
    sum+=f*vec4(w.y,w.z,w.w,clamp((plainY(xi,w.y,w.z)-yt)/(yc-yt+.05),0.,1.)); tot+=f; if(k==k0) own=f; }
  own/=tot; return sum/tot;
}
float seaY(vec2 p,int skip){
  float y=chopY(p);
  for(int k=0;k<${MAX_WAVES};k++){ if(k==skip) continue; vec4 w=waveSlice(p.x,k); if(w.y>.01) y+=plainY(w.x-p.y,w.y,w.z); }
  return y;
}
`;

const WATER_FRAG = /* glsl */ `
${COMMON_GLSL}
${GLINTS_GLSL}
uniform sampler2D uFoam,uBed;
uniform vec3 uDeep,uMid,uShallow,uGlow,uFoamCol,uFoamShade,uSandWet;
${DECK_GLSL}uniform float uWind; uniform vec4 uBody; uniform vec3 uWade;
varying vec3 vW,vN; varying vec4 vWave; varying vec3 vFace; varying float vHole;
void main(){
  #ifndef SHEET
  if(vHole>.3) discard;
  #else
  if(vHole>.03) discard; // another wave's strip owns this patch
  #endif
  if(onDeck(vW)) discard; // boards stay dry however the water twists under them
  float x=vW.x,s=-vW.z;
  vec3 toCam=cameraPosition-vW; float dist=length(toCam); vec3 V=toCam/dist;
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  bool under=cameraPosition.y<vW.y&&dot(V,N)<0.;
  float H=vWave.x,st=vWave.y,b=vWave.z,hf=clamp(vWave.w,0.,1.);
  float sheet=vFace.z, u=vFace.x;
  b+=(texture2D(uNoise,vec2(x,s)*.11).g-.42)*.34*smoothstep(.75,1.,b)*(1.-smoothstep(1.3,1.6,b)); // feather the edge of the whitewater
  float seam=1.-smoothstep(.72,.98,u); // the sheet hands over to the open ocean without a visible edge
  float front=sheet*smoothstep(-.02,.03,u)*seam;

  // Ripples: broad swirls plus fine texture, calmer far away to avoid shimmer.
  float near1=1./(1.+dist*.0035), near2=1./(1.+dist*.03), mid1=1./(1.+dist*.011), mid2=1./(1.+dist*.022), soft=smoothstep(10.,130.,dist);
  vec2 r0=texture2D(uNormals,vec2(x*.0085,s*.013)+vec2(.002,.006)*uTime).xy*2.-1.;
  vec2 p=vec2(x,s);
  vec2 r1=texture2D(uNormals,p*.031+vec2(.011,.016)*uTime).xy*2.-1.;
  vec2 r2=texture2D(uNormals,p*.083+vec2(-.018,.021)*uTime).xy*2.-1.;
  vec2 r3=texture2D(uNormals,p*.29+vec2(.03,-.04)*uTime).xy*2.-1.;
  float rough=mix(1.15,.75,clamp(uWind*.5+.5,0.,1.));
  // Rounded, pillowy swells carry the surface; the fine ripples only live close to the camera.
  vec3 pw1=texture2D(uPuffs,p*vec2(.030,.043)+r0*.03+vec2(.004,.011)*uTime).xyz, pw2=texture2D(uPuffs,p*vec2(.085,.12)+r1*.02+vec2(-.008,.017)*uTime).xyz;
  vec2 rip=r0*.55*near1+r1*.40*mid1+r2*.20*mid2+r3*.16*near2+(pw1.xy*2.-1.)*.20*mid1+(pw2.xy*2.-1.)*.13*mid2;
  float pillow=pw1.z*.6+pw2.z*.4;
  // On the face the texture is pulled up into long glassy streaks.
  vec2 fuv=vec2(x*.16,vFace.y*.030-uTime*.10);
  vec2 fr=texture2D(uNormals,fuv).xy*2.-1.; float streak=texture2D(uNoise,vec2(x*.16,vFace.y*.016-uTime*.07)).r*.5+texture2D(uNoise,vec2(x*.55,vFace.y*.022-uTime*.095)).r*.5;
  float faceK=front*smoothstep(.35,.9,st)*(1.-smoothstep(1.,1.3,b));
  rip=mix(rip,vec2(fr.x*.30,fr.y*.06)+rip*.35,faceK*.85);
  vec3 T=normalize(cross(N,vec3(0.,0.,1.))+vec3(1e-4,0.,0.)); if(T.x<0.) T=-T; vec3 B=normalize(cross(T,N)); if(B.z>0.) B=-B;
  vec3 n=normalize(N+(T*rip.x+B*rip.y)*.42*rough);

  float nv=max(dot(n,V),0.02);
  float fres=.025+.975*pow(1.-nv,4.6); fres*=mix(.86,.5,faceK);
  vec3 R=reflect(-V,n); R.y=abs(R.y)*.96+.02; R.y=mix(R.y,R.y*.55+.13,soft*(1.-.6*smoothstep(500.,1800.,dist))); R=normalize(R); // far water is a blur of many small mirrors
  vec3 refl=skyBase(R);

  // Body colour: shallow tint, darker troughs, light travelling through thin upper faces.
  vec4 bed=texture2D(uBed,vec2((x+256.)/512.,(s+14.)/256.));
  float depth=max(bed.r,0.)+vW.y;
  float shal=exp(-max(depth,0.)*.55)*(1.-smoothstep(150.,240.,s));
  float swirl=texture2D(uNoise,p*.011+r1*.02+uTime*.002).a*.6+texture2D(uNoise,p*.034+r2*.02).r*.4;
  vec3 body=mix(uDeep,uMid,clamp(.06+.30*n.y*nv+rip.y*.5+smoothstep(.40,.68,swirl)*.42,0.,1.));
  if(faceK>0.) pillow=mix(pillow,texture2D(uPuffs,vec2(x*.050,vFace.y*.022-uTime*.045)).z*.6+texture2D(uPuffs,vec2(x*.15,vFace.y*.05-uTime*.10)).z*.4,faceK*.85);
  float pk=mix(1.,.35,smoothstep(20.,160.,dist));
  body*=mix(1.,.66+.50*smoothstep(.12,.62,pillow),pk); body+=(uMid*.42+uGlow*.045)*smoothstep(.45,.86,pillow)*pk;
  body=mix(body,uShallow,shal*.62);
  body*=mix(1.,.62,bed.g*smoothstep(8.,30.,s)*(1.-smoothstep(120.,165.,s)));
  float back=.45+.55*pow(max(dot(-V,normalize(vec3(uSunDir.x,.12,uSunDir.z))),0.),2.);
  float swell=smoothstep(.15,.95,hf)*clamp(H*.55,0.,1.);
  float thin=pow(smoothstep(.18,1.,hf),1.5)*smoothstep(.25,.95,st)*clamp(.25+H*.55,0.,1.);
  float lipT=front*smoothstep(.12,.5,b)*(1.-smoothstep(.98,1.2,b))*(1.-smoothstep(.36,.62,u))*smoothstep(.0,.12,u);
  body+=uMid*swell*.35;
  body*=mix(1.,.50+.5*smoothstep(.05,.45,hf),faceK); // the foot of the face stays dark
  float st2=smoothstep(.34,.66,streak);
  vec3 glow=uGlow*(thin*(.40+.42*st2+.35*pow(hf,3.))*back*mix(.55,1.,front)+lipT*.75*back);
  glow+=uSun*.10*thin*pow(hf,4.)*st2*back;
  // Inside the tube: deep, with the opening's light catching the roof.
  float cave=front*smoothstep(.2,.7,b)*(1.-smoothstep(1.,1.2,b))*smoothstep(.38,.5,u)*(1.-smoothstep(.70,.92,u));
  float roof=front*smoothstep(.2,.6,b)*(1.-smoothstep(1.,1.2,b))*smoothstep(.36,.40,u)*(1.-smoothstep(.46,.60,u));
  body*=1.-.72*cave; glow*=1.-.80*cave; glow+=uGlow*roof*(.30+.8*st2)*back+uMid*cave*.35*st2;
  vec3 col=mix(body+glow,refl,fres);

  // Moon or sun on the water.
  float sp=max(dot(R,uSunDir),0.);
  col+=uSun*(pow(sp,900.)*2.6+pow(sp,90.)*.16)*(1.-cave)*(1.-.85*faceK);
  float track=pow(max(dot(normalize(R+vec3(0.,.0,0.)),uSunDir),0.),14.);
  vec3 gl=glints(p,2.6,3.6,V,.40)+glints(p+3.,1.1,5.5,V,.36)+glints(p+9.,.3,9.,V,.34)+glints(p+5.,5.5,2.3,V,.34)*.8;
  col+=gl*uSparkle*(track*1.7+thin*.8+.12*smoothstep(.45,.65,swirl)+.12*smoothstep(.5,.85,pillow)+.04)*(1.-smoothstep(120.,420.,dist));

  // Foam: thick where fresh, breaking up into lace as it ages.
  vec2 fm=texture2D(uFoam,vec2((x+256.)/512.,(s+14.)/256.)).rg;
  if(abs(x)>255.||s>241.) fm=vec2(0.);
  float lace=texture2D(uNoise,p*.085+r1*.012).g*.6+texture2D(uNoise,p*.23+r2*.02).g*.4;
  float grain=texture2D(uNoise,p*.37).b;
  if(faceK>0.){ float l2=texture2D(uNoise,vec2(x*.13,vFace.y*.04-uTime*.11)).g; lace=mix(lace,l2,faceK*.8); }
  float air=front*(1.-smoothstep(.92,1.05,b))*smoothstep(.0,.1,b);
  fm*=1.-air; // no floating foam on a face that is still throwing
  float f=pow(max(fm.r,0.),1.35);
  float ankle=1.-smoothstep(.35,.95,H); // small waves crumble instead of throwing
  float bore=sheet*smoothstep(.84-.6*ankle,1.0-.45*ankle,b)*smoothstep(-.80,-.05,u)*(1.-smoothstep(.57,.92,u));
  // The falling edge of the lip: torn into fingers, white on top, lit through from behind underneath.
  float lipOn=front*smoothstep(.06,.30,b)*(1.-smoothstep(.90,1.05,b));
  float dm=u<.36?(.36-u)*3.6:(u-.36)*3.9; // rough distance to the edge, in wave heights
  float teeth=texture2D(uNoise,vec2(x*.085,dm*.16-uTime*.10)).g*.62+texture2D(uNoise,vec2(x*.24+.3,dm*.42-uTime*.22)).g*.38;
  float torn=lipOn*smoothstep(.42,.72,b)*max(0.,teeth-.47)*.75; // only once the lip hangs free of the face
  if(u>.36) torn*=1.3; // the underside tears back a little further, so it never shows past the foam
  float rip1=1.; if(torn>.0){ float fw=max(fwidth(dm)*1.4,.012); rip1=smoothstep(torn-fw,torn+fw,dm); if(rip1<.04) discard; }
  float tip=lipOn*(u<.362?1.-smoothstep(.04,.24+.85*b*teeth,dm-torn):1.-smoothstep(.02,.14+.22*teeth,dm-torn));
  float under2=lipOn*smoothstep(.358,.364,u)*(1.-smoothstep(.05,.62,dm));
  float feather=sheet*smoothstep(.86,1.,st)*(1.-smoothstep(1.,1.1,b))*(1.-smoothstep(.02,.13,abs(u-.03)))*.55;
  col=mix(col,uGlow*(.34+.5*st2)*(.5+.5*back)+uFoamCol*.10,under2*.8*(1.-.6*smoothstep(.0,.25,.25-dm)));
  float cover=max(max(f*1.05,bore*1.25),max(tip*1.1,feather));
  // Water piles up white against legs standing in it.
  if(uWade.z>0.){ vec2 wd=vec2(x,-s)-uWade.xy; float wr=length(wd)+(lace-.45)*.30; cover=max(cover,uWade.z*max(exp(-pow((wr-.33)/.12,2.))*1.25,exp(-pow((wr-.72-.10*sin(uTime*1.7))/.07,2.))*.62)); }
  float thick=smoothstep(.0,.40,cover*1.42-1.06+lace*.80+grain*.20);
  float lt=1.02-fm.g*.70; float old=smoothstep(lt,lt+.26,lace)*(.25+.45*fm.g)*smoothstep(.02,.15,fm.g)*(.25+.65*smoothstep(.36,.6,texture2D(uNoise,p*.012+.4).r))*(1.-smoothstep(.8,1.,cover));
  float edge=1.-smoothstep(.03,.34,depth); // shoreline lace
  float shoreF=smoothstep(.92,1.25,lace+edge*.50+fm.g*.2)*edge;
  float fa=clamp(max(max(thick,old),shoreF*.9),0.,1.);
  float wallK=bore*(1.-smoothstep(.54,.62,u)); // the standing part; the apron in front of it is flat foam
  // Whitewater is lit like piles of cotton: bright round tops, saturated blue creases.
  vec2 pf=mix(p*.16,vec2(x*.16,(sheet>.5&&u>0.?vFace.y*.17-uTime*.20:s*.16)),wallK);
  vec3 pu1=texture2D(uPuffs,pf).xyz, pu2=texture2D(uPuffs,pf*2.7+.37).xyz, pu3=texture2D(uPuffs,pf*7.3+.11).xyz;
  float lay=(1.-wallK*smoothstep(-.02,.22,u))*smoothstep(.10,.6,cover)*(1.-.8*max(tip,min(1.,feather*2.))); // the churned water left behind the crest, seen from the drone
  vec2 bump=(pu1.xy*2.-1.)*1.15+(pu2.xy*2.-1.)*.6+(pu3.xy*2.-1.)*.22*near2;
  float ph=pu1.z*.50+pu2.z*.32+pu3.z*.18; float big=texture2D(uPuffs,vec2(x*.043,pf.y*.33)).z;
  vec3 fn=normalize(N+(T*bump.x+B*bump.y)*mix(.8,1.7,max(bore,lay)));
  float fl=clamp(dot(fn,normalize(uSunDir+vec3(0.,.55,0.)))*.66+.20,0.,1.);
  float ao=mix(.9,.45+.55*smoothstep(-.1,.7,hf),bore)*mix(1.,smoothstep(.02,.5,ph),.55)*mix(1.,.72+.42*big,bore); ao=max(ao,.55*tip);
  float lum=clamp(fl*.95+ph*.25,0.,1.)*ao;
  float roll=texture2D(uPuffs,vec2(x*.05,s*.075)).z; // broad billows
  float soft1=pu1.z*.62+pu2.z*.30+pu3.z*.08; float lumL=.34+(soft1-.5)*1.25+(fl-.72)*.75+(roll-.5)*.8+(lace-.5)*.12+.16*smoothstep(.6,1.05,hf);
  // The wall of whitewater facing the beach: stacked, tumbling billows, each with its own lit top and deep underside.
  float wk=wallK*smoothstep(.0,.15,u);
  vec2 q1=vec2(x*.105+texture2D(uNoise,vec2(x*.02,uTime*.03)).r*.35,u*1.15-uTime*.17), q2=vec2(x*.26+.4,u*2.7-uTime*.29), q3=vec2(x*.7+.1,u*6.5-uTime*.5);
  float t1=texture2D(uPuffs,q1).z,t2=texture2D(uPuffs,q2).z,t3=texture2D(uPuffs,q3).z;
  float lit1=t1-texture2D(uPuffs,q1-vec2(.0,.085)).z, lit2=t2-texture2D(uPuffs,q2-vec2(.0,.10)).z; // bright where a billow faces up
  float wall=.40+lit1*.75+lit2*.55+(t1-.5)*.55+(t2-.5)*.40+(t3-.5)*.38+.20*smoothstep(.34,.02,u)-.16*smoothstep(.30,.52,u);
  lum=mix(lum,clamp(wall,0.,1.),wk);
  lum=mix(lum,clamp(lumL,0.,1.),lay);
  vec3 fmid=uFoamShade*1.1+uFoamCol*.30;
  vec3 foam=mix(uFoamShade*.8,fmid,smoothstep(.0,mix(.20,.42,max(lay,wk)),lum)); foam=mix(foam,uFoamCol,smoothstep(mix(.12,.28,max(lay,wk)),mix(.52,.98,max(lay,wk)),lum+.25*tip));
  foam*=.80+.15*dot(uSun,vec3(.333))*fl; foam=mix(foam,foam*(uAmbient*.5+.66),.35);
  foam*=1.+max(lay,wk)*(.30*smoothstep(.50,.95,lum)-.08); foam=mix(foam,uFoamShade*.55,cave*.6);
  col=mix(col,foam,fa);

  if(under){ // looking up at the surface from below
    float win=smoothstep(.55,.85,abs(dot(V,N)));
    col=mix(uMid*.55+uGlow*.12,skyBase(vec3(V.x*-.4,1.,V.z*-.4))*.7+uGlow*.7+uSun*.35,win)+(uGlow*.22+foam*.14)*fa; { float zen=abs(V.y); col+=(uGlow*.55+uSun*.45+.18)*(pow(zen,14.)*1.1+pow(zen,60.)*.9)*(1.-.35*fa)*(.75+.5*swirl); } // the light to swim for
  }
  col=applyHaze(col,vW);
  float alpha=smoothstep(.0,.16,depth+fa*.05); alpha=max(alpha*mix(.72,1.,smoothstep(.1,1.1,depth)),fa*smoothstep(-.02,.04,depth));
  // Clear water around the player, so a body under the surface reads as a body.
  vec3 bd=vW-uBody.xyz; alpha*=1.-uBody.w*exp(-dot(bd.xz,bd.xz)*.42)*(1.-fa)*(1.-fres*.7);
  alpha*=rip1; if(alpha<.01) discard;
  gl_FragColor=vec4(col,under?exp(-dist*dist*.018):alpha);
}
`;

export class Ocean {
  readonly group = new Group();
  readonly foam: FoamMap;
  private waveTex: DataTexture;
  private bedTex: DataTexture;
  readonly uniforms: Record<string, IUniform>;
  private sheets: Mesh;

  constructor(private shared: SharedUniforms, private field: WaveField, quality: 'high' | 'low' = 'high') {
    this.waveTex = new DataTexture(field.tex, NX, MAX_WAVES, RGBAFormat, FloatType);
    this.waveTex.minFilter = this.waveTex.magFilter = NearestFilter;
    const waves = { value: this.waveTex };
    this.foam = new FoamMap(waves, shared.u.uNoise);
    this.bedTex = this.makeBed();
    this.uniforms = {
      ...shared.u, uWaves: waves, uFoam: this.foam.uniform, uBed: { value: this.bedTex },
      uSheet: { value: new Array(MAX_WAVES).fill(0) }, uHollow: { value: field.session.hollow }, uWind: { value: field.session.wind },
      uChopA: { value: 0.035 + 0.05 * Math.max(0, -field.session.wind) }, uFocusX: { value: 0 }, uBody: { value: new Vector4(0, 0, 0, 0) }, uWade: { value: new Vector3() },
    };
    this.group.add(this.makeGrid(quality));
    this.sheets = this.makeSheets(quality);
    this.group.add(this.sheets);
  }

  private makeBed() {
    const w = 256, h = 256, d = new Float32Array(w * h * 4);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = MAP.x0 + ((i + 0.5) / w) * MAP.w, s = MAP.s0 + ((j + 0.5) / h) * MAP.h, o = (j * w + i) * 4;
      d[o] = this.field.bed.depth(x, s);
      d[o + 1] = this.field.session.rip ? Math.min(1, this.field.bed.ripCurrent(x, 60) / this.field.session.rip.speed) : 0;
      d[o + 3] = 1;
    }
    const t = new DataTexture(d, w, h, RGBAFormat, FloatType);
    t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true;
    return t;
  }

  private makeGrid(q: 'high' | 'low') {
    const k = q === 'high' ? 1 : 0.6;
    const xs: number[] = [], ss: number[] = [];
    const nx = Math.round(330 * k), ns = Math.round(300 * k);
    for (let i = 0; i <= nx; i++) { const a = (i / nx) * 2 - 1; xs.push(a * 210 + Math.sign(a) * 5200 * Math.pow(Math.abs(a), 9)); }
    for (let j = 0; j <= ns; j++) { const a = j / ns; ss.push(-13 + a * 255); }
    for (let j = 1; j <= 90; j++) ss.push(242 + 6 * j + 5200 * Math.pow(j / 90, 4));
    const pos = new Float32Array(xs.length * ss.length * 3), idx = new Uint32Array((xs.length - 1) * (ss.length - 1) * 6);
    let o = 0;
    for (const s of ss) for (const x of xs) { pos[o++] = x; pos[o++] = 0; pos[o++] = -s; }
    o = 0;
    for (let j = 0; j < ss.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) {
      const a = j * xs.length + i, b = a + 1, c = a + xs.length, d = c + 1;
      idx[o++] = a; idx[o++] = b; idx[o++] = c; idx[o++] = b; idx[o++] = d; idx[o++] = c;
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(new BufferAttribute(idx, 1));
    const mat = new ShaderMaterial({
      uniforms: this.uniforms, side: DoubleSide, transparent: true,
      vertexShader: /* glsl */ `
        ${VERT_COMMON}
        void main(){
          vec2 p=vec2(position.x,-position.z);
          float y=chopY(p),yx=chopY(p+vec2(.4,0.)),ys=chopY(p+vec2(0.,.4));
          vHole=-1.; float own; vec4 dom=waveMix(p,own,-1);
          for(int k=0;k<${MAX_WAVES};k++){
            vec4 w=waveSlice(p.x,k); if(w.y<.01) continue; vec4 w2=waveSlice(p.x+.4,k);
            float xi=w.x-p.y; float h=plainY(xi,w.y,w.z);
            y+=h; ys+=plainY(xi-.4,w.y,w.z); yx+=plainY(w2.x-p.y,w2.y,w2.z);
            float bk=1.2*backW(w.y,w.z),L=frontLen(w.y,w.z);
            if(uSheet[k]>.5) vHole=max(vHole,min(min(xi+bk,L-xi),(254.-abs(p.x))*.5));
          }
          vW=vec3(p.x,y,-p.y); vN=normalize(vec3(-(yx-y)/.4,1.,(ys-y)/.4)); vWave=dom; vFace=vec3(-1.,0.,0.);
          gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
        }`,
      fragmentShader: WATER_FRAG,
    });
    const m = new Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 10;
    return m;
  }

  /** One fine strip per wave, draped over the crest. This is what lets the lip hang over. */
  private makeSheets(q: 'high' | 'low') {
    const nc = q === 'high' ? 560 : 300, back = q === 'high' ? 22 : 14, front = q === 'high' ? 78 : 48;
    const rows = back + front + 1, cols = nc + 1;
    const pos = new Float32Array(rows * cols * 3), idx = new Uint32Array((rows - 1) * nc * 6);
    let o = 0;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      pos[o++] = (i / nc) * 2 - 1;
      pos[o++] = j < back ? -Math.pow(1 - j / back, 1.4) : (j - back) / front;
      pos[o++] = 0;
    }
    o = 0;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < nc; i++) {
      const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
      idx[o++] = a; idx[o++] = c; idx[o++] = b; idx[o++] = b; idx[o++] = c; idx[o++] = d;
    }
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(new BufferAttribute(idx, 1));
    g.setAttribute('slot', new InstancedBufferAttribute(new Float32Array(MAX_WAVES).map((_, i) => i), 1));
    g.instanceCount = MAX_WAVES;
    const mat = new ShaderMaterial({
      uniforms: this.uniforms, side: DoubleSide, transparent: true, defines: { SHEET: 1 },
      vertexShader: /* glsl */ `
        attribute float slot; uniform float uFocusX;
        ${VERT_COMMON}
        float n3(vec2 p){return texture2D(uNoise,p).r*2.-1.;}
        float gOwn; // height from this wave alone
        vec3 sheetPt(float u,float x,int k,out vec4 w){
          w=waveSlice(x,k);
          float b=w.w; // already uneven along the wave: see WaveField.upload
          vec2 q;
          if(u<0.){ float bk=1.2*backW(w.y,w.z); q=vec2(u*bk,plainY(u*bk,w.y,w.z)); }
          else q=frontPt(u,w.y,w.z,b,uHollow);
          // Whitewater boils: lumps roll down the front.
          float bo=smoothstep(1.0,1.3,b);
          float burst=smoothstep(1.0,1.2,b)*(1.-smoothstep(1.2,1.75,b));
          q.y+=w.y*burst*.34*(.4+.9*n3(vec2(x*.035,uTime*.05+float(k)*.3)))*smoothstep(-.5,.0,u)*(1.-smoothstep(.15,.6,u));
          q.y*=mix(1.,.62+.75*texture2D(uNoise,vec2(x*.0075+float(k)*.23,uTime*.012)).r+.16*n3(vec2(x*.03,uTime*.05+float(k))),bo);
          if(bo>0.){
            float env=u<0.?smoothstep(-.55,0.,u)*.55:(1.-smoothstep(.5,.66,u));
            float a=smoothstep(.05,.95,textureLod(uPuffs,vec2(x*.046,u*.28-uTime*.12),3.).b)*.8+textureLod(uPuffs,vec2(x*.12+.3,u*.6-uTime*.22),3.).b*.4-.52;
            float am=w.y*(.5+.35*burst)*a*env*bo; q+=vec2(.95*max(u,0.)+.10,.9)*am;
          }
          if(b>.05&&b<1.1&&u>0.){
            float tw=(u-.36)/(u<.36?.13:.07); tw=exp(-tw*tw)*smoothstep(.2,.6,b)*(1.-smoothstep(.93,1.1,b));
            float fg=n3(vec2(x*.055,uTime*.09+float(k)*.3))*.6+n3(vec2(x*.16,uTime*.15))*.5;
            q+=w.y*tw*vec2(.16*fg,-.10-.20*fg);
          }
          float s=w.x-q.x; gOwn=q.y;
          return vec3(x,q.y+seaY(vec2(x,s),k),-s);
        }
        void main(){
          int k=int(slot+.5);
          float a=position.x; float x=uFocusX+(66.*a+200.*a*a*a)*1.35; if(abs(x)>255.&&abs(x)<275.) x=sign(x)*254.9; float u=position.y;
          vec4 w,t1,t2;
          if(uSheet[k]<.5||abs(x)>255.){gl_Position=vec4(2.,2.,2.,1.);return;}
          vec3 P=sheetPt(u,x,k,w); float own0=gOwn;
          float eu=u>.97?-.012:.012;
          vec3 Pu=sheetPt(u+eu,x,k,t1),Px=sheetPt(u,x+.25,k,t2);
          vec3 du=(Pu-P)*sign(eu),dx=Px-P;
          vec3 nn=cross(du,dx); vN=length(nn)>1e-7?normalize(nn):vec3(0.,1.,0.);
          gOwn=own0; vW=P; float yt=troughY(w.y,w.z),yc=crestY(w.y);
          float own; vec4 mx=waveMix(vec2(x,-P.z),own,k);
          float over=u>0.?smoothstep(0.,.15,w.w):0.; own=max(own,over);
          vWave=mix(mx,vec4(w.y,w.z,w.w,clamp((gOwn-yt)/(yc-yt+.05),0.,1.3)),smoothstep(.0,.9,own));
          vFace=vec3(u,u<0.?u*backW(w.y,w.z)*1.2:u*frontLen(w.y,w.z),1.);
          float s=-P.z,mine=stake(w,s),other=-9.;
          for(int j=0;j<${MAX_WAVES};j++){ if(j==k||uSheet[j]<.5) continue; vec4 o=waveSlice(x,j); if(o.y>.01) other=max(other,stake(o,s)); }
          vHole=(w.w>0.&&u>0.&&u<.9)?-1.:other-mine;
          gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
        }`,
      fragmentShader: WATER_FRAG,
    });
    const m = new Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 11;
    return m;
  }

  dispose() { this.group.traverse((o) => { const m = o as Mesh; if (m.geometry) { m.geometry.dispose(); (m.material as ShaderMaterial).dispose(); } }); this.waveTex.dispose(); this.bedTex.dispose(); this.foam.dispose(); this.group.removeFromParent(); }

  update(renderer: WebGLRenderer, dt: number, focusX: number) {
    this.field.upload();
    this.waveTex.needsUpdate = true;
    const sheet = this.uniforms.uSheet.value as number[];
    sheet.fill(0);
    for (const w of this.field.waves) {
      let m = 0;
      for (let i = 0; i < NX; i += 4) m = Math.max(m, w.st[i] * Math.min(1, w.H[i] * 5));
      sheet[w.slot] = m > 0.1 ? 1 : 0;
    }
    this.uniforms.uFocusX.value = Math.max(-150, Math.min(150, focusX));
    if (dt > 0) this.foam.update(renderer, dt, this.shared.u.uTime.value);
  }
}
