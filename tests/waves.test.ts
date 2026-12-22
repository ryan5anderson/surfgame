import { describe, expect, it } from 'vitest';
import { makeSession } from '../src/game/session';
import { PEEL_MAX, WaveField, readPeel } from '../src/world/waves';
import { frontLen, frontPt, plainY } from '../src/world/profile';
import { X0 } from '../src/world/bathymetry';

const field = (seed: number, o = {}) => new WaveField(makeSession(seed, o));
/** Bar slope facing one side of the main peak, steep enough to peel. */
describe('waves', () => {
  it('peel the way the sandbar points', () => {
    let right = 0, total = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const f = field(seed, { faceFt: 5 }), w = f.spawn(f.session.H, true, 0), p = f.session.peaks[1];
      const r = readPeel(w, p.x);
      total += 2;
      if (r.neg < PEEL_MAX === p.kNeg > 0.5) right++;
      if (r.pos < PEEL_MAX === p.kPos > 0.5) right++;
    }
    expect(right / total).toBeGreaterThan(0.93);
  });

  it('really break where and when the forecast says', () => {
    const f = field(4, { faceFt: 5, kind: 'shoulder' });
    f.waves = [];
    const w = f.spawn(f.session.H, true, 0), px = Math.round(f.session.peaks[1].x - X0);
    while (w.b[px] <= 0 && w.age < 120) f.step(1 / 60);
    expect(Math.abs(w.age - w.forecast!.t[px])).toBeLessThan(0.7);
    expect(Math.abs(w.s[px] - w.forecast!.s[px])).toBeLessThan(4);
  });

  it('bigger swells break further out', () => {
    const at = (ft: number) => { const f = field(9, { faceFt: ft, kind: 'shoulder' }); const w = f.spawn(f.session.H, true, 0); return w.forecast!.s[Math.round(f.session.peaks[1].x - X0)]; };
    expect(at(9)).toBeGreaterThan(at(5) + 15);
    expect(at(5)).toBeGreaterThan(at(2.5) + 15);
  });

  it('come in sets with lulls between', () => {
    const f = field(2, { faceFt: 5, kind: 'lull' });
    const q = f.upcoming(), sets: number[] = [];
    let run = 0;
    for (const w of q) if (w.set) run++; else if (run) { sets.push(run); run = 0; }
    expect(sets.length).toBeGreaterThan(1);
    for (const n of sets) { expect(n).toBeGreaterThanOrEqual(2); expect(n).toBeLessThanOrEqual(7); }
    const small = q.filter((w) => !w.set).every((w) => w.H0 < f.session.H * 0.5);
    expect(small).toBe(true);
  });

  it('has no gaps in its shape at any breaking stage', () => {
    for (const H of [0.6, 1.5, 3]) for (let b = 0; b <= 2; b += 0.1) {
      const w = { H, st: 1, b, hol: 0.7 }; let p: [number, number] = [0, 0];
      frontPt(0, w, p); const start = [...p]; expect(Math.abs(start[1] - plainY(0, w))).toBeLessThan(0.02 * H + 0.01);
      for (let k = 1; k <= 170; k++) { const o = [...p]; frontPt(k / 200, w, p); expect(Math.hypot(p[0] - o[0], p[1] - o[1])).toBeLessThan(0.2 * H + 0.1); }
      frontPt(1, w, p); // the flat water beyond u = 0.85 is coarse on purpose
      expect(Math.abs(p[0] - frontLen(H, 1))).toBeLessThan(0.01);
    }
  });
});
