import { HalfFloatType, Vector2, Vector3, WebGLRenderTarget, type Camera, type Scene, type WebGLRenderer } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { TexturePass } from 'three/addons/postprocessing/TexturePass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Palette } from './palettes';

const GRADE = {
  uniforms: {
    tDiffuse: { value: null }, uExposure: { value: 1 }, uSat: { value: 1 }, uShadow: { value: new Vector3() }, uTime: { value: 0 },
    uBlur: { value: 0 }, uTunnel: { value: 0 }, uFade: { value: 0 }, uWobble: { value: 0 }, uFocus: { value: 0 }, uRes: { value: new Vector2(1, 1) },
  },
  vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uExposure,uSat,uTime,uBlur,uTunnel,uFade,uWobble,uFocus; uniform vec3 uShadow; uniform vec2 uRes;
    void main(){
      vec2 uv=vUv;
      uv+=uWobble*.012*vec2(sin(uv.y*7.+uTime*1.7),cos(uv.x*6.+uTime*1.3));
      vec3 c=texture2D(tDiffuse,uv).rgb;
      if(uBlur>.001){
        vec3 s=c; float w=1.; vec2 a=vec2(uRes.y/uRes.x,1.)*uBlur*.022;
        for(int i=0;i<16;i++){float t=float(i)*2.39996; float r=sqrt((float(i)+.5)/16.); s+=texture2D(tDiffuse,uv+vec2(cos(t),sin(t))*r*a).rgb; w+=1.;}
        // Seeing double when dazed.
        c=mix(s/w,texture2D(tDiffuse,uv+vec2(.018*uBlur*sin(uTime*.9),.006*uBlur)).rgb,.28*min(1.,uBlur));
      }
      c*=uExposure;
      // Filmic shoulder that keeps bright colours saturated instead of washing to white.
      float m=max(c.r,max(c.g,c.b)); float t=m/(1.+max(0.,m-.72)*.62); c*=t/max(m,1e-4); c=mix(c,vec3(m>1.?1.:0.),smoothstep(1.4,6.,m)*.6);
      float l=dot(c,vec3(.25,.6,.15)); c=max(vec3(0.),mix(vec3(l),c,uSat));
      c+=uShadow*.05*(1.-smoothstep(0.,.22,l));
      vec2 q=vUv-.5; float v=dot(q,q);
      c*=1.-v*.55;
      c*=1.-.24*uFocus; c=mix(c,c*vec3(.55,.7,1.1),uFocus*smoothstep(.05,.42,v));
      float tun=smoothstep(.75-uTunnel*.62,.95-uTunnel*.55,length(q*vec2(1.15,1.))*1.5); c*=1.-tun*min(1.,uTunnel*1.4);
      c*=1.-uFade;
      c=pow(clamp(c,0.,1.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
      gl_FragColor=vec4(c,1.);
    }`,
};

export class Post {
  readonly composer: EffectComposer;
  /** The scene is drawn and edge-smoothed once, here. Everything after works on plain images: resolving at every stage cost 20 ms a frame. */
  readonly target: WebGLRenderTarget; readonly bloom: UnrealBloomPass; readonly grade: ShaderPass;
  constructor(private r: WebGLRenderer, private scene: Scene, private cam: Camera, samples = 4) {
    const s = r.getDrawingBufferSize(new Vector2());
    this.target = new WebGLRenderTarget(s.x, s.y, { type: HalfFloatType, samples, stencilBuffer: true, resolveDepthBuffer: false, resolveStencilBuffer: false });
    this.composer = new EffectComposer(r, new WebGLRenderTarget(s.x, s.y, { type: HalfFloatType, depthBuffer: false }));
    this.bloom = new UnrealBloomPass(new Vector2(s.x / 2, s.y / 2), 0.5, 0.62, 0.78);
    this.grade = new ShaderPass(GRADE);
    this.composer.addPass(new TexturePass(this.target.texture)); this.composer.addPass(this.bloom); this.composer.addPass(this.grade);
  }
  setPalette(p: Palette) {
    this.bloom.strength = p.bloom; const u = this.grade.uniforms;
    u.uExposure.value = p.exposure; u.uSat.value = p.saturation; u.uShadow.value.set(p.shadowTint.r, p.shadowTint.g, p.shadowTint.b);
  }
  setSize(w: number, h: number, dpr: number) {
    this.composer.setPixelRatio(dpr); this.composer.setSize(w, h); this.target.setSize(Math.round(w * dpr), Math.round(h * dpr)); this.grade.uniforms.uRes.value.set(w * dpr, h * dpr);
  }
  draw(time: number) { this.grade.uniforms.uTime.value = time; this.r.setRenderTarget(this.target); this.r.clear(); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); this.composer.render(); }
}
