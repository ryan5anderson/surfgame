import { BufferAttribute, BufferGeometry, Group, Mesh, ShaderMaterial } from 'three';
import { clamp, lerp, smooth } from '../game/rng';
import { fbm2, noise2, ridges } from './beach-noise';
import { COMMON_GLSL } from './common.glsl';
import type { SharedUniforms } from './uniforms';

// The ridge line of the bay, from the tip of the left headland, round behind the beach, to the tip of the right one: x, z, height, half width.
const SPINE: [number, number, number, number][] = [
  [-240, -248, 6, 26], [-243, -222, 46, 42], [-252, -186, 30, 46], [-268, -138, 44, 62], [-292, -84, 58, 82], [-318, -20, 74, 104], [-344, 60, 88, 124],
  [-356, 150, 118, 150], [-326, 250, 150, 176], [-240, 345, 138, 180], [-120, 412, 176, 210], [10, 440, 128, 200], [120, 428, 150, 200],
  [236, 360, 178, 190], [322, 262, 128, 170], [352, 160, 104, 145], [344, 64, 84, 122], [316, -14, 66, 102], [288, -78, 40, 78], [266, -128, 34, 60], [250, -176, 58, 48], [243, -214, 30, 40], [240, -244, 5, 24],
];

/** Rounds off the very highest ridge crossings, which would stand up as needles. */
const soft = (r: number) => (r < 0.5 ? r : 0.5 + 0.3 * (1 - Math.exp(-(r - 0.5) / 0.3)));

/** Height of the hills round the bay. Below sea level away from them. */
export function landHeight(x: number, z: number): number {
  let best = -1, H = 0, W = 1;
  for (let i = 0; i < SPINE.length - 1; i++) {
    const a = SPINE[i], b = SPINE[i + 1], dx = b[0] - a[0], dz = b[1] - a[1];
    const t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
    const w = lerp(a[3], b[3], t), e = 1 - d / w;
    if (e > best) { best = e; const s = t * t * (3 - 2 * t); H = lerp(a[2], b[2], s); W = w; }
  }
  const e = Math.max(0, best), wx = x + 16 * noise2(x * 0.011, z * 0.011), wz = z + 16 * noise2(x * 0.011 + 40, z * 0.011);
  const k = 62 / W; // smaller hills get finer ridges
  const r = soft(ridges(wx * 0.0125 * Math.sqrt(k) + 2.2, wz * 0.0125 * Math.sqrt(k) - 7, 5));
  const body = Math.pow(e, 1.28);
  return H * body * (0.42 + 0.85 * r) + 2.5 * smooth(0, 0.2, e) * (0.6 + fbm2(x * 0.03, z * 0.03, 3)) - 7 * (1 - smooth(0, 0.16, e));
}

/** One island: a cluster of sculpted peaks. x, z, radius, height, seed, how stretched along x. */
const ISLANDS: [number, number, number, number, number, number][] = [
  [-352, -560, 92, 62, 1, 1.25], [-470, -690, 120, 96, 2, 1.2], [418, -620, 110, 58, 3, 1.5], [590, -800, 150, 120, 4, 1.2],
  [-960, -1500, 200, 150, 5, 1.5], [-745, -2050, 150, 104, 6, 1.5], [-1750, -1500, 330, 260, 7, 1.4], [1010, -1650, 215, 180, 8, 1.4], [800, -2350, 150, 112, 9, 1.6], [1850, -1500, 360, 280, 10, 1.4],
  [-1420, -2700, 260, 210, 11, 1.4], [1560, -2700, 260, 215, 12, 1.5], [-232, -505, 20, 7, 13, 1.8],
];
function islandHeight(x: number, z: number, R: number, H: number, seed: number): number {
  const d = Math.hypot(x, z) / R, o = seed * 13.7;
  let e = 0;
  for (let i = 0; i < 4; i++) { // several summits, the first in the middle and tallest
    const a = seed * 2.4 + i * 2.1, q = i ? 0.34 + 0.12 * Math.sin(seed + i * 3) : 0.06, s = i ? 0.52 : 0.72, k = i ? 0.42 + 0.22 * Math.sin(seed * 5 + i * 7) : 1;
    const dd = (Math.hypot(x / R - Math.cos(a) * q, z / R - Math.sin(a) * q, 0.05) - 0.05) / s;
    e = Math.max(e, k * Math.pow(Math.max(0, 1 - dd), 1.35));
  }
  const f = 1.55 / R, r = soft(ridges(x * f + o + 0.25 * noise2(x * f * 1.7, z * f * 1.7 + o), z * f - o, 5));
  const skirt = 0.075 * (1 - smooth(0.45, 0.86, d + 0.12 * noise2(x / R * 3 + o, z / R * 3)));
  return H * (e * (0.36 + 0.98 * r) + skirt) - H * 0.09 * smooth(0.6, 1, d) - 1;
}

