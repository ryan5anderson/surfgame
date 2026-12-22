import type { Session } from '../game/session';
import { smooth } from '../game/rng';

export const NX = 512; // slices along the beach
export const X0 = -256; // x of slice 0
export const DX = 1; // metres per slice

/** Depth of a plain beach with no bars, at distance s offshore. */
export function baseDepth(s: number): number {
  if (s <= 0) return s * 0.055; // beach face, negative = dry sand
  return 0.42 * (1 - Math.exp(-s / 9)) + 0.62 * Math.pow(s / 70, 2.35);
}

// Looked up millions of times a second, so it is tabulated. Offshore the curve is smooth enough that nothing is lost.
const LUT_N = 2400, LUT_STEP = 0.25, LUT = Float64Array.from({ length: LUT_N + 2 }, (_, i) => baseDepth(i * LUT_STEP));
const fastDepth = (s: number) => { const f = Math.min(LUT_N, s / LUT_STEP), i = f | 0; return LUT[i] + (LUT[i + 1] - LUT[i]) * (f - i); };

/** The seabed. Bars shift the whole depth profile seaward or shoreward, so breaking follows from depth alone. */
export class Seabed {
  readonly bar = new Float32Array(NX); // seaward shift of the break line per slice, m
  readonly scour = new Float32Array(NX); // rip channel strength 0..1 per slice

  constructor(readonly session: Session) {
    const raw = new Float32Array(NX);
    for (let i = 0; i < NX; i++) {
      const x = X0 + i * DX;
      let b = -session.floor;
      for (const p of session.peaks) {
        const d = x - p.x;
        b = Math.max(b, p.out - Math.abs(d) * (d < 0 ? p.kNeg : p.kPos));
      }
      raw[i] = b;
      if (session.rip) {
        const q = (x - session.rip.x) / session.rip.width;
        this.scour[i] = Math.exp(-q * q * q * q);
      }
    }
    // Sand has no sharp corners.
    const R = 7;
    for (let i = 0; i < NX; i++) {
      let sum = 0, w = 0;
      for (let k = -R; k <= R; k++) {
        const j = Math.min(NX - 1, Math.max(0, i + k));
        const g = Math.exp(-(k * k) / 24);
        sum += raw[j] * g;
        w += g;
      }
      this.bar[i] = sum / w;
    }
  }

  private at(a: Float32Array, x: number): number {
    const f = Math.min(NX - 1.001, Math.max(0, (x - X0) / DX));
    const i = f | 0;
    return a[i] + (a[i + 1] - a[i]) * (f - i);
  }

  depth(x: number, s: number): number {
    if (s <= 0) return baseDepth(s);
    const bar = this.at(this.bar, x) * smooth(6, 48, s);
    const d = fastDepth(Math.max(0.5, s - bar));
    return !this.session.rip ? d : d + this.at(this.scour, x) * 1.3 * smooth(8, 40, s) * (1 - smooth(130, 190, s));
  }

  depthSlice(i: number, s: number): number {
    if (s <= 0) return baseDepth(s);
    const d = fastDepth(Math.max(0.5, s - this.bar[i] * (s > 48 ? 1 : smooth(6, 48, s))));
    return this.scour[i] < 1e-4 ? d : d + this.scour[i] * 1.3 * smooth(8, 40, s) * (1 - smooth(130, 190, s));
  }

  /** Seaward current in m/s at a point (rip only). */
  ripCurrent(x: number, s: number): number {
    if (!this.session.rip) return 0;
    return this.session.rip.speed * this.at(this.scour, x) * smooth(6, 25, s) * (1 - smooth(120, 165, s));
  }
}
