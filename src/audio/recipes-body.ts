import { rng } from '../game/rng';
import { SR, ad, add, bubbles, buf, dc, filt, hump, lumps, mouth, padLoop, pink, shape, struck, tidy, voice, white, type Buf, type Clip } from './dsp';

/** The body, other people, and everything with a pitch. */

const mono = (x: Buf, level = 0.6, fi = 0.01, fo = 0.08) => tidy([dc(x)], level, 'peak', fi, fo);

// ---------------------------------------------------------------- breath and heart
/** Air going in. `hard` 0..1: from a quiet breath to a labouring one. */
export function inhale(hard: number, seed: number): Clip {
  const r = rng(seed * 101 + hard * 10), T = 1.15 - 0.45 * hard + 0.1 * r(), n = pink(T, r); for (let i = 0; i < n.length; i++) n[i] = n[i] * 0.6 + (r() * 2 - 1) * 0.22;
  const k = 0.92 + 0.16 * r(), h = hump(0, T, 0.62), l = lumps(r, 14, T), u = (t: number) => t / T;
  const o = mouth(n, [[(t) => (520 + 260 * u(t)) * k, 0.5, 2.4], [(t) => (1350 + 520 * u(t)) * k, 1, 2.6], [(t) => (2500 + 400 * u(t)) * k, 0.55, 3], [4300 * k, 0.14, 2]]);
  shape(o, (t) => h(t) * (1 - 0.35 * hard + 0.6 * hard * l(t)));
  return mono(filt(o, 'low', 5200, 0.6), 0.6, 0.03, 0.09);
}
export function exhale(hard: number, seed: number): Clip {
  const r = rng(seed * 103 + hard * 10), T = 1.45 - 0.55 * hard + 0.12 * r(), n = pink(T, r), k = 0.92 + 0.16 * r(), h = hump(0, T, 0.2 - 0.06 * hard), l = lumps(r, 10, T), u = (t: number) => t / T;
  const o = mouth(n, [[(t) => (720 - 230 * u(t)) * k, 1, 2], [(t) => (1240 - 260 * u(t)) * k, 0.7, 2.4], [2450 * k, 0.26, 2.6]]);
  if (hard > 0.6) { const v = mouth(voice(T, (t) => (132 - 24 * u(t)) * k, r, 0.12), [[560, 1, 3], [1050, 0.4, 4]]); shape(v, hump(0.02, T * 0.6, 0.25)); add(o, v, 0.07); }
  shape(o, (t) => h(t) * (0.75 + 0.4 * l(t)));
  return mono(filt(o, 'low', 4200, 0.6), 0.6, 0.02, 0.15);
}
/** The first breath after a hold-down: fast, wide open, a little voice in it. */
export function gasp(seed: number): Clip {
  const r = rng(seed * 107), T = 0.72 + 0.12 * r(), n = white(T, r), k = 0.94 + 0.12 * r(), u = (t: number) => Math.min(1, t / T);
  const o = mouth(n, [[(t) => (620 + 520 * u(t)) * k, 0.8, 2.6], [(t) => (1450 + 700 * u(t)) * k, 1, 2.8], [(t) => (2600 + 500 * u(t)) * k, 0.5, 3]]);
  const v = mouth(voice(T, (t) => (255 + 150 * u(t)) * k, r, 0.3), [[820, 1, 3], [1750, 0.7, 4]]); shape(v, hump(0.03, T * 0.8, 0.5)); add(o, v, 0.10);
  const h = hump(0, T, 0.42), l = lumps(r, 20, T); shape(o, (t) => h(t) * (0.8 + 0.35 * l(t)));
  return mono(filt(o, 'low', 5000, 0.6), 0.7, 0.012, 0.07);
}
export function cough(seed: number): Clip {
  const r = rng(seed * 109), n = 2 + Math.floor(r() * 2), T = 0.5 * n + 0.5, o = buf(T); let at = 0.02;
  for (let i = 0; i < n; i++) {
    const d = 0.3 + 0.1 * r(), a = 1 - 0.22 * i, k = 0.92 + 0.16 * r(), x = filt(white(d, r), 'low', 3600); shape(x, (t) => ad(0.007, 0.045)(t) + 0.3 * hump(0.05, d, 0.3)(t));
    const v = voice(d, (t) => (188 - 170 * t) * k, r, 0.5); shape(v, (t) => ad(0.02, 0.07)(t)); add(x, v, 0.55);
    const m = mouth(x, [[640 * k, 1, 2.2], [1320 * k, 0.75, 2.6], [2500 * k, 0.3, 2.6], [240, 0.5, 1.4]]); shape(m, hump(-0.012, d, 0.1)); add(o, m, a, at);
    bubbles(o, r, 7, () => at + 0.05 + r() * 0.2, 380, 1300, 0.05, { q: 6, rise: 0.8 }); at += d + 0.04 + 0.1 * r(); // the water in it
  }
  return mono(o, 0.7, 0.004, 0.12);
}
/** 0 = the first, lower beat; 1 = the second. The overtone keeps it audible on small speakers. */
export function heart(second: number): Clip {
  const r = rng(5 + second), T = 0.36, f = second ? 66 : 51, o = buf(T); let ph = 0;
  for (let i = 0; i < o.length; i++) { const t = i / SR; ph += (6.283 * f * (1 + 0.55 * Math.exp(-t / 0.022))) / SR; o[i] = (Math.sin(ph) + 0.62 * Math.sin(2 * ph + 0.5) + 0.34 * Math.sin(3 * ph) + 0.12 * Math.sin(4 * ph)) * ad(0.011, second ? 0.05 : 0.072)(t); }
  const n = filt(pink(T, r), 'low', 210); shape(n, ad(0.012, 0.04)); add(o, n, 0.9); return mono(o, 0.8, 0.004, 0.08);
}

