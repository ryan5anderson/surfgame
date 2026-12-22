import { rng } from '../game/rng';
import { SR, ad, add, brown, bubble, bubbles, buf, dc, drive, filt, gain, hump, lumps, pink, rms, seamless, shape, tidy, white, type Buf, type Clip } from './dsp';

/** How water sounds are drawn. Levels are set here only so that clips of one kind match; loudness in the game lives in tuning.ts. */

const stereo = (f: (side: number) => Buf): [Buf, Buf] => [f(0), f(1)];
const loop = (c: Buf[], rate = SR): Clip => { const g = 0.18 / rms(c); c.forEach((x) => gain(x, g)); return { rate, ch: c }; };

// ---------------------------------------------------------------- beds (seamless loops, all at the same loudness)
/** Deep water weight, 25-250 Hz. */
export const lowLoop = () => { const r = rng(11), R = SR / 2; return loop(stereo(() => seamless(filt(filt(brown(13.5, r, R), 'high', 42, 0.707, R), 'low', 260, 0.6, R), 1.5, R)), R); };
/** Even, soft noise for surf far away, wind and the board. */
export const airLoop = () => { const r = rng(12); return loop(stereo(() => seamless(filt(pink(11.2, r), 'high', 70), 1.2))); };
/** Tumbling water: noise that keeps collapsing over itself. */
export const churnLoop = () => {
  const r = rng(13), T = 12.3;
  return loop(stereo(() => {
    const a = filt(pink(T, r), 'band', 330, 0.5), b = filt(pink(T, r), 'band', 900, 0.6), c = filt(brown(T, r), 'high', 45);
    const la = lumps(r, 5, T), lb = lumps(r, 11, T), lc = lumps(r, 2.3, T);
    shape(a, (t) => 0.45 + 0.9 * la(t) ** 1.6); shape(b, (t) => 0.3 + 1.1 * lb(t) ** 2); shape(c, (t) => 0.5 + 0.8 * lc(t));
    return seamless(add(add(a, b, 0.62), c, 0.5), 1.3);
  }));
};
/** Foam: a dense field of tiny bubbles bursting, over a breath of air. */
export const foamLoop = () => {
  const r = rng(14), T = 9.1;
  return loop(stereo(() => {
    const x = filt(filt(white(T, r), 'high', 1900, 0.6), 'low', 7200, 0.6), l = lumps(r, 7, T); shape(x, (t) => 0.10 + 0.16 * l(t) ** 2);
    const b = buf(T); bubbles(b, r, 15000, () => r() * (T - 0.02), 900, 8200, 0.5, { q: 7, bias: 0.55, rise: 0.1, tilt: -0.25 });
    return seamless(filt(add(x, b), 'low', 8200, 0.6), 0.5);
  }));
};
/** Streams of large bubbles going up past the ears. */
export const deepBubbleLoop = () => {
  const r = rng(15), T = 10.4, R = SR / 2;
  return loop(stereo(() => {
    const x = buf(T, R); for (let k = 0; k < 16; k++) { const at = r() * (T - 1.1), n = 5 + r() * 14, f = 170 + r() * 380; for (let i = 0; i < n; i++) bubble(x, at + (i / n) * 0.9 + r() * 0.05, f * (0.8 + 0.5 * r() + (0.4 * i) / n), 0.3 + r() * 0.6, 9 + r() * 8, 0.35, R); }
    return seamless(add(x, filt(brown(T, r, R), 'band', 190, 0.8, R), 0.10), 0.4, R);
  }), R);
};

