import { clamp, damp, lerp, smooth } from '../game/rng';
import type { Game } from '../game/state';
import type { Look } from '../game/session';
import type { Wave } from '../world/waves';
import type { Bank } from './bank';
import { IMPACT_H } from './recipes-water';
import { FLAT, Glide, Loop, biquad, gainNode, type Desk, type Voices } from './graph';
import { COLOR, MIX } from './tuning';

export interface Ear { x: number; y: number; z: number; yaw: number; sin: number; cos: number }
/** Left-right position of a point, -1..1. Yaw 0 faces the sea, where +x is on the right. */
export const panOf = (e: Ear, x: number, z: number) => { const dx = x - e.x, dz = z - e.z; return clamp((dx * e.cos + dz * e.sin) / (Math.hypot(dx, dz) + 1.5), -1, 1) * 0.92; };

const N = 512, STEP = 2, BIN = 5, SEATS = 4;
/** Left and right levels of one kind of sound, summed as power over every metre of a wave. */
class Side { l = 0; r = 0; clear() { this.l = this.r = 0; } put(p: number, pan: number) { const s = 0.5 + 0.5 * pan; this.r += p * s; this.l += p * (1 - s); } get sum() { return this.l + this.r; } }
interface Scan { id: number; low: Side; roar: Side; foam: Side; near: number; dist: number; H: number; behind: number }
const newScan = (): Scan => ({ id: -1, low: new Side(), roar: new Side(), foam: new Side(), near: 1e9, dist: 0, H: 0, behind: 0 });

/** The whitewater of one wave: weight, roar and crackle, each with its own left and right level. */
class Seat {
  wave = -1; level = 0; private g: Glide[] = []; private roarCut: Glide; private lowCut: Glide; private foamCut: Glide; private loops: Loop[];
  constructor(c: BaseAudioContext, bank: Bank, out: AudioNode, air: AudioNode) {
    const pair = (into: AudioNode) => { const sp = c.createChannelSplitter(2), m = c.createChannelMerger(2), l = gainNode(c, 0), r = gainNode(c, 0); into.connect(sp); sp.connect(l, 0); sp.connect(r, 1); l.connect(m, 0, 0); r.connect(m, 0, 1); m.connect(out); m.connect(air); this.g.push(new Glide(l.gain, 0), new Glide(r.gain, 0)); };
    const lo = biquad(c, 'lowpass', 160, FLAT), ro = biquad(c, 'lowpass', 1500, FLAT), fo = biquad(c, 'lowpass', 7000, FLAT), hp = biquad(c, 'highpass', 90, FLAT, ro); pair(lo); pair(ro); pair(fo);
    this.lowCut = new Glide(lo.frequency, 160); this.roarCut = new Glide(ro.frequency, 1500); this.foamCut = new Glide(fo.frequency, 7000);
    this.loops = [new Loop(c, bank, 'low', lo), new Loop(c, bank, 'churn', hp), new Loop(c, bank, 'foam', fo)];
  }
  set(s: Scan | null, slow: number, now: number) {
    const v = [0, 0, 0, 0, 0, 0]; this.level = 0;
    if (s) {
      // Loud things lean on the ear instead of growing without end.
      const soft = (p: number, k: number) => { const a = Math.sqrt(p) * k; return a / (1 + 0.55 * a); };
      v[0] = soft(s.low.l, MIX.waveLow * 1.5 * lerp(0.55, 1.15, clamp(s.H / 3))); v[1] = soft(s.low.r, MIX.waveLow * 1.5 * lerp(0.55, 1.15, clamp(s.H / 3))); v[2] = soft(s.roar.l, MIX.waveRoar * 1.15); v[3] = soft(s.roar.r, MIX.waveRoar * 1.15); v[4] = soft(s.foam.l, MIX.waveFoam * 2.6); v[5] = soft(s.foam.r, MIX.waveFoam * 2.6);
      const close = 1 + 0.55 * Math.exp(-s.near / 7); for (let i = 2; i < 6; i++) v[i] *= close; // the last few metres have to be unmistakable
      this.level = v[2] + v[3];
      const far = Math.exp(-s.dist / 75), size = clamp(s.H / 3), back = 1 - 0.35 * s.behind;
      this.roarCut.to((420 + 3900 * far) * (1.2 - 0.45 * size) * back, 0.12, now); this.foamCut.to((900 + 9500 * Math.exp(-Math.min(s.dist, s.near) / 28)) * lerp(1, back, 0.5), 0.12, now); this.lowCut.to(lerp(210, 95, size), 0.2, now);
      const sp = (1.12 - COLOR.roarLowerWithSize * size) * lerp(0.8, 1, slow); this.loops[0].speed(sp, 0.3, now); this.loops[1].speed(sp, 0.3, now); this.loops[2].speed(lerp(1.1, 0.8, size) * lerp(0.8, 1, slow), 0.3, now);
    }
    this.g.forEach((g, i) => g.to(v[i] < 0.0008 ? 0 : v[i], v[i] > g.value ? [0.16, 0.16, 0.3, 0.3, 0.22, 0.22][i] : 0.18, now));
  }
  stop() { this.loops.forEach((l) => l.stop()); }
}