// ---------------------------------------------------------------- someone calling across the water
/** Vowel shapes, first three resonances. */
const V = { a: [760, 1220, 2550], e: [520, 1780, 2500], i: [320, 2200, 2900], o: [480, 860, 2420], u: [340, 760, 2300] } as const;
/** No words: just the tune of a shout. Each entry is a pitch path and a slide between two vowels. */
const CALLS: { from: keyof typeof V; to: keyof typeof V; tune: [number, number][]; sec: number }[] = [
  { from: 'e', to: 'i', tune: [[0, 1], [0.25, 1.32], [1, 1.05]], sec: 0.52 }, // hey-like
  { from: 'o', to: 'i', tune: [[0, 0.95], [0.35, 1.4], [1, 1.2]], sec: 0.46 },
  { from: 'a', to: 'o', tune: [[0, 1.15], [0.3, 1.5], [0.55, 1.45], [1, 0.95]], sec: 0.78 },
  { from: 'u', to: 'u', tune: [[0, 1.1], [0.4, 1.75], [0.7, 1.8], [1, 1.5]], sec: 0.7 }, // a whoop
  { from: 'e', to: 'o', tune: [[0, 1.25], [0.35, 1.3], [0.42, 1.0], [1, 0.92]], sec: 0.68 },
  { from: 'a', to: 'i', tune: [[0, 0.9], [0.5, 1.12], [1, 1.45]], sec: 0.5 }, // a question
];
export const CALL_COUNT = CALLS.length;
export function call(i: number): Clip {
  const c = CALLS[i % CALLS.length], r = rng(i * 131 + 9), T = c.sec + 0.1, f0 = 172;
  const tune = (t: number) => { const u = Math.min(1, t / c.sec); let k = 0; while (k < c.tune.length - 2 && c.tune[k + 1][0] < u) k++; const [a, x] = c.tune[k], [b, y] = c.tune[k + 1], v = (u - a) / (b - a), s = v * v * (3 - 2 * v); return f0 * (x + (y - x) * s) * (1 + 0.008 * Math.sin(t * 34)); };
  const go = (n: number) => (t: number) => { const u = Math.min(1, Math.max(0, (t / c.sec - 0.2) / 0.55)), s = u * u * (3 - 2 * u); return V[c.from][n] + (V[c.to][n] - V[c.from][n]) * s; };
  const o = mouth(voice(T, tune, r, 0.07), [[go(0), 1, 4], [go(1), 1.15, 6], [go(2), 0.6, 7], [180, 0.05, 1]]), h = hump(0, c.sec + 0.06, 0.24); shape(o, h);
  return mono(filt(filt(o, 'low', 3800, 0.6), 'high', 260), 0.7, 0.015, 0.09);
}

// ---------------------------------------------------------------- tones
/** Glass: struck softly. High partials go first, so it warms as it fades. */
export const glass = (f0: number) => struck(f0, [[1, 1, 1.5], [2.003, 0.3, 0.8], [3.01, 0.13, 0.4], [4.17, 0.10, 0.24], [5.43, 0.045, 0.12], [0.5, 0.10, 0.9]], 4.2, 0.006, 21);
/** Bell: rounder and longer, with a slow shimmer from two near-equal partials. */
export const bell = (f0: number) => struck(f0, [[1, 1, 2.4], [1.0024, 0.3, 2.2], [2.0, 0.24, 1.5], [2.756, 0.10, 0.7], [4.07, 0.05, 0.4]], 6.5, 0.012, 22);
/** Soft pluck, for the pulse under a ride. */
export function pluck(f0: number): Clip { const T = 1.2, r = rng(23), o = buf(T); for (let n = 1; n <= 9; n++) { const g = buf(T); let ph = r() * 0.5; for (let i = 0; i < g.length; i++) { ph += (6.283 * f0 * n) / SR; g[i] = Math.sin(ph) * Math.exp((-i / SR) * (3.2 + 3.4 * n)); } add(o, g, 1 / n ** 1.5); } return { ...tidy([o], 0.6, 'peak', 0.006, 0.3), base: f0 }; }

const lobes = (hz: number, fs: readonly number[], w = 0.16) => fs.reduce((s, f, i) => s + Math.exp(-(Math.log(hz / f) ** 2) / (2 * w * w)) / (1 + i * 0.7), 0);
/** Warm strings-like ensemble. */
export const padWarm = (f0: number) => padLoop(f0, (n, hz) => (1 / n ** 1.02) * Math.exp(-hz / 2300), 17, 31);
/** A choir that never takes a breath. */
export const padChoir = (f0: number) => padLoop(f0, (n, hz) => (1 / n ** 0.8) * (0.05 + lobes(hz, [620, 1050, 2600])) * Math.exp(-hz / 4200), 24, 32);
/** Air and glass: few, high, wide partials. */
export const padGlass = (f0: number) => padLoop(f0, (n, hz) => ([0, 1, 0.5, 0.05, 0.34, 0.03, 0.12, 0.02, 0.10][n] ?? 0) * Math.exp(-hz / 5200), 11, 33);
/** Two thin tones a hair apart, for ears that took a hit. */
export function ringLoop(): Clip { const sec = 4, o = [buf(sec), buf(sec)]; const fs = [[3520, 1], [3522.5, 0.7], [4711.25, 0.22]]; for (const [s, x] of o.entries()) for (const [f, a] of fs) for (let i = 0; i < x.length; i++) x[i] += a * 0.2 * Math.sin((6.2831853 * f * i) / SR + s * 1.3); return { rate: SR, ch: o as Buf[] }; }
