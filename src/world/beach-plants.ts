import { BufferAttribute, BufferGeometry, Color, DoubleSide, InstancedMesh, Matrix4, Quaternion, SphereGeometry, Vector3 } from 'three';
import { clamp, lerp, range, rng, smooth, type Rng } from '../game/rng';
import { Builder, tube } from './beach-build';
import { noise2 } from './beach-noise';
import { litMaterial } from './lit';
import type { SharedUniforms } from './uniforms';

const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
const TONE = 'base*=1.-.45*(1.-smoothstep(0.,.3,uStars));'; // bright daylight would bleach the leaves
const col = (h: number) => new Color(h);

/** One palm frond: a drooping rib with separate leaflets, so the outline is real geometry and not a cut-out picture. */
function frond(r: Rng, az: number, el: number, len: number, pairs: number): BufferGeometry {
  const dir = v(Math.cos(az), 0, Math.sin(az)), side = v(-dir.z, 0, dir.x), pos: number[] = [], nrm: number[] = [], uv: number[] = [];
  const rib: Vector3[] = [], tan: Vector3[] = []; const S = 24;
  let p = v(0, 0, 0), a = el; const droop = range(r, 1.5, 2.1) + el * 0.35;
  for (let i = 0; i <= S; i++) { const t = i / S; rib.push(p.clone()); const d = dir.clone().multiplyScalar(Math.cos(a)).add(v(0, Math.sin(a), 0)); tan.push(d); p = p.clone().addScaledVector(d, len / S); a = el - droop * Math.pow(t, 1.35); }
  const at = (t: number) => { const f = clamp(t) * S, i = Math.min(S - 1, f | 0); return [rib[i].clone().lerp(rib[i + 1], f - i), tan[i].clone().lerp(tan[i + 1], f - i).normalize()] as const; };
  const tri = (a: Vector3, b: Vector3, c: Vector3, n: Vector3, ua: number, ub: number, uc: number, t: number) => { for (const [q, u] of [[a, ua], [b, ub], [c, uc]] as const) { pos.push(q.x, q.y, q.z); nrm.push(n.x, n.y, n.z); uv.push(u, t); } };
  // Rib as a thin folded strip.
  const rs = pairs > 10 ? 4 : 8, rw = pairs > 10 ? 0.045 : 0.09;
  for (let i = 0; i < S; i += rs) {
    const [p0, t0] = [rib[i], tan[i]], p1 = rib[i + rs] ?? rib[S], w0 = rw * (1 - i / S) + 0.006, w1 = rw * (1 - (i + rs) / S) + 0.006, n = side.clone().cross(t0).negate().normalize(); if (n.y < 0) n.negate();
    const a0 = p0.clone().addScaledVector(side, w0), b0 = p0.clone().addScaledVector(side, -w0), a1 = p1.clone().addScaledVector(side, w1), b1 = p1.clone().addScaledVector(side, -w1);
    tri(a0, b0, a1, n, 0, 0, 0, i / S); tri(b0, b1, a1, n, 0, 0, 0, i / S);
  }
  for (let i = 0; i < pairs; i++) for (const sg of [-1, 1]) {
    const t = lerp(0.1, 0.985, (i + (sg > 0 ? 0.25 : 0)) / (pairs - 1)), [b, d] = at(t), up = side.clone().cross(d).normalize(); if (up.y < 0) up.negate();
    const L = len * 0.235 * Math.pow(Math.sin(Math.PI * clamp(0.13 + t * 0.80)), 0.7) * range(r, 0.9, 1.1), w = 0.062 + 0.036 * Math.sin(Math.PI * t);
    const fwd = lerp(0.55, 1.5, t * t), out = side.clone().multiplyScalar(sg).addScaledVector(d, fwd).addScaledVector(up, 0.32 - 0.25 * t).normalize();
    const mid = b.clone().addScaledVector(out, L * 0.5), tip = b.clone().addScaledVector(out, L).add(v(0, -L * 0.36, 0));
    const wd = d.clone().multiplyScalar(w), n = up.clone().addScaledVector(side, sg * -0.45).normalize();
    const b0 = b.clone().sub(wd.clone().multiplyScalar(0.7)), b1 = b.clone().add(wd.clone().multiplyScalar(0.7)), m0 = mid.clone().sub(wd), m1 = mid.clone().add(wd);
    if (pairs <= 10) { tri(b.clone().addScaledVector(d, -w * 2.6), b.clone().addScaledVector(d, w * 2.6), tip, n, 0.15, 0.15, 1, t); continue; }
    tri(b0, b1, m0, n, 0.15, 0.15, 0.55, t); tri(b1, m1, m0, n, 0.15, 0.55, 0.55, t); tri(m0, m1, tip, n.clone().addScaledVector(out, 0.25).normalize(), 0.55, 0.55, 1, t);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nrm), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  return g;
}