export class OceanSound {
  /** For the score and the player's own sounds: how loud the nearest whitewater is, how near a set is, metres to whitewater. */
  loud = 0; coming = 0; nearest = 1e9; shore = 0;
  private scans = Array.from({ length: 12 }, newScan); private used = 0; private seats: Seat[]; private rest = newScan();
  private landed = new Map<number, Uint8Array>(); private pend = new Map<number, Float32Array>(); private lastHit = new Map<number, number>(); private began = new Set<number>();
  private bed: { low: Glide; lowCut: Glide; mid: Glide[]; air: Glide }; private swell: { amp: Glide; body: Glide; hz: Glide; pan: Glide }; private wash: { amp: Glide; hz: Glide; pan: Glide; fizz: Glide }; private wind: { amp: Glide; f1: Glide; f2: Glide; pan: Glide };
  private loops: Loop[] = []; private t = Math.random() * 100; private tick = 0; private fizz = 0; private washing = 0; private wasNear = 0; private crowd = 0; private crowdAt = 0; private known = 0; private nextLap = 2; private nextChirp: number[] = []; private nextBird = 3; private nextTrill = 5; private nextRun = 1;
  private chirpers = Array.from({ length: 4 }, (_, i) => ({ x: [-26, 14, 38, -9][i], z: [24, 31, 19, 44][i], rate: [1.02, 0.94, 1.07, 0.89][i], every: [0.62, 0.71, 0.57, 0.83][i], v: i, rest: 0 }));
  look: Look = 'night';

  constructor(private c: BaseAudioContext, private bank: Bank, private desk: Desk, private voices: Voices) {
    const w = desk.world, loop = (n: string, to: AudioNode, r = 1) => { const l = new Loop(c, bank, n, to, r); this.loops.push(l); return l; };
    const airIn = gainNode(c, 0.16, desk.air.inp); this.seats = Array.from({ length: SEATS }, () => new Seat(c, bank, w, airIn));
    const bl = gainNode(c, 0, w), blc = biquad(c, 'lowpass', 130, FLAT, bl); loop('low', blc, 0.8);
    // Left and right breathe at their own pace, which is what makes the far surf feel wide.
    const m = c.createChannelMerger(2), sp = c.createChannelSplitter(2), l = gainNode(c, 0), r = gainNode(c, 0), mb = biquad(c, 'lowpass', 620, FLAT, sp), mh = biquad(c, 'highpass', 150, FLAT, mb); sp.connect(l, 0); sp.connect(r, 1); l.connect(m, 0, 0); r.connect(m, 0, 1); m.connect(w); m.connect(airIn); loop('churn', mh, 0.7);
    const ba = gainNode(c, 0, w), bah = biquad(c, 'bandpass', 2300, 0.4, ba); loop('air', bah, 0.9);
    this.bed = { low: new Glide(bl.gain), lowCut: new Glide(blc.frequency, 130), mid: [new Glide(l.gain), new Glide(r.gain)], air: new Glide(ba.gain) };
    const sg = gainNode(c, 0), spn = c.createStereoPanner(), sb = biquad(c, 'bandpass', 80, 0.9, sg), sm = gainNode(c, 0, sg), sml = biquad(c, 'bandpass', 230, 0.8, sm); sg.connect(spn); spn.connect(w); loop('low', sb, 1.1); loop('churn', sml, 0.6); this.swell = { amp: new Glide(sg.gain), body: new Glide(sm.gain), hz: new Glide(sb.frequency, 80), pan: new Glide(spn.pan) };
    const wg = gainNode(c, 0), wp = c.createStereoPanner(), wb = biquad(c, 'bandpass', 900, 0.5, wg), fg = gainNode(c, 0, wp), fh = biquad(c, 'highpass', 1700, FLAT, fg); wg.connect(wp); wp.connect(w); loop('air', wb, 1); loop('foam', fh, 1.1); this.wash = { amp: new Glide(wg.gain), hz: new Glide(wb.frequency, 900), pan: new Glide(wp.pan), fizz: new Glide(fg.gain) };
    const vg = gainNode(c, 0), vp = c.createStereoPanner(), v1 = biquad(c, 'bandpass', 420, 1.1, vg), v2g = gainNode(c, 0.55, vg), v2 = biquad(c, 'bandpass', 900, 1.5, v2g); vg.connect(vp); vp.connect(w); const wl = loop('air', v1, 0.85); void wl; loop('air', v2, 0.95); this.wind = { amp: new Glide(vg.gain), f1: new Glide(v1.frequency, 420), f2: new Glide(v2.frequency, 900), pan: new Glide(vp.pan) };
  }

