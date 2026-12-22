import { Bone, BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, DataTexture, FloatType, Group, Matrix4, Mesh, Object3D, RGBAFormat, Skeleton, SkinnedMesh, Vector3, Vector4, type ShaderMaterial } from 'three';
import { litMaterial, shadowMaterial } from '../world/lit';
import type { SharedUniforms } from '../world/uniforms';
import { makeBoard, type BoardId } from './boards';
import { BONE_COUNT, Poser, RIG, SIDE_BONES, B, type BoardShape } from './poses';
import type { Figure, FigureStyle } from './types';

/*
 * The figure is a handful of signed-distance forms (jacket, shorts, legs, hands, head, hat), each turned into a
 * smooth mesh once per body shape and skinned to one flat skeleton. "Bind space" is the figure standing with its
 * arms 45 degrees out, +Z forward, +X its left. All the pattern work in the shader is drawn in bind space, so it
 * sticks to the cloth.
 */

export const PLAYER_STYLE: FigureStyle = {
  top: 0xff4a0a, topTrim: 0xffa01e, shorts: 0x0b1050, skin: 0xc9793f, hair: 0x3a1c12, hat: 0x1f4cf0,
  sleeves: 'long', build: 0.25, seed: 7,
};

type Field = (x: number, y: number, z: number) => number;
type Weigh = (x: number, y: number, z: number, w: Float32Array) => void;

const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const sstep = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smin = (a: number, b: number, k: number) => { const h = k - Math.abs(a - b); return h > 0 ? Math.min(a, b) - (h * h) / (4 * k) : Math.min(a, b); };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
/** Ellipsoid distance (good near the surface). */
const ell = (x: number, y: number, z: number, a: number, b: number, c: number) => {
  const u = x / a, v = y / b, w = z / c, k0 = Math.sqrt(u * u + v * v + w * w), p = u / a, q = v / b, r = w / c;
  return k0 < 1e-5 ? -Math.min(a, b, c) : (k0 * (k0 - 1)) / Math.sqrt(p * p + q * q + r * r);
};
/** Rounded cone between two points. */
const cone = (x: number, y: number, z: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r0: number, r1: number) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, px = x - ax, py = y - ay, pz = z - az;
  const t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  const ex = px - dx * t, ey = py - dy * t, ez = pz - dz * t;
  return Math.sqrt(ex * ex + ey * ey + ez * ez) - (r0 + (r1 - r0) * t);
};
/** Smooth curve through [x, y] points, baked to a table for speed. */
function curve(pts: [number, number][]) {
  const n = 160, x0 = pts[0][0], x1 = pts[pts.length - 1][0], tab = new Float32Array(n + 2);
  for (let i = 0; i <= n + 1; i++) {
    const x = x0 + ((x1 - x0) * i) / n; let k = 0;
    while (k < pts.length - 2 && x > pts[k + 1][0]) k++;
    const p = (j: number) => pts[clamp(j, 0, pts.length - 1)], a = p(k), b = p(k + 1), h = b[0] - a[0], t = clamp((x - a[0]) / h);
    const m0 = k > 0 ? ((b[1] - p(k - 1)[1]) / (b[0] - p(k - 1)[0])) * h : b[1] - a[1], m1 = k < pts.length - 2 ? ((p(k + 2)[1] - a[1]) / (p(k + 2)[0] - a[0])) * h : b[1] - a[1];
    const t2 = t * t, t3 = t2 * t;
    tab[i] = (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * m1;
  }
  const s = n / (x1 - x0);
  return (x: number) => { const f = clamp((x - x0) * s, 0, n), i = f | 0; return tab[i] + (tab[i + 1] - tab[i]) * (f - i); };
}
/** Inflated cloth between seams: 0 in the crease, 1 on the crown. */
const puff = (phase: number) => { const f = phase - Math.floor(phase), s = 4 * f * (1 - f); return Math.sqrt(s) * 0.75 + s * 0.25; };

// ---------------------------------------------------------------- meshing

interface Part { pos: number[]; nor: number[]; col: number[]; uv: number[]; si: number[]; sw: number[]; idx: number[] }
const newPart = (): Part => ({ pos: [], nor: [], col: [], uv: [], si: [], sw: [], idx: [] });
let grid = new Float32Array(0), cellV = new Int32Array(0);

interface MeshJob {
  f: Field; lo: number[]; hi: number[]; h: number;
  weigh: Weigh; region: number;
  /** Extra per-vertex data: [seam phase, spare, cloth looseness]. */
  data?: (x: number, y: number, z: number, out: number[]) => void;
  ao?: number; // distance over which creases darken
  occl?: (x: number, y: number, z: number) => number;
  map?: (p: number[], isNormal: boolean) => void; // local grid space to bind space
  mirror?: boolean;
  /** Another layer that covers this one: triangles well inside it are dropped. */
  cover?: Field;
  slack?: number;
  /** Side of the box where the mesh is left open: +-1 x, +-2 y, +-3 z. */
  clip?: number;
}

/** Surface nets over a sparse grid, then every vertex is pulled exactly onto the surface. */
function polygonise(out: Part, j: MeshJob) {
  // Two spare cells all round, except where a part is cut on purpose so that it meets its neighbour (`clip`).
  const { f, h } = j, pad = (v: number, i: number, s: number) => v + (j.clip === i * s ? 0 : s * h * 2), lo = j.lo.map((v, i) => pad(v, i + 1, -1)), hi = j.hi.map((v, i) => pad(v, i + 1, 1)), nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const N = nx * ny * nz, sy = nx, sz = nx * ny;
  if (grid.length < N) { grid = new Float32Array(N); cellV = new Int32Array(N); }
  grid.fill(9, 0, N); cellV.fill(-1, 0, N);
  const BS = 4, reach = BS * h * 0.87 + h + (j.slack ?? 0.012), blocks: number[] = [];
  for (let k = 0; k < nz - 1; k += BS) for (let q = 0; q < ny - 1; q += BS) for (let i = 0; i < nx - 1; i += BS) {
    const x = lo[0] + (i + BS / 2) * h, y = lo[1] + (q + BS / 2) * h, z = lo[2] + (k + BS / 2) * h;
    if (Math.abs(f(x, y, z)) > reach) continue;
    blocks.push(i, q, k);
    const i1 = Math.min(nx - 1, i + BS), q1 = Math.min(ny - 1, q + BS), k1 = Math.min(nz - 1, k + BS);
    for (let c = k; c <= k1; c++) for (let b = q; b <= q1; b++) for (let a = i; a <= i1; a++) {
      const id = a + b * sy + c * sz;
      if (grid[id] === 9) grid[id] = f(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h);
    }
  }
  const C = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], v = new Float64Array(8), verts: number[] = [], hidden: number[] = [], base = out.pos.length / 3;
  const E = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7];
  const e = h * 0.35, W = new Float32Array(BONE_COUNT), dat = [0, 0, 0], p = [0, 0, 0];
  for (let bi = 0; bi < blocks.length; bi += 3) {
    const i0 = blocks[bi], q0 = blocks[bi + 1], k0 = blocks[bi + 2];
    for (let c = k0; c < Math.min(nz - 1, k0 + BS); c++) for (let b = q0; b < Math.min(ny - 1, q0 + BS); b++) for (let a = i0; a < Math.min(nx - 1, i0 + BS); a++) {
      const id = a + b * sy + c * sz; let m = 0;
      for (let q = 0; q < 8; q++) { v[q] = grid[id + C[q]]; if (v[q] < 0) m |= 1 << q; }
      if (m === 0 || m === 255) continue;
      let sx = 0, sY = 0, sZ = 0, n = 0;
      for (let q = 0; q < 24; q += 2) {
        const A = E[q], Bq = E[q + 1]; if ((v[A] < 0) === (v[Bq] < 0)) continue;
        const t = v[A] / (v[A] - v[Bq]);
        sx += (A & 1) + ((Bq & 1) - (A & 1)) * t; sY += ((A >> 1) & 1) + (((Bq >> 1) & 1) - ((A >> 1) & 1)) * t; sZ += (A >> 2) + ((Bq >> 2) - (A >> 2)) * t; n++;
      }
      let x = lo[0] + (a + sx / n) * h, y = lo[1] + (b + sY / n) * h, z = lo[2] + (c + sZ / n) * h, gx = 0, gy = 0, gz = 0;
      for (let it = 0; it < 2; it++) {
        const s1 = f(x + e, y - e, z - e), s2 = f(x - e, y - e, z + e), s3 = f(x - e, y + e, z - e), s4 = f(x + e, y + e, z + e);
        gx = s1 - s2 - s3 + s4; gy = -s1 - s2 + s3 + s4; gz = -s1 + s2 - s3 + s4;
        const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= l; gy /= l; gz /= l;
        if (it === 0) { const d = clamp((s1 + s2 + s3 + s4) / 4 / Math.max(0.6, l / (4 * e)), -h * 0.6, h * 0.6); x -= gx * d; y -= gy * d; z -= gz * d; }
      }
      cellV[id] = verts.length / 3; verts.push(x, y, z); hidden.push(j.cover && j.cover(x, y, z) < -0.012 ? 1 : 0);
      const ad = j.ao ?? 0.05; let ao = clamp(0.5 + 0.55 * (f(x + gx * ad, y + gy * ad, z + gz * ad) / ad), 0, 1) * clamp(0.62 + 0.4 * (f(x + gx * ad * 0.35, y + gy * ad * 0.35, z + gz * ad * 0.35) / (ad * 0.35)), 0, 1);
      if (j.occl) ao *= j.occl(x, y, z);
      dat[0] = dat[1] = dat[2] = 0; j.data?.(x, y, z, dat);
      W.fill(0); j.weigh(x, y, z, W);
      p[0] = x; p[1] = y; p[2] = z; j.map?.(p, false); out.pos.push(p[0], p[1], p[2]);
      p[0] = gx; p[1] = gy; p[2] = gz; j.map?.(p, true); out.nor.push(p[0], p[1], p[2]);
      out.col.push(ao, dat[1], dat[2], 1); out.uv.push(j.region, dat[0]);
      let tot = 0; const s = out.si.length;
      for (let q = 0; q < 4; q++) { let bi2 = 0, bw = 0; for (let w = 0; w < BONE_COUNT; w++) if (W[w] > bw) { bw = W[w]; bi2 = w; } W[bi2] = 0; tot += bw; out.si.push(bi2); out.sw.push(bw); }
      for (let q = 0; q < 4; q++) out.sw[s + q] /= tot || 1;
    }
  }
  // One quad round every grid edge the surface crosses.
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    const A = cellV[a], Bv = cellV[b], Cv = cellV[c], D = cellV[d]; if (A < 0 || Bv < 0 || Cv < 0 || D < 0) return;
    const dd = (i: number, k: number) => (verts[i * 3] - verts[k * 3]) ** 2 + (verts[i * 3 + 1] - verts[k * 3 + 1]) ** 2 + (verts[i * 3 + 2] - verts[k * 3 + 2]) ** 2;
    const t = dd(A, Cv) <= dd(Bv, D) ? [A, Bv, Cv, A, Cv, D] : [A, Bv, D, Bv, Cv, D];
    for (let i = 0; i < 6; i += 3) if (hidden[t[i]] && hidden[t[i + 1]] && hidden[t[i + 2]]) continue; else flip ? out.idx.push(base + t[i], base + t[i + 2], base + t[i + 1]) : out.idx.push(base + t[i], base + t[i + 1], base + t[i + 2]);
  };
  for (let bi = 0; bi < blocks.length; bi += 3) for (let c = Math.max(1, blocks[bi + 2]); c < Math.min(nz - 1, blocks[bi + 2] + BS); c++) for (let b = Math.max(1, blocks[bi + 1]); b < Math.min(ny - 1, blocks[bi + 1] + BS); b++) for (let a = Math.max(1, blocks[bi]); a < Math.min(nx - 1, blocks[bi] + BS); a++) {
    const id = a + b * sy + c * sz; if (cellV[id] < 0) continue; const s = grid[id] < 0;
    if (s !== grid[id + 1] < 0) quad(id, id - sy, id - sy - sz, id - sz, !s);
    if (s !== grid[id + sy] < 0) quad(id, id - sz, id - sz - 1, id - 1, !s);
    if (s !== grid[id + sz] < 0) quad(id, id - 1, id - 1 - sy, id - sy, !s);
  }
  if (j.mirror) {
    const n = out.pos.length / 3 - base, i0 = out.idx.length, first = idxStart(out, base);
    for (let i = 0; i < n; i++) {
      const q = base + i; out.pos.push(-out.pos[q * 3], out.pos[q * 3 + 1], out.pos[q * 3 + 2]); out.nor.push(-out.nor[q * 3], out.nor[q * 3 + 1], out.nor[q * 3 + 2]);
      for (let k = 0; k < 4; k++) { out.col.push(out.col[q * 4 + k]); const s = out.si[q * 4 + k]; out.si.push(s >= B.L ? s + SIDE_BONES : s); out.sw.push(out.sw[q * 4 + k]); }
      out.uv.push(out.uv[q * 2], out.uv[q * 2 + 1]);
    }
    for (let i = first; i < i0; i += 3) out.idx.push(out.idx[i] + n, out.idx[i + 2] + n, out.idx[i + 1] + n);
  }
}
const idxStart = (o: Part, base: number) => { let i = o.idx.length; while (i > 0 && o.idx[i - 1] >= base) i--; return i; };

