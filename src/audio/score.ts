import { clamp, damp, lerp } from '../game/rng';
import type { Look } from '../game/session';
import type { Trick } from '../surfer/ride';
import type { Bank } from './bank';
import { FLAT, Glide, Voices, biquad, gainNode, type Desk } from './graph';
import { MIX } from './tuning';

/** Notes are MIDI numbers: 60 = middle C, 12 = one octave. */
interface Chord { bass: number; pad: number[]; next: number[] }
interface Key { bpm: number; chords: Chord[]; bells: number[]; choir: number; glass: number; cut: number; bell: 'bell' | 'glass'; home: number }
const KEYS: Record<Look, Key> = {
  // Deep blue. C sharp minor leaning on its major sixth, so it aches without being sad.
  night: { bpm: 58, home: 0, choir: 0.62, glass: 0.4, cut: 1050, bell: 'bell', bells: [61, 63, 64, 68, 71, 73, 75, 76, 80, 83, 85, 87], chords: [
    { bass: 37, pad: [49, 56, 59, 64, 75], next: [1, 2, 3, 1] }, { bass: 33, pad: [45, 52, 59, 61, 68], next: [0, 3, 4, 2] }, { bass: 42, pad: [49, 54, 57, 64, 71], next: [1, 0, 4] }, { bass: 40, pad: [52, 59, 63, 66, 68], next: [1, 2, 0] }, { bass: 35, pad: [47, 54, 57, 61, 64], next: [0, 1, 3] }] },
  // Warm gold. F major, wide and unhurried.
  sunrise: { bpm: 64, home: 0, choir: 0.42, glass: 0.34, cut: 1350, bell: 'glass', bells: [60, 62, 64, 65, 69, 72, 74, 76, 79, 81, 84, 86], chords: [
    { bass: 41, pad: [48, 53, 57, 64, 67], next: [1, 2, 4, 2] }, { bass: 38, pad: [50, 57, 60, 65, 76], next: [2, 3, 4] }, { bass: 34, pad: [46, 53, 57, 62, 72], next: [0, 3, 1, 0] }, { bass: 36, pad: [48, 55, 62, 65, 69], next: [0, 4, 2] }, { bass: 45, pad: [52, 55, 60, 64, 71], next: [2, 1, 3] }] },
  // Turquoise. D with a raised fourth: bright, weightless.
  day: { bpm: 72, home: 0, choir: 0.26, glass: 0.6, cut: 1900, bell: 'glass', bells: [62, 64, 66, 69, 71, 73, 76, 78, 81, 83, 85, 88], chords: [
    { bass: 38, pad: [50, 57, 61, 64, 66], next: [1, 2, 4] }, { bass: 38, pad: [52, 56, 59, 64, 71], next: [0, 2, 3] }, { bass: 35, pad: [47, 54, 57, 62, 73], next: [1, 4, 0] }, { bass: 42, pad: [54, 57, 61, 64, 69], next: [2, 4, 0] }, { bass: 33, pad: [45, 52, 59, 61, 66], next: [0, 1, 3] }] },
};
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const FIGURE: Record<Trick, number[]> = { bottom: [0, 2, 4], top: [2, 4, 5], snap: [4, 6, 7, 9], cutback: [6, 4, 5, 7, 9], tube: [0, 2, 4, 6, 7, 9], nose: [4, 7, 9], floater: [2, 5, 7] };

/** A score that is written as it plays: long pads that choose their own next chord, and bells that half-remember what they just said. */
export class Score {
  private pads: Voices; private notes: Voices; private tones: Voices; private bus: Glide; private cut: Glide; private key = KEYS.night; private chord = 0; private changeAt = 0; private beatAt = 0; private beat = 0;
  private level = 0; private drive = 0; private queue: { at: number; m: number; v: number }[] = []; private motif: number[] = [4, 6, 5]; private rest = 4; private warned = 0; private pulseAt = 0; private step = 0;
  constructor(private c: BaseAudioContext, private bank: Bank, desk: Desk) {
    const g = gainNode(c, 0, desk.music), send = gainNode(c, 0.5, desk.musicSend), f = biquad(c, 'lowpass', 1000, FLAT, g); g.connect(send); this.bus = new Glide(g.gain); this.cut = new Glide(f.frequency, 1000);
    this.pads = new Voices(c, 28, f, desk.musicSend, desk.musicSend, 0.08); this.notes = new Voices(c, 10, desk.music, desk.air.inp, desk.musicSend); this.tones = new Voices(c, 9, desk.tones, desk.air.inp, desk.dream.inp);
  }
  setLook(l: Look) { this.key = KEYS[l]; this.chord = this.key.home; this.pads.hush(2.5); this.queue = []; this.changeAt = 0; this.rest = 5; this.level = this.drive = 0; }