// ---------------------------------------------------------------- a lip landing
/** Face height of each impact size, metres. */
export const IMPACT_H = [0.4, 0.9, 1.7, 3.2];
export function impact(size: number, seed: number): Clip {
  const H = IMPACT_H[size], r = rng(seed * 97 + size), T = Math.min(4.2, 1.3 + 1.05 * H), f0 = 46 + 78 / (0.45 + H), slaps = 4 + Math.round(3 * H), spread = 0.03 + 0.045 * H;
  // The crack: several sheets of water slapping down almost together.
  const hits = Array.from({ length: slaps }, (_, i) => ({ t: 0.004 + (i ? r() ** 1.4 * spread : 0), a: i ? 0.25 + 0.6 * r() : 1, pan: r() }));
  const boomN = filt(filt(brown(T, r), 'low', f0 * 3.2), 'high', 32), boom = buf(T); let ph = 0;
  for (let i = 0; i < boom.length; i++) { const t = i / SR, f = f0 * (1 + 0.9 * Math.exp(-t / 0.045)); ph += (f * 6.283) / SR; boom[i] = Math.sin(ph) * ad(0.012 + 0.006 * H, 0.09 + 0.12 * H, 0.004)(t); }
  // Mostly shaped noise. A clear note would turn the wave into a drum; only the largest get a hint of one.
  shape(boomN, ad(0.014 + 0.016 * H, 0.16 + 0.22 * H, 0.004)); gain(boom, 0.08 + 0.10 * H); add(boom, boomN, 1.6); drive(boom, 1.5);
  const ch = stereo((side) => {
    const o = buf(T);
    for (const h of hits) { const n = filt(filt(white(0.16, r), 'band', (2500 / (0.7 + 0.55 * H)) * (0.7 + 0.6 * r()), 0.7), 'low', 5200); shape(n, ad(0.0016 + 0.001 * H, 0.012 + 0.012 * H)); add(o, n, h.a * (side ? 0.45 + 0.55 * h.pan : 1 - 0.55 * h.pan) * (1.35 - 0.12 * H), h.t); }
    // The eruption after it, closing down as the air leaves.
    const e = white(T, r), l = lumps(r, 9, T), a = ad(0.05 + 0.07 * H, 0.26 + 0.27 * H, 0.012); filt(e, 'low', (t) => 420 + (4300 / (0.65 + 0.4 * H)) * Math.exp(-t / (0.22 + 0.2 * H)), 0.6); filt(e, 'high', 90); shape(e, (t) => a(t) * (0.45 + 0.8 * l(t))); add(o, e, 0.95 + 0.12 * H);
    const w = filt(pink(T, r), 'band', (t) => 150 + 520 * Math.exp(-t / 0.5) / (0.6 + 0.4 * H), 0.6), a2 = ad(0.09 + 0.08 * H, 0.35 + 0.34 * H, 0.01); shape(w, a2); add(o, w, 2.1 + 0.6 * H);
    const b = buf(T); bubbles(b, r, Math.round(320 + 260 * H), () => 0.06 + (T - 0.2) * r() ** 2.2, 420, 5200, 0.3, { q: 10, bias: 0.9 }); add(o, b, 0.4);
    return dc(add(o, boom, 0.5 + 0.2 * H));
  });
  return tidy(ch, 0.9, 'peak', 0.0015, 0.5);
}