function toGeometry(p: Part): BufferGeometry {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(p.pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(p.nor), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(p.col), 4)); g.setAttribute('uv', new BufferAttribute(new Float32Array(p.uv), 2));
  g.setAttribute('skinIndex', new BufferAttribute(new Uint16Array(p.si), 4)); g.setAttribute('skinWeight', new BufferAttribute(new Float32Array(p.sw), 4));
  g.setIndex(p.idx); return g;
}

// ---------------------------------------------------------------- the forms

const REGION = { skin: 0, top: 1, shorts: 2, hair: 3, hat: 4 };
const SQ = Math.SQRT1_2;
/** Distance along and away from the left arm's axis in bind space, for a point with x already folded to the left. */
const armS = (ax: number, y: number) => (ax - RIG.shoulder[0]) * SQ - (y - RIG.shoulder[1]) * SQ;
const ELB = RIG.upper, WRI = RIG.upper + RIG.fore;

function armChain(s: number, w: Float32Array, o: number, k: number) {
  // chest > half shoulder > upper arm > half elbow > forearm > half twist > hand
  const a = sstep(-0.075, 0.02, s), b = sstep(0.02, 0.13, s), c = sstep(ELB - 0.075, ELB - 0.005, s), d = sstep(ELB + 0.005, ELB + 0.075, s), e = sstep(ELB + 0.09, WRI - 0.03, s), g = sstep(WRI - 0.02, WRI + 0.025, s);
  w[B.chest] += k * (1 - a); w[o + B.delt] += k * a * (1 - b); w[o + B.uarm] += k * b * (1 - c); w[o + B.elb] += k * c * (1 - d);
  w[o + B.farm] += k * d * (1 - e); w[o + B.ftw] += k * e * (1 - g); w[o + B.hand] += k * g;
}
function spineChain(y: number, w: Float32Array, k: number) {
  const a = sstep(0.93, 1.05, y), b = sstep(1.09, 1.24, y), c = sstep(1.43, 1.5, y), d = sstep(1.515, 1.58, y);
  w[B.pelvis] += k * (1 - a); w[B.spine] += k * a * (1 - b); w[B.chest] += k * b * (1 - c); w[B.neck] += k * c * (1 - d); w[B.head] += k * d;
}

interface Shape { sleeves: FigureStyle['sleeves']; build: number; hat: boolean; hair: number; seed: number }