  /** Forget the old sea. Waves already broken in the new one do not all go off at once. */
  reset(g: Game) {
    this.landed.clear(); this.pend.clear(); this.lastHit.clear(); this.began.clear(); this.look = g.session.look; this.known = this.coming = this.loud = this.fizz = this.washing = 0;
    for (const w of g.field.waves) this.meet(w);
  }
  private meet(w: Wave) { const a = new Uint8Array(N); let any = false; for (let i = 0; i < N; i++) if (w.b[i] >= 1) { a[i] = 1; any = true; } this.landed.set(w.id, a); this.pend.set(w.id, new Float32Array(Math.ceil(N / BIN))); if (any) this.began.add(w.id); return a; }

  /** Reads every wave: how loud it is on each side, and where its lip has just come down. */
  private read(g: Game, e: Ear, now: number) {
    this.used = 0; this.nearest = 1e9; let shore = 0;
    for (const w of g.field.waves) {
      const s = this.scans[this.used++]; if (!s) break; s.id = w.id; s.low.clear(); s.roar.clear(); s.foam.clear(); s.near = 1e9; let wd = 0, wsum = 0, wh = 0, wb = 0;
      const land = this.landed.get(w.id) ?? this.meet(w), pend = this.pend.get(w.id)!; let fresh = false;
      for (let i = 0; i < N; i++) {
        const b = w.b[i]; if (b < 0.06) continue;
        if (b >= 1 && !land[i]) { land[i] = 1; if (w.H[i] > 0.18 && w.s[i] > 5) { pend[(i / BIN) | 0]++; fresh = true; } }
        if (i % STEP) continue;
        const H = w.H[i]; if (H < 0.05) continue;
        const dx = i - 256 - e.x, dz = -w.s[i] - e.z, d2 = dx * dx + dz * dz, d = Math.sqrt(d2), pan = ((dx * e.cos + dz * e.sin) / (d + 1.5)) * 0.95;
        const live = b < 1 ? 0.55 * b * b : b < 1.25 ? 1 : 1 - 0.86 * Math.min(1, (b - 1.25) / 0.75), p = H * H * live * STEP;
        // Falls off faster than real air, so near and far are easy to tell apart.
        s.low.put((p * H * 3.3) / Math.pow(d2 + 260, 1.2), pan * 0.55); s.roar.put((p * 3.4) / Math.pow(d2 + 20 + 3 * H * H, 1.27), pan); s.foam.put((Math.pow(H, 1.3) * live * STEP) / Math.pow(d2 + 7, 1.28), pan);
        const k = p / Math.pow(d2 + 20, 1.27); wsum += k; wd += k * d; wh += k * H; wb += k * (dx * e.sin - dz * e.cos < 0 ? 1 : 0); if (b > 0.85 && d < s.near) s.near = d;
        if (w.s[i] < 13 && w.s[i] > -4) shore += (Math.sqrt(H) * 0.45 * STEP) / (1 + (dx * dx) / 260);
      }
      s.dist = wsum ? wd / wsum : 100; s.H = wsum ? wh / wsum : 0; s.behind = wsum ? wb / wsum : 0; this.nearest = Math.min(this.nearest, s.near);
      if (fresh || pend.some((v) => v > 0)) this.hits(w, pend, e, now);
    }
    this.shore = shore / 32;
    if (this.landed.size > 14) for (const id of this.landed.keys()) if (!g.field.waves.some((w) => w.id === id)) { this.landed.delete(id); this.pend.delete(id); this.lastHit.delete(id); this.began.delete(id); }
  }