  private tone(pool: Voices, m: number, v: number, o: { kind: 'bell' | 'glass' | 'pluck'; pan?: number; delay?: number; dream?: number; cut?: number }) {
    const f = hz(m), s = o.kind === 'pluck' ? this.bank.get('pluck') : o.kind === 'bell' ? this.bank.get(f < 660 ? 'bell-lo' : 'bell-hi') : this.bank.get(f < 740 ? 'glass-lo' : 'glass-top'); if (!s) return;
    pool.play(s, { gain: v, rate: f / s.base, pan: o.pan ?? 0, delay: o.delay ?? 0, dream: o.dream ?? 0.5, air: 0, cut: o.cut ?? 6500, prio: v });
  }
  private pad(kind: 'warm' | 'choir' | 'glass', m: number, v: number, hold: [number, number, number], pan: number) {
    const f = hz(m), s = this.bank.get(kind === 'glass' ? 'glass-hi' : f < (kind === 'warm' ? 165 : 210) ? `${kind}-lo` : `${kind}-hi`); if (s) this.pads.play(s, { gain: v, rate: f / s.base, pan, hold, prio: v });
  }
  private change(now: number, i: number, sec: number) {
    this.chord = i; const k = this.key, c = k.chords[i], P = MIX.pad; this.changeAt = now + sec;
    const h = (a: number): [number, number, number] => [a + Math.random() * 1.5, sec - a * 0.4, 7.5];
    c.pad.forEach((m, j) => this.pad('warm', m, P * (0.62 - 0.07 * j) * (0.85 + 0.3 * Math.random()), h(3.6 + j * 0.5), (j % 2 ? 1 : -1) * (0.15 + 0.13 * j)));
    for (const j of [1, 3, 4]) this.pad('choir', c.pad[j], P * k.choir * 0.42 * (0.6 + 0.6 * Math.random()), h(5.5), j === 1 ? 0 : j === 3 ? -0.55 : 0.55);
    const top = c.pad[4] < 68 ? c.pad[4] + 12 : c.pad[4]; this.pad('glass', top, P * k.glass * 0.3, h(6.5), Math.random() * 1.2 - 0.6);
    for (const p of [-0.22, 0.22]) this.pad('warm', c.bass, MIX.bass * 0.72, [2.8, sec - 2, 6], p); // two players, so the low note never thins out
  }
  /** Bell notes that belong to the scale, counted from the bottom. */
  private bellNote(d: number) { const b = this.key.bells; return b[clamp(d, 0, b.length - 1)]; }
  private phrase() { // say something new, or a changed memory of the last thing
    if (Math.random() < 0.55) { const s = Math.random() < 0.5 ? 1 : -1; this.motif = this.motif.map((d) => clamp(d + s, 1, 11)); if (Math.random() < 0.4) this.motif = this.motif.slice(0, 2); }
    else { const n = 2 + Math.floor(Math.random() * 3); let d = 3 + Math.floor(Math.random() * 6); this.motif = Array.from({ length: n }, () => { const r = d; d = clamp(d + [-3, -2, -1, 1, 2, 2, 4][Math.floor(Math.random() * 7)], 1, 11); return r; }); }
    return this.motif;
  }

