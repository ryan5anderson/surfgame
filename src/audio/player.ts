import type { Ear } from './ocean';
import { clamp, damp, lerp, smooth } from '../game/rng';
import type { Game, GameEvent, Mode } from '../game/state';
import type { Bank } from './bank';
import { FLAT, Glide, Loop, Voices, biquad, gainNode, type Desk } from './graph';
import { CALL_COUNT } from './recipes-body';
import { COLOR, MIX } from './tuning';

const toward = (a: number, b: number, k: number) => a * Math.pow(b / a, clamp(k)); // pitch and cutoff move in ratios, not in Hz
const hash = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

/** Everything the player does and everything their body says. */
export class PlayerSound {
  /** 0..1: how far under water the ears are. */
  under = 0; tube = 0; private prev: Mode = 'beach'; private t = 0;
  private near: Voices; private body: Voices; private deep: Voices; private loops: Loop[] = [];
  private hiss: { amp: Glide; hz: Glide; low: Glide; spray: Glide; sprayPan: Glide; loop: Loop }; private pipe: { amp: Glide; f: Glide[]; open: Glide }; private sea: { amp: Glide; churn: Glide; pan: Glide; bub: Glide; churnLoop: Loop }; private ring: Glide;
  private side = 1; private breathAt = 0; private inNext = true; private heartAt = 0; private coughAt = 0; private ringing = 0; private debt = 0; private blowAt = 0; private swimAt = 0; private lastDepth = 0; private downFor = 0; private plungedAt = -9; private deadFor = 0; private beats = 0; private wasTube = false; private fright = 0;

  constructor(private c: BaseAudioContext, private bank: Bank, private desk: Desk) {
    this.near = new Voices(c, 10, desk.near, desk.air.inp, desk.dream.inp); this.body = new Voices(c, 7, desk.body, desk.air.inp, desk.dream.inp); this.deep = new Voices(c, 4, desk.under, desk.air.inp, desk.dream.inp);
    const loop = (n: string, to: AudioNode, r = 1) => { const l = new Loop(c, bank, n, to, r); this.loops.push(l); return l; };
    // Board on water: a moving band of hiss, a low chatter under it, and foam thrown off the rail.
    const hg = gainNode(c, 0, desk.near), hb = biquad(c, 'bandpass', 900, 0.55, hg), cg = gainNode(c, 0, desk.near), cb = biquad(c, 'lowpass', 260, FLAT, cg), sp = c.createStereoPanner(), sg = gainNode(c, 0, sp), sh = biquad(c, 'highpass', 1300, FLAT, sg); sp.connect(desk.near);
    this.hiss = { amp: new Glide(hg.gain), hz: new Glide(hb.frequency, 900), low: new Glide(cg.gain), spray: new Glide(sg.gain), sprayPan: new Glide(sp.pan), loop: loop('air', hb) }; loop('churn', cb, 1.2); loop('foam', sh, 1.15);
    // The barrel: the wave's own roar through the resonances of a water pipe, with very short echoes off its walls.
    const pg = gainNode(c, 0, desk.near), inp = gainNode(c, 1), open = biquad(c, 'lowpass', 900, FLAT, pg), fs = [130, 265, 430, 690].map((f, i) => { const b = biquad(c, 'bandpass', f, 3.4 - i * 0.3), g = gainNode(c, [1.5, 1.1, 0.7, 0.4][i], pg); inp.connect(b); b.connect(g); return new Glide(b.frequency, f); }), d1 = c.createDelay(0.1), d2 = c.createDelay(0.1), f1 = gainNode(c, 0.38), f2 = gainNode(c, 0.38), pl = c.createStereoPanner(), pr = c.createStereoPanner();
    d1.delayTime.value = 0.0093; d2.delayTime.value = 0.0137; pl.pan.value = -0.8; pr.pan.value = 0.8; inp.connect(open); inp.connect(d1); d1.connect(f1); f1.connect(d2); d2.connect(f2); f2.connect(d1); d1.connect(pl); d2.connect(pr); const wall = biquad(c, 'lowpass', 1300, FLAT, gainNode(c, 0.5, pg)); pl.connect(wall); pr.connect(wall);
    loop('churn', inp, 0.72); loop('low', gainNode(c, 0.7, inp), 1); this.pipe = { amp: new Glide(pg.gain), f: fs, open: new Glide(open.frequency, 900) };
    // Under water.
    const ug = gainNode(c, 0, desk.under); loop('low', ug, 0.62); const tp = c.createStereoPanner(), tg = gainNode(c, 0, tp); tp.connect(desk.under); const tl = loop('churn', tg, 0.42), bg = gainNode(c, 0, desk.under); loop('deepBubbles', bg, 0.9); loop('low', tg, 0.95);
    this.sea = { amp: new Glide(ug.gain), churn: new Glide(tg.gain), pan: new Glide(tp.pan), bub: new Glide(bg.gain), churnLoop: tl };
    const rg = gainNode(c, 0, desk.body); loop('ring', rg); this.ring = new Glide(rg.gain);
  }
  reset(g: Game) { this.prev = g.mode; this.deadFor = 0; this.beats = 0; this.ringing = this.debt = this.under = this.tube = this.fright = 0; this.breathAt = this.heartAt = 0; const now = this.c.currentTime; this.desk.all.to(MIX.master, 0.5, now); this.near.hush(0.3); this.body.hush(0.3); this.deep.hush(0.3); }

