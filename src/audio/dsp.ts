import { rng, type Rng } from '../game/rng';

/**
 * Small offline signal toolkit. Every sample in the game is drawn with these, once, at load time.
 * Nothing here touches Web Audio, so it also runs in Node for tests.
 */
export const SR = 48000;
export type Buf = Float32Array<ArrayBuffer>;
/** `base` = pitch in Hz when played at rate 1 (tones only). */
export interface Clip { rate: number; ch: Buf[]; base?: number }

export const buf = (sec: number, rate = SR): Buf => new Float32Array(Math.ceil(sec * rate));
export const TAU = Math.PI * 2;

export function white(sec: number, r: Rng, rate = SR): Buf { const o = buf(sec, rate); for (let i = 0; i < o.length; i++) o[i] = r() * 2 - 1; return o; }

export function pink(sec: number, r: Rng, rate = SR): Buf {
  const o = buf(sec, rate); let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, g = 0;
  for (let i = 0; i < o.length; i++) {
    const w = r() * 2 - 1;
    a = 0.99886 * a + w * 0.0555179; b = 0.99332 * b + w * 0.0750759; c = 0.969 * c + w * 0.153852; d = 0.8665 * d + w * 0.3104856; e = 0.55 * e + w * 0.5329522; f = -0.7616 * f - w * 0.016898;
    o[i] = (a + b + c + d + e + f + g + w * 0.5362) * 0.11; g = w * 0.115926;
  }
  return o;
}
export function brown(sec: number, r: Rng, rate = SR): Buf { const o = buf(sec, rate); let a = 0; const k = 0.02 * (SR / rate); for (let i = 0; i < o.length; i++) { a = (a + k * (r() * 2 - 1)) / (1 + k * 0.6); o[i] = a * 3.5; } return o; }

type Fc = number | ((t: number) => number);
/** State-variable filter, in place. Stays stable while the cutoff moves. `band` has unity gain at its centre. */
export function filt(x: Buf, mode: 'low' | 'high' | 'band', fc: Fc, q = 0.707, rate = SR): Buf {
  let z1 = 0, z2 = 0, a1 = 0, a2 = 0, a3 = 0; const k = 1 / q, move = typeof fc === 'function';
  const set = (f: number) => { const g = Math.tan(Math.PI * Math.min(0.46, Math.max(5, f) / rate)); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; };
  if (!move) set(fc);
  for (let i = 0; i < x.length; i++) {
    if (move && (i & 31) === 0) set(fc(i / rate));
    const v0 = x[i], v3 = v0 - z2, v1 = a1 * z1 + a2 * v3, v2 = z2 + a2 * z1 + a3 * v3;
    z1 = 2 * v1 - z1; z2 = 2 * v2 - z2;
    x[i] = mode === 'low' ? v2 : mode === 'band' ? k * v1 : v0 - k * v1 - v2;
  }
  return x;
}

/** Multiply by a function of time, evaluated every 16 samples and joined with straight lines. */
export function shape(x: Buf, f: (t: number) => number, rate = SR): Buf {
  let a = f(0);
  for (let i = 0; i < x.length; i += 16) { const b = f((i + 16) / rate); for (let k = 0; k < 16 && i + k < x.length; k++) x[i + k] *= a + ((b - a) * k) / 16; a = b; }
  return x;
}
export function add(to: Buf, from: Buf, gain = 1, at = 0, rate = SR): Buf { const o = Math.max(0, Math.round(at * rate)), n = Math.min(from.length, to.length - o); for (let i = 0; i < n; i++) to[o + i] += from[i] * gain; return to; }
export function gain(x: Buf, g: number): Buf { for (let i = 0; i < x.length; i++) x[i] *= g; return x; }
export function drive(x: Buf, k: number): Buf { for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * k) / Math.tanh(k); return x; }

export const peak = (cs: Buf[]) => { let m = 0; for (const c of cs) for (let i = 0; i < c.length; i++) { const a = Math.abs(c[i]); if (a > m) m = a; } return m; };
export const rms = (cs: Buf[]) => { let s = 0, n = 0; for (const c of cs) { for (let i = 0; i < c.length; i++) s += c[i] * c[i]; n += c.length; } return Math.sqrt(s / Math.max(1, n)); };

