import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, UnsignedByteType } from 'three';
import { rng } from '../game/rng';

const N = 512;

function periodicValue(seed: number, cells: number) {
  const r = rng(seed), g = new Float32Array(cells * cells);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const q = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  return (u: number, v: number) => {
    const x = u * cells, y = v * cells, xi = Math.floor(x), yi = Math.floor(y);
    const a = xi % cells, b = (xi + 1) % cells, c = (yi % cells) * cells, d = ((yi + 1) % cells) * cells;
    const fx = q(x - xi), fy = q(y - yi);
    return (g[c + a] * (1 - fx) + g[c + b] * fx) * (1 - fy) + (g[d + a] * (1 - fx) + g[d + b] * fx) * fy;
  };
}
function fbm(seed: number, cells: number, oct: number) {
  const L = Array.from({ length: oct }, (_, i) => periodicValue(seed + i * 17, cells << i));
  return (u: number, v: number) => { let s = 0, a = 0.5, w = 0; for (const f of L) { s += f(u, v) * a; w += a; a *= 0.5; } return s / w; };
}
/** Tileable cell edges: 0 on the bubbles' borders, rising inside. */
function cells(seed: number, n: number) {
  const r = rng(seed), px = new Float32Array(n * n), py = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) { px[i] = r(); py[i] = r(); }
  return (u: number, v: number) => {
    const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y);
    let d1 = 9, d2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const k = (((yi + j) % n + n) % n) * n + (((xi + i) % n + n) % n);
      const dx = xi + i + px[k] - x, dy = yi + j + py[k] - y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    return d2 - d1;
  };
}
function puffs(seed: number, n: number) {
  const r = rng(seed), px = new Float32Array(n * n), py = new Float32Array(n * n), sz = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) { px[i] = r(); py[i] = r(); sz[i] = 0.62 + r() * 0.4; }
  return (u: number, v: number) => {
    const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y);
    let h = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const k = (((yi + j) % n + n) % n) * n + (((xi + i) % n + n) % n);
      const dx = xi + i + px[k] - x, dy = yi + j + py[k] - y, d = (dx * dx + dy * dy) / (sz[k] * sz[k]);
      if (d < 1) h = Math.max(h, Math.sqrt(1 - d) * sz[k]);
    }
    return h;
  };
}
function tex(data: Uint8Array) {
  const t = new DataTexture(data, N, N, RGBAFormat, UnsignedByteType);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

/** noise: R soft fbm, G foam lace (bright on bubble walls), B fine grain, A large fbm. normals: tileable ripples. */
export function makeNoise() {
  const f1 = fbm(1, 6, 5), f2 = fbm(99, 24, 4), f3 = fbm(55, 3, 5), wx = fbm(7, 5, 3), wy = fbm(8, 5, 3);
  const c1 = cells(3, 9), c2 = cells(4, 22), c3 = cells(5, 50);
  const a = new Uint8Array(N * N * 4), h = new Float32Array(N * N), n = new Uint8Array(N * N * 4);
  const r1 = fbm(21, 7, 5), r2 = fbm(33, 11, 4);
  const wrap = (x: number) => x - Math.floor(x);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, i = y * N + x;
    const du = wrap(u + (wx(u, v) - 0.5) * 0.12), dv = wrap(v + (wy(u, v) - 0.5) * 0.12);
    const edge = (d: number, w: number) => Math.max(0, 1 - d / w);
    const lace = Math.min(1, edge(c1(du, dv), 0.34) * 0.75 + edge(c2(du, dv), 0.42) * 0.55 + edge(c3(du, dv), 0.5) * 0.3);
    a[i * 4] = f1(u, v) * 255; a[i * 4 + 1] = lace * 255; a[i * 4 + 2] = f2(u, v) * 255; a[i * 4 + 3] = f3(u, v) * 255;
    // Ridged noise gives water its sharp little crests with round troughs.
    h[i] = (1 - Math.abs(r1(du, dv) * 2 - 1)) * 0.65 + (1 - Math.abs(r2(u, v) * 2 - 1)) * 0.35;
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    const gx = h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)];
    const gy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
    n[i * 4] = Math.max(0, Math.min(255, 127.5 - gx * 1500)); n[i * 4 + 1] = Math.max(0, Math.min(255, 127.5 - gy * 1500));
    n[i * 4 + 2] = h[i] * 255; n[i * 4 + 3] = 255;
  }
  // Puffs: overlapping round bumps, like cauliflower. RG = slope, B = height.
  const p1 = puffs(11, 5), p2 = puffs(12, 11), p3 = puffs(13, 25), ph = new Float32Array(N * N), p = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, du = wrap(u + (wx(u, v) - 0.5) * 0.08), dv = wrap(v + (wy(u, v) - 0.5) * 0.08);
    ph[y * N + x] = p1(du, dv) * 0.55 + p2(du, dv) * 0.3 + p3(u, v) * 0.15;
  }
  let lo = 9, hi = -9;
  for (const h of ph) { lo = Math.min(lo, h); hi = Math.max(hi, h); }
  for (let i = 0; i < ph.length; i++) ph[i] = (ph[i] - lo) / (hi - lo);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    const gx = ph[y * N + ((x + 1) % N)] - ph[y * N + ((x + N - 1) % N)], gy = ph[((y + 1) % N) * N + x] - ph[((y + N - 1) % N) * N + x];
    p[i * 4] = Math.max(0, Math.min(255, 127.5 - gx * 900)); p[i * 4 + 1] = Math.max(0, Math.min(255, 127.5 - gy * 900));
    p[i * 4 + 2] = ph[i] * 255; p[i * 4 + 3] = 255;
  }
  return { noise: tex(a), normals: tex(n), puffs: tex(p) };
}