function jacketJob(s: Shape): MeshJob {
  const fat = s.build, long = s.sleeves === 'long', vest = s.sleeves === 'none', tee = s.sleeves === 'short';
  const kx = 1 + fat * 0.09, kz = 1 + fat * 0.12, slim = tee ? -0.016 : 0, amp = tee ? 0.009 : 0.026, HEM = 0.88, TOP = 1.548;
  const rx = curve([[0.8, 0.165], [0.88, 0.183], [0.93, 0.203], [1.0, 0.214], [1.12, 0.222], [1.24, 0.236], [1.33, 0.238], [1.4, 0.21], [1.45, 0.156], [1.49, 0.112], [1.52, 0.092], [1.56, 0.088], [1.6, 0.088]]);
  const rz = curve([[0.8, 0.14], [0.86, 0.15], [0.9, 0.16], [1.0, 0.166], [1.12, 0.17], [1.24, 0.178], [1.33, 0.175], [1.4, 0.156], [1.45, 0.126], [1.49, 0.1], [1.52, 0.092], [1.56, 0.09], [1.6, 0.09]]);
  const cz = curve([[0.8, -0.004], [1.0, -0.006], [1.2, -0.004], [1.35, -0.018], [1.45, -0.026], [1.6, -0.014]]);
  // Seams down the body: [height, index]. The hem and the collar are their own tight rolls.
  const seam = curve([[0.8, -1.5], [0.88, 0], [0.938, 1], [1.052, 2], [1.17, 3], [1.292, 4], [1.415, 5], [1.476, 6], [1.56, 7], [1.62, 8]]);
  const armR = curve([[-0.1, 0.09], [0, 0.092], [0.12, 0.086], [ELB, 0.081], [ELB + 0.12, 0.077], [WRI - 0.05, 0.068], [WRI, 0.053], [WRI + 0.1, 0.05]]);
  const armSeam = curve([[-0.12, -1], [0.0, 0], [0.105, 1], [0.205, 2], [0.305, 3], [0.4, 4], [0.487, 5], [0.532, 6], [0.62, 7]]);
  const cut = long ? WRI - 0.006 : tee ? 0.2 : 0.035, kArm = 1 + fat * 0.08;
  const phase = [0, 0];
  const body = (ax: number, y: number, z: number) => {
    const c = z - cz(y), a = rx(y) * kx + slim, b = rz(y) * kz + slim, u = ax / a, v = c / b, u2 = u * u, v2 = v * v;
    const k = Math.sqrt(Math.sqrt(u2 * u2 + v2 * v2 + 1.35 * u2 * v2));
    return k < 0.05 ? -b : Math.sqrt(ax * ax + c * c) * (1 - 1 / k);
  };
  const parts = (x: number, y: number, z: number) => {
    const ax = Math.abs(x), az = z - RIG.shoulder[2], sa = armS(ax, y), t = (ax - RIG.shoulder[0]) * SQ + (y - RIG.shoulder[1]) * SQ;
    const dT = body(ax, y, z), over = sa < -0.02 ? (sa + 0.02) * 0.9 : 0, dA = Math.sqrt(t * t + az * az + over * over) - (armR(sa) * kArm + slim);
    const wa = sstep(-0.035, 0.05, dT - dA);
    // Rolls sag a little between the shoulder blades and wander, so no two lines are parallel.
    const ang = Math.atan2(x, -z), sag = 0.008 * Math.cos(ang) + 0.006 * Math.sin(ang * 2 + y * 9 + s.seed) + 0.0035 * Math.sin(ang * 5 + y * 23);
    phase[0] = seam(y + sag * sstep(0.9, 1.0, y) * (1 - sstep(1.4, 1.48, y)));
    phase[1] = armSeam(sa + 0.006 * Math.sin(Math.atan2(t, az) * 2 + sa * 17 + (x > 0 ? 1 : 3)));
    return { dT, dA, wa, sa };
  };
  const f: Field = (x, y, z) => {
    const { dT, dA, wa, sa } = parts(x, y, z);
    const pT = puff(phase[0]), pA = mix(0.75, puff(phase[1]), sstep(-0.06, 0.03, sa));
    let d = smin(dT - amp * pT + amp * 0.6, dA - amp * 0.72 * pA + amp * 0.46, vest ? 0.02 : 0.045 + 0.03 * sstep(1.3, 1.42, y));
    // Open ends: hem, collar and cuffs are hollow, so there is real depth where the body goes in.
    d = smax(d, HEM - y, 0.018); d = smax(d, y - TOP + (z > 0 ? z * 0.16 : 0), 0.016);
    if (y > 1.46) { const c = z + 0.012, r = Math.sqrt(x * x + c * c); d = smax(d, 0.066 + (y - 1.5) * 0.1 - r - (1.49 - y) * 1.4 * (y < 1.49 ? 1 : 0), 0.012); }
    if (sa > cut - 0.05) {
      d = smax(d, (sa - cut) * (wa > 0.02 ? 1 : 0) - (wa > 0.02 ? 0 : 9), 0.014);
    }
    return d;
  };
  return {
    f, region: REGION.top, h: 0.0252 * (1 + 0.05 * Math.max(0, fat)), ao: 0.05, slack: 0.03,
    lo: [long ? -0.7 : -0.5, 0.83, -0.27], hi: [long ? 0.7 : 0.5, 1.58, 0.25],
    data: (x, y, z, o) => { const { wa } = parts(x, y, z); o[0] = phase[0]; o[1] = phase[1]; o[2] = wa; },
    weigh: (x, y, z, w) => {
      const { wa, sa } = parts(x, y, z), o = x > 0 ? B.L : B.R; spineChain(Math.min(y, 1.53), w, 1 - wa); if (wa > 0) armChain(sa, w, o, wa);
      // Near the armpit the body follows the arm a little, which keeps the join smooth when the arm lifts.
      const n = sstep(-0.2, 0.0, sa) * (1 - wa) * sstep(1.12, 1.3, y) * 0.45 * sstep(0.1, 0.2, Math.abs(x)); if (n > 0) { w[B.chest] -= n * w[B.chest]; w[o + B.delt] += n; }
      // The front of the hem rides up over the lap when the hips fold.
      const lap = 0.55 * sstep(0.985, 0.885, y) * sstep(-0.01, 0.12, z), side = sstep(-0.05, 0.05, x); if (lap > 0) { w[B.pelvis] *= 1 - lap; w[B.spine] *= 1 - lap; w[B.L + B.hipH] += lap * side; w[B.R + B.hipH] += lap * (1 - side); }
    },
  };
}

