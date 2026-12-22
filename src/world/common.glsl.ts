/** Shader pieces shared by sky, water, sand and figures. Uniform values come from world/uniforms.ts. */
export const COMMON_GLSL = /* glsl */ `
uniform float uTime;
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uBand,uHalo,uSun,uSunDir,uAmbient,uHaze,uShadow,uCloud,uCloudLit;
uniform float uBandW,uSunSize,uStars,uHazeDist,uSparkle;
uniform vec2 uRes;
uniform sampler2D uNoise,uNormals,uPuffs;

float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
vec3 hash32(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}

/** Smooth sky without stars or clouds: cheap enough for reflections. */
vec3 skyBase(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uSkyLow,uSkyMid,smoothstep(0.,.16,h));
  c=mix(c,uSkyTop,smoothstep(.1,.62,h));
  float sd=max(dot(d,uSunDir),0.);
  c+=uHalo*(pow(sd,9.)*.30+pow(sd,90.)*.7);
  float az=.6+.4*max(0.,dot(normalize(d.xz+1e-5),normalize(uSunDir.xz)));
  float bd=abs(d.y-uBandW*.5)/uBandW;
  c=mix(c,uBand,clamp(exp(-bd*bd*1.1)*(.25+.75*az),0.,.92)); c+=uBand*exp(-bd*.32)*.13*az;
  return c;
}
vec3 applyHaze(vec3 col,vec3 world){
  float dist=length(world-cameraPosition);
  vec3 d=(world-cameraPosition)/max(dist,1e-3);
  float f=1.-exp(-pow(dist/uHazeDist,1.35));
  vec3 hz=mix(uHaze,skyBase(vec3(d.x,.012,d.z)),.35);
  return mix(col,hz,f);
}

`;

/** Fragment shaders only (uses derivatives). */
export const GLINTS_GLSL = /* glsl */ `
/**
 * Star-shaped glints on a surface, constant size on screen (the reel's sparkling snow).
 * p: surface position in metres, density: cells per metre, sizePx: radius of an average glint in pixels.
 */
vec3 glints(vec2 p,float density,float sizePx,vec3 view,float amount){
  vec2 g=p*density;
  mat2 J=mat2(dFdx(p),dFdy(p));
  float det=J[0][0]*J[1][1]-J[1][0]*J[0][1];
  if(abs(det)<1e-9) return vec3(0.);
  mat2 inv=mat2(J[1][1],-J[0][1],-J[1][0],J[0][0])/det;
  // Cells must stay bigger than a glint on screen, otherwise fade this layer out.
  float cellPx=1./(density*max(length(J[0]),length(J[1])));
  float vis=smoothstep(sizePx*.8,sizePx*2.6,cellPx);
  if(vis<=0.) return vec3(0.);
  vec2 id=floor(g); vec3 sum=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 c=id+vec2(i,j); vec3 r=hash32(c+density*17.);
    if(r.z>amount) continue;
    vec3 r2=hash32(c.yx+7.7+density);
    vec2 px=inv*((c+.15+.7*r.xy-g)/density);
    float big=pow(r2.x,9.);
    float s=sizePx*(.35+.4*r2.y+1.9*big);
    float tw=.5+.5*sin(6.283*(r2.z*9.+dot(view,r2*2.-1.)*7.)+uTime*(.6+r2.y*1.6));
    tw=pow(tw,5.);
    float q=length(px)/s;
    float core=exp(-q*q*5.);
    vec2 a=abs(px)/s;
    float star=exp(-a.x*7.)*exp(-a.y*1.5)+exp(-a.y*7.)*exp(-a.x*1.5);
    vec3 tint=r2.y<.45?vec3(1.):r2.y<.63?vec3(1.,.55,.85):r2.y<.8?vec3(1.,.86,.5):r2.y<.92?vec3(.55,1.,.86):vec3(.72,.62,1.);
    sum+=tint*(core*1.5+star*(.35+1.1*big))*tw;
  }
  return sum*vis;
}
`;
