import { describe, expect, it } from 'vitest';
import { RECIPES } from '../src/audio/recipes';
import { peak, rms } from '../src/audio/dsp';

const LOOPS = new Set(['low', 'air', 'churn', 'foam', 'deepBubbles', 'ring', 'warm-lo', 'warm-hi', 'choir-lo', 'choir-hi', 'glass-hi', 'airSpace', 'dreamSpace']);
describe('drawn samples', () => {
  let total = 0, bytes = 0, slow = '';
  for (const [name, make] of RECIPES) it(name, () => {
    const t0 = performance.now(), c = make(), ms = performance.now() - t0; total += ms; bytes += c.ch.length * c.ch[0].length * 4; if (ms > 60) slow += ` ${name}:${ms.toFixed(0)}`;
    for (const x of c.ch) for (let i = 0; i < x.length; i++) if (!Number.isFinite(x[i])) throw new Error(`${name} has a bad sample at ${i}`);
    expect(rms(c.ch)).toBeGreaterThan(name.endsWith('Space') ? 1e-4 : 0.004); expect(peak(c.ch)).toBeLessThan(2.4);
    if (!LOOPS.has(name)) for (const x of c.ch) { expect(Math.abs(x[0])).toBeLessThan(1e-3); expect(Math.abs(x[x.length - 1])).toBeLessThan(1e-3); }
    // Loops join with no jump: the step over the seam is no bigger than the largest step inside.
    else if (!name.endsWith('Space')) for (const x of c.ch) { let m = 0; for (let i = 1; i < x.length; i++) m = Math.max(m, Math.abs(x[i] - x[i - 1])); expect(Math.abs(x[0] - x[x.length - 1])).toBeLessThan(m * 1.01); }
  });
  it('cost', () => { console.log(`all samples: ${total.toFixed(0)} ms, ${(bytes / 1e6).toFixed(1)} MB; slow:${slow}`); expect(total).toBeLessThan(6000); });
});