const FRAG = /* glsl */ `
${COMMON_GLSL}
uniform vec3 uMid,uShallow;
varying vec3 vW,vN; varying vec3 vK; // vK: height share, ridge share, distance scale
void main(){
  vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float night=smoothstep(.5,.95,uStars), day=1.-smoothstep(0.,.3,uStars), rise=1.-night-day;
  float sc=vK.z; vec2 p=vW.xz*sc;
  vec4 n1=texture2D(uNoise,p*.006+vW.y*sc*.004),n2=texture2D(uNoise,p*.021+vW.y*sc*.011);
  vec3 N=normalize(vN);
  // Soft relief, taken from three sides so steep faces do not smear.
  vec3 tw=pow(abs(N),vec3(4.)); tw/=tw.x+tw.y+tw.z; vec3 P=vW*sc, bx=vec3(0.),bs=vec3(0.);
  bx+=(texture2D(uNormals,P.zy*.011).xyx-.5)*vec3(0.,1.,1.)*tw.x+(texture2D(uNormals,P.xz*.011).xyy-.5)*vec3(1.,0.,1.)*tw.y+(texture2D(uNormals,P.xy*.011).xyx-.5)*vec3(1.,1.,0.)*tw.z;
  bs+=(texture2D(uNormals,P.zy*.041).xyx-.5)*vec3(0.,1.,1.)*tw.x+(texture2D(uNormals,P.xz*.041).xyy-.5)*vec3(1.,0.,1.)*tw.y+(texture2D(uNormals,P.xy*.041).xyx-.5)*vec3(1.,1.,0.)*tw.z;
  vec3 n=normalize(N+bx*.50+bs*.24/(1.+dist*.004));
  float hk=clamp(vK.x,0.,1.), ridge=vK.y;
  // Colours: saturated dark rock, pale tops, vivid green where it is low and gentle.
  vec3 rockD=night*vec3(.007,.001,.050)+rise*vec3(.055,.008,.17)+day*vec3(.018,.065,.15);
  vec3 rockM=night*vec3(.085,.022,.27)+rise*vec3(.24,.05,.31)+day*vec3(.19,.15,.24);
  vec3 rockL=night*vec3(.52,.36,.92)+rise*vec3(.86,.36,.50)+day*vec3(.66,.50,.44);
  vec3 blush=night*vec3(.42,.07,.26)+rise*vec3(.66,.16,.26)+day*vec3(.42,.27,.30);
  vec3 green=night*vec3(.02,.36,.05)+rise*vec3(.10,.24,.13)+day*vec3(.07,.34,.035);
  vec3 greenD=night*vec3(.0,.045,.05)+rise*vec3(.03,.05,.16)+day*vec3(.0,.055,.085);
  // Stylised key: high from one side, so every ridge splits into a light and a dark half.
  vec3 K=normalize(vec3(uSunDir.x>0.?.62:-.62,.62,.30+.0*uSunDir.z));
  float key=smoothstep(.38,.96,dot(n,K)), back=max(dot(n,normalize(vec3(uSunDir.x,.25,uSunDir.z))),0.);
  float top=smoothstep(.30,.95,hk+(ridge-.5)*.5+(n1.r-.5)*.5);
  vec3 rock=mix(rockD,rockM,clamp(key*.9+n2.r*.25-.10,0.,1.));
  rock=mix(rock,mix(blush,rockL,top),key*key*(.20+.80*top));
  rock+=blush*.22*smoothstep(.45,.75,n1.a)*key*(1.-top);
  float flatK=smoothstep(.62,.93,n.y), g=flatK*(1.-smoothstep(.20,.58,hk+(n1.a-.5)*.7))*smoothstep(.34,.54,n1.r*.5+n2.a*.5);
  g=max(g,(1.-smoothstep(.02,.20,hk+(n2.r-.5)*.14))*smoothstep(.45,.8,n.y)*.8); g=max(g,day*.92*smoothstep(.45,.80,n.y)*(1.-smoothstep(.55,1.05,hk+(n1.r-.5)*.5)));
  vec3 col=mix(rock,mix(greenD,green,clamp(key*.75+(n2.r-.38)*1.3+(n1.a-.5)*.7,0.,1.)),clamp(g,0.,1.));
  // By day the slopes need more than one green: warm tops, blue-green folds, darker stands of trees.
  float trees=smoothstep(.50,.62,texture2D(uNoise,P.xz*.034).r*.55+texture2D(uNoise,P.xz*.11).b*.45)*g*day;
  col=mix(col,vec3(.004,.10,.075)*(.55+.9*key),trees*.72);
  col=mix(col,vec3(.30,.40,.05),g*day*smoothstep(.55,.95,key)*smoothstep(.45,.8,ridge+(n2.a-.5)*.3)*.42);
  col*=mix(1.,.72+.50*key,g*day); col+=g*day*vec3(.0,.05,.045)*(1.-key);
  col*=mix(mix(.55,.36,day),1.12,smoothstep(.15,.75,ridge)); // creases stay dark
  // Coloured edge light.
  float fr=pow(1.-max(dot(n,V),0.),3.);
  col+=(uSkyLow*mix(.55,.28,1.-night)+blush*.25+uSun*.03)*fr*(.25+.75*back)*(.4+.6*hk);
  col+=uSun*mix(1.,.45,1.-night)*back*back*back*(rockL*.09+blush*.07)*smoothstep(.2,.7,ridge)*(.3+.7*top);
  // Wash of the sea round the foot: wet dark band, then moving white water.
  vec2 fn=texture2D(uNoise,vW.xz*.052).rb; float y=vW.y+(n2.r-.5)*1.0+(fn.x-.5)*2.2+(fn.y-.5)*.8; float wash=.5+.5*sin(uTime*.7+n1.r*22.+vW.x*.05);
  float lace=texture2D(uNoise,vW.xz*.045+vec2(uTime*.008,0.)).g;
  col*=mix(.45,1.,smoothstep(.6,3.2,y));
  float foam=(1.-smoothstep(.10,.55+.7*wash,y))*(.62+.38*smoothstep(.2,.5,lace))*(1.-smoothstep(500.,1300.,dist));
  if(vW.z<18.) col=mix(col,uCloudLit*.55+uAmbient*.35,foam*.75);
  col=mix(col,uMid*.45+uShallow*.12,smoothstep(.1,-1.2,vW.y)); // under water it is only a dark shape
  // Glowing mist pools low between the far islands.
  float mist=exp(-max(vW.y,0.)*.055/(.4+dist*.0011))*smoothstep(260.,1500.,dist)*mix(.30,.42,night);
  col=mix(col,mix(uHaze,uCloudLit,.22)*(.62+.2*night),mist);
  gl_FragColor=vec4(applyHaze(col,vW),1.);
}
`;