  /** A stretch of lip that landed together makes one impact. A wave that shuts down makes a volley across the beach. */
  private hits(w: Wave, pend: Float32Array, e: Ear, now: number) {
    if (now < (this.lastHit.get(w.id) ?? -9)) return;
    let best = -1, bg = 0;
    for (let j = 0; j < pend.length; j++) { if (pend[j] < 2 && this.began.has(w.id)) continue; if (!pend[j]) continue; const i = Math.min(N - 1, j * BIN + 2), d = Math.hypot(i - 256 - e.x, -w.s[i] - e.z), g = Math.pow(w.H[i], 1.15) / (1 + Math.pow(d / 16, 1.3)); if (g > bg) { bg = g; best = j; } }
    if (best < 0) return;
    let width = 0; for (let j = Math.max(0, best - 3); j <= Math.min(pend.length - 1, best + 3); j++) { width += pend[j]; pend[j] = 0; }
    const i = Math.min(N - 1, best * BIN + 2), H = w.H[i], x = i - 256, z = -w.s[i], d = Math.hypot(x - e.x, z - e.z), first = !this.began.has(w.id); this.began.add(w.id); 
    // A clean peel lands as separate, softer blows with room between them. Only a wave shutting down comes as a volley.
    this.lastHit.set(w.id, now + (first ? 0.3 : lerp(0.75, 0.15, smooth(6, 22, width))) * (0.7 + 0.8 * Math.random()));
    this.crowd *= Math.exp(-(now - this.crowdAt) / 1.2); this.crowdAt = now; if (bg < this.crowd * 0.22) return; this.crowd = Math.max(this.crowd, bg); // too faint to notice under what just landed
    const force = first ? 1.05 : clamp(0.2 + 0.034 * width, 0.25, 1); let size = 0; while (size < 3 && H > Math.sqrt(IMPACT_H[size] * IMPACT_H[size + 1])) size++;
    this.voices.play(this.bank.any(`impact${size}-`), {
      gain: MIX.impact * bg * force * 0.62 * (0.85 + 0.3 * Math.random()), pan: panOf(e, x, z), rate: clamp(Math.pow(IMPACT_H[size] / H, 0.4), 0.72, 1.35) * (0.93 + 0.14 * Math.random()),
      cut: 500 + 13000 * Math.exp(-d / 48), air: 0.1 + 0.4 * smooth(10, 120, d), delay: Math.min(0.5, d / 343), prio: 0.3 + bg,
    });
  }

  /** The largest unbroken set wave still on its way: 0 = nothing, 1 = about to arrive. Also the side it will break on. */
  private outlook(g: Game, e: Ear) {
    let best = 0, pan = 0;
    for (const w of g.field.waves) {
      if (!w.set) continue; const i = clamp(Math.round(e.x + 256), 0, N - 1), d = w.s[i] - Math.max(0, -e.z), H = w.H[i]; if (d < 2 || w.b[i] > 0.9) continue;
      const v = clamp((250 - d) / 236) * clamp(0.25 + 0.42 * w.H0) * w.fade * (H > 0.1 ? 1 : 0); if (v <= best) continue; best = v;
      const f = w.forecast; if (f) { let j = i, t = Infinity; for (let k = 40; k < N - 40; k += 8) if (f.t[k] + Math.abs(k - i) * 0.02 < t) { t = f.t[k] + Math.abs(k - i) * 0.02; j = k; } pan = panOf(e, j - 256, -w.s[j]); }
    }
    return { v: best, pan };
  }