function shortsJob(s: Shape): MeshJob {
  const kx = 1 + s.build * 0.08, HEM = 0.448, sd = s.seed;
  const px = curve([[0.6, 0.15], [0.74, 0.19], [0.82, 0.196], [0.9, 0.186], [0.96, 0.165], [1.0, 0.15]]), pz = curve([[0.6, 0.11], [0.74, 0.146], [0.82, 0.156], [0.9, 0.138], [0.96, 0.124], [1.0, 0.118]]);
  const lx = curve([[0.4, 0.13], [0.48, 0.128], [0.6, 0.121], [0.74, 0.113], [0.88, 0.1], [1, 0.09]]), lz = curve([[0.4, 0.166], [0.48, 0.162], [0.6, 0.153], [0.74, 0.142], [0.88, 0.126], [1, 0.11]]);
  const leg = (ax: number, y: number, z: number, grow: number) => {
    const t = clamp((0.9 - y) / 0.42), cx = mix(0.1, 0.166, t), c = z + 0.004 + 0.006 * t, a = lx(y) * kx + grow, b = lz(y) * kx + grow, u = (ax - cx) / a, v = c / b, k = Math.sqrt(u * u + v * v);
    return k < 0.05 ? -a : Math.sqrt((ax - cx) ** 2 + c * c) * (1 - 1 / k);
  };
  const f: Field = (x, y, z) => {
    const ax = Math.abs(x), a = px(y) * kx, b = pz(y) * kx, c = z + 0.012, k = Math.sqrt((ax / a) ** 2 + (c / b) ** 2);
    let dp = k < 0.05 ? -b : Math.sqrt(ax * ax + c * c) * (1 - 1 / k); dp = smax(dp, 0.765 - y, 0.07);
    const dl = leg(ax, y, z, 0), side = x > 0 ? 1 : 2.3, cx = mix(0.1, 0.166, clamp((0.9 - y) / 0.42)), th = Math.atan2(ax - cx, z);
    const low = sstep(0.8, 0.5, y), k2 = 0.03;
    let d = smin(dp, dl, k2);
    // Cloth: soft vertical drape opening out to the hem, plus a few slack rolls stacking above the knee and pulls from the crotch.
    const drape = Math.sin(th * 3 + side * 2.1 + sd + Math.sin(y * 13 + side) * 0.9) * 0.6 + Math.sin(th * 5 - side + y * 8) * 0.4;
    const roll = Math.sin((y + 0.028 * Math.sin(th * 1.5 + side) + 0.02 * Math.sin(th * 2 + sd)) * 62 + side), pull = Math.sin((y * 0.9 + ax * 0.75) * 56 + z * 6 + side) * sstep(0.13, 0.03, ax) * sstep(0.62, 0.74, y) * (1 - sstep(0.84, 0.92, y));
    const outer = sstep(-0.09, 0.02, ax - cx); // the inside of the leg stays plain so the legs never tangle
    d -= (drape * (0.002 + 0.008 * low) + roll * 0.0055 * sstep(0.9, 0.7, y) * sstep(0.52, 0.62, y)) * (0.25 + 0.75 * outer) + pull * 0.0035 * (1 - sstep(0.76, 0.72, y));
    d = smax(d, HEM - y + 0.01 * Math.cos(th), 0.022); d = smax(d, y - 0.97, 0.01);
    return d;
  };
  return {
    f, region: REGION.shorts, h: 0.0245 * (1 + 0.04 * Math.max(0, s.build)), ao: 0.05, slack: 0.022, lo: [-0.37, 0.41, -0.25], hi: [0.37, 1.0, 0.23],
    occl: (x, y) => (1 - 0.6 * sstep(0.855, 0.905, y)),
    data: (x, y, z, o) => { o[0] = y; o[1] = Math.atan2(Math.abs(x) - 0.12, z); o[2] = sstep(0.64, 0.45, y); },
    weigh: (x, y, z, w) => {
      const l = sstep(-0.028, 0.028, x), rise = 0.03 * sstep(0, 0.12, z), a = sstep(0.975 + rise, 0.89 + rise, y), b = sstep(0.875 + rise, 0.755 + rise, y), kn = 0.45 * sstep(0.57, 0.46, y);
      w[B.pelvis] += 1 - a;
      for (const [o, k] of [[B.L, l], [B.R, 1 - l]] as const) if (k > 0) { w[o + B.hipH] += k * a * (1 - b); w[o + B.thigh] += k * a * b * (1 - kn); w[o + B.kneeH] += k * a * b * kn; }
    },
  };
}

/** Lower leg and foot are one form, meshed coarse above the ankle and fine below it. */
function legJobs(s: Shape): MeshJob[] {
  const [ax0, , az0] = RIG.ankle, k = 1 + s.build * 0.07;
  const r = curve([[0, 0.05], [0.07, 0.05], [0.12, 0.049], [0.18, 0.056], [0.26, 0.073], [0.33, 0.081], [0.4, 0.075], [0.46, 0.07], [0.52, 0.072], [0.66, 0.084]]), cz = curve([[0, 0], [0.1, -0.004], [0.2, -0.014], [0.32, -0.024], [0.42, -0.01], [0.5, 0.002], [0.66, 0]]);
  const f: Field = (X, y, z) => {
    let d = 9;
    if (y > 0.03) {
      const lx = X - mix(ax0, RIG.knee[0], clamp((y - 0.085) / 0.4)), c = z - az0 - cz(y), rr = r(y) * k;
      d = Math.sqrt(lx * lx * 1.06 + c * c) - rr; d = smax(d, 0.07 - y, 0.04); d = smax(d, y - 0.62, 0.02);
      d = smin(d, ell(lx, y - 0.475, z - 0.045, 0.042, 0.052, 0.034), 0.03); // kneecap
      if (y > 0.3) return d;
    }
    const x = X - ax0; let q = ell(x, y - 0.046, z + 0.05, 0.043, 0.05, 0.057);
    q = smin(q, cone(x, y, z, 0, 0.112, -0.006, 0, 0.05, 0.05, 0.047, 0.036), 0.05);
    q = smin(q, cone(x, y, z, 0.002, 0.045, 0.02, 0, 0.031, 0.105, 0.043, 0.031), 0.035);
    q = smin(q, ell(x + 0.004, y - 0.03, z - 0.095, 0.058, 0.03, 0.05), 0.025);
    q = smin(q, ell(x + 0.034, y - 0.0235, z - 0.163, 0.0215, 0.0215, 0.034), 0.012);
    q = smin(q, ell(x + 0.001, y - 0.0205, z - 0.166, 0.0145, 0.0175, 0.029), 0.009);
    q = smin(q, ell(x - 0.021, y - 0.019, z - 0.157, 0.0135, 0.0165, 0.027), 0.009);
    q = smin(q, ell(x - 0.039, y - 0.018, z - 0.144, 0.0125, 0.0155, 0.025), 0.009);
    q = smin(q, ell(x - 0.054, y - 0.017, z - 0.127, 0.012, 0.0148, 0.023), 0.009);
    q = smin(q, ell(Math.abs(x) - 0.04, y - 0.088, z + 0.004, 0.018, 0.02, 0.02), 0.02); // ankle bones
    return smax(smin(d, q, 0.03), -y + 0.001, 0.008);
  };
  const weigh: Weigh = (_x, y, z, w) => {
    const o = B.L, a = sstep(0.56, 0.49, y), b = sstep(0.48, 0.405, y), c = sstep(0.135, 0.075, y), t = sstep(0.085, 0.135, z);
    w[o + B.thigh] += 1 - a; w[o + B.kneeH] += a * (1 - b); w[o + B.shin] += a * b * (1 - c); w[o + B.foot] += c * (1 - t); w[o + B.toe] += c * t;
  }, occl = (_x: number, y: number) => 1 - 0.72 * sstep(0.4, 0.49, y);
  return [
    { f, weigh, occl, region: REGION.skin, h: 0.0236, ao: 0.04, lo: [0.02, 0.117, -0.12], hi: [0.22, 0.64, 0.1], mirror: true, clip: -2, cover: (_x, y) => 0.5 - y },
    { f, weigh, occl, region: REGION.skin, h: 0.0142, ao: 0.04, lo: [ax0 - 0.08, 0, -0.115], hi: [ax0 + 0.08, 0.1405, 0.205], mirror: true, clip: 2 },
  ];
}