/** A whole palm leaning towards -Z (the sea). uv.x holds how much each vertex may flutter, 2+ marks the trunk. */
function palm(seed: number, height: number, lean: number, detail: number): BufferGeometry {
  const r = rng(seed), b = new Builder(), N = detail > 0.5 ? 13 : 6, pts: Vector3[] = [], rad: number[] = [];
  const bend = range(r, 1.5, 2.2), sideways = range(r, -0.5, 0.5);
  for (let i = -1; i <= N; i++) {
    const t = i / N, q = Math.max(0, t);
    pts.push(v(sideways * Math.sin(q * 2.6), t * height * (1 - 0.06 * lean * q), -lean * Math.pow(q, bend) * height * 0.42));
    rad.push((0.115 + 0.11 * Math.exp(-q * 9) + 0.02 * (i % 2 ? 1 : 0) * detail) * (1 - 0.32 * q) * (height / 8.5));
  }
  const dark = col(0x4a3350), pale = col(0xb79a9c);
  b.add(tube(pts, rad, detail > 0.5 ? 7 : 4, false), (p) => dark.clone().lerp(pale, clamp(0.25 + 0.6 * (p.y / height) + 0.18 * Math.sin(p.y * 5.2))));
  const top = pts[pts.length - 1], tipD = top.clone().sub(pts[pts.length - 2]).normalize();
  const n = detail > 0.5 ? 14 : 10, gA = col(0x0d5a4c), gB = col(0x3fbf6a), gC = col(0xc4e07a);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), az = i * 2.39996 + range(r, -0.2, 0.2), el = lerp(1.25, -0.42, Math.pow(t, 0.85)) + range(r, -0.1, 0.1), len = height * range(r, 0.36, 0.45) * (0.8 + 0.2 * Math.sin(t * 3));
    const f = frond(r, az, el, len, detail > 0.5 ? 16 : 7);
    b.add(f, (_p, _n, uv) => gA.clone().lerp(gB, clamp(uv[1] * 0.75 + 0.2 - t * 0.35)).lerp(gC, 0.34 * uv[0] * (1 - t * 0.5)), [top.x - tipD.x * 0.1, top.y, top.z - tipD.z * 0.1]);
  }
  if (detail > 0.5) for (let i = 0; i < 4; i++) { const a = i * 1.6; b.add(new SphereGeometry(0.16, 7, 5), col(0x6a4a3a), [top.x + Math.cos(a) * 0.2, top.y - 0.2 - (i % 2) * 0.1, top.z + Math.sin(a) * 0.2]); }
  const g = b.build();
  g.computeBoundingSphere();
  return g;
}

/** Bends a plant with the wind. Uses local height, so roots stay put. */
const swayGLSL = (h: number, amount: number, flutter: number) => /* glsl */ `
  { float ph=0.; vec3 wd=vec3(1.,0.,.25);
  #ifdef USE_INSTANCING
    ph=instanceMatrix[3].x*.11+instanceMatrix[3].z*.07; wd=normalize(wd*mat3(instanceMatrix));
  #endif
  float k=max(transformed.y,0.)/${h.toFixed(1)}; k*=k;
  float sw=sin(uTime*.8+ph)*.6+sin(uTime*1.37+ph*2.3)*.4+.35;
  transformed+=wd*sw*k*${amount.toFixed(3)};
  transformed.y+=${flutter.toFixed(3)}*uv.x*uv.y*sin(uTime*2.6+ph*5.+transformed.x*1.7+transformed.z*1.3); }`;

export interface PalmSpot { x: number; z: number; yaw: number; size: number }
type Ground = (x: number, z: number) => number;

export function makePalms(shared: SharedUniforms, near: PalmSpot[], far: PalmSpot[], ground: Ground, farGround: Ground): { near: InstancedMesh[]; far: InstancedMesh[]; shade: BufferGeometry[] } {
  const mat = litMaterial(shared, {
    vertexColors: true, gloss: 0.22, rim: 0.55, wrap: 0.7, surface: TONE, doubleSide: true, vertex: swayGLSL(8.5, 0.34, 0.07),
    // Light shining through the leaves from behind.
    after: `float thru=pow(max(dot(-V,normalize(vec3(uSunDir.x,.2,uSunDir.z))),0.),2.); col+=base*(uSun*.30+uSkyLow*.25)*thru*step(.02,base.g-base.r); float dk=(1.-smoothstep(0.,.3,uStars))*step(.02,base.g-base.r); col*=mix(vec3(1.),vec3(.42,.74,.28),dk); float rk=smoothstep(.05,.3,uStars)*(1.-smoothstep(.45,.8,uStars))*step(.02,base.g-base.r); col*=mix(vec3(1.),vec3(.58,.98,.92),rk);`,
  });
  mat.side = DoubleSide;
  const put = (spots: PalmSpot[], kinds: BufferGeometry[], gr: Ground) => kinds.map((g, k) => {
    const mine = spots.filter((_, i) => i % kinds.length === k), m = new InstancedMesh(g, mat, mine.length), q = new Quaternion(), up = v(0, 1, 0);
    mine.forEach((s, i) => m.setMatrixAt(i, new Matrix4().compose(v(s.x, gr(s.x, s.z) - 0.05, s.z), q.setFromAxisAngle(up, s.yaw), v(s.size, s.size, s.size))));
    m.instanceMatrix.needsUpdate = true; m.frustumCulled = false;
    return m;
  });
  const kinds: [number, number, number][] = [[5, 9.2, 0.95], [17, 7.6, 0.6], [29, 10.4, 1.25]];
  return {
    near: put(near, kinds.map((k) => palm(...k, 1)), ground), shade: kinds.map((k) => palm(...k, 0.3)),
    far: put(far, [palm(41, 9, 0.7, 0.3), palm(53, 8, 1.1, 0.3)], farGround),
  };
}

