import { rng } from '../game/rng';
import { SR, add, buf, filt, gain, rms, shape, white, type Buf, type Clip } from './dsp';

/** Generated reverbs. Three bands fade at their own speed, so highs leave first, as they do in air. */
function space(sec: number, pre: number, swell: number, fade: [number, number, number], mix: [number, number, number], echoes: [number, number][], seed: number): Clip {
  const r = rng(seed), ch = [0, 1].map((side) => {
    const o = buf(sec), rise = (t: number) => (t < pre ? 0 : Math.min(1, (t - pre) / swell));
    const bands: ['low' | 'band' | 'high', number, number][] = [['low', 420, 0.6], ['band', 1100, 0.5], ['high', 2800, 0.6]];
    bands.forEach(([m, f, q], b) => { const n = filt(white(sec, r), m, f, q); if (m === 'high') filt(n, 'low', 7000, 0.6); const e = rms([n]); shape(n, (t) => rise(t) ** 1.5 * Math.exp((-6.9 * Math.max(0, t - pre)) / fade[b])); add(o, n, mix[b] / e); });
    for (const [at, a] of echoes) { const n = filt(white(0.09, r), 'low', 1400, 0.6); shape(n, (t) => Math.sin(Math.min(1, t / 0.09) * Math.PI) ** 2); add(o, n, a * mix[1] * 3, at + side * 0.013); }
    filt(o, 'high', 70); shape(o, (t) => Math.min(1, (sec - t) / 0.4)); return o;
  });
  let e = 0; for (const c of ch) for (let i = 0; i < c.length; i++) e += c[i] * c[i];
  const g = 1 / Math.sqrt(e / 2); ch.forEach((c) => gain(c as Buf, g)); return { rate: SR, ch: ch as Buf[] };
}
/** Open air over water, with dunes and headlands giving a little back. */
export const airSpace = () => space(2.6, 0.018, 0.03, [2.3, 1.7, 0.8], [0.5, 0.75, 0.2], [[0.17, 0.5], [0.29, 0.34], [0.46, 0.2]], 61);
/** The dream: very long, slow to bloom. */
export const dreamSpace = () => space(6.5, 0.035, 0.16, [5.2, 6.4, 3.4], [0.4, 1, 0.2], [], 62);
