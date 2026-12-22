import { Color, DoubleSide, FrontSide, ShaderMaterial, Texture, Vector2, Vector3, type IUniform } from 'three';
import { COMMON_GLSL } from './common.glsl';
import type { SharedUniforms } from './uniforms';

export interface LitOptions {
  color?: Color | number;
  vertexColors?: boolean;
  gloss?: number; // 0 matte .. 1 wet and shiny
  rim?: number; // strength of the coloured edge light
  wrap?: number; // how far light bends round forms, 0..1
  doubleSide?: boolean;
  /** Extra GLSL run before lighting. May change: vec3 base, vec3 N, float gloss. Has vW (world pos), vL (local pos), vUv2. */
  surface?: string;
  /** Extra GLSL run after lighting. May change: vec3 col. */
  after?: string;
  /** Extra GLSL in the vertex shader, after skinning. May change: vec3 transformed, vec3 objectNormal. */
  vertex?: string;
  uniforms?: Record<string, IUniform>;
}

const glslType = (v: unknown) => (typeof v === 'number' ? 'float' : v instanceof Color || v instanceof Vector3 ? 'vec3' : v instanceof Vector2 ? 'vec2' : v instanceof Texture ? 'sampler2D' : 'vec4');

/** The one material for solid things (people, boards, trees, rocks): soft wrapped light, saturated shadow, bright rim. Supports skinning, instancing and vertex colours. */
export function litMaterial(shared: SharedUniforms, o: LitOptions = {}): ShaderMaterial {
  // Extra uniforms are declared for you in both shaders.
  const decl = Object.entries(o.uniforms ?? {}).map(([k, u]) => `uniform ${glslType(u.value)} ${k};`).join(' ');
  return new ShaderMaterial({
    side: o.doubleSide ? DoubleSide : FrontSide,
    vertexColors: !!o.vertexColors,
    uniforms: {
      ...shared.u, uBase: { value: new Color(o.color ?? 0xffffff) }, uGloss: { value: o.gloss ?? 0.25 },
      uRim: { value: o.rim ?? 0.6 }, uWrap: { value: o.wrap ?? 0.45 }, uWet: { value: 0 }, ...o.uniforms,
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <color_pars_vertex>
      #include <skinning_pars_vertex>
      varying vec3 vW,vN,vL; varying vec2 vUv2; uniform float uTime; ${decl}
      void main(){
        vUv2=uv; vL=position;
        #include <color_vertex>
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        ${o.vertex ?? ''}
        vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
        #ifdef USE_INSTANCING
          wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
        #endif
        wp=modelMatrix*wp; vW=wp.xyz; vN=normalize(mat3(modelMatrix)*wn);
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <color_pars_fragment>
      varying vec3 vW,vN,vL; varying vec2 vUv2;
      ${COMMON_GLSL}
      uniform vec3 uBase; uniform float uGloss,uRim,uWrap,uWet; ${decl}
      void main(){
        vec3 base=uBase;
        #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)||defined(USE_INSTANCING_COLOR)
          base*=vColor.rgb;
        #endif
        vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
        vec3 V=normalize(cameraPosition-vW); float gloss=max(uGloss,uWet*.85);
        ${o.surface ?? ''}
        float nl=dot(N,uSunDir);
        float dif=clamp((nl+uWrap)/(1.+uWrap),0.,1.); dif*=dif*(3.-2.*dif)*.5+.5;
        vec3 sky=mix(uAmbient*.42+uShadow*.5,uAmbient*.85+uSkyLow*.22,N.y*.5+.5);
        // Key light from behind the camera's shoulder keeps the back view readable at night.
        float fill=clamp(dot(N,normalize(V+vec3(.25,.9,0.)))*.6+.4,0.,1.);
        vec3 col=base*(sky*.62+uSun*dif*.36+fill*fill*.62);
        float fr=pow(1.-max(dot(N,V),0.),3.);
        col+=(uSkyLow*.8+uSun*.35)*fr*uRim*(.35+.65*smoothstep(-.3,.6,nl+N.y*.5));
        vec3 R=reflect(-V,N);
        col+=(skyBase(R)*(.05+.95*fr)*.55+uSun*pow(max(dot(R,uSunDir),0.),mix(12.,120.,gloss))*1.2+vec3(1.)*pow(max(dot(R,normalize(vec3(-.35,.8,.5))),0.),40.)*.25)*gloss;
        ${o.after ?? ''}
        gl_FragColor=vec4(applyHaze(col,vW),1.);
      }`,
  });
}

/**
 * Hard-edged cast shadow: the same mesh squashed onto the ground along the light. Use on a copy of the mesh
 * (sharing geometry and skeleton). Ground is a plane through uGround with slope uSlope (dy/dz).
 */
export function shadowMaterial(shared: SharedUniforms): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    stencilWrite: true, stencilRef: 1, stencilFunc: 517 /* NotEqual */, stencilZPass: 7681 /* Replace */,
    uniforms: { uSunDir: shared.u.uSunDir, uShadow: shared.u.uShadow, uGround: { value: 0 }, uSlope: { value: 0.055 }, uZ0: { value: 0 }, uAlpha: { value: 0.62 } },
    vertexShader: /* glsl */ `
      #include <common>
      #include <skinning_pars_vertex>
      uniform vec3 uSunDir; uniform float uGround,uSlope,uZ0; varying float vD;
      void main(){
        #include <skinbase_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 wp=modelMatrix*vec4(transformed,1.);
        vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.34),uSunDir.z));
        float h=wp.y-(uGround+(wp.z-uZ0)*uSlope); float t=max(h,0.)/(L.y-L.z*uSlope);
        wp.xyz-=L*t; wp.y+=.012; vD=max(h,0.);
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,
    fragmentShader: `uniform vec3 uShadow; uniform float uAlpha; varying float vD; void main(){ gl_FragColor=vec4(uShadow*.35,uAlpha*(1.-smoothstep(.6,2.6,vD)*.55)); }`,
  });
}