/** Dune grass in tufts. `keep` says how likely a tuft is at a spot, 0..1. */
export function makeGrass(shared: SharedUniforms, count: number, ground: Ground, keep: (x: number, z: number) => number): InstancedMesh {
  const r = rng(77), pos: number[] = [], nrm: number[] = [], uv: number[] = [], c: number[] = [], root = col(0x0c3a50), tip = col(0xa8d890);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.39996 + range(r, -0.3, 0.3), out = range(r, 0.12, 0.62), h = range(r, 0.55, 1.05), w = 0.034, d = v(Math.cos(a), 0, Math.sin(a)), s = v(-d.z, 0, d.x), b = d.clone().multiplyScalar(range(r, 0.0, 0.1));
    const P = (t: number) => b.clone().addScaledVector(d, out * t * t).add(v(0, h * (t - 0.22 * t * t * t * (1 + out)), 0));
    const ts = [0, 0.55, 1], n = d.clone().multiplyScalar(0.5).add(v(0, 0.85, 0)).normalize();
    for (let k = 0; k < 2; k++) {
      const w0 = w * (1 - ts[k] * 0.55), w1 = k === 1 ? 0 : w * (1 - ts[k + 1] * 0.7), p0 = P(ts[k]), p1 = P(ts[k + 1]);
      const q = [p0.clone().addScaledVector(s, -w0), p0.clone().addScaledVector(s, w0), p1.clone().addScaledVector(s, -w1), p1.clone().addScaledVector(s, w1)];
      for (const j of k === 1 ? [0, 1, 2] : [0, 1, 2, 1, 3, 2]) { const t = j < 2 ? ts[k] : ts[k + 1], cc = root.clone().lerp(tip, t); pos.push(q[j].x, q[j].y - 0.04, q[j].z); nrm.push(n.x, n.y, n.z); uv.push(t, 1); c.push(cc.r, cc.g, cc.b); }
    }
  }
  const g = new BufferGeometry(), A = (n: string, a: number[], k: number) => g.setAttribute(n, new BufferAttribute(new Float32Array(a), k));
  A('position', pos, 3); A('normal', nrm, 3); A('uv', uv, 2); A('color', c, 3);
  const mat = litMaterial(shared, { vertexColors: true, gloss: 0.12, rim: 0.35, wrap: 0.8, surface: TONE, doubleSide: true, vertex: swayGLSL(1, 0.12, 0.0), after: `float thru=pow(max(dot(-V,normalize(vec3(uSunDir.x,.1,uSunDir.z))),0.),2.); col+=base*(uSun*.35+uSkyLow*.2)*thru; col*=mix(vec3(1.),vec3(.80,1.,.50),1.-smoothstep(0.,.3,uStars));` });
  const m = new InstancedMesh(g, mat, count), q = new Quaternion(), up = v(0, 1, 0); let n = 0;
  // Grown in thick patches with bare sand between, tallest in the middle of each.
  for (let t = 0; t < 9000 && n < count; t++) {
    const cx = range(r, -225, 225), cz = range(r, 28, 104), R = range(r, 1.1, 3.6), many = Math.round(R * R * range(r, 1.6, 2.4)) + 2;
    if (r() > keep(cx, cz) * smooth(-0.25, 0.25, noise2(cx * 0.045, cz * 0.06))) continue;
    for (let i = 0; i < many && n < count; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()), x = cx + Math.cos(a) * d * R * 1.4, z = cz + Math.sin(a) * d * R, s = range(r, 0.8, 1.25) * (1.35 - 0.6 * d);
      if (keep(x, z) <= 0) continue;
      m.setMatrixAt(n++, new Matrix4().compose(v(x, ground(x, z), z), q.setFromAxisAngle(up, r() * 6.28), v(s * 1.15, s, s * 1.15)));
    }
  }
  m.count = n; m.instanceMatrix.needsUpdate = true; m.frustumCulled = false;
  return m;
}