/** Slope of a height function, so shading is smooth even where the mesh is coarse. */
function slope(f: (x: number, z: number) => number, x: number, z: number, e: number): [number, number, number] {
  const gx = (f(x + e, z) - f(x - e, z)) / (2 * e), gz = (f(x, z + e) - f(x, z - e)) / (2 * e), l = Math.hypot(gx, 1, gz);
  return [-gx / l, 1 / l, -gz / l];
}

function heightMesh(pos: Float32Array, nrm: Float32Array, k: Float32Array, idx: Uint32Array, mat: ShaderMaterial): Mesh {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('k', new BufferAttribute(k, 3)); g.setIndex(new BufferAttribute(idx, 1));
  g.setAttribute('normal', new BufferAttribute(nrm, 3));
  const m = new Mesh(g, mat);
  return m;
}
const quads = (idx: Uint32Array, o: number, base: number, na: number, nb: number) => {
  for (let j = 0; j < nb - 1; j++) for (let i = 0; i < na - 1; i++) { const a = base + j * na + i, b = a + 1, c = a + na, d = c + 1; idx[o++] = a; idx[o++] = c; idx[o++] = b; idx[o++] = b; idx[o++] = c; idx[o++] = d; }
  return o;
};

export function makeLand(shared: SharedUniforms): Group {
  const group = new Group();
  const mat = new ShaderMaterial({
    uniforms: shared.u, fragmentShader: FRAG,
    vertexShader: `attribute vec3 k; varying vec3 vW,vN,vK; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vK=k; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
  });
  // Hills: a strip that follows the ridge line, so detail sits where the bay needs it.
  const NA = 350, NB = 60, pos = new Float32Array(NA * NB * 3), nrm = new Float32Array(NA * NB * 3), k = new Float32Array(NA * NB * 3), idx = new Uint32Array((NA - 1) * (NB - 1) * 6);
  const S = SPINE.length - 1, at = (f: number, c: number) => {
    const i = Math.min(S - 1, Math.floor(f)), t = f - i, p = (n: number) => SPINE[clamp(n, 0, S)][c];
    const a = p(i - 1), b = p(i), d = p(i + 1), e = p(i + 2);
    return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t);
  };
  // Even steps along the curve.
  const len = [0]; const M = 1200;
  for (let i = 1; i <= M; i++) { const a = (S * (i - 1)) / M, b = (S * i) / M; len.push(len[i - 1] + Math.hypot(at(b, 0) - at(a, 0), at(b, 1) - at(a, 1)) / Math.sqrt(at(b, 3))); }
  for (let j = 0, o = 0; j < NB; j++) for (let i = 0; i < NA; i++, o++) {
    const want = (len[M] * (i + 0.0)) / (NA - 1); let lo = 0, hi = M; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= want) lo = m; else hi = m; }
    const f = Math.min(S, (S * (lo + (want - len[lo]) / Math.max(1e-6, len[hi] - len[lo]))) / M), e = 0.02;
    const cx = at(f, 0), cz = at(f, 1), tx = at(Math.min(S, f + e), 0) - at(Math.max(0, f - e), 0), tz = at(Math.min(S, f + e), 1) - at(Math.max(0, f - e), 1), l = Math.hypot(tx, tz) || 1;
    const v = (j / (NB - 1)) * 2 - 1, w = at(f, 3) * 1.12 * (v * (0.72 + 0.28 * Math.abs(v)));
    // Fan out past the ends to close the tips.
    const cap = i < 11 ? (11 - i) / 11 : i > NA - 12 ? (i - NA + 12) / 11 : 0, out = i < 11 ? -1 : 1;
    const x = cx - (tz / l) * w * Math.cos(cap * 1.2) + (tx / l) * out * cap * 26, z = cz + (tx / l) * w * Math.cos(cap * 1.2) + (tz / l) * out * cap * 26;
    const y = landHeight(x, z), H = at(f, 2);
    pos.set([x, y, z], o * 3); nrm.set(slope(landHeight, x, z, 1.6), o * 3); k.set([y / Math.max(30, H), 0.5, 1], o * 3);
  }
  quads(idx, 0, 0, NA, NB);
  creases(pos, k, NA, NB, 9);
  const hills = heightMesh(pos, nrm, k, idx, mat); hills.frustumCulled = false; group.add(hills);

  // Islands.
  const IA = 60, IB = 21, n = ISLANDS.length, ip = new Float32Array(n * IA * IB * 3), inr = new Float32Array(n * IA * IB * 3), ik = new Float32Array(n * IA * IB * 3), ii = new Uint32Array(n * (IA - 1) * (IB - 1) * 6);
  let oi = 0;
  ISLANDS.forEach(([x0, z0, R, H, seed, sx], q) => {
    const base = q * IA * IB, sub = ip.subarray(base * 3, (base + IA * IB) * 3), sk = ik.subarray(base * 3, (base + IA * IB) * 3);
    for (let j = 0; j < IB; j++) for (let i = 0; i < IA; i++) {
      const a = (i / (IA - 1)) * Math.PI * 2, r = R * Math.pow(j / (IB - 1), 0.85), lx = Math.cos(a) * r, lz = Math.sin(a) * r, y = islandHeight(lx, lz, R, H, seed);
      sub.set([x0 + lx * sx, y, z0 + lz], (j * IA + i) * 3); inr.set(slope((u, w) => islandHeight(u / sx, w, R, H, seed), lx * sx, lz, R * 0.02), (base + j * IA + i) * 3); sk.set([y / (H * 0.9), 0.5, 75 / R], (j * IA + i) * 3);
    }
    creases(sub, sk, IA, IB, R * 0.06);
    oi = quads(ii, oi, base, IA, IB);
  });
  const isl = heightMesh(ip, inr, ik, ii, mat); isl.frustumCulled = false; group.add(isl);
  mat.side = 2; // both windings appear along the bent strip
  return group;
}

/** Where is this point against its neighbours: 0 in a crease, 1 on a ridge. */
function creases(pos: Float32Array, k: Float32Array, na: number, nb: number, scale: number) {
  const y = (i: number, j: number) => pos[(clamp(j, 0, nb - 1) * na + clamp(i, 0, na - 1)) * 3 + 1];
  for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) {
    let s = 0; const R = 2;
    for (const [a, b] of [[R, 0], [-R, 0], [0, R], [0, -R], [1, 1], [-1, 1], [1, -1], [-1, -1]]) s += y(i + a, j + b);
    k[(j * na + i) * 3 + 1] = clamp(0.5 + (y(i, j) - s / 8) / scale * 0.8);
  }
}
