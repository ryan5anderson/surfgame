import { clamp } from '../game/rng';
import type { Bank, Sample } from './bank';
import { MIX } from './tuning';

/** The wiring: smooth controls, reusable voices, and the last stage before the speakers. */

/** A control that glides. Skips changes too small to hear, so a frame costs only what is really moving. */
export class Glide {
  private at: number;
  constructor(readonly p: AudioParam, v = 0, private eps = 0.012) { p.value = v; this.at = v; }
  to(v: number, tau: number, now: number) { if (Math.abs(v - this.at) <= Math.max(Math.abs(this.at), Math.abs(v)) * this.eps + 1e-6) return; this.at = v; this.p.setTargetAtTime(v, now, tau); }
  get value() { return this.at; }
}

export const gainNode = (c: BaseAudioContext, v: number, to?: AudioNode) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
export const biquad = (c: BaseAudioContext, type: BiquadFilterType, hz: number, q: number, to?: AudioNode, db = 0) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = hz; b.Q.value = q; b.gain.value = db; if (to) b.connect(to); return b; };
/** Web Audio wants Q for low and high pass in decibels. This one does not ring. */
export const FLAT = -3.01;

/** A loop that starts by itself as soon as its sample has been drawn. */
export class Loop {
  src: AudioBufferSourceNode | null = null; private rate: Glide | null = null; private want = 1; private gone = false;
  constructor(c: BaseAudioContext, bank: Bank, name: string, to: AudioNode, rate = 1) {
    this.want = rate;
    bank.when(name, (s) => { if (this.gone) return; const n = (this.src = c.createBufferSource()); n.buffer = s.buf; n.loop = true; this.rate = new Glide(n.playbackRate, this.want, 0.004); n.connect(to); n.start(c.currentTime, Math.random() * s.buf.duration); });
  }
  speed(v: number, tau: number, now: number) { this.want = v; this.rate?.to(v, tau, now); }
  stop() { this.gone = true; try { this.src?.stop(); } catch { /* never started */ } this.src?.disconnect(); }
}

export interface Play { gain: number; pan?: number; rate?: number; cut?: number; air?: number; dream?: number; delay?: number; prio?: number; hold?: [attack: number, sustain: number, release: number] }
interface Channel { cut: BiquadFilterNode; amp: GainNode; pan: StereoPannerNode; air: GainNode; dream: GainNode; until: number; prio: number; src: AudioBufferSourceNode | null }

/** A fixed set of channels. When all are busy the least important sound gives way, with a short fade. */
export class Voices {
  private ch: Channel[] = []; played = 0; dropped = 0;
  constructor(private c: BaseAudioContext, n: number, out: AudioNode, air: AudioNode, dream: AudioNode, private yieldSec = 0.006) {
    for (let i = 0; i < n; i++) {
      const pan = c.createStereoPanner(), amp = gainNode(c, 0, pan), cut = biquad(c, 'lowpass', 20000, FLAT, amp), a = gainNode(c, 0, air), d = gainNode(c, 0, dream);
      pan.connect(out); pan.connect(a); pan.connect(d); this.ch.push({ cut, amp, pan, air: a, dream: d, until: 0, prio: 0, src: null });
    }
  }
  play(s: Sample | null, o: Play): AudioBufferSourceNode | null {
    if (!s || o.gain < 0.0004) return null;
    const now = this.c.currentTime, prio = o.prio ?? o.gain; let best: Channel | null = null, free = false;
    for (const v of this.ch) { if (v.until <= now) { best = v; free = true; break; } if (!best || v.prio < best.prio) best = v; }
    const v = best!; if (!free && v.prio > prio) { this.dropped++; return null; }
    let t = now + 0.004 + (o.delay ?? 0); const g = v.amp.gain, rate = o.rate ?? 1;
    // A stolen voice may still have settings waiting for its own delayed start. They must not land on the new sound.
    for (const p of [g, v.cut.frequency, v.pan.pan, v.air.gain, v.dream.gain]) p.cancelScheduledValues(now);
    if (!free) { const y = this.yieldSec; g.setTargetAtTime(0, now, y); try { v.src?.stop(now + y * 7); } catch { /* already over */ } t = Math.max(t, now + y * 7 + 0.004); }
    if (o.hold) { const [a, h, r] = o.hold; g.setValueAtTime(0, t); g.setTargetAtTime(o.gain, t, a / 3); g.setTargetAtTime(0, t + a + h, r / 4.5); v.until = t + a + h + r + 0.1; } else { g.setValueAtTime(o.gain, t); v.until = t + s.buf.duration / rate + 0.02; }
    v.cut.frequency.setValueAtTime(clamp(o.cut ?? 20000, 60, 20000), t); v.pan.pan.setValueAtTime(clamp(o.pan ?? 0, -1, 1), t); v.air.gain.setValueAtTime(o.air ?? 0, t); v.dream.gain.setValueAtTime(o.dream ?? 0, t);
    const n = this.c.createBufferSource(); n.buffer = s.buf; n.playbackRate.value = rate; n.connect(v.cut);
    if (o.hold) { n.loop = true; n.start(t, Math.random() * s.buf.duration); n.stop(v.until); } else n.start(t);
    n.onended = () => n.disconnect(); v.src = n; v.prio = prio; this.played++; return n;
  }
  /** Let everything go within `sec`. */
  hush(sec: number) { const now = this.c.currentTime; for (const v of this.ch) if (v.until > now) { v.amp.gain.cancelScheduledValues(now); v.amp.gain.setTargetAtTime(0, now, sec / 4); try { v.src?.stop(now + sec * 1.5); } catch { /* over */ } v.until = Math.min(v.until, now + sec * 1.5); } }
  get busy() { const now = this.c.currentTime; return this.ch.filter((v) => v.until > now).length; }
}

