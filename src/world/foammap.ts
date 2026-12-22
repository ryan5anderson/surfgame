import { HalfFloatType, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, WebGLRenderTarget, type IUniform, type WebGLRenderer } from 'three';
import { MAX_WAVES } from './waves';

/** Area covered by the foam and depth maps: x in [-256,256], s in [-14, 242]. */
export const MAP = { x0: -256, w: 512, s0: -14, h: 256 };

export const WAVE_TEX_GLSL = /* glsl */ `
uniform highp sampler2D uWaves;
vec4 waveSlice(float x,int slot){
  float f=clamp(x+256.,0.,510.999); int i=int(f); float t=f-float(i);
  return mix(texelFetch(uWaves,ivec2(i,slot),0),texelFetch(uWaves,ivec2(i+1,slot),0),t);
}
`;

/** Foam left on the water: R = fresh and thick, G = old lace. Updated on the GPU every frame. */
export class FoamMap {
  private a: WebGLRenderTarget; private b: WebGLRenderTarget;
  private scene = new Scene(); private cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mat: ShaderMaterial;
  readonly uniform: IUniform;
  constructor(waves: IUniform, noise: IUniform) {
    const mk = () => new WebGLRenderTarget(1024, 512, { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
    this.a = mk(); this.b = mk();
    this.uniform = { value: this.a.texture };
    this.mat = new ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { uPrev: { value: null }, uWaves: waves, uNoise: noise, uDt: { value: 0 }, uTime: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform sampler2D uPrev,uNoise; uniform float uDt,uTime;
        ${WAVE_TEX_GLSL}
        void main(){
          vec2 px=1./vec2(1024.,512.);
          float x=vUv.x*${MAP.w}.+${MAP.x0}., s=vUv.y*${MAP.h}.+(${MAP.s0}.);
          // Old foam wobbles slightly with the surface current so trails look alive.
          vec2 n=texture2D(uNoise,vec2(x,s)*.013+uTime*.004).ra-.5;
          vec4 p=texture2D(uPrev,vUv+n*px*uDt*5.);
          vec4 blur=(texture2D(uPrev,vUv+vec2(px.x,0.))+texture2D(uPrev,vUv-vec2(px.x,0.))+texture2D(uPrev,vUv+vec2(0.,px.y))+texture2D(uPrev,vUv-vec2(0.,px.y)))*.25;
          p=mix(p,blur,min(1.,uDt*.7));
          float fresh=p.r*exp(-uDt*.42), lace=p.g*exp(-uDt*.10);
          lace=max(lace,fresh*.88);
          for(int k=0;k<${MAX_WAVES};k++){
            vec4 w=waveSlice(x,k); if(w.y<.04||w.w<=.55) continue;
            float xi=w.x-s; float H=w.y;
            float bore=smoothstep(.85,1.05,w.w);
            float m=smoothstep(-1.6*H-1.,-.2*H,xi)*(1.-smoothstep(H*.9+.2,H*1.5+.6,xi))*bore;
            fresh=max(fresh,m*clamp(.12+H*1.15,0.,1.));
          }
          gl_FragColor=vec4(fresh,lace,0.,1.);
        }`,
    });
    const q = new Mesh(new PlaneGeometry(2, 2), this.mat); q.frustumCulled = false; this.scene.add(q);
  }
  update(r: WebGLRenderer, dt: number, time: number) {
    const old = r.getRenderTarget();
    this.mat.uniforms.uPrev.value = this.a.texture; this.mat.uniforms.uDt.value = dt; this.mat.uniforms.uTime.value = time;
    r.setRenderTarget(this.b); r.render(this.scene, this.cam); r.setRenderTarget(old);
    [this.a, this.b] = [this.b, this.a];
    this.uniform.value = this.a.texture;
  }
  dispose() { this.a.dispose(); this.b.dispose(); this.mat.dispose(); }
  clear(r: WebGLRenderer) {
    const old = r.getRenderTarget();
    for (const t of [this.a, this.b]) { r.setRenderTarget(t); r.clear(); }
    r.setRenderTarget(old);
  }
}