  event(e: GameEvent, g: Game, ear?: Ear) {
    const b = this.bank, near = this.near, r = Math.random, vary = (k = 0.08) => 1 - k + 2 * k * r();
    switch (e.t) {
      case 'step': {
        const pan = e.left ? -0.13 : 0.13, eff = lerp(0.62, 1.15, clamp(g.v / 4.2)), deep = g.wadeDepth;
        if (deep > 0.1) near.play(b.any('stepWade'), { gain: MIX.wade * eff * (0.55 + 0.7 * smooth(0.1, 0.6, deep)), pan, rate: vary() * lerp(1.12, 0.84, smooth(0.1, 0.7, deep)), air: 0.05 });
        else if (e.wet || e.z < 5) near.play(b.any('stepWet'), { gain: MIX.step * eff * 1.1, pan, rate: vary(), air: 0.03 });
        else near.play(b.any('stepDry'), { gain: MIX.step * eff, pan, rate: vary(0.1), air: 0.03 });
        break;
      }
      case 'stroke': this.side = -this.side; near.play(b.any(e.hard ? 'strokeHard' : 'strokeSoft'), { gain: (e.hard ? MIX.strokeHard : MIX.stroke) * vary(0.12), pan: this.side * 0.34, rate: vary(0.07), air: 0.05 }); break;
      case 'splash': near.play(b.any(e.power > 0.8 ? 'splashL' : e.power > 0.4 ? 'splashM' : 'splashS'), { gain: MIX.splash * clamp(0.4 + 0.6 * e.power, 0.3, 1.1), rate: vary(), air: 0.12 }); break;
      case 'mount': near.play(b.any('splashM'), { gain: MIX.mount * 0.7, rate: vary(), air: 0.1 }); near.play(b.any('knock'), { gain: MIX.mount * 0.8, delay: 0.09, rate: 0.9 * vary() }); near.play(b.any('lap'), { gain: MIX.mount * 0.5, delay: 0.35, pan: 0.2 }); break;
      case 'dive': this.body.play(b.any('inHard'), { gain: MIX.breath * 0.55, rate: 1.55 }); if (e.kind === 'roll') near.play(b.any('knock'), { gain: MIX.mount * 0.7, rate: 0.8 }); near.play(b.any('plunge'), { gain: MIX.plunge * 0.85, delay: 0.14, rate: vary(), prio: 0.9 }); this.plungedAt = this.t; break;
      case 'diveResult': this.deep.play(b.any('pass'), { gain: MIX.pass * clamp(0.35 + 0.35 * e.H, 0.35, 1.2) * (e.r === 'good' ? 1 : 0.7), rate: clamp(1.25 - 0.17 * e.H, 0.7, 1.2), prio: 1 }); break;
      case 'hit': { const f = clamp(0.2 + 0.5 * e.H, 0.15, 1.15); this.body.play(b.any('thud'), { gain: MIX.thud * f, rate: clamp(1.25 - 0.18 * e.H, 0.72, 1.25), prio: 1.2 }); near.play(b.any(e.H > 0.8 ? 'splashL' : 'splashM'), { gain: MIX.splash * f, rate: vary(), air: 0.1 }); break; }
      case 'caught': near.play(b.any('pass'), { gain: MIX.pass * 0.5, rate: 1.3, prio: 0.6 }); break;
      case 'popup': near.play(b.any('knock'), { gain: MIX.mount * 0.6, rate: 1.1 * vary() }); near.play(b.any('knock'), { gain: MIX.mount * 0.75, delay: 0.24, pan: 0.1, rate: 0.95 * vary() }); near.play(b.any('splashS'), { gain: MIX.splash * 0.3, delay: 0.03, air: 0.1 }); break;
      case 'trick': if (e.trick === 'snap' || e.trick === 'cutback' || e.trick === 'top') { const k = e.trick === 'top' ? 0.55 : 1; near.play(b.any('spray'), { gain: MIX.sprayBurst * k * clamp(0.5 + 0.3 * e.pts, 0.4, 1), pan: -0.4 * (g.ride?.dir ?? 1), rate: vary(), air: 0.16 }); } break;
      case 'rideEnd': if (e.ride.end === 'kickout' || e.ride.end === 'bogged') near.play(b.any('splashM'), { gain: MIX.splash * 0.55, delay: 0.1, air: 0.15 }); break;
      case 'wipe': near.play(b.any('splashL'), { gain: MIX.splash * clamp(0.6 + 0.25 * e.H, 0.6, 1.1), air: 0.2, prio: 1.1 }); near.play(b.any('plunge'), { gain: MIX.plunge, delay: 0.06, rate: 0.85, prio: 1.1 }); this.plungedAt = this.t; this.fright = clamp(0.25 + 0.25 * e.H, 0.3, 0.9); if (e.H > 1.3) this.ringing = Math.max(this.ringing, 0.35); break;
      case 'surface': {
        const need = clamp(1.15 - g.breath); this.debt = Math.max(this.debt, need, e.c === 'winded' ? 0.6 : e.c === 'dazed' ? 0.75 : e.c === 'lungs' ? 0.85 : 0.15); this.body.play(b.any('gasp'), { gain: MIX.gasp * (0.4 + 0.75 * need), rate: lerp(0.95, 1.12, need) * vary(0.04), air: 0.07, delay: 0.1, prio: 1.3 });
        this.breathAt = this.c.currentTime + 0.85; this.inNext = false; if (e.c === 'dazed') this.ringing = 1; if (e.c === 'lungs') { this.coughAt = this.c.currentTime + 0.8; this.breathAt += 1.6; } break;
      }
      case 'lungs': this.deep.play(b.any('cough'), { gain: MIX.cough * 0.8, rate: 0.72, cut: 520, prio: 1.4 }); this.deep.play(b.any('blow'), { gain: MIX.bubbles * 1.6, rate: 0.7, delay: 0.1 }); break;
      case 'dead': this.deadFor = 1e-3; this.beats = 0; break;
      case 'recovered': this.body.play(b.any('exSoft'), { gain: MIX.breath * 0.6, rate: 0.85 }); break;
      case 'say': {
        // From where the speaker is, when that is known.
        const dx = (e.x ?? 0) - (ear?.x ?? 0), dz = (e.z ?? 0) - (ear?.z ?? 0), d = Math.hypot(dx, dz), known = ear && e.x !== undefined;
        const h = hash(e.who), up = /\?/.test(e.text), loud = /!/.test(e.text), i = up ? 5 : (h + e.text.length) % (CALL_COUNT - 1); near.play(b.get(`call${i}`), { gain: MIX.call * (loud ? 1.15 : 0.75) * (known ? 1.25 / (1 + d / 28) : 1), rate: (0.82 + ((h >> 5) % 100) / 210) * vary(0.03), pan: known ? (0.8 * (dx * ear.cos + dz * ear.sin)) / Math.max(4, d) : ((h >> 11) % 100) / 70 - 0.7, cut: 2900, air: 0.55, dream: 0.10, prio: 0.8 }); break; }
    }
  }

