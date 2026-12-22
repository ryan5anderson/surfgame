/** GLSL copy of profile.ts. Keep the two in step. */
export const PROFILE_GLSL = /* glsl */ `
float backW(float H,float st){return mix(17.,3.2+2.3*H,st*.85);}
float frontW(float H,float st){return mix(17.,.45+.95*H,st);}
float crestY(float H){return .78*H;}
float troughY(float H,float st){return -.22*H*st;}
float frontLen(float H,float st){return frontW(H,st)*3.4+2.*H;}
float sech2(float x){float c=cosh(clamp(x,-12.,12.));return 1./(c*c);}
float plainY(float xi,float H,float st){
  if(xi<=0.) return crestY(H)*sech2(xi/backW(H,st));
  float f=frontW(H,st); float q=(xi-2.1*f)/(1.3*f+.4);
  return crestY(H)*sech2(xi/f)+troughY(H,st)*exp(-q*q);
}
vec2 cr2(vec2 a,vec2 b,vec2 c,vec2 d,float t){
  return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t);
}
const float LIP_U=.36;
vec2 barrelPt(float u,float H,float st,float bb,float hol){
  float b=clamp(bb,0.,1.); float yc=crestY(H), yt=troughY(H,st);
  float tx=H*(.05+(.6+.75*hol)*pow(b,1.3)); float ty=yc-(yc-yt)*b*b;
  if(u<LIP_U){float q=u/LIP_U; return vec2(tx*q,yc-(yc-ty)*q*q);}
  float L=frontLen(H,st); float th=H*(.13+.05*(1.-b));
  vec2 p[7];
  p[0]=vec2(tx,ty); p[1]=vec2(tx*.62,yc-(yc-ty)*.38-th); p[2]=vec2(tx*.16+.02*H,yc-th*1.5);
  p[3]=vec2(H*(-.02-.13*hol*b),mix(yc,yt,.5)); p[4]=vec2(H*(.26+.1*b),yt+.13*H);
  p[5]=vec2(H*1.15+.3,yt*.95); p[6]=vec2(L,0.);
  float v=(u-LIP_U)/(1.-LIP_U)*6.; int i=int(min(5.,floor(v))); float t=v-float(i);
  return cr2(p[max(0,i-1)],p[i],p[i+1],p[min(6,i+2)],t);
}
vec2 borePt(float u,float H,float st){
  float L=frontLen(H,st); float R=H*1.2+.25;
  if(u<.6){float a=u/.6*1.5707963; return vec2(R*pow(max(sin(a),1e-5),.8),crestY(H)*pow(max(cos(a),0.),.7));}
  return vec2(mix(R,L,(u-.6)/.4),0.);
}
vec2 frontPt(float u,float H,float st,float b,float hol){
  float L=frontLen(H,st); float xi=L*(.35*u+.65*u*u);
  vec2 p=vec2(xi,plainY(xi,H,st));
  float k1=smoothstep(0.,.5,b), k2=smoothstep(.93,1.3,b);
  if(k1>0.) p=mix(p,barrelPt(u,H,st,b,hol),k1);
  if(k2>0.) p=mix(p,borePt(u,H,st),k2);
  return p;
}
`;
