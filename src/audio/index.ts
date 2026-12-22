import { clamp } from '../game/rng';
import type { Game, GameEvent } from '../game/state';
import { Bank, SR } from './bank';
import { Desk, Voices } from './graph';
import { OceanSound, type Ear } from './ocean';
import { PlayerSound } from './player';
import { Score } from './score';
import { MIX, SCORE } from './tuning';

/** All sound in the game. Drawn in code at load, played through a fixed set of voices, mixed in tuning.ts. */
export class Sound {
  readonly bank: Bank; private c: BaseAudioContext | null = null; private desk: Desk | null = null; private ocean!: OceanSound; private player!: PlayerSound; private score!: Score; private world!: Voices;
  private vol = 1; private musicVol = 1; private paused = false; private hidden = false; private dead = false; private sitting = 0; private ear: Ear = { x: 0, y: 2, z: 10, yaw: 0, sin: 0, cos: 1 };
  private onHide = () => { this.hidden = document.hidden; this.hold(); };
  /** `context` is for tests: an OfflineAudioContext renders the same graph faster than real time. */
  constructor(private g: Game, private given?: BaseAudioContext, private shared?: Bank) { this.bank = shared ?? new Bank(); }

  start(): void {
    if (this.dead) return;
    if (this.c) { this.hold(); return; }
    let c = this.given ?? null;
    if (!c) { try { c = new AudioContext({ sampleRate: SR, latencyHint: 'interactive' }); } catch { return; } document.addEventListener('visibilitychange', this.onHide); }
    this.c = c; const d = (this.desk = new Desk(c, this.bank)); this.world = new Voices(c, 16, d.world, d.air.inp, d.dream.inp);
    this.ocean = new OceanSound(c, this.bank, d, this.world); this.player = new PlayerSound(c, this.bank, d); this.score = new Score(c, this.bank, d);
    this.setGame(this.g); this.setVolume(this.vol, this.musicVol); this.hold(true);
  }
  setGame(g: Game): void { this.g = g; this.sitting = 0; if (!this.c) return; this.world.hush(0.4); this.ocean.reset(g); this.player.reset(g); this.score.setLook(g.session.look); }

  event(e: GameEvent): void {
    if (!this.c || this.paused) return; const s = this.score; this.player.event(e, this.g, this.ear);
    if (e.t === 'trick') s.trick(e.trick, e.pts);
    else if (e.t === 'rideEnd') { if (e.ride.end === 'kickout' || e.ride.end === 'bogged') s.rideEnd(e.ride.score); }
    else if (e.t === 'diveResult') { if (e.r === 'good') s.soft('dive'); }
    else if (e.t === 'recovered' || e.t === 'done') s.soft(e.t);
  }

  update(dt: number, cam: { x: number; y: number; z: number; yaw: number; submerged: number }, slow: number): void {
    const c = this.c, d = this.desk; if (!c || !d || this.paused || this.hidden) return;
    dt = clamp(dt, 0.001, 0.1); slow = clamp(slow); const g = this.g, e = this.ear, m = g.mode, now = c.currentTime;
    e.x = cam.x; e.y = cam.y; e.z = cam.z; e.yaw = cam.yaw; e.sin = Math.sin(cam.yaw); e.cos = Math.cos(cam.yaw);
    this.player.update(dt, g, cam.submerged, slow, clamp(this.ocean.loud)); const u = this.player.under, moving = Math.abs(g.v);
    this.sitting = m === 'paddle' && moving < 0.8 ? this.sitting + dt : 0; const waiting = this.sitting > 2.5;
    this.ocean.update(dt, g, e, slow, { speed: m === 'ride' ? moving : moving * 0.4, sitting: (m === 'paddle' && moving < 1.2) || m === 'float', under: u });
    const riding = m === 'ride' && !!g.ride && g.ride.status === 'riding', want = m === 'dead' || m === 'under' ? 0 : riding ? (g.ride!.inTube ? SCORE.tube : SCORE.ride) : waiting ? SCORE.waiting : m === 'beach' ? (g.wadeDepth > 0.1 ? SCORE.wading : SCORE.beach) : m === 'paddle' || m === 'dive' || m === 'ride' ? SCORE.paddle : SCORE[m as 'rest' | 'float' | 'foam' | 'done'];
    // Quick to leave under water, slow to come back.
    const open = m === 'dead' || m === 'under' ? 0 : Math.max(0, 1 - u * 1.3) * (1 - 0.35 * clamp(this.ocean.loud)); d.musicLevel(open, open < 0.2 ? 0.1 : u > 0 || m === 'float' ? 1.6 : 0.8, now);
    this.score.update(dt, { level: want, ride: riding ? 1 : 0, tube: riding && g.ride!.inTube ? 1 : 0, waiting, coming: m === 'under' ? 0 : this.ocean.coming, calm: 1 });
  }

  setVolume(master: number, music: number): void { this.vol = clamp(master); this.musicVol = clamp(music); if (!this.c || !this.desk) return; const now = this.c.currentTime; this.desk.volume.to(this.vol ** 1.6, 0.05, now); this.desk.musicVolume(this.musicVol ** 1.6 * MIX.music, 0.05, now); }
  pause(on: boolean): void { this.paused = on; this.hold(); }
  /** Fades out before the clock stops and in after it starts, so neither can click. */
  private hold(first = false) {
    const c = this.c, d = this.desk; if (!c || !d) return; const off = this.paused || this.hidden, now = c.currentTime;
    d.gate.to(off ? 0 : 1, off ? 0.05 : first ? 0.7 : 0.15, now); if (!(c instanceof AudioContext)) return;
    if (!off) void c.resume().catch(() => {}); else setTimeout(() => { if ((this.paused || this.hidden) && !this.dead) void c.suspend().catch(() => {}); }, 320);
  }
  dispose(): void { if (this.dead) return; this.dead = true; if (!this.given) document.removeEventListener('visibilitychange', this.onHide); if (!this.shared) this.bank.dispose(); if (!this.c) return; this.desk?.gate.to(0, 0.02, this.c.currentTime); const c = this.c; setTimeout(() => { this.ocean.stop(); this.player.stop(); if (c instanceof AudioContext) void c.close().catch(() => {}); }, 150); }

  /** Numbers for the lab page. */
  get debug() { return this.c && this.desk ? { tap: this.desk.tap, busy: this.world.busy, dropped: this.world.dropped, loud: this.ocean.loud, coming: this.ocean.coming, nearest: this.ocean.nearest, under: this.player.under, tube: this.player.tube, drawn: this.bank.done } : null; }
}
