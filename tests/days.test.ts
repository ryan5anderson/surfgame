import { describe, expect, it } from 'vitest';
import { makeSession, type DayKind } from '../src/game/session';
import { WaveField } from '../src/world/waves';
import { NX, X0 } from '../src/world/bathymetry';
const field = (seed: number, o = {}) => new WaveField(makeSession(seed, o));

describe('days', () => {
  it('gives every day a way out, and about a third of days a rip', () => {
    const count: Record<DayKind, number> = { rip: 0, shoulder: 0, lull: 0, heavy: 0 };
    for (let seed = 1; seed <= 400; seed++) {
      const s = makeSession(seed); count[s.kind]++;
      expect(!!s.rip).toBe(s.kind === 'rip');
      expect(s.lull).toBeGreaterThan(30); // long enough to sprint past the impact zone
      expect(s.peaks[1].kNeg > 0.5 || s.peaks[1].kPos > 0.5).toBe(true);
    }
    expect(count.rip / 400).toBeGreaterThan(0.27); expect(count.rip / 400).toBeLessThan(0.41);
    for (const k of Object.values(count)) expect(k).toBeGreaterThan(30);
  });

  it('a rip or shoulder has a line where waves break much closer in', () => {
    for (const kind of ['rip', 'shoulder'] as const) for (let seed = 1; seed <= 25; seed++) {
      const f = field(seed, { kind, faceFt: 5 }), w = f.spawn(f.session.H, true, 0), b = w.forecast!.s;
      const peak = b[Math.round(f.session.peaks[1].x - X0)];
      let min = 1e9; for (let i = 40; i < NX - 40; i++) min = Math.min(min, b[i]);
      expect(min).toBeLessThan(peak * 0.67);
    }
  });

});
