import type { Session } from '../game/session';
import { clamp } from '../game/rng';
import { WAVE } from '../game/tuning';
import { readPeel, type Wave, type WaveField } from '../world/waves';

const R = 190; // metres to each side of the peak that anyone cares about
export interface Pt { x: number; s: number }

/** How local surfers know this break: where sets land all along it, where the queue sits, and the ways back out. */
export class BreakMap {
  readonly peakX: number; readonly peakS: number;
  /** The queue runs down this shoulder: +1 = towards +x (lefts), -1 = towards -x (rights). */
  readonly side: 1 | -1;
  readonly spots: Pt[] = [];
  private readonly line = new Float32Array(R * 2 + 1); // where the biggest set waves break, per metre of beach

  constructor(readonly field: WaveField, readonly session: Session, places: number) {
    const S = session, main = S.peaks[1], bed = field.bed;
    this.peakX = main.x;
    const raw = new Float32Array(R * 2 + 1);
    for (let i = 0; i <= 2 * R; i++) {
      const x = main.x - R + i, need = S.H / WAVE.gamma; let at = 24;
      for (let s = 24; s < 215; s++) if (bed.depth(x, s) < need) at = s;
      raw[i] = at;
    }
    for (let i = 0; i <= 2 * R; i++) { let m = 0; for (let k = -3; k <= 3; k++) m = Math.max(m, raw[clamp(i + k, 0, 2 * R)]); this.line[i] = m; }
    this.peakS = raw[R];
    // The side with a wall that peels at a makeable speed. A channel to paddle back through settles a tie.
    const worth = (dir: 1 | -1) => {
      const k = dir > 0 ? main.kPos : main.kNeg;
      return (k > 0.6 ? 2 : 0) - Math.abs(k - 1.08) + (S.rip && Math.sign(S.rip.x - main.x) === dir ? 0.6 : 0) - this.lineAt(main.x + dir * 75) * 0.008;
    };
    this.side = worth(1) >= worth(-1) ? 1 : -1;
    // Everyone sits just outside the breaking line, so the queue bends down the shoulder and nobody blocks the rider.
    for (let k = 0; k < places; k++) {
      const x = main.x + this.side * (4 + 6.2 * k);
      let s = this.lineAt(x) + this.margin;
      if (k) s = Math.max(s, this.spots[k - 1].s - 5.2);
      this.spots.push({ x, s });
    }
  }
  get margin() { return 3.5 + 1.1 * this.session.H; }
  lineAt(x: number): number { return this.line[clamp(Math.round(x - this.peakX) + R, 0, 2 * R)]; }
  /** Is this point outside the place where sets break? */
  outside(x: number, s: number, slack = 2) { return s > this.lineAt(x) + this.margin - slack; }

  /** Next point to aim for on the way to (tx, ts), going around the breaking waves instead of through them. */
  route(x: number, s: number, tx: number, ts: number, out: Pt): Pt {
    const dx = tx - x;
    if (this.outside(x, s, 4)) {
      // Along the outside, never cutting the corner through the peak.
      const n = Math.max(1, Math.ceil(Math.abs(dx) / 5));
      for (let k = 1; k < n; k++) {
        const px = x + (dx * k) / n, ps = s + ((ts - s) * k) / n, clear = this.lineAt(px) + this.margin;
        if (ps < clear - 3) { out.x = px; out.s = clear + 1; return out; }
      }
      out.x = tx; out.s = ts; return out;
    }
    // Inside: get out where it is short and quiet, on this side of the peak.
    const from = x - this.peakX, sgn = Math.abs(from) < 6 ? this.side : Math.sign(from);
    let best = 1e9;
    for (let d = -80; d <= 80; d += 4) {
      const px = x + d, off = (px - this.peakX) * sgn;
      if (off < 12 || off > R - 25) continue;
      const line = this.lineAt(px), up = Math.max(0, line + this.margin - s);
      const cost = Math.hypot(d, up) + 1.4 * Math.max(0, line - s) + 0.25 * Math.abs(tx - px) - (this.session.rip ? 14 * this.field.bed.ripCurrent(px, 60) : 0);
      if (cost < best) { best = cost; out.x = px; out.s = line + this.margin + 1; }
    }
    if (best > 1e8) { out.x = x; out.s = this.lineAt(x) + this.margin; }
    return out;
  }

  /** Where and when to take this wave, or null if it is not worth having. `reach` = metres outside the breaking point. */
  takeoff(w: Wave, reach: number, both = false): { x: number; s: number; dir: 1 | -1; eta: number } | null {
    const f = w.forecast; if (!f) return null;
    for (const dir of both ? [this.side, -this.side as 1 | -1] : [this.side]) {
      const x = this.peakX + dir * 4.5, i = clamp(Math.round(x + 256), 0, 511), p = readPeel(w, x), v = dir > 0 ? p.pos : p.neg;
      if (f.t[i] === Infinity || v > 10 || v < 1.5) continue;
      return { x, s: f.s[i] + reach, dir, eta: f.t[i] - w.age };
    }
    return null;
  }
}