/** Attack-decay: rises over `a` seconds, then falls with time constant `d`. */
export const ad = (a: number, d: number, at = 0) => (t: number) => { t -= at; return t <= 0 ? 0 : t < a ? Math.sin((t / a) * Math.PI * 0.5) ** 2 : Math.exp(-(t - a) / d); };
/** Smooth hump between two times, peaking at p (0..1 of the way). */
export const hump = (t0: number, t1: number, p = 0.5) => (t: number) => { const u = (t - t0) / (t1 - t0); if (u <= 0 || u >= 1) return 0; const v = u < p ? u / p : (1 - u) / (1 - p); return v * v * (3 - 2 * v); };

/**
 * One bubble: a sine that rings at its own size and rises as it nears the surface. Real water sounds are thousands of
 * these, so splashes, foam and drips are all built from them and not from plain filtered noise.
 */
export function bubble(to: Buf, at: number, f: number, amp: number, q = 14, rise = 0.15, rate = SR) {
  const tau = q / (Math.PI * f), n = Math.min(to.length - Math.round(at * rate), Math.round(tau * 6 * rate)), o = Math.round(at * rate);
  if (n <= 0 || o < 0) return;
  const att = Math.max(0.0007, 0.6 / f) * rate; let ph = 0, e = 1; const ke = Math.exp(-1 / (tau * rate)), w = (TAU * f) / rate, up = (rise * w) / (tau * 3 * rate);
  for (let i = 0; i < n; i++) { const a = i < att ? i / att : 1; to[o + i] += Math.sin(ph) * e * a * amp; ph += w + up * i; e *= ke; }
}
/** A cloud of bubbles. Small ones are common, large ones rare, as in real foam. */
export function bubbles(to: Buf, r: Rng, n: number, when: () => number, lo: number, hi: number, amp: number, o: { q?: number; rise?: number; bias?: number; tilt?: number } = {}) {
  for (let i = 0; i < n; i++) { const u = Math.pow(r(), o.bias ?? 1), f = lo * Math.pow(hi / lo, u); bubble(to, when(), f, amp * Math.pow(lo / f, o.tilt ?? 0.55) * (0.15 + 0.85 * r() ** 3), (o.q ?? 12) * (0.6 + 0.8 * r()), (o.rise ?? 0.15) * r()); }
}

/** Slow random curve between 0 and 1 with about `hz` changes per second. */
export function lumps(r: Rng, hz: number, sec: number, loop = false): (t: number) => number {
  const n = Math.max(2, Math.round(hz * sec)), v = Array.from({ length: n + 3 }, () => r()); if (loop) { v[n] = v[0]; v[n + 1] = v[1]; v[n + 2] = v[2]; }
  return (t) => { const u = Math.min(n + 0.999, (Math.max(0, t) / sec) * n), i = u | 0, k = u - i, s = k * k * (3 - 2 * k); return v[i] + (v[i + 1] - v[i]) * s; };
}

/** Folds the end over the beginning so a noise loop has no seam. */
export function seamless(x: Buf, fade: number, rate = SR): Buf {
  const f = Math.round(fade * rate), n = x.length - f, o = new Float32Array(n) as Buf; o.set(x.subarray(0, n));
  for (let i = 0; i < f; i++) { const a = (i / f) * Math.PI * 0.5; o[i] = x[i] * Math.sin(a) + x[n + i] * Math.cos(a); }
  return o;
}
/** Every one-shot starts and ends at exactly zero. */
export function tidy(c: Buf[], level: number, by: 'peak' | 'rms' = 'peak', fadeIn = 0.0015, fadeOut = 0.03, rate = SR): Clip {
  const g = level / Math.max(1e-6, by === 'peak' ? peak(c) : rms(c)), a = Math.max(1, Math.round(fadeIn * rate)), b = Math.round(fadeOut * rate);
  for (const x of c) { gain(x, g); const n = x.length; for (let i = 0; i < a; i++) x[i] *= i / a; for (let i = 0; i < b; i++) { const k = i / b; x[n - 1 - i] *= k * k * (3 - 2 * k); } }
  return { rate, ch: c };
}
export const dc = (x: Buf, rate = SR) => filt(x, 'high', 24, 0.707, rate);