  update(dt: number, g: Game, e: Ear, slow: number, o: { speed: number; sitting: boolean; under: number }) {
    const now = this.c.currentTime, S = g.session, t = (this.t += dt), slowed = lerp(0.8, 1, slow);
    if (this.tick++ % 2 === 0) { // thirty times a second is plenty for these
      this.read(g, e, now); const scans = this.scans;
      for (const s of this.seats) if (s.wave >= 0 && !this.has(s.wave)) s.wave = -1;
      // Loudest waves take a seat. A wave keeps its seat until it is clearly quieter than one left standing.
      this.rest.low.clear(); this.rest.roar.clear();
      for (let k = 0; k < this.used; k++) {
        const s = scans[k], p = s.roar.sum; if (this.seats.some((q) => q.wave === s.id)) continue;
        let seat = this.seats.find((q) => q.wave < 0) ?? null; if (!seat && p > 0) for (const q of this.seats) if (this.power(q.wave) * 2.5 < p && (!seat || this.power(q.wave) < this.power(seat.wave))) seat = q;
        if (seat && p > 1e-6) seat.wave = s.id; else { this.rest.low.l += s.low.l; this.rest.low.r += s.low.r; this.rest.roar.l += s.roar.l; this.rest.roar.r += s.roar.r; }
      }
      let loud = 0; for (const s of this.seats) { const q = s.wave < 0 ? null : this.find(s.wave); s.set(q, slow, now); loud = Math.max(loud, s.level); } this.loud = damp(this.loud, loud, loud > this.loud ? 8 : 1.5, dt * 2);

      const look = this.outlook(g, e); this.coming = damp(this.coming, look.v, look.v > this.coming ? 2 : 0.7, dt * 2); const c = this.coming, body = c < 0.03 ? 0 : MIX.swell * (1 - 0.6 * this.known) * Math.pow(10, (c - 1) * 1.25); // rises evenly to the ear, about 25 dB from first hint to arrival
      this.known = clamp(this.known + (c > 0.5 ? dt * 2 / 26 : -dt * 2 / 14)); // news is loud once: by the third wave you know
      this.swell.amp.to(body * 1.7, 0.4, now); this.swell.body.to(0.35 + 0.8 * c, 0.4, now); this.swell.hz.to(58 + 48 * c, 0.4, now); this.swell.pan.to(look.pan * 0.6, 0.5, now);

      // Far surf: three slow swings that never line up, plus whatever is really breaking out there. It hushes as a set draws near.
      const big = clamp(S.H / 3), hush = 1 - 0.4 * smooth(0.3, 0.9, c), sw = (a: number, b: number) => 0.62 + 0.24 * Math.sin(t * a + b) + 0.14 * Math.sin(t * a * 1.73 + b * 2.1), size = 0.6 + 0.65 * big, inland = 1 / (1 + Math.max(0, e.z) / 70);
      const el = Math.sqrt(this.rest.roar.l) * 0.6, er = Math.sqrt(this.rest.roar.r) * 0.6;
      this.bed.low.to(MIX.bedLow * size * sw(0.41, 0) * inland, 0.5, now); this.bed.lowCut.to(110 + 70 * sw(0.23, 2), 0.6, now);
      this.bed.mid[0].to((MIX.bedMid * size * sw(0.53, 1) * hush + el * 0.2) * inland, 0.4, now); this.bed.mid[1].to((MIX.bedMid * size * sw(0.47, 4) * hush + er * 0.2) * inland, 0.4, now); this.bed.air.to(MIX.bedAir * size * hush * sw(0.31, 3) * inland * lerp(0.5, 1, slow), 0.5, now);

      // It never goes quite still.
      const near = Math.exp(-(Math.max(0, -e.z - 8) ** 2) / 900) / (1 + Math.max(0, e.z - 4) / 16), sh = clamp(0.1 + 0.05 * Math.sin(t * 0.8) + this.shore * 5); this.washing = damp(this.washing, sh, sh > this.washing ? 3 : 1.1, dt * 2); this.fizz = damp(this.fizz, sh, sh > this.fizz ? 1.6 : 0.42, dt * 2);
      this.wash.amp.to(MIX.shoreWash * this.washing * near, 0.12, now); this.wash.hz.to(520 + 900 * this.washing, 0.2, now); this.wash.fizz.to(MIX.shoreWash * 0.42 * this.fizz * near, 0.15, now); this.wash.pan.to(clamp(e.sin * -0.55 * Math.sign(e.z + 0.01), -0.6, 0.6), 0.3, now);
      if (this.washing > 0.36 && this.wasNear <= 0.36 && near > 0.08 && now > this.nextRun) { this.nextRun = now + 2.2; this.voices.play(this.bank.any('runup'), { gain: MIX.runup * near, pan: -0.3 + Math.random() * 0.6, rate: (0.85 + 0.25 * Math.random()) * slowed, air: 0.08, prio: 0.35 }); } this.wasNear = this.washing;

      const gust = 0.5 + 0.3 * Math.sin(t * 0.37) + 0.2 * Math.sin(t * 0.91 + 1.3) + 0.12 * Math.sin(t * 2.3), blow = 0.32 + 0.68 * Math.abs(S.wind), on = S.wind < 0 ? 0.78 : 1, rush = clamp(o.speed / 11) ** 1.6;
      this.wind.amp.to(MIX.wind * (blow * gust + rush * 1.5), 0.25, now); this.wind.f1.to((340 + 170 * gust + 210 * rush) * on, 0.35, now); this.wind.f2.to((760 + 420 * gust + 500 * rush) * on, 0.35, now); this.wind.pan.to(0.4 * Math.sin(t * 0.21) * e.cos, 0.5, now);
    }
    if (o.under > 0.4) return;
    if (o.sitting && now > this.nextLap) { this.nextLap = now + 0.9 + Math.random() * 3.4; this.voices.play(this.bank.any('lap'), { gain: MIX.lap * (0.35 + 0.65 * Math.random()), pan: Math.random() * 1.2 - 0.6, rate: (0.8 + 0.4 * Math.random()) * slowed, prio: 0.05 }); }
    this.life(now, e, slowed);
  }
  private has(id: number) { for (let k = 0; k < this.used; k++) if (this.scans[k].id === id) return true; return false; }
  private find(id: number) { for (let k = 0; k < this.used; k++) if (this.scans[k].id === id) return this.scans[k]; return null; }
  private power(id: number) { return this.find(id)?.roar.sum ?? 0; }