// ---------------------------------------------------------------- the water's edge, the board, the hands
export function splash(size: number, seed: number): Clip { // 0 small .. 2 big
  const r = rng(seed * 31 + size), T = 0.8 + 0.5 * size;
  return tidy(stereo(() => {
    const o = buf(T), n = filt(filt(white(T, r), 'low', (t) => 1300 + 5200 * Math.exp(-t / 0.09), 0.6), 'high', 260), l = lumps(r, 22, T), a = ad(0.008 + 0.006 * size, 0.07 + 0.06 * size); shape(n, (t) => a(t) * (0.5 + 0.7 * l(t))); add(o, n, 0.6);
    const low = filt(pink(T, r), 'band', (t) => 260 + 260 * Math.exp(-t / 0.1), 0.8); shape(low, ad(0.02, 0.1 + 0.07 * size)); add(o, low, 1.1);
    bubble(o, 0.03 + r() * 0.02, 210 - 34 * size, 0.42, 5, 0.6); bubbles(o, r, 30 + 40 * size, () => 0.03 + (T - 0.15) * r() ** 1.7, 480, 3600, 0.2, { q: 13 });
    return dc(o);
  }), 0.8);
}
/** Little slaps of water against a board or a post. */
export function lap(seed: number): Clip { const r = rng(seed * 57 + 5), T = 0.75; return tidy(stereo(() => { const o = filt(pink(T, r), 'band', (t) => 420 + 500 * hump(0, 0.4, 0.4)(t), 0.9); shape(o, hump(0, 0.42 + r() * 0.2, 0.3)); gain(o, 0.22); bubbles(o, r, 9, () => 0.05 + r() * 0.42, 260, 950, 0.34, { q: 8, rise: 0.5 }); return dc(o); }), 0.7, 'peak', 0.01, 0.15); }
/** A small wave running up the sand, then sinking into it. */
export function runup(seed: number): Clip {
  const r = rng(seed * 71 + 3), T = 5.2;
  return tidy(stereo(() => {
    const o = filt(pink(T, r), 'band', (t) => 380 + 900 * hump(0, 2.4, 0.4)(t), 0.5); const l = lumps(r, 6, T), h = hump(0, 2.9, 0.36); shape(o, (t) => h(t) * (0.6 + 0.6 * l(t)));
    const f = buf(T); bubbles(f, r, 3600, () => { const u = r(); return 0.35 + (T - 0.6) * (0.25 + 0.75 * u) * Math.pow(r(), 0.45) * 0.98; }, 1500, 7800, 0.3, { q: 9 }); shape(f, hump(0.2, T, 0.36)); add(o, f, 0.5);
    const a = filt(filt(white(T, r), 'high', 2400), 'low', 7000); shape(a, (t) => 0.10 * hump(0.3, T - 0.2, 0.34)(t)); return dc(add(o, a));
  }), 0.7, 'peak', 0.05, 0.6);
}
export function step(kind: 'dry' | 'wet' | 'wade', seed: number): Clip {
  const r = rng(seed * 113 + kind.length * 7), two = (t: number) => hump(0, 0.1, 0.22)(t) + 0.75 * hump(0.09, 0.27, 0.35)(t);
  if (kind === 'dry') { // sand grains sliding: heel, then the push of the toes
    const T = 0.36, th = buf(T); bubble(th, 0.006, 82, 0.5, 3.2, 0); return tidy(stereo(() => {
      const o = filt(filt(white(T, r), 'band', 1150, 0.5), 'low', 3400); shape(o, (t) => two(t) * 0.42);
      for (let i = 0; i < 150; i++) { const t = r() < 0.55 ? r() * 0.085 : 0.1 + r() * 0.14, g = filt(white(0.006, r), 'band', 1200 + 3300 * r(), 1.1); shape(g, hump(0, 0.0055, 0.2)); add(o, g, (0.25 + r() ** 3 * 0.9) * two(t + 0.012) * 0.6, t); }
      return dc(add(filt(o, 'low', 4600), th, 0.42));
    }), 0.7, 'peak', 0.004, 0.05);
  }
  if (kind === 'wet') { const T = 0.42, th = buf(T); bubble(th, 0.004, 96, 0.7, 3.4, 0); return tidy(stereo(() => {
    const o = filt(filt(white(T, r), 'band', 720, 0.7), 'low', 2600); const a = ad(0.004, 0.026), b = hump(0.12, 0.3, 0.6); shape(o, (t) => 0.8 * a(t) + 0.22 * b(t)); bubbles(o, r, 9, () => 0.12 + r() * 0.16, 320, 1500, 0.24, { q: 7, rise: 0.7 }); return dc(add(o, th, 0.6)); }), 0.7, 'peak', 0.003, 0.06); }
  const T = 0.95; return tidy(stereo(() => { // pushing a leg through water
    const o = filt(pink(T, r), 'band', (t) => 260 + 800 * hump(0, 0.62, 0.45)(t), 0.8), l = lumps(r, 16, T), h = hump(0, 0.66, 0.32); shape(o, (t) => h(t) * (0.45 + 0.9 * l(t)));
    const s = filt(filt(white(T, r), 'high', 1500), 'low', 5200); shape(s, (t) => 0.16 * hump(0.02, 0.4, 0.25)(t) * (0.3 + l(t))); add(o, s);
    bubbles(o, r, 26, () => 0.05 + r() * 0.7, 330, 2300, 0.24, { q: 11, rise: 0.4 }); return dc(o);
  }), 0.75, 'peak', 0.012, 0.15);
}
export function stroke(hard: boolean, seed: number): Clip {
  const r = rng(seed * 29 + (hard ? 1000 : 0)), T = hard ? 0.95 : 1.25, p0 = hard ? 0.03 : 0.05, p1 = hard ? 0.5 : 0.8;
  return tidy(stereo(() => {
    const o = filt(pink(T, r), 'band', (t) => (hard ? 330 : 260) + (hard ? 760 : 480) * hump(p0, p1, 0.55)(t), 0.85), l = lumps(r, 12, T), h = hump(p0, p1, 0.5); shape(o, (t) => h(t) * (0.5 + 0.8 * l(t))); gain(o, 0.9);
    const e = filt(filt(white(0.3, r), 'high', hard ? 700 : 1100), 'low', hard ? 5200 : 3800); shape(e, ad(0.005, hard ? 0.05 : 0.022)); add(o, e, hard ? 0.42 : 0.14); // hand going in
    bubble(o, 0.012, (hard ? 230 : 320) * (0.85 + 0.3 * r()), hard ? 0.4 : 0.3, 5, 0.9);
    bubbles(o, r, hard ? 22 : 9, () => p1 * 0.6 + r() * (T - p1 * 0.6 - 0.15), 700, 3200, 0.15, { q: 16, rise: 0.25 }); // drips on the way back
    return dc(o);
  }), 0.75, 'peak', 0.004, 0.12);
}
/** Going under: a slap, then everything folding down. */
export function plunge(seed: number): Clip {
  const r = rng(seed * 83), T = 1.7;
  return tidy(stereo(() => {
    const o = filt(white(T, r), 'low', (t) => 170 + 4200 * Math.exp(-t / 0.085), 0.7); filt(o, 'high', 60); shape(o, ad(0.012, 0.16)); gain(o, 0.7);
    const w = filt(brown(T, r), 'band', (t) => 210 - 90 * Math.min(1, t), 0.8); shape(w, hump(0.03, 1.3, 0.2)); add(o, w, 1.9);
    for (let i = 0; i < 26; i++) { const t = 0.12 + 1.15 * r() ** 1.3; bubble(o, t, 210 + 520 * r() * (1.2 - 0.5 * t), 0.24 * (1.4 - t), 10, 0.5); }
    return dc(o);
  }), 0.8, 'peak', 0.004, 0.3);
}
/** Coming up: water pouring off the head, then drips. */
export function emerge(seed: number): Clip {
  const r = rng(seed * 89), T = 1.9;
  return tidy(stereo(() => {
    const o = filt(filt(white(T, r), 'low', (t) => 500 + 5600 * hump(0, 1.2, 0.18)(t), 0.6), 'high', 420), l = lumps(r, 18, T), h = ad(0.07, 0.24); shape(o, (t) => h(t) * (0.4 + 0.9 * l(t))); gain(o, 0.55);
    bubbles(o, r, 70, () => 0.06 + 1.6 * r() ** 1.8, 520, 3600, 0.3, { q: 14, rise: 0.25 }); return dc(o);
  }), 0.7, 'peak', 0.01, 0.2);
}
/** A wave rolling over the top of you. */
export function passOver(seed: number): Clip { const r = rng(seed * 91), T = 2.6; return tidy(stereo(() => { const o = filt(filt(brown(T, r), 'low', (t) => 90 + 330 * hump(0, 1.9, 0.42)(t), 0.8), 'high', 30), l = lumps(r, 7, T), h = hump(0, 2.3, 0.36); shape(o, (t) => h(t) * (0.65 + 0.6 * l(t))); bubbles(o, r, 34, () => 0.5 + 1.6 * r(), 190, 620, 0.08, { q: 9, rise: 0.4 }); return dc(o); }), 0.8, 'peak', 0.05, 0.4); }
/** Hollow foam and fibreglass. */
export function knock(seed: number): Clip { const r = rng(seed * 17), T = 0.4, k = 0.93 + 0.14 * r(), o = buf(T); for (const [f, a, q] of [[158, 1, 11], [287, 0.5, 13], [431, 0.22, 12]]) bubble(o, 0.002, f * k, a, q, 0); const n = filt(white(T, r), 'low', 1500); shape(n, ad(0.002, 0.012)); add(o, n, 0.4); return tidy([dc(o)], 0.7, 'peak', 0.002, 0.05); }
/** The body taking a wave. */
export function thud(seed: number): Clip {
  const r = rng(seed * 19), T = 1.1, o = buf(T); let ph = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; ph += (6.283 * (54 + 62 * Math.exp(-t / 0.03))) / SR; o[i] = (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * ad(0.005, 0.1)(t); } drive(o, 1.6);
  return tidy(stereo(() => { const x = o.slice() as Buf, n = filt(pink(T, r), 'low', (t) => 260 + 2400 * Math.exp(-t / 0.05), 0.7); shape(n, ad(0.004, 0.13)); gain(x, 0.5); add(x, n, 3); bubbles(x, r, 14, () => 0.06 + 0.6 * r(), 260, 1300, 0.16, { q: 9, rise: 0.4 }); return dc(x); }), 0.85, 'peak', 0.002, 0.2);
}
/** A fan of water thrown off the rail, landing a moment later. */
export function spray(seed: number): Clip {
  const r = rng(seed * 23), T = 1.4;
  return tidy(stereo(() => {
    const o = filt(filt(white(T, r), 'band', (t) => 1500 + 2100 * hump(0, 0.5, 0.35)(t), 0.55), 'low', 6400), l = lumps(r, 30, T), h = hump(0, 0.62, 0.26); shape(o, (t) => h(t) * (0.5 + 0.7 * l(t))); gain(o, 0.6);
    const w = filt(pink(T, r), 'band', 480, 0.7); shape(w, hump(0, 0.5, 0.3)); add(o, w, 0.7);
    bubbles(o, r, 130, () => 0.32 + 0.85 * r() ** 1.4, 1200, 6000, 0.2, { q: 9 }); return dc(o);
  }), 0.7, 'peak', 0.012, 0.25);
}
export function blow(seed: number): Clip { const r = rng(seed * 37), T = 1.2; return tidy(stereo(() => { const o = buf(T), n = 6 + r() * 8, f = 190 + 260 * r(); for (let i = 0; i < n; i++) bubble(o, 0.03 + (i / n) * 0.75 + r() * 0.04, f * (0.75 + 0.6 * r() + (0.35 * i) / n), 0.35 + 0.6 * r(), 9, 0.4); return dc(filt(o, 'low', 900)); }), 0.7, 'peak', 0.004, 0.2); }

