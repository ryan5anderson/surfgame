import { expect, it } from 'vitest';
import { play } from './play';
// Each full session gets its own file so they run side by side.
it("a full session from sand to sand: 3,'long',{kind:'shoulder',ft:2.5}", { timeout: 60000 }, () => {
  const r = play(3,'long',{kind:'shoulder',ft:2.5,rides:1,max:900});
  expect(r.g.mode).toBe('done'); expect(r.g.rides.length).toBeGreaterThan(0); expect(r.ev.some((e) => e.t === 'caught')).toBe(true);
});
