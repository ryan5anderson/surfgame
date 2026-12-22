import { BackSide, Mesh, ShaderMaterial, SphereGeometry } from 'three';
import { COMMON_GLSL } from './common.glsl';
import type { SharedUniforms } from './uniforms';

export function makeSky(shared: SharedUniforms): Mesh {
  const mat = new ShaderMaterial({
    uniforms: shared.u, side: BackSide, depthWrite: false, depthTest: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main(){ vDir=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir; uniform vec3 uDeep;
      ${COMMON_GLSL}
      // A few hand-placed big soft stars, then a thin scatter of small ones.
      float flare(vec3 d,vec3 c,float s){
        vec3 r=normalize(cross(c,vec3(0.,1.,0.))),u=cross(r,c);
        if(dot(d,c)<0.) return 0.;
        vec2 p=vec2(dot(d,r),dot(d,u))/s; vec2 a=abs(p);
        float l=length(p);
        return exp(-l*l*14.)*2.4+.10/(1.+l*l*22.)*smoothstep(3.,0.,l)+.55*(exp(-a.x*15.)*exp(-a.y*2.6)+exp(-a.y*15.)*exp(-a.x*2.6));
      }
      vec3 starDir(float az,float el){return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));}
      void main(){
        vec3 d=normalize(vDir);
        vec3 c=skyBase(d);
        // Low cloud bank, lit from the light's side.
        float az=atan(d.x,-d.z);
        float el=d.y;
        if(el>-.02&&el<.3){
          vec2 q=vec2(az/6.2831853,el*5.5); // whole repeats around the sky, so clouds have no seam behind you
          float n=textureLod(uNoise,q*vec2(5.,.42)+vec2(uTime*.0006,0.),0.).a*.62+textureLod(uNoise,q*vec2(17.,1.3)+vec2(uTime*.001,.3),0.).r*.38;
          float cover=smoothstep(.5,.72,n+.09-abs(el-.045)*2.6);
          float lit=smoothstep(.0,.16,n-textureLod(uNoise,(q+vec2(.0025*sign(uSunDir.x),.12))*vec2(5.,.42),0.).a*.8);
          float toSun=pow(max(dot(d,uSunDir),0.),3.);
          vec3 cc=mix(uCloud,uCloudLit,clamp(lit*.55+toSun*.55,0.,1.));
          c=mix(c,cc,cover*.62*smoothstep(-.005,.03,el));
        }
        if(uStars>0.){
          float s=0.;
          s+=flare(d,starDir(-.42,.40),.030);
          s+=flare(d,starDir(.30,.33),.030)*.9;
          s+=flare(d,starDir(-.13,.17),.026)*.9;
          s+=flare(d,starDir(.04,.47),.013)*.6;
          s+=flare(d,starDir(-1.05,.24),.024)*.8;
          s+=flare(d,starDir(1.0,.52),.028)*.8;
          s+=flare(d,starDir(1.9,.3),.03)*.8;
          s+=flare(d,starDir(-2.1,.45),.03)*.8;
          s+=flare(d,starDir(3.0,.35),.03)*.8;
          float row=floor(el*15.); float ce=max(.2,cos((row+.5)/15.)); vec2 g=vec2(az*15.*ce,el*15.); vec2 id=vec2(floor(g.x),row); vec3 r=hash32(id);
          float tiny=step(.72,r.z)*exp(-dot(g-id-.2-.6*r.xy,g-id-.2-.6*r.xy)*mix(1500.,600.,r.x*r.x))*(.25+.75*r.x)*(.6+.4*sin(uTime*1.3+r.y*40.));
          c+=vec3(.86,.92,1.)*(s+tiny*.8*smoothstep(.06,.25,el))*uStars;
        }
        float sd=dot(d,uSunDir);
        float disc=smoothstep(1.-uSunSize,1.-uSunSize*.72,sd);
        c+=uSun*disc*1.5+uSun*exp((sd-1.)/uSunSize*.22)*.28;
        if(uStars>.9) c+=vec3(.8,.88,1.)*flare(d,uSunDir,.075)*.55;
        c=mix(c,uDeep*.9,smoothstep(-.03,-.09,d.y)); // below the horizon there is only deep water
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const m = new Mesh(new SphereGeometry(1, 48, 32), mat);
  m.frustumCulled = false; m.renderOrder = -100;
  return m;
}