export function reverb(c: BaseAudioContext, bank: Bank, name: string, to: AudioNode, level: number) { const n = c.createConvolver(), inp = gainNode(c, 1, n), out = gainNode(c, level, to); n.normalize = false; n.connect(out); bank.when(name, (s) => { if (s.buf.sampleRate === c.sampleRate) n.buffer = s.buf; }); return { inp, out }; }

/**
 * Buses:  world -> muffle (water overhead) -> |            body (heard from inside, never muffled) -> |
 *         music -> |                                                                                 | -> width -> glue -> ceiling -> volume
 */
export class Desk {
  readonly world: GainNode; readonly near: GainNode; readonly body: GainNode; readonly under: GainNode; readonly tones: GainNode; readonly music: GainNode; readonly musicSend: GainNode;
  readonly air: ReturnType<typeof reverb>; readonly dream: ReturnType<typeof reverb>;
  readonly worldAmp: Glide; readonly cut1: Glide; readonly cut2: Glide; readonly nearAmp: Glide; private musicAmps: Glide[]; private musicVols: Glide[]; readonly underAmp: Glide; readonly underCut: Glide; readonly dreamAmp: Glide; readonly all: Glide; readonly volume: Glide; readonly gate: Glide;
  private same: Glide[]; private cross: Glide[]; readonly tap: AnalyserNode | null;
  constructor(c: BaseAudioContext, bank: Bank) {
    // Last stage first.
    const volume = gainNode(c, 1, c.destination), gate = gainNode(c, 0, volume); this.volume = new Glide(volume.gain, 1); this.gate = new Glide(gate.gain, 0);
    const shaper = c.createWaveShaper(), n = 4097, curve = new Float32Array(n), C = MIX.ceiling, knee = 0.62;
    for (let i = 0; i < n; i++) { const x = ((i / (n - 1)) * 2 - 1) * 4, a = Math.abs(x); curve[i] = Math.sign(x) * (a < knee ? a : knee + (C - knee) * Math.tanh((a - knee) / (C - knee))); }
    shaper.curve = curve; shaper.connect(gate); const pre = gainNode(c, 0.25, shaper); // the curve covers -4..4, so it can never be run past its end
    // Gentle: leans on big impacts and gives the roar room, but quiet scenes pass untouched. 0.86 takes back the node's built-in make-up gain.
    const glue = c.createDynamicsCompressor(); glue.threshold.value = -15; glue.knee.value = 12; glue.ratio.value = 4; glue.attack.value = 0.006; glue.release.value = 0.28; const back = gainNode(c, Math.pow(10, (-15 * (1 - 1 / 4) * 0.6) / 20) * 1.12, pre); glue.connect(back);
    const all = gainNode(c, MIX.master, glue); this.all = new Glide(all.gain, MIX.master);
    // Stereo width: 1 = as mixed, 0 = everything in the middle of the head.
    const merge = c.createChannelMerger(2), split = c.createChannelSplitter(2), sum = gainNode(c, 1, split); merge.connect(all); sum.channelCount = 2; sum.channelCountMode = 'explicit';
    const cell = (i: number, o: number, v: number) => { const g = c.createGain(); split.connect(g, i); g.connect(merge, 0, o); return new Glide(g.gain, v); };
    this.same = [cell(0, 0, 1), cell(1, 1, 1)]; this.cross = [cell(0, 1, 0), cell(1, 0, 0)];

    const c2 = biquad(c, 'lowpass', 20000, FLAT, sum), c1 = biquad(c, 'lowpass', 20000, FLAT, c2); this.cut1 = new Glide(c1.frequency, 20000); this.cut2 = new Glide(c2.frequency, 20000);
    this.world = gainNode(c, 1, c1); this.worldAmp = new Glide(this.world.gain, 1); this.near = gainNode(c, 1, c1); this.nearAmp = new Glide(this.near.gain, 1); this.tones = gainNode(c, 1, c1); this.body = gainNode(c, 1, sum);
    const uc = biquad(c, 'lowpass', 700, FLAT, sum), uc2 = biquad(c, 'lowpass', 900, FLAT, uc); this.under = gainNode(c, 1, uc2); this.underAmp = new Glide(this.under.gain, 1); this.underCut = new Glide(uc.frequency, 700);
        this.air = reverb(c, bank, 'airSpace', this.world, 0.8); this.dream = reverb(c, bank, 'dreamSpace', c1, 0.9); this.dreamAmp = new Glide(this.dream.out.gain, 0.9);
    // The score's dry and reverb paths fade together, so turning music down leaves no ghost of it.
    const v1 = gainNode(c, 1, sum), v2 = gainNode(c, 1, this.dream.inp); this.music = gainNode(c, 0, v1); this.musicSend = gainNode(c, 0, v2);
    this.musicVols = [new Glide(v1.gain, 1), new Glide(v2.gain, 1)]; this.musicAmps = [new Glide(this.music.gain, 0), new Glide(this.musicSend.gain, 0)];
    this.tap = 'createAnalyser' in c ? c.createAnalyser() : null; if (this.tap) { this.tap.fftSize = 2048; gate.connect(this.tap); }
  }
  musicLevel(v: number, tau: number, now: number) { for (const g of this.musicAmps) g.to(v, tau, now); }
  musicVolume(v: number, tau: number, now: number) { for (const g of this.musicVols) g.to(v, tau, now); }
  width(w: number, tau: number, now: number) { for (const g of this.same) g.to(0.5 + w / 2, tau, now); for (const g of this.cross) g.to(Math.max(0, 0.5 - w / 2), tau, now); }
}
