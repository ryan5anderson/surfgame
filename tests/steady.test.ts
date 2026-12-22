import { describe, expect, it } from 'vitest';
import { makeSession } from '../src/game/session';
import { WaveField } from '../src/world/waves';
import { Trial } from './lineup-bot';

describe('constant waves', () => {
  it('come evenly and at full size, whatever the day', () => {
    for (const ft of [2, 4, 6, 10]) for (let seed = 1; seed <= 10; seed++) {
      const S = makeSession(seed, { faceFt: ft, steady: true }), q = new WaveField(S).upcoming();
      expect(q.every((w) => w.set && w.H0 > S.H * 0.88)).toBe(true);
      for (let i = 1; i < q.length; i++) expect(q[i].at - q[i - 1].at).toBeLessThan(12);
    }
  });
  it('leave ordinary days as they were', () => { const a = makeSession(5), q = new WaveField(a).upcoming(); expect(a.steady).toBe(false); expect(q.some((w) => !w.set)).toBe(true); expect(q.some((w) => w.set)).toBe(true); });
  for (const seed of [1, 2, 3]) it(`give a patient surfer wave after wave (day ${seed})`, () => {
    const T = new Trial(seed, 'patient', { ft: 4, steady: true, count: 3 }), rides: number[] = []; let was = '';
    T.run(240, (t) => { if (t.g.mode === 'ride' && was !== 'ride') rides.push(Math.round(t.t)); was = t.g.mode; return false; });
    console.log('rides at', rides.join(' '), 'tension', T.peakTension.toFixed(2)); expect(rides.length).toBeGreaterThanOrEqual(3); expect(rides[0]).toBeLessThan(75);
  }, 60000);
});