/** Hands are meshed along their own axes: x = towards the fingertips, y = back of the hand, z = thumb side. */
function handJobs(s: Shape): MeshJob[] {
  const [wx, wy, wz] = RIG.wrist, bare = s.sleeves !== 'long', k = 1 + s.build * 0.05, thick = 1 + s.build * 0.12;
  const F = [[0.088, 0.031, 0.158, 0.034, 0.0158], [0.094, 0.0095, 0.172, 0.0105, 0.0162], [0.09, -0.0125, 0.164, -0.0135, 0.0155], [0.08, -0.033, 0.14, -0.0375, 0.0138]];
  const r = curve([[-0.06, 0.07], [0.02, 0.076], [0.1, 0.066], [0.18, 0.06], [ELB, 0.051], [ELB + 0.07, 0.056], [WRI - 0.08, 0.045], [WRI, 0.037], [WRI + 0.1, 0.036]]);
  const f: Field = (x, y, z) => {
    let d = 9; const q = x + WRI;
    if (bare && x < 0.03) { const c = z - 0.006 * Math.sin(clamp(q / ELB) * 3.1); d = Math.sqrt(y * y + c * c) - r(q) * thick; d = smax(d, -0.05 - q, 0.03); d = smax(d, x - 0.01, 0.02); if (x < -0.13) return d; }
    d = smin(d, ell(x - 0.052, y + 0.002, z, 0.062, 0.0275, 0.05), 0.03);
    d = smin(d, cone(x, y, z, -0.07, 0, 0, 0.02, 0, 0, 0.041 * k, 0.033), 0.03);
    let g = 9;
    if (x > 0.04) for (const q of F) g = smin(g, smin(cone(x, y, z, q[0] - 0.02, 0.003, q[1], (q[0] + q[2]) / 2, 0.001, (q[1] + q[3]) / 2, q[4] + 0.001, q[4]), cone(x, y, z, (q[0] + q[2]) / 2, 0.001, (q[1] + q[3]) / 2, q[2], -0.013, q[3], q[4], q[4] * 0.86), 0.01), 0.006);
    d = smin(d, g, 0.014);
    return smin(d, smin(cone(x, y, z, 0.022, -0.006, 0.028, 0.062, -0.012, 0.062, 0.021, 0.0175), cone(x, y, z, 0.062, -0.012, 0.062, 0.097, -0.017, 0.073, 0.0172, 0.0145), 0.01), 0.016);
  };
  const map = (p: number[], isNormal: boolean) => { const [a, b, c] = p, k = isNormal ? 0 : 1; p[0] = a * SQ + b * SQ + wx * k; p[1] = -a * SQ + b * SQ + wy * k; p[2] = c + wz * k; };
  const occl = (x: number) => (bare ? 1 : 0.3 + 0.7 * sstep(-0.012, 0.03, x));
  const weigh: Weigh = (x, _y, z, w) => {
    const o = B.L, th = sstep(0.036, 0.052, z + (x - 0.04) * 0.25) * sstep(0.01, 0.045, x) * (1 - sstep(0.095, 0.115, x) * sstep(0.055, 0.045, z)), h = sstep(-0.03, 0.012, x), a = sstep(0.072, 0.098, x), b = sstep(0.112, 0.138, x), r = h * (1 - th);
    armChain(Math.min(x, -0.031) + WRI, w, o, 1 - h); w[o + B.thumb] += h * th; w[o + B.hand] += r * (1 - a); w[o + B.fin1] += r * a * (1 - b); w[o + B.fin2] += r * a * b;
  };
  const hand: MeshJob = { f, map, occl, weigh, region: REGION.skin, h: 0.0108, ao: 0.026, lo: [-0.05, -0.045, -0.062], hi: [0.19, 0.045, 0.1], mirror: true, clip: -1 };
  return bare ? [hand, { f, map, occl, weigh, region: REGION.skin, h: 0.021, ao: 0.026, lo: [-WRI - 0.06, -0.085, -0.085], hi: [-0.0288, 0.085, 0.085], mirror: true, clip: 1, cover: (x) => x + WRI - (s.sleeves === 'short' ? 0.165 : 0.0) }] : [hand];
}

const HEAD = [0, 1.672, 0.008];
function headJob(s: Shape): MeshJob {
  const f: Field = (x, y, z) => {
    const ax = Math.abs(x), Y = y - HEAD[1], Z = z - HEAD[2];
    let d = ell(ax, Y - 0.012, Z + 0.008, 0.1, 0.122, 0.116);
    d = smin(d, ell(ax, Y + 0.062, Z - 0.03, 0.074, 0.066, 0.078), 0.05); // jaw
    d = smin(d, ell(ax, Y + 0.108, Z - 0.075, 0.03, 0.022, 0.026), 0.035); // chin
    d = smin(d, ell(ax - 0.045, Y + 0.036, Z - 0.078, 0.034, 0.03, 0.028), 0.03); // cheeks
    d = smax(d, -ell(ax - 0.038, Y + 0.002, Z - 0.132, 0.026, 0.016, 0.022), 0.022); // eye sockets
    d = smin(d, cone(ax, Y, Z, 0, 0.006, 0.104, 0, -0.03, 0.128, 0.011, 0.0165), 0.018); // nose
    d = smin(d, ell(ax, Y + 0.066, Z - 0.104, 0.026, 0.011, 0.014), 0.012); // lips
    d = smin(d, cone(x, y, z, 0, 1.40, -0.03, 0, 1.58, -0.012, 0.066 + s.build * 0.006, 0.06), 0.03); // neck
    let e = ell((ax - 0.103) * 0.93 + Z * 0.36, Y + 0.012, Z * 0.93 - (ax - 0.103) * 0.36 + 0.012, 0.0125, 0.034, 0.024); e = smax(e, -ell(ax - 0.118, Y + 0.012, Z - 0.004, 0.009, 0.02, 0.013), 0.006);
    d = smin(d, e, 0.008);
    return smax(d, 1.42 - y, 0.01);
  };
  return {
    f, region: REGION.skin, h: 0.0146, ao: 0.03, cover: (_x, y, z) => Math.min(y - 1.475, s.hat ? 0.03 - (y - HEAD[1] - (z - HEAD[2]) * 0.2) : 9), lo: [-0.14, 1.4, -0.16], hi: [0.14, 1.83, 0.18],
    occl: (_x, y) => 0.3 + 0.7 * sstep(1.5, 1.57, y),
    data: (_x, _y, _z, o) => { o[1] = 1; },
    weigh: (_x, y, z, w) => { const yy = y + (z > 0 ? z * 0.5 : z * 0.1), a = sstep(1.46, 1.51, yy), b = sstep(1.52, 1.585, yy); w[B.chest] += 1 - a; w[B.neck] += a * (1 - b); w[B.head] += b; },
  };
}

const onHead: Weigh = (_x, _y, _z, w) => { w[B.head] = 1; };
function hatJob(): MeshJob {
  const tilt = 0.2, f: Field = (x, y, z) => {
    const Y = y - HEAD[1], Z = z - HEAD[2] + 0.006, q = Y - Z * tilt; // height above the tilted brim line
    let d = ell(x, Y - 0.034, Z, 0.121, 0.122, 0.135);
    d = smin(d, ell(x, Y - 0.15, Z + 0.028, 0.042, 0.03, 0.045), 0.05); // slouch at the crown
    d = smax(d, 0.0 - q, 0.012);
    const shell = Math.abs(ell(x, Y - 0.022, Z, 0.126, 0.13, 0.139)) - 0.011;
    d = smin(d, smax(shell, Math.abs(q - 0.022) - 0.029, 0.016), 0.006); // turned-up cuff
    return d;
  };
  return { f, region: REGION.hat, h: 0.0185, ao: 0.03, lo: [-0.155, 1.6, -0.185], hi: [0.155, 1.88, 0.175], weigh: onHead, data: (x, y, z, o) => { o[0] = y - HEAD[1] - (z - HEAD[2] + 0.006) * tilt; o[1] = Math.atan2(x, z - HEAD[2]); } };
}