  update(dt: number, g: Game, wet: number, slow: number, danger: number) {
    const now = this.c.currentTime, D = this.desk, m = g.mode, hold = g.hold; this.t += dt;
    // --- how much water is over the ears
    let u = clamp(wet); if (m === 'under' || m === 'dead') u = 1; else if (m === 'dive') u = Math.max(u, 0.95 * smooth(0.1, 0.24, g.diveT) * (1 - smooth(0.7, 0.84, g.diveT)));
    if (u > 0.5 && this.under < 0.3 && this.t - this.plungedAt > 1.2 && m !== 'dead') { this.near.play(this.bank.any('plunge'), { gain: MIX.plunge * 0.6 }); this.plungedAt = this.t; }
    if (u > 0.5) this.downFor += dt; else if (this.downFor > 0 && u < 0.25) { this.near.play(this.bank.any('emerge'), { gain: MIX.emerge * clamp(0.55 + 0.2 * this.downFor, 0.5, 1), rate: 0.94 + 0.12 * Math.random(), air: 0.1, prio: 1 }); if (m === 'dive' || this.prev === 'dive') { this.body.play(this.bank.any('exHard'), { gain: MIX.breath * 0.8, delay: 0.12, rate: 1.15 }); this.breathAt = now + 0.9; this.inNext = true; } this.downFor = 0; }
    const k = smooth(0.05, 0.7, u), falling = u > this.under; this.under = u;

    // --- drowning: the sound closes in, then goes. Nothing is added for effect.
    const sink = m === 'dead' ? 1 : hold && (hold.tookWater || hold.lungs) ? smooth(0.42, 0, g.breath) : 0; if (this.deadFor) this.deadFor += dt; const gone = this.deadFor ? smooth(0, 6.5, this.deadFor) : 0;
    D.width(1 - 0.92 * sink, m === 'dead' ? 1.2 : 0.4, now);

    // --- colour of the world outside
    const dazed = g.condition === 'dazed' ? 0.75 : g.condition === 'lungs' ? 0.4 : 0, depth = hold ? hold.depth : m === 'dive' ? 0.9 : 0.5; let cut = toward(20000, COLOR.dazedHz, dazed * (m === 'rest' ? 0.6 : 1));
    cut = Math.min(cut, toward(20000, COLOR.tubeHz, this.tube), toward(20000, COLOR.focusHz, 1 - slow)); cut = toward(cut, COLOR.underHz * lerp(1.1, 0.55, clamp(depth / 5)) * (1 - 0.45 * gone), k);
    const tau = falling ? 0.035 : 0.10; D.cut1.to(cut, tau, now); D.cut2.to(Math.min(20000, cut * 1.25), tau, now); D.worldAmp.to(lerp(1, 0.72, k) * (1 - 0.45 * sink) * (1 - gone), gone ? 0.6 : 0.08, now); D.nearAmp.to((1 - gone) * (1 - 0.3 * sink), 0.1, now); D.underAmp.to((1 - gone) * (1 - 0.4 * sink), 0.3, now); D.underCut.to(lerp(760, 300, clamp(depth / 5) * 0.6 + 0.4 * sink), 0.2, now);
    if (this.deadFor > 9) D.all.to(0, 1.2, now);

    // --- under water
    const tum = hold && hold.phase === 'tumble' ? clamp(0.45 + 0.3 * hold.H, 0.4, 1.15) * (1 - 0.72 * clamp(hold.time / hold.tumbleFor) ** 1.5) : 0;
    this.sea.amp.to(MIX.under * k * (0.7 + 0.3 * clamp(depth / 4)), falling ? 0.06 : 0.09, now); this.sea.churn.to(MIX.tumble * tum * (0.85 + 0.25 * Math.sin(this.t * 5.3)), tum > this.sea.churn.value ? 0.06 : 0.25, now); this.sea.pan.to(0.75 * Math.sin(this.t * 2.9 + Math.sin(this.t * 1.3)) * clamp(tum * 1.4), 0.09, now); this.sea.churnLoop.speed(0.42 + 0.14 * Math.sin(this.t * 2.1) + 0.12 * tum, 0.15, now); this.sea.bub.to(MIX.bubbles * k * (0.25 + 1.1 * tum) * (1 - sink), 0.12, now);
    if (k > 0.6 && m !== 'dead' && now > this.blowAt) { this.blowAt = now + (tum ? 0.35 + 0.5 * Math.random() : 1.1 + 1.6 * Math.random()); this.deep.play(this.bank.any('blow'), { gain: MIX.bubbles * (tum ? 1.1 : 0.6) * (0.6 + 0.5 * Math.random()) * (1 - 0.8 * sink), pan: Math.random() * 1.4 - 0.7, rate: 0.75 + 0.45 * Math.random() }); }
    if (hold && hold.phase === 'rise') { const rise = (this.lastDepth - hold.depth) / Math.max(dt, 1e-3); if (rise > 0.65 && now > this.swimAt) { this.swimAt = now + 0.78; this.side = -this.side; this.deep.play(this.bank.any('strokeSoft'), { gain: MIX.stroke * 1.5, pan: this.side * 0.4, rate: 0.62 }); } this.lastDepth = hold.depth; } else this.lastDepth = hold?.depth ?? 0;

    // --- the board
    const r = g.ride, sp = r ? clamp(r.v / 11) : 0, air = 1 - k; let hiss = 0, hz = 500, low = 0, spray = 0, pan = 0, tube = 0;
    if (r) {
      const up = r.status === 'riding' ? 1 : 0.7; hiss = MIX.hiss * Math.pow(sp, 1.5) * 1.5 * up; hz = 620 + 2900 * Math.pow(sp, 1.25); low = MIX.chatter * (0.25 + sp) * sp * 1.6;
      const turn = Math.abs(r.turn); spray = MIX.spray * smooth(0.22, 1, turn + 0.6 * r.slide) * smooth(0.2, 0.75, sp) * 1.7; pan = clamp(-r.turn * 0.7, -0.6, 0.6); tube = r.inTube ? 1 : r.b > 0.12 && r.b < 1 ? 0.3 * smooth(0.12, 0.6, r.b) : 0; hz *= 1 + 0.25 * turn;
      const s = 1.55 / (r.H + 0.55); this.pipe.f.forEach((f, i) => f.to(clamp([130, 265, 430, 690][i] * s, 60, 1600) * (1 + 0.05 * Math.sin(this.t * (1.7 + i * 0.6))), 0.15, now)); this.pipe.open.to(650 + 700 * r.b, 0.2, now);
      if (this.wasTube && !r.inTube && this.tube > 0.75) this.near.play(this.bank.any('spray'), { gain: MIX.sprayBurst * 0.7, rate: 0.8, air: 0.3 }); this.wasTube = r.inTube; // spat out into the open
    } else { this.wasTube = false; if (m === 'paddle' || m === 'foam') { const v = clamp(Math.abs(g.v) / 5); hiss = MIX.hiss * 0.5 * v ** 1.3; hz = 420 + 900 * v; low = MIX.chatter * 0.35 * v; } }
    this.tube = damp(this.tube, tube, tube > this.tube ? 6 : 4, dt); const tb = this.tube;
    this.hiss.amp.to(hiss * air * (1 - 0.45 * tb) * (1 - 0.3 * danger), 0.09, now); this.hiss.hz.to(hz, 0.09, now); this.hiss.low.to(low * air, 0.1, now); this.hiss.spray.to(spray * air, spray > this.hiss.spray.value ? 0.05 : 0.13, now); this.hiss.sprayPan.to(pan, 0.1, now); this.hiss.loop.speed((0.85 + 0.45 * sp) * lerp(0.82, 1, slow), 0.15, now);
    this.pipe.amp.to(MIX.tube * tb ** 1.4 * air, 0.08, now);

    this.inside(dt, now, g, k, sink, gone, slow); this.prev = m;
  }