// ---------------------------------------------------------------- the beach behind you
/** One cricket: three quick pulses, each a ripple of tiny wing strokes. */
export function cricket(seed: number): Clip {
  const r = rng(seed * 41), f = 3650 + 750 * r(), n = 3 + (r() < 0.3 ? 1 : 0), T = 0.06 * n + 0.1, o = buf(T); let ph = 0;
  for (let i = 0; i < o.length; i++) { const t = i / SR; let e = 0; for (let k = 0; k < n; k++) e += hump(0.01 + k * 0.058, 0.045 + k * 0.058, 0.35)(t) * (0.7 + (0.3 * k) / n); ph += (6.283 * f * (1 + 0.004 * Math.sin(t * 40))) / SR; o[i] = Math.sin(ph) * e * (0.72 + 0.28 * Math.sin(6.283 * 190 * t)); }
  return tidy([o], 0.5, 'peak', 0.003, 0.01);
}
/** A soft low trill far back in the dunes. */
export function trill(seed: number): Clip { const r = rng(seed * 43), T = 3.4, f = 2150 + 240 * r(), o = buf(T), h = hump(0, T, 0.4); let ph = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; ph += (6.283 * f) / SR; o[i] = Math.sin(ph) * h(t) * (0.5 - 0.5 * Math.cos(6.283 * 27 * t)) ** 1.5; } return tidy([o], 0.5, 'peak', 0.05, 0.3); }
/** Short whistled phrases. Each call bends between a few soft notes. */
export function bird(seed: number): Clip {
  const r = rng(seed * 47 + 2), notes = 2 + Math.floor(r() * 4), base = 2050 + 1100 * r(), parts: { at: number; d: number; a: number; b: number; w: number }[] = []; let at = 0.03;
  for (let i = 0; i < notes; i++) { const d = 0.07 + 0.15 * r(), a = base * Math.pow(2, Math.round((r() - 0.4) * 7) / 12); parts.push({ at, d, a, b: a * Math.pow(2, (r() - 0.45) * 0.45), w: r() < 0.3 ? 0.03 : 0.006 }); at += d + 0.035 + 0.09 * r(); }
  const o = buf(at + 0.15);
  for (const p of parts) { let ph = 0; const n = Math.round(p.d * SR), i0 = Math.round(p.at * SR), h = hump(0, p.d, 0.4); for (let i = 0; i < n; i++) { const t = i / SR, u = t / p.d, f = p.a + (p.b - p.a) * u * u * (3 - 2 * u); ph += (6.283 * f * (1 + p.w * Math.sin(6.283 * 31 * t))) / SR; o[i0 + i] += (Math.sin(ph) + 0.12 * Math.sin(2 * ph)) * h(t); } }
  return tidy([o], 0.5, 'peak', 0.004, 0.05);
}