/** Hair as a cap plus thick locks: 0 messy, 1 long, 2 cropped, 3 tied up. With a hat only the locks below the brim are kept. */
function hairJob(s: Shape): MeshJob {
  const L: number[][] = []; let r = s.seed * 16807 % 2147483647; const rnd = () => ((r = (r * 48271) % 2147483647), r / 2147483647);
  const lock = (az: number, el: number, len: number, w: number, drop: number, out: number) => {
    const c = Math.cos(el), dx = Math.sin(az) * c, dy = Math.sin(el), dz = Math.cos(az) * c, x = dx * 0.098, y = dy * 0.118 + 0.014, z = dz * 0.112 - 0.006;
    const mx = x + dx * out * 0.6, my = y + dy * out * 0.6 - drop * len * 0.45, mz = z + dz * out * 0.6; L.push([x, y, z, mx, my, mz, mx + dx * out * 0.5 + (rnd() - 0.5) * 0.02, my - drop * len * 0.55 + (1 - drop) * len * 0.3, mz + dz * out * 0.4 + (rnd() - 0.5) * 0.02, w, w * 0.35]);
  };
  const style = s.hair;
  if (s.hat) for (let i = 0; i < 13; i++) { const a = Math.PI + ((i - 6) / 6) * 1.75 + (rnd() - 0.5) * 0.12; lock(a, -0.12 - 0.12 * rnd(), style === 1 ? 0.13 + 0.05 * rnd() : 0.062 + 0.034 * rnd(), 0.024 + 0.008 * rnd(), 1, 0.016 + 0.016 * rnd()); }
  else if (style === 0) for (let i = 0; i < 34; i++) { const a = rnd() * 6.283, e = 0.05 + 1.35 * Math.pow(rnd(), 0.8), front = Math.cos(a) > 0.45; lock(a, front ? Math.max(e, 0.6) : e, 0.06 + 0.05 * rnd(), 0.03 + 0.01 * rnd(), e > 0.8 ? 0.15 : 0.7, 0.03 + 0.03 * rnd()); }
  else if (style === 1) for (let i = 0; i < 24; i++) { const a = Math.PI + (rnd() - 0.5) * 4.0; lock(a, 0.1 + 0.8 * rnd(), 0.17 + 0.1 * rnd(), 0.033, 1, 0.02 + 0.016 * rnd()); }
  const cap = !s.hat, thick = style === 2 ? 0.006 : 0.014, f: Field = (x, y, z) => {
    const Y = y - HEAD[1], Z = z - HEAD[2]; let d = 9;
    if (cap) { d = ell(x, Y - 0.018, Z + 0.012, 0.103 + thick, 0.125 + thick, 0.12 + thick); d = smax(d, 0.056 + (Z < 0.02 ? (Z - 0.02) * 1.3 : (Z - 0.02) * 0.1) - Y, 0.012); /* low at the nape, clear of the ears and face */ }
    for (const q of L) { const b = Math.abs(x - q[3]) + Math.abs(Y - q[4]) + Math.abs(Z - q[5]); if (b > 0.3) { d = Math.min(d, b * 0.57 - 0.1); continue; } d = smin(d, smin(cone(x, Y, Z, q[0], q[1], q[2], q[3], q[4], q[5], q[9], q[9] * 0.9), cone(x, Y, Z, q[3], q[4], q[5], q[6], q[7], q[8], q[9] * 0.9, q[10]), 0.02), 0.013); }
    if (style === 3 && cap) d = smin(d, ell(x, Y - 0.1, Z + 0.115, 0.05, 0.046, 0.046), 0.012);
    return d;
  };
  return { f, region: REGION.hair, h: s.hair === 1 && !s.hat ? 0.0215 : 0.0185, ao: 0.03, lo: [-0.2, 1.36, -0.25], hi: [0.2, 1.93, 0.2], weigh: (_x, y, _z, w) => { const k = sstep(1.58, 1.47, y) * 0.5; w[B.head] = 1 - k; w[B.neck] = k; }, data: (x, y, z, o) => { o[0] = y; o[1] = Math.atan2(x, z - HEAD[2]); } };
}

interface BodyGeo { body: BufferGeometry; head: BufferGeometry; ms: number }
const bodies = new Map<string, BodyGeo>();
/** Meshes depend only on shape, never on colour, so figures with the same shape share them. */
function bodyFor(style: FigureStyle): BodyGeo {
  const build = Math.round(clamp(style.build, -1, 1) * 2) / 2 || 0, variant = Math.abs(Math.round(style.seed)) % 4;
  const s: Shape = { sleeves: style.sleeves, build, hat: style.hat !== undefined, hair: variant, seed: variant + 1 };
  const key = JSON.stringify(s), hit = bodies.get(key); if (hit) return hit;
  const t0 = performance.now(), body = newPart(), head = newPart();
  polygonise(body, jacketJob(s)); polygonise(body, shortsJob(s)); for (const j of [...legJobs(s), ...handJobs(s)]) polygonise(body, j);
  polygonise(head, headJob(s)); if (s.hat) polygonise(head, hatJob()); polygonise(head, hairJob(s));
  const g = { body: toGeometry(body), head: toGeometry(head), ms: performance.now() - t0 };
  bodies.set(key, g); return g;
}

// ---------------------------------------------------------------- materials