  /** Breath, heart, ears. These speak up before any meter would. */
  private inside(dt: number, now: number, g: Game, k: number, sink: number, gone: number, slow: number) {
    const m = g.mode, c = g.condition; this.debt = Math.max(0, this.debt - dt / 13); this.fright = Math.max(0, this.fright - dt / 14);
    let want = 0.95 * smooth(0.68, 0.08, g.stamina); want = Math.max(want, this.debt, c === 'winded' ? 0.4 : c === 'dazed' ? 0.45 : c === 'lungs' ? 0.68 : 0, m === 'rest' ? 0.8 - 0.06 * g.restT : 0); if (m === 'ride') want *= 0.55; if (m === 'done') want *= 0.3;
    if (k > 0.35 || want < 0.09) { if (k > 0.35) { this.inNext = true; if (this.breathAt < now + 0.2) this.breathAt = now + 0.2; } }
    else if (now >= this.breathAt) {
      const hard = want > 0.52, inn = this.inNext, s = this.bank.any(inn ? (hard ? 'inHard' : 'inSoft') : hard ? 'exHard' : 'exSoft'), rate = lerp(0.86, 1.22, want) * (0.95 + 0.1 * Math.random());
      this.body.play(s, { gain: MIX.breath * Math.pow(want, 1.1) * (inn ? 0.75 : 1), rate, air: 0.04, prio: 0.4 }); const len = (s?.buf.duration ?? 1) / rate; this.breathAt = now + len * (inn ? 0.86 : 0.9 + 1.1 * (1 - want)); this.inNext = !inn;
    }
    if (c === 'lungs' && k < 0.2 && m !== 'dead' && now >= this.coughAt) { if (this.coughAt) { const s = this.bank.any('cough'); this.body.play(s, { gain: MIX.cough * (0.65 + 0.4 * Math.random()), rate: 0.94 + 0.12 * Math.random(), air: 0.08, prio: 1.1 }); this.breathAt = Math.max(this.breathAt, now + (s?.buf.duration ?? 1) * 0.85); this.inNext = true; } this.coughAt = now + 4 + Math.random() * 6; }

    // Heart: rises as air runs out. When water is in the lungs and air is nearly gone, it slows instead.
    if (this.deadFor) { const at = [0.5, 1.7, 3.3, 5.6], v = [0.7, 0.5, 0.32, 0.16]; if (this.beats < 4 && this.deadFor > at[this.beats]) { this.beat(v[this.beats], 1.5, 0.8); this.beats++; } }
    else {
      const held = m === 'under' || (m === 'float' && g.floatT < 1) ? smooth(0.92, 0.12, g.breath) : 0; let h = Math.max(held, k > 0.5 ? 0.16 : 0, this.debt * 0.7, this.fright * 0.75, 0.42 * smooth(0.22, 0.02, g.stamina), c === 'lungs' ? 0.4 : 0); if (m === 'ride') h *= 0.4;
      if (h > 0.08 && now >= this.heartAt) { const bpm = lerp(64, 164, h ** 1.3) * lerp(1, 0.5, sink) * lerp(0.8, 1, slow), p = 60 / bpm; this.beat(Math.pow(h, 0.85) * (k > 0.5 ? 1 : 0.62), p, 1); this.heartAt = now + p * (0.97 + 0.06 * Math.random()); }
    }
    const floor = c === 'dazed' ? 0.42 : 0; this.ringing = Math.max(floor, this.ringing - dt / (this.ringing > 0.45 ? 9 : 5)); this.ring.to(MIX.ring * this.ringing ** 1.3 * (1 - gone) * (1 - 0.5 * k), 0.25, now);
  }
  private beat(v: number, period: number, rate: number) { this.body.play(this.bank.get('heart0'), { gain: MIX.heart * v, rate, prio: 0.9 }); this.body.play(this.bank.get('heart1'), { gain: MIX.heart * v * 0.62, rate, delay: 0.3 * Math.min(1, period / 0.85), prio: 0.9 }); }
  stop() { this.loops.forEach((l) => l.stop()); }
}