// ---------------------------------------------------------------- pads
/** In-place inverse FFT, length a power of two. */
export function ifft(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  const cs = new Float64Array(n / 2), sn = new Float64Array(n / 2); for (let i = 0; i < n / 2; i++) { cs[i] = Math.cos((TAU * i) / n); sn[i] = Math.sin((TAU * i) / n); }
  for (let len = 2; len <= n; len <<= 1) {
    const h = len >> 1, st = n / len;
    for (let i = 0; i < n; i += len) for (let k = 0, w = 0; k < h; k++, w += st) {
      const a = i + k, b = a + h, xr = re[b] * cs[w] - im[b] * sn[w], xi = re[b] * sn[w] + im[b] * cs[w];
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
    }
  }
}
/**
 * A pad drawn directly as a spectrum: every harmonic is a narrow cloud, not a line. It sounds like a large detuned
 * ensemble, never beats in a pattern, and loops with no seam. Left and right get independent phases.
 */
export function padLoop(f0: number, harm: (n: number, hz: number) => number, cents: number, seed: number, rate = SR / 2, bits = 17): Clip {
  const N = 1 << bits, r = rng(seed), re = new Float64Array(N), im = new Float64Array(N), amp = new Float64Array(N / 2);
  for (let n = 1; n * f0 < rate * 0.42; n++) {
    const a = harm(n, n * f0); if (a < 1e-4) continue;
    const c = (n * f0 * N) / rate, w = Math.max(0.8, ((Math.pow(2, cents / 1200) - 1) * f0 * Math.pow(n, 0.85) * N) / rate);
    for (let k = Math.max(1, Math.floor(c - 3.5 * w)); k <= Math.min(N / 2 - 1, c + 3.5 * w); k++) { const d = (k - c) / w; amp[k] += (a * Math.exp(-d * d)) / Math.sqrt(w); }
  }
  for (let k = 1; k < N / 2; k++) {
    if (amp[k] < 1e-9) continue;
    const p = r() * TAU, q = r() * TAU, lr = amp[k] * Math.cos(p), li = amp[k] * Math.sin(p), rr = amp[k] * Math.cos(q), ri = amp[k] * Math.sin(q);
    re[k] = lr - ri; im[k] = li + rr; re[N - k] = lr + ri; im[N - k] = -li + rr; // left in the real part, right in the imaginary part
  }
  ifft(re, im);
  const L = Float32Array.from(re) as Buf, R = Float32Array.from(im) as Buf, g = 0.18 / Math.max(1e-9, rms([L, R])); gain(L, g); gain(R, g);
  return { rate, ch: [L, R], base: f0 };
}

/** A struck tone made of separate ringing partials: [ratio, level, seconds to fade]. Each side is detuned a hair for width. */
export function struck(f0: number, parts: [number, number, number][], sec: number, attack: number, seed: number): Clip {
  const r = rng(seed), L = buf(sec), R = buf(sec);
  for (const [k, a, d] of parts) for (const [o, side] of [[L, -1], [R, 1]] as const) {
    const w = (TAU * f0 * k * (1 + side * 0.00035 * (0.5 + r()))) / SR, c = 2 * Math.cos(w), ph = r() * 0.6; let y1 = Math.sin(ph - w), y2 = Math.sin(ph - 2 * w), e = a; const ke = Math.exp(-1 / (d * SR));
    for (let i = 0; i < o.length; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; o[i] += y * e; e *= ke; }
  }
  const at = Math.round(attack * SR); for (const o of [L, R]) for (let i = 0; i < at; i++) o[i] *= Math.sin((i / at) * Math.PI * 0.5) ** 2;
  return { ...tidy([L, R], 0.6, 'peak', 0.001, Math.min(0.5, sec * 0.3)), base: f0 };
}

/** Voiced throat sound: a soft-edged buzz following a pitch curve. */
export function voice(sec: number, hz: (t: number) => number, r: Rng, breath = 0.05): Buf {
  const o = buf(sec); let p = 0, j = 0;
  for (let i = 0; i < o.length; i++) {
    if ((i & 63) === 0) j = j * 0.9 + (r() - 0.5) * 0.012;
    const d = (hz(i / SR) * (1 + j)) / SR; p += d; if (p >= 1) p -= 1;
    let s = 2 * p - 1; if (p < d) { const t = p / d; s -= t + t - t * t - 1; } else if (p > 1 - d) { const t = (p - 1) / d; s -= t * t + t + t + 1; }
    o[i] = s + (r() * 2 - 1) * breath * 4;
  }
  return filt(o, 'low', 1900, 0.6);
}
/** Mouth: parallel resonances that move over time. [centre Hz(t), level, Q] */
export function mouth(src: Buf, bands: [Fc, number, number][]): Buf { const o = new Float32Array(src.length) as Buf; for (const [f, a, q] of bands) add(o, filt(src.slice() as Buf, 'band', f, q), a); return o; }