const SURFACE = /* glsl */ `
  float id=floor(vUv2.x+.5),ao=clamp(vColor.r,0.,1.),bump=0.; vec3 q=vL; base=vec3(1.); float own=.0; vec3 deep;
  if(id<.5){
    base=uSkin; deep=uSkin*vec3(.55,.30,.34); gloss=.09;
    // Knees, knuckles, toes and nose are a touch redder.
    if(vColor.g>.9){
      vec2 e=vec2(abs(q.x)-.037,q.y-1.674); float front=smoothstep(.07,.1,q.z);
      base=mix(base,uSkin*vec3(1.12,.82,.78),front*.6*smoothstep(.045,.0,length(vec2(abs(q.x)-.05,q.y-1.632))));
      float white=smoothstep(.0205,.0185,length(e*vec2(1.,1.62)))*front; float iris=smoothstep(.0138,.0124,length(e-vec2(-.002,.0005)))*front;
      base=mix(base,vec3(.86,.88,.97)*smoothstep(-.016,.004,-e.y+.006),white); base=mix(base,vec3(.03,.03,.12),iris*white); base+=vec3(1.)*smoothstep(.0036,.0024,length(e-vec2(-.005,.0045)))*front*white;
      float lid=smoothstep(.0052,.0036,abs(e.y-.0125+e.x*e.x*20.))*smoothstep(.026,.021,abs(e.x))*front; base=mix(base,deep*.35,lid*.9);
      float brow=smoothstep(.0068,.005,abs(e.y-.0315+e.x*e.x*13.+e.x*.12))*smoothstep(.03,.022,abs(e.x))*front; base=mix(base,uHair,brow*.92);
      float mouth=smoothstep(.0034,.002,abs(q.y-1.6065-q.x*q.x*7.))*smoothstep(.029,.022,abs(q.x))*front; base=mix(base,deep*.5,mouth*.85);
    }
  } else if(id<1.5){
    // Body and sleeve seams are worked out separately and cross-fade at the shoulder.
    float arm=smoothstep(.3,.7,vColor.b); vec2 ph=vec2(vUv2.y,vColor.g),f=fract(ph),e2=min(f,1.-f); e2.y=mix(.5,e2.y,smoothstep(-.4,.2,ph.y));
    float e=mix(e2.x,e2.y,arm); deep=uTop*vec3(.60,.13,.26);
    float g=texture2D(uNoise,vec2((q.x+q.z*.6)*1.5,q.y*.9)).a-.5; bump+=g*.02;
    // A few soft puckers running out of each seam.
    float pk=texture2D(uNoise,vec2((q.x-q.z*.8)*2.3+q.y*.3,q.y*.5)).r-.5; bump+=pk*.007*exp(-e*6.);
    base=mix(uTop,uTop*vec3(1.04,1.6,1.15),smoothstep(.15,.5,e)*.6);
    base=mix(base,uTop*vec3(.84,.46,.5),exp(-e*7.5)*.7); base=mix(base,deep,exp(-e*e*330.)*.8);
    // Zip down the front and a small tab at the back of the collar.
    float zx=abs(q.x+.002),z=step(0.,q.z)*step(q.y,1.55)*(1.-arm); base=mix(base,deep*.5,z*smoothstep(.014,.011,zx)); base=mix(base,uTrim,z*smoothstep(.0085,.0065,zx));
    vec2 t=vec2(q.x,q.y-1.352); float tab=smoothstep(.003,.0,max(abs(t.x)-.030,abs(t.y)-.0105))*step(q.z,0.); base=mix(base,uTrim,tab);
    gloss=.08*ao; own=1.;
  } else if(id<2.5){
    deep=uShorts*vec3(.35,.3,.5); base=uShorts;
    float cx=mix(.1,.166,clamp((.9-q.y)/.42,0.,1.)),th=atan(abs(q.x)-cx,q.z),y=q.y; float g=texture2D(uNoise,vec2((q.x+q.z*.7)*.9,y*.7)).r-.5; bump+=g*.012;
    // Side panel, hem band and its stitching.
    float w=abs(th-1.5)*.13; float panel=smoothstep(.046,.043,w)*step(y,.93); base=mix(base,uShorts*2.3+vec3(.006,.014,.10),panel); base=mix(base,uTrim,smoothstep(.0045,.003,abs(w-.0475))*step(y,.93)*.9);
    float hem=y-.448-.01*cos(th); base=mix(base,deep,.8*smoothstep(.0028,.0012,abs(hem-.036))); base=mix(base,deep*.3,smoothstep(.012,.004,hem)*step(normalize(vN).y,.2)); gloss=.045; own=.55;
  } else if(id<3.5){
    deep=uHair*vec3(.35,.3,.4); base=uHair; float s=texture2D(uNoise,vec2(atan(q.x,q.z-.008)*.55,q.y*.45)).r; base=mix(uHair*vec3(.6,.55,.6),uHair*1.45+vec3(.02,.01,.0),smoothstep(.3,.7,s)); bump+=(s-.5)*.014; gloss=.2;
  } else {
    float h=vUv2.y,a=atan(q.x,q.z-.008); deep=uHat*vec3(.3,.3,.5); float cuff=step(h,.0515); float ribs=cuff>.5?46.:34.; float r=abs(sin(a*ribs*.5));
    base=mix(uHat,uHat*1.35+vec3(.03,.05,.08),cuff*.6); base=mix(deep,base,.5+.5*smoothstep(.0,.55,r)); bump+=r*.0032; base=mix(base,deep,.75*exp(-pow((h-.0515)/.004,2.))); gloss=.1; own=.5;
  }
  ao=mix(ao,1.,.06); base=mix(deep,base,smoothstep(.12,.82,ao)); base*=mix(.72,1.,ao);
  base*=1.-uWet*.38*(id<.5?.45:1.); if(uWet>0.) gloss+=uWet*(id<.5?.25:.12);
  { vec3 px=dFdx(vW),py=dFdy(vW),r1=cross(py,N),r2=cross(N,px); float det=dot(px,r1),fade=clamp(1.6-length(px)*260.,0.,1.); vec3 g=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2)*fade; N=normalize(abs(det)*N-g); }
  /* Where a joint is folded hard the bent normals can face away from the eye; turn them back so the edge light stays on real edges. */
  { vec3 G=normalize(cross(dFdx(vW),dFdy(vW))); float dg=abs(dot(G,V)),d=dot(N,V),k=dg-d; N=normalize(N+V*k*1.15*smoothstep(.3,.7,k)); }
`;
/** Keeps the figure's own colour alive under blue moonlight: soft light from above plus glow through thin edges. */
const AFTER = /* glsl */ `
  float soak=0.; if(uSoak.w>.01){ // legs vanish into foam instead of being cut off by it
    float h=vW.y-uSoak.x-(vW.z-uSoak.y)*uSoak.z, n=texture2D(uNoise,vec2(vW.x+vW.z,vW.y*1.3-uTime*.25)*1.3).g*.6+texture2D(uNoise,vec2(vW.x-vW.z,vW.y)*3.1).b*.4;
    if((h<-.06||vL.y<.34)&&uSoak.w>.5) discard; soak=smoothstep(.17,.03,h+(n-.45)*.20)*uSoak.w; }
  float up=N.y*.5+.5; float facing=max(dot(N,V),0.);
  col+=base*own*uSelf*(.12+1.0*up*up)*(.6+.4*facing)*mix(.55,1.,ao);
  col*=mix(vec3(.42,.34,.62),vec3(1.),smoothstep(0.,.75,ao));
  // Each roll is lit on its crown and falls into deep colour underneath.
  col*=mix(vec3(1.),mix(vec3(.50,.36,.50),vec3(1.10),smoothstep(.12,.72,up)),own*.85);
  // Cloth holds its hue in strong light, and nothing on the figure blows out: its edges have to stay readable.
  const vec3 LW=vec3(.3,.55,.15); vec3 hue=base*dot(col,LW)/max(dot(base,LW),.04); hue/=max(1.,max(hue.r,max(hue.g,hue.b))); col=mix(col,hue,own*uHold);
  float mc=max(col.r,max(col.g,col.b)); if(mc>.6) col*=(.6+.42*(1.-exp(-(mc-.6)/.5)))/mc;
  col=mix(col,mix(uAmbient*.45+uSun*.25+.30,vec3(.86,.93,1.),.55)*(.80+.2*N.y),soak);
`;

/**
 * Flesh and cloth give way to the board: any part of the skin that would sink into it is laid on its surface instead,
 * on whichever side it came from. This is what makes a belly on the deck or a sleeve round the rail look pressed, not cut.
 */
const PRESS = /* glsl */ `
  float sway=step(1.5,uv.x)*step(uv.x,2.5)*color.b;
  transformed+=objectNormal*sway*sway*uFlap*(sin(uTime*11.+position.x*24.+position.y*17.)*.5+sin(uTime*17.3+position.z*31.)*.5);
  { vec4 P=vec4(transformed,1.); vec3 b=vec3(dot(uB0,P),dot(uB1,P),dot(uB2,P)); float bz=b.z/uBLen+.5;
    if(bz>0.&&bz<1.){ vec4 T=texture2D(uBTab,vec2((bz*48.+.5)/49.,.5)); float u=abs(b.x)/T.r;
      if(u<1.){ float k=1.-sqrt(max(0.,1.-pow(u,3.2))),top=mix(T.g,T.a,k)+.003,bot=mix(T.b,T.a,k)-.003,ny=dot(uB1.xyz,objectNormal);
        float deep=(uv.x>.5&&uv.x<2.5&&(uv.x>1.5||color.b<.5))?.05:0.; float y=b.y;
        if(ny<0.&&y<top&&y>bot-deep) y=top; else if(ny>=0.&&y>bot&&y<top) y=bot;
        transformed+=uB1.xyz*(y-b.y); } } }
`;

// ---------------------------------------------------------------- boards, measured from the real mesh

const shapes = new Map<BoardId, { shape: BoardShape; geo: BufferGeometry; tab: DataTexture }>();
function boardShape(shared: SharedUniforms, id: BoardId) {
  const hit = shapes.get(id); if (hit) return hit;
  const g = makeBoard(shared, id), m = g.children[0] as Mesh, p = m.geometry.getAttribute('position'), N = 48;
  let z0 = 9, z1 = -9; for (let i = 0; i < p.count; i++) { z0 = Math.min(z0, p.getZ(i)); z1 = Math.max(z1, p.getZ(i)); }
  const half = new Float32Array(N + 1), deck = new Float32Array(N + 1).fill(-9), under = new Float32Array(N + 1).fill(9), rail = new Float32Array(N + 1);
  for (let i = 0; i < p.count; i++) for (let k = 0; k <= N; k++) if (Math.abs(p.getZ(i) - (z0 + ((z1 - z0) * k) / N)) < (z1 - z0) / 70) {
    const y = p.getY(i); if (Math.abs(p.getX(i)) > half[k]) { half[k] = Math.abs(p.getX(i)); rail[k] = y; } deck[k] = Math.max(deck[k], y); under[k] = Math.min(under[k], y);
  }
  const px = new Float32Array((N + 1) * 4); for (let k = 0; k <= N; k++) px.set([Math.max(0.001, half[k]), deck[k], under[k], rail[k]], k * 4);
  const tab = new DataTexture(px, N + 1, 1, RGBAFormat, FloatType); tab.wrapS = tab.wrapT = ClampToEdgeWrapping; tab.needsUpdate = true;
  const r = { shape: { id, len: z1 - z0, half, deck, under, rail }, geo: m.geometry, tab }; shapes.set(id, r); return r;
}