  update(dt: number, o: { level: number; ride: number; tube: number; waiting: boolean; coming: number; calm: number }) {
    const now = this.c.currentTime, k = this.key; if (!this.bank.get('choir-hi')) return;
    this.level = damp(this.level, o.level, o.level > this.level ? 0.45 : 0.6, dt); this.drive = damp(this.drive, o.ride, o.ride > this.drive ? 0.7 : 0.4, dt); const L = this.level;
    this.bus.to(Math.pow(L, 1.25) * (1 + 0.2 * this.drive), 0.5, now); this.cut.to(k.cut * (0.55 + 0.75 * L + 0.9 * this.drive) * lerp(1, 1.5, o.tube), 0.6, now);
    if (now >= this.changeAt) { const nx = k.chords[this.chord].next, first = this.changeAt === 0; this.change(now, first ? k.home : nx[Math.floor(Math.random() * nx.length)], this.drive > 0.5 ? 7 + Math.random() * 4 : 14 + Math.random() * 11); }
    // A set on its way: one low held note rises out of the quiet. In the lineup it is the first thing you notice.
    if (o.coming > 0.3 && now > this.warned) { this.warned = now + 26; const b = k.chords[this.chord].bass; this.pad('warm', b, MIX.bass * 1.5, [7, 5, 9], 0); this.pad('warm', b + 7, MIX.bass * 0.7, [9, 4, 9], 0); }

    const beat = 60 / k.bpm; if (this.beatAt < now - 1) this.beatAt = now;
    while (this.beatAt < now + 0.12) {
      this.beatAt += beat; this.beat++;
      if (--this.rest <= 0) {
        const thin = o.waiting || L < 0.2, m = thin ? [this.phrase()[0]] : this.phrase(); let at = this.beatAt;
        m.forEach((d, i) => { this.queue.push({ at: at + Math.random() * 0.03, m: this.bellNote(d), v: (0.5 + 0.35 * Math.random()) * (i ? 0.85 : 1) }); at += beat * [0.5, 1, 1, 1.5, 2][Math.floor(Math.random() * 5)]; });
        this.rest = Math.round(thin ? 8 + Math.random() * 8 : lerp(10, 5, L) + Math.random() * 5);
      }
    }
    for (let i = this.queue.length - 1; i >= 0; i--) if (this.queue[i].at < now + 0.05) {
      const q = this.queue[i], pan = Math.random() * 1.1 - 0.55, v = MIX.bells * q.v * (0.18 + 0.82 * L), d = Math.max(0, q.at - now); this.queue.splice(i, 1);
      this.tone(this.notes, q.m, v, { kind: k.bell, pan, delay: d, dream: 0.75 }); this.tone(this.notes, q.m, v * 0.3, { kind: k.bell, pan: -pan, delay: d + beat * 0.75, dream: 0.8, cut: 2200 }); // one soft echo on the other side
    }
    // Under a ride: a quiet pulse of plucked chord notes.
    if (this.drive > 0.08) {
      if (this.pulseAt < now - 0.5) this.pulseAt = now;
      while (this.pulseAt < now + 0.08) { const c = k.chords[this.chord].pad, i = this.step++, on = [1, 0.5, 0.7, 0.45, 0.9, 0.4, 0.75, 0.55][i % 8]; if (Math.random() < 0.55 + 0.35 * on) this.tone(this.notes, c[(i * 3 + (i >> 3)) % 5] + (i % 4 === 2 ? 12 : 0), MIX.pulse * on * this.drive * (1 - 0.7 * o.tube), { kind: 'pluck', pan: 0.5 * Math.sin(i * 1.7), delay: Math.max(0, this.pulseAt - now), dream: 0.35, cut: 1500 + 1800 * this.drive }); this.pulseAt += beat / 4; }
    }
  }

  // ---------------------------------------------------------------- answers to what the player does
  /** A small glass figure. Bigger moves get more notes, never just more volume. */
  trick(t: Trick, pts: number) {
    const f = FIGURE[t], n = clamp(1 + Math.round(pts * 1.7), 1, f.length), gap = t === 'tube' ? 0.13 : 0.085;
    for (let i = 0; i < n; i++) this.tone(this.tones, this.bellNote(f[i] + 1), MIX.tones * (0.42 + 0.22 * Math.min(1.8, pts)) * (1 - 0.08 * i), { kind: 'glass', pan: (i / Math.max(1, n - 1) - 0.5) * 0.7, delay: 0.02 + i * gap, dream: 0.55 });
  }
  rideEnd(score: number) {
    const c = this.key.chords[this.chord].pad, n = clamp(2 + Math.round(score * 0.62), 2, 8), q = clamp(score / 10), v = MIX.tones * (0.38 + 0.34 * q);
    for (let i = 0; i < n; i++) this.tone(this.tones, c[i % 5] + 12 * (1 + Math.floor(i / 5)), v * (1 - 0.05 * i), { kind: i % 2 ? 'bell' : 'glass', pan: (i % 2 ? 1 : -1) * 0.12 * i, delay: 0.05 + i * (0.11 + 0.05 * q), dream: 0.6 + 0.3 * q });
  }
  soft(kind: 'dive' | 'recovered' | 'done') {
    if (kind === 'dive') { this.tone(this.tones, this.bellNote(1) - 12, MIX.tones * 0.5, { kind: 'bell', dream: 0.6, delay: 0.5 }); return; }
    if (kind === 'recovered') { [0, 3].forEach((d, i) => this.tone(this.tones, this.bellNote(d), MIX.tones * 0.42, { kind: 'bell', delay: 0.1 + i * 0.32, dream: 0.7 })); return; }
    this.change(this.c.currentTime, this.key.home, 24); [0, 3, 5, 7, 10].forEach((d, i) => this.tone(this.tones, this.bellNote(d), MIX.tones * 0.6, { kind: 'bell', pan: (i - 2) * 0.22, delay: 0.4 + i * 0.42, dream: 0.9 }));
  }
}
