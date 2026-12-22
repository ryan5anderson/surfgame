import { clamp, smooth } from '../game/rng';
import type { Seabed } from './bathymetry';
import { noise2 } from './beach-noise';

/** Flat spots cut into the dunes so buildings and vehicles sit level. */
export interface Pad { x: number; z: number; r: number }

// Beach cross-section as [z, slope] pairs: beach face, steeper berm, flat top, gentle rise, dunes, back of the dunes.
const SLOPES: [number, number][] = [[0, 0.055], [9, 0.055], [12, 0.1], [15.5, 0.075], [19, -0.012], [27, -0.012], [34, 0.03], [56, 0.045], [66, 0.1], [92, 0.09], [118, 0.0], [150, 0.01], [400, 0.02]];
const PZ = 0.25, profile = new Float32Array(1600);
for (let i = 1, k = 0; i < profile.length; i++) {
  const z = (i - 0.5) * PZ;
  while (k < SLOPES.length - 2 && z > SLOPES[k + 1][0]) k++;
  const [a, sa] = SLOPES[k], [b, sb] = SLOPES[k + 1];
  profile[i] = profile[i - 1] + (sa + (sb - sa) * smooth(a, b, z)) * PZ;
}
const profileAt = (z: number) => { const f = clamp(z / PZ, 0, profile.length - 1.01), i = f | 0; return profile[i] + (profile[i + 1] - profile[i]) * (f - i); };

function dune(x: number, z: number): number {
  // Long crests with a smooth windward side and a sharper lee.
  const wx = x + 14 * noise2(x * 0.013, z * 0.02 + 4), wz = z + 9 * noise2(x * 0.017 + 8, z * 0.015);
  const n = noise2(wx * 0.021 + 3.1, wz * 0.042), m = noise2(wx * 0.05 + 11, wz * 0.09);
  const crest = 1 - Math.sqrt(n * n + 0.003);
  return crest * crest * crest * 7 + m * 0.9;
}

export function makeSandShape(bed: Seabed, pads: Pad[]) {
  const raw = (x: number, z: number): number => {
    if (z <= 0) return -bed.depth(x, -z);
    // The line of the berm wanders, so the edge of the beach is a slow curve and not a ruler line.
    const meander = (5 * noise2(x * 0.017, 2.5) + 2.2 * noise2(x * 0.047, 9.5)) * smooth(5, 16, z);
    let y = profileAt(Math.max(z + meander, z * 0.6));
    const soft = smooth(9, 26, z);
    y += soft * (0.85 * noise2(x * 0.031, z * 0.048) + 0.3 * noise2(x * 0.08 + 5, z * 0.11));
    y += smooth(5, 12, z) * (1 - smooth(16, 24, z)) * 0.16 * noise2(x * 0.075, 3.3); // cusps
    // The ends of the beach climb towards the headlands.
    const ends = smooth(165, 290, Math.abs(x)) * smooth(2, 40, z);
    y += ends * 6;
    const d = smooth(54, 88, z + 9 * noise2(x * 0.02, 7.7));
    if (d > 0) y += d * dune(x, z);
    return y;
  };
  const padY = pads.map((p) => raw(p.x, p.z));
  return (x: number, z: number): number => {
    let y = raw(x, z);
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i], d = Math.hypot(x - p.x, z - p.z);
      if (d < p.r * 2.4) y += (padY[i] - y) * (1 - smooth(p.r, p.r * 2.4, d));
    }
    return y;
  };
}

/** A height field on a grid with uneven spacing. `at` returns exactly the height of the drawn triangles. */
export class Terrain {
  readonly y: Float32Array;
  readonly nrm: Float32Array;
  constructor(readonly xs: number[], readonly zs: number[], readonly shape: (x: number, z: number) => number) {
    const nx = xs.length, nz = zs.length;
    this.y = new Float32Array(nx * nz); this.nrm = new Float32Array(nx * nz * 3);
    for (let j = 0, o = 0; j < nz; j++) for (let i = 0; i < nx; i++, o++) this.y[o] = shape(xs[i], zs[j]);
    for (let j = 0, o = 0; j < nz; j++) for (let i = 0; i < nx; i++, o++) {
      const a = Math.max(0, i - 1), b = Math.min(nx - 1, i + 1), c = Math.max(0, j - 1), d = Math.min(nz - 1, j + 1);
      const gx = (this.y[j * nx + b] - this.y[j * nx + a]) / (xs[b] - xs[a]), gz = (this.y[d * nx + i] - this.y[c * nx + i]) / (zs[d] - zs[c]);
      const l = Math.hypot(gx, 1, gz);
      this.nrm[o * 3] = -gx / l; this.nrm[o * 3 + 1] = 1 / l; this.nrm[o * 3 + 2] = -gz / l;
    }
  }
  private static find(a: number[], v: number): number {
    let lo = 0, hi = a.length - 2;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (a[m] <= v) lo = m; else hi = m - 1; }
    return lo;
  }
  at(x: number, z: number): number {
    const { xs, zs, y } = this, nx = xs.length, i = Terrain.find(xs, x), j = Terrain.find(zs, z);
    const u = clamp((x - xs[i]) / (xs[i + 1] - xs[i])), v = clamp((z - zs[j]) / (zs[j + 1] - zs[j]));
    const a = y[j * nx + i], b = y[j * nx + i + 1], c = y[(j + 1) * nx + i], d = y[(j + 1) * nx + i + 1];
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }
  /** Surface slope at a point: unit normal. */
  normalAt(x: number, z: number, e = 0.6): [number, number, number] {
    const gx = (this.at(x + e, z) - this.at(x - e, z)) / (2 * e), gz = (this.at(x, z + e) - this.at(x, z - e)) / (2 * e), l = Math.hypot(gx, 1, gz);
    return [-gx / l, 1 / l, -gz / l];
  }
  index(): Uint32Array {
    const nx = this.xs.length, nz = this.zs.length, idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
    let o = 0;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      idx[o++] = a; idx[o++] = c; idx[o++] = b; idx[o++] = b; idx[o++] = c; idx[o++] = d; // split along b-c, as `at` assumes
    }
    return idx;
  }
}

/** Grid lines: `parts` is a list of [end, spacing at that end]; spacing changes smoothly between them. */
export function gridLines(start: number, parts: [number, number][]): number[] {
  const out = [start]; let v = start, from = start, sp = parts[0][1];
  for (const [end, s1] of parts) {
    const s0 = sp;
    while (v < end - 1e-6) {
      const step = s0 + (s1 - s0) * clamp((v - from) / (end - from));
      v = v + step * 1.5 > end ? end : v + step;
      out.push(v);
    }
    from = end; sp = s1;
  }
  return out;
}