// ---------------------------------------------------------------- figure

export function makeFigure(shared: SharedUniforms, style: FigureStyle): Figure {
  const geo = bodyFor(style), root = new Group(), rig = new Group(), boardMount = new Object3D(), eyes = new Object3D();
  root.name = 'surfer'; boardMount.name = 'boardMount'; root.add(rig, boardMount, eyes);
  const size = 1 + (((Math.abs(style.seed) * 0.618) % 1) - 0.5) * 0.07 + style.build * 0.012; rig.scale.setScalar(size);
  const bones: Bone[] = [], inv: Matrix4[] = [], poser = new Poser(size, !!style.goofy, style.seed);
  for (let i = 0; i < BONE_COUNT; i++) { const b = new Bone(), q = poser.bind[i]; b.position.copy(q); rig.add(b); bones.push(b); inv.push(new Matrix4().makeTranslation(-q.x, -q.y, -q.z)); }
  const skeleton = new Skeleton(bones, inv);
  const col = (h: number) => ({ value: new Color(h) }), lum = new Color(style.top), hot = clamp((Math.max(lum.r, lum.g, lum.b) - 0.35) * 1.4);
  const mat = litMaterial(shared, {
    vertexColors: true, rim: 0.5, wrap: 0.55, surface: SURFACE, after: AFTER,
    vertex: PRESS,
    uniforms: { uTop: col(style.top), uTrim: col(style.topTrim), uShorts: col(style.shorts), uSkin: col(style.skin), uHair: col(style.hair), uHat: col(style.hat ?? style.hair), uSelf: { value: 0.3 + 0.32 * hot }, uHold: { value: 0.5 * hot }, uSoak: { value: new Vector4() }, uFlap: { value: 0 }, uB0: { value: new Vector4() }, uB1: { value: new Vector4() }, uB2: { value: new Vector4() }, uBLen: { value: 1 }, uBTab: { value: boardShape(shared, 'short').tab } },
  });
  const shMat = shadowMaterial(shared), id = new Matrix4();
  const add = (g: BufferGeometry, m: ShaderMaterial, order: number) => { const s = new SkinnedMesh(g, m); s.bind(skeleton, id); s.frustumCulled = false; s.renderOrder = order; root.add(s); return s; };
  // Bones live in the scaled rig group; the meshes sit in the root and take everything from the bones.
  const bodyMesh = add(geo.body, mat, 0), headMesh = add(geo.head, mat, 0), shBody = add(geo.body, shMat, 5), shHead = add(geo.head, shMat, 5);
  const shBoard = new Mesh<BufferGeometry, ShaderMaterial>(boardShape(shared, 'short').geo, shMat); shBoard.renderOrder = 5; shBoard.frustumCulled = false; boardMount.add(shBoard);
  const leash = makeLeash(shared, style.topTrim); root.add(leash.mesh);
  const showShadow = (v: boolean) => { shBody.visible = shHead.visible = shBoard.visible = v; }; showShadow(false);
  const setBoard = (b: BoardId) => { const s = boardShape(shared, b); poser.setBoard(s.shape); shBoard.geometry = s.geo; mat.uniforms.uBTab.value = s.tab; mat.uniforms.uBLen.value = s.shape.len; };
  setBoard('short');
  const a = new Vector3(), b = new Vector3(), one = new Vector3(1, 1, 1), inv4 = new Matrix4();
  const fig: Figure & { ms: number; tris: number } = {
    root, boardMount, eyes, setBoard, ms: geo.ms, tris: (geo.body.index!.count + geo.head.index!.count) / 3,
    pose(p, dt, snap) {
      poser.update(p, dt, !!snap, root);
      for (let i = 0; i < BONE_COUNT; i++) { bones[i].position.copy(poser.pos[i]); bones[i].quaternion.copy(poser.rot[i]); }
      boardMount.position.copy(poser.boardPos); boardMount.quaternion.copy(poser.boardRot);
      eyes.position.copy(poser.eyePos); eyes.quaternion.copy(poser.eyeRot);
      mat.uniforms.uFlap.value = poser.flap;
      const e = inv4.compose(poser.boardPos, poser.boardRot, one).invert().elements; for (let k = 0; k < 3; k++) (mat.uniforms[`uB${k}`].value as Vector4).set(e[k], e[k + 4], e[k + 8], e[k + 12]);
      leash.mesh.visible = poser.leash > 0.01 && !leash.mesh.userData.off;
      if (leash.mesh.visible) { a.copy(poser.ankleAt).multiplyScalar(size); b.copy(poser.tailAt).applyQuaternion(poser.boardRot).add(poser.boardPos); leash.update(a, b, poser.leash, poser.time); }
    },
    setFirstPerson(on) { headMesh.visible = !on; },
    setWet(w) { mat.uniforms.uWet.value = clamp(w) * 0.75; },
    setFoam(y, z, slope, amount) { (mat.uniforms.uSoak.value as Vector4).set(y, z, slope, amount); leash.mesh.userData.off = amount > 0.5; },
    setGround(y, z, slope) { showShadow(y !== null); if (y !== null) { shMat.uniforms.uGround.value = y; shMat.uniforms.uZ0.value = z; shMat.uniforms.uSlope.value = slope; } },
    dispose() { root.removeFromParent(); mat.dispose(); shMat.dispose(); skeleton.dispose(); leash.dispose(); },
  };
  void bodyMesh; return fig;
}

/** A thin cord from the back ankle to the tail that hangs slack or streams behind. */
function makeLeash(shared: SharedUniforms, color: number) {
  const N = 26, R = 6, pos = new Float32Array((N + 1) * R * 3), nor = new Float32Array((N + 1) * R * 3), ix: number[] = [];
  for (let i = 0; i < N; i++) for (let k = 0; k < R; k++) { const a = i * R + k, b = i * R + ((k + 1) % R); ix.push(a, a + R, b, b, a + R, b + R); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array((N + 1) * R * 2), 2)); g.setIndex(ix);
  const m = litMaterial(shared, { color, gloss: 0.6, rim: 0.8 }), mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.visible = false;
  const p = new Vector3(), q = new Vector3(), t = new Vector3(), u = new Vector3(), v = new Vector3(), up = new Vector3(0, 1, 0);
  const at = (s: number, a: Vector3, b: Vector3, k: number, time: number, o: Vector3) => {
    const bow = Math.sin(s * Math.PI), slack = Math.max(0, 0.55 - a.distanceTo(b)) * 0.7 + 0.05; o.lerpVectors(a, b, s);
    o.z -= bow * slack * (0.7 + 0.3 * k); o.x += bow * slack * 0.5 * Math.sin(s * 7 + time * 2.1); o.y += bow * (0.035 + 0.025 * Math.sin(s * 9 - time * 2.7)); return o;
  };
  return {
    mesh, dispose() { g.dispose(); m.dispose(); },
    update(a: Vector3, b: Vector3, k: number, time: number) {
      for (let i = 0; i <= N; i++) {
        const s = i / N; at(s, a, b, k, time, p); at(Math.min(1, s + 0.02), a, b, k, time, q); at(Math.max(0, s - 0.02), a, b, k, time, t); t.sub(q).normalize(); u.crossVectors(t, up).normalize(); v.crossVectors(u, t);
        const r = i < 2 || i > N - 2 ? 0.011 : 0.0058;
        for (let c = 0; c < R; c++) { const w = (c / R) * Math.PI * 2, cu = Math.cos(w), sv = Math.sin(w), o = (i * R + c) * 3; for (let d = 0; d < 3; d++) { const n = u.getComponent(d) * cu + v.getComponent(d) * sv; nor[o + d] = n; pos[o + d] = p.getComponent(d) + n * r; } }
      }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
    },
  };
}