  /** Crickets in the dunes at night, a few birds by day, both at sunrise. All of it stays behind you on the land. */
  private life(now: number, e: Ear, slowed: number) {
    const night = this.look === 'night' ? 1 : this.look === 'sunrise' ? 0.3 : 0, day = this.look === 'day' ? 1 : this.look === 'sunrise' ? 0.8 : 0, land = 1 / (1 + (Math.max(0, 22 - e.z) / 30) ** 2); if (land < 0.04) return;
    if (night) {
      this.chirpers.forEach((k, i) => {
        if (now < (this.nextChirp[i] ?? (this.nextChirp[i] = now + Math.random() * 2))) return;
        if (k.rest-- <= 0) { k.rest = 6 + Math.floor(Math.random() * 14); this.nextChirp[i] = now + 2 + Math.random() * 7; return; }
        this.nextChirp[i] = now + k.every * (0.94 + 0.12 * Math.random()); const x = e.x * 0.85 + k.x, d = Math.hypot(x - e.x, k.z - e.z);
        this.voices.play(this.bank.get(`cricket${k.v}`), { gain: (MIX.crickets * night * land * 26) / (14 + d), pan: panOf(e, x, k.z), rate: k.rate * slowed, cut: 5200, air: 0.7, prio: 0.01 });
      });
      if (now > this.nextTrill) { this.nextTrill = now + 7 + Math.random() * 12; this.voices.play(this.bank.any('trill'), { gain: MIX.crickets * 0.55 * night * land, pan: Math.random() * 1.6 - 0.8, rate: (0.9 + 0.15 * Math.random()) * slowed, cut: 3200, air: 0.9, prio: 0.01 }); }
    }
    if (day && now > this.nextBird) { this.nextBird = now + (Math.random() < 0.35 ? 0.9 : 4 + Math.random() * 9); this.voices.play(this.bank.any('bird'), { gain: MIX.birds * day * land * (0.4 + 0.6 * Math.random()), pan: Math.random() * 1.7 - 0.85, rate: (0.86 + 0.2 * Math.random()) * slowed, cut: 5000, air: 1, prio: 0.01 }); }
  }
  stop() { this.seats.forEach((s) => s.stop()); this.loops.forEach((l) => l.stop()); }
}
