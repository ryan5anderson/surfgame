import { BOARDS, type BoardId, type BoardSpec } from '../surfer/boards';
import { HoldDown, worse, type Condition } from '../surfer/holddown';
import { Ride, wrap, type Trick, type WipeCause } from '../surfer/ride';
import { backW, barrelPt, frontW, plainY, LIP_U } from '../world/profile';
import { WaveField, readPeel, type Peel, type Wave } from '../world/waves';
import type { Input } from './input';
import { clamp, damp, lerp, rng, smooth, type Rng } from './rng';
import type { Session } from './session';
import { DIVE, FT, G, HOLD, PADDLE, WALK } from './tuning';

export type Mode =
  | 'beach' // walking on sand or wading
  | 'rest' // on hands and knees recovering
  | 'paddle' // on the board in the water, including sitting and waiting
  | 'dive' // duck dive or turtle roll
  | 'foam' // lying down, carried in by whitewater
  | 'ride' // from being picked up by a wave to leaving it
  | 'under' // held down
  | 'float' // back at the surface, holding the board
  | 'dead' | 'done';

export type DiveResult = 'good' | 'poor' | 'bad';
export type HitCause = WipeCause | 'early' | 'missed' | 'caught';

export interface RideRecord { score: number; tricks: Trick[]; dir: 'left' | 'right'; seconds: number; ft: number; end: 'kickout' | 'bogged' | WipeCause }

export type GameEvent =
  | { t: 'splash'; power: number } | { t: 'mount' } | { t: 'stroke'; hard: boolean }
  | { t: 'dive'; kind: 'duck' | 'roll' } | { t: 'diveResult'; r: DiveResult; why: 'early' | 'missed' | 'timed'; H: number }
  | { t: 'hit'; H: number } | { t: 'caught'; peel: Peel } | { t: 'popup' } | { t: 'trick'; trick: Trick; pts: number }
  | { t: 'rideEnd'; ride: RideRecord } | { t: 'wipe'; cause: HitCause; H: number }
  | { t: 'surface'; c: Condition } | { t: 'lungs' } | { t: 'dead'; why: string } | { t: 'recovered' } | { t: 'done' }
  | { t: 'say'; who: string; text: string; x?: number; z?: number } | { t: 'step'; left: boolean; x: number; z: number; yaw: number; wet: boolean };

export interface Ground { heightAt(x: number, z: number): number; solids?: { x: number; z: number; r: number }[] }

/** How well a dive was timed. `t` = seconds between pressing and the wave arriving. Pure, so tests can sweep it. */
export function judgeDive(spec: BoardSpec, t: number, H: number, stamina: number): { r: DiveResult; why: 'early' | 'missed' | 'timed' } {
  const err = spec.dive === 'duck' ? Math.abs(t - DIVE.duckBest) : Math.max(0, DIVE.rollBest - 0.25 - t, t - DIVE.rollBest - 0.45);
  const w = spec.diveWindow * 0.5 * lerp(0.6, 1, stamina) * clamp(1.3 - 0.17 * H, 0.5, 1.2);
  const early = t > (spec.dive === 'duck' ? DIVE.duckBest : DIVE.rollBest);
  if (err <= w) return { r: 'good', why: 'timed' };
  return { r: err <= w * 2.1 ? 'poor' : 'bad', why: early ? 'early' : 'missed' };
}

export class Game {
  readonly field: WaveField;
  spec: BoardSpec;
  mode: Mode = 'beach';
  x = 0; s = -14; y = 0; // s = metres offshore; negative = on the sand
  heading = 0; v = 0;
  /** 0 fresh .. 1 beaten up: how much repeated hold-downs have taken out of you. Limits the breath you can get back. */
  wear = 0;
  stamina = 1; breath = 1; condition: Condition = 'ok';
  private condTime = 0;
  dive: { t: number; kind: 'duck' | 'roll'; hold: number; done: DiveResult | null } | null = null;
  ride: Ride | null = null; hold: HoldDown | null = null;
  rides: RideRecord[] = [];
  enteredWater = false; timeOut = 0; restT = 0; floatT = 0; wadeDepth = 0;
  walked = 0; strokes = 0; idle = 0; effort = 0;
  /** How well you have read today's break, 0..1. Watching from the beach and focusing raise it. */
  insight = 0;
  events: GameEvent[] = [];
  lastWipe: { cause: HitCause; H: number } | null = null; deathNote = '';
  /** Filled in by the lineup: true when another surfer has the right of way on this wave. */
  knock: { from: string } | null = null;
  private push = 0; private pushX = 0; // being shoved towards the beach, m/s
  private met = new Set<number>();
  private foamWave: Wave | null = null;
  private r: Rng;
  tilt = 0; pitch = 0; // board attitude on the water, for drawing

  constructor(readonly session: Session, public board: BoardId, private ground: Ground = { heightAt: (_x, z) => 0.055 * z }) {
    this.field = new WaveField(session);
    this.spec = BOARDS[board];
    this.r = rng(session.seed + 99);
    this.y = ground.heightAt(this.x, -this.s);
    for (let i = 0; i < 60 * 45; i++) this.field.step(1 / 60); // the sea is already moving when you arrive
  }

  /** Only before paddling out. */
  setBoard(id: BoardId) { this.board = id; this.spec = BOARDS[id]; }
  setGround(gr: Ground) { this.ground = gr; this.y = gr.heightAt(this.x, this.z); }
  get z() { return -this.s; }
  get inWater() { return !['beach', 'rest', 'done'].includes(this.mode); }
  get canFinish() { return this.mode === 'beach' && this.enteredWater && this.s < -3 && this.condition !== 'dazed' && this.condition !== 'lungs'; }
  get breathCap() { return (this.condition === 'lungs' ? 0.5 : 1) * (1 - HOLD.wearBreath * this.wear); }
  get speedCap() { return this.condition === 'dazed' ? 0.62 : this.condition === 'lungs' ? 0.55 : this.condition === 'winded' ? 0.85 : 1; }
  get bestRide() { return this.rides.reduce((m, r) => Math.max(m, r.score), 0); }
  get total() { return this.rides.map((r) => r.score).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0); }

  drain(): GameEvent[] { const e = this.events; this.events = []; return e; }
  private say(e: GameEvent) { this.events.push(e); }

  update(dt: number, inp: Input) {
    const had = this.stamina; this.advance(dt, inp);
    // Constant waves leave no lull to rest in, so for practice everything costs half as much and rest works twice as fast.
    if (this.session.steady) { const d = this.stamina - had; this.stamina = clamp(had + d * (d < 0 ? 0.5 : 2)); }
  }
  private advance(dt: number, inp: Input) {
    if (this.mode === 'done') { this.field.step(dt); return; }
    this.field.step(dt);
    if (this.mode === 'dead') return;
    if (this.enteredWater) this.timeOut += dt;
    if (inp.focus) this.insight = Math.min(1, this.insight + dt / 20);
    else if (this.mode === 'beach' && Math.abs(wrap(inp.yaw)) < 1.1) this.insight = Math.min(0.7, this.insight + dt / 80);

    this.condTime += dt;
    if (this.condition === 'winded' && this.condTime > 22) { this.condition = 'ok'; this.say({ t: 'recovered' }); }
    const cap = this.condition === 'winded' ? 0.6 : this.condition === 'ok' ? 1 : 0.45;
    if (this.stamina > cap) this.stamina = damp(this.stamina, cap, 0.8, dt);
    if (this.mode === 'under') { const h = this.hold!; this.wear = Math.min(1, this.wear + dt * (h.time > HOLD.wearAfter ? HOLD.wearPerSec : HOLD.wearShort * clamp(h.H - 0.35))); }
    else { this.wear = Math.max(0, this.wear - dt * HOLD.wearOff); this.breath = Math.min(this.breathCap, this.breath + dt * 0.11); }

    // Shoves fade out over about a second.
    const k = Math.exp(-1.7 * dt);
    this.s -= this.push * dt; this.x += this.pushX * dt; this.push *= k; this.pushX *= k;

    switch (this.mode) {
      case 'beach': this.walk(dt, inp); break;
      case 'rest': this.rest(dt); break;
      case 'paddle': this.paddle(dt, inp); break;
      case 'dive': this.diving(dt, inp); break;
      case 'foam': this.foaming(dt, inp); break;
      case 'ride': this.riding(dt, inp); break;
      case 'under': this.under(dt, inp); break;
      case 'float': this.floating(dt, inp); break;
    }
    this.x = clamp(this.x, -205, 205);
    if (this.knock) { this.knock = null; if (['paddle', 'float', 'dive'].includes(this.mode)) this.wipe('knocked', 0.5, 0.75); else if (this.mode === 'ride') this.wipe('knocked', this.ride!.H, 0.8); }
  }

  // ---------------------------------------------------------------- on foot
  private skirt = 0; private skirtFor = 0; // walking round something: which side, and for how much longer
  /** Moves on foot. Blocked by a rock or a pair of them, you walk round instead of pushing against it for ever. */
  private stepRound(len: number, dt: number) {
    const x0 = this.x, s0 = this.s, go = (turn: number) => {
      const h = this.heading + turn; this.x = x0 + Math.sin(h) * len; this.s = s0 + Math.cos(h) * len;
      for (let k = 0; k < 2; k++) for (const o of this.ground.solids ?? []) {
        const dx = this.x - o.x, dz = -this.s - o.z, d = Math.hypot(dx, dz), R = o.r + 0.3;
        if (d < R && d > 1e-3) { this.x = o.x + (dx / d) * R; this.s = -(o.z + (dz / d) * R); }
      }
      return Math.hypot(this.x - x0, this.s - s0) > len * 0.5;
    };
    this.skirtFor -= dt; if (this.skirtFor <= 0 && go(0)) return;
    if (len < 1e-4) return;
    if (this.skirtFor <= 0) { this.skirt = go(0.9) ? 1 : go(-0.9) ? -1 : go(1.6) ? 1 : -1; this.skirtFor = 0.45; }
    for (const side of [this.skirt, -this.skirt]) for (const a of [0.9, 1.6, 2.3]) if (go(side * a)) { this.skirt = side; return; }
    this.x = x0; this.s = s0;
  }
  private walk(dt: number, inp: Input) {
    const depth = this.s > -6 ? this.field.bed.depth(this.x, this.s) + this.eta() : -1;
    this.wadeDepth = Math.max(0, depth);
    const wade = smooth(0.1, 0.65, depth);
    const len = Math.hypot(inp.mx, inp.my);
    const target = len > 0.1 ? (inp.sprint && this.stamina > 0.05 ? WALK.run : WALK.walk) * lerp(1, WALK.wadeSlow, wade) * this.speedCap : 0;
    this.v = damp(this.v, target, 8, dt);
    if (len > 0.1) {
      const want = inp.yaw + Math.atan2(inp.mx, inp.my);
      this.heading = wrap(this.heading + wrap(want - this.heading) * (1 - Math.exp(-9 * dt)));
    }
    this.stepRound(this.v * dt, dt);
    this.s = Math.max(this.s, -52); this.x = clamp(this.x, -168, 168);
    const before = Math.floor(this.walked / 0.75); this.walked += this.v * dt;
    if (Math.floor(this.walked / 0.75) > before) this.say({ t: 'step', left: before % 2 === 0, x: this.x, z: this.z, yaw: this.heading, wet: depth > 0.02 });
    const floor = this.s > 0 ? -this.field.bed.depth(this.x, this.s) : this.ground.heightAt(this.x, this.z);
    this.y = damp(this.y, floor, 14, dt);
    this.stamina = Math.min(1, this.stamina + dt * (inp.sprint && this.v > 3 ? -0.011 : 0.045));
    if (depth > 0.1) this.enteredWater = true;
    // Whitewater knocks you about in the shallows.
    for (const h of this.contacts()) if (h.H > 0.2 && wade > 0.12) { this.push = Math.max(this.push, h.H * 3.2 * wade); this.say({ t: 'hit', H: h.H * 0.6 }); }

    if (this.s < -1.5 && (this.condition === 'dazed' || this.condition === 'lungs')) { this.mode = 'rest'; this.restT = 0; return; }
    if ((depth > WALK.floatDepth && this.s > 8) || (inp.spaceHit && depth > 0.32)) {
      this.mode = 'paddle'; this.v = Math.min(this.v, 1); this.idle = 0; this.say({ t: 'mount' }); return;
    }
    if (inp.finish && this.canFinish) { this.mode = 'done'; this.say({ t: 'done' }); }
  }

  private rest(dt: number) {
    this.restT += dt; this.v = 0; this.y = this.ground.heightAt(this.x, this.z);
    this.stamina = Math.min(0.8, this.stamina + dt * 0.06); this.wear = Math.max(0, this.wear - dt / HOLD.restTime); this.breath = Math.min(1, this.breath + dt * 0.1);
    if (this.restT > HOLD.restTime) { this.condition = 'ok'; this.mode = 'beach'; this.say({ t: 'recovered' }); }
  }

  // ---------------------------------------------------------------- in the water
  private eta() { return this.field.heightAt(this.x, this.s); }

  private onSurface(dt: number, follow = 16) {
    const f = this.field, e = Math.max(0.35, this.spec.len * 0.32), h = this.heading, sx = Math.sin(h), ss = Math.cos(h);
    const y = f.heightAt(this.x, this.s), a = f.heightAt(this.x + sx * e, this.s + ss * e), b = f.heightAt(this.x - sx * e, this.s - ss * e);
    const l = f.heightAt(this.x + ss * 0.25, this.s - sx * 0.25), r = f.heightAt(this.x - ss * 0.25, this.s + sx * 0.25);
    this.y = damp(this.y, Math.max(y, (a + b) / 2 - 0.05), follow, dt);
    this.pitch = damp(this.pitch, clamp(Math.atan2(a - b, 2 * e), -1, 1), 10, dt); this.tilt = damp(this.tilt, clamp(Math.atan2(r - l, 0.5), -0.6, 0.6), 8, dt);
  }

  /** Breaking waves that reach the player during this step. Each wave only counts once. */
  private contacts(): { wave: Wave; H: number; b: number; reach: number }[] {
    const out: { wave: Wave; H: number; b: number; reach: number }[] = [], q = { s: 0, H: 0, st: 0, b: 0, hol: 0 }, pt: [number, number] = [0, 0];
    for (const w of this.field.waves) {
      if (this.met.has(w.id)) continue;
      this.field.slice(w, this.x, q);
      const xi = q.s - this.s;
      if (q.b <= 0.05) { if (xi < -backW(q.H, q.st) * 0.3) this.met.add(w.id); continue; }
      let reach = q.H * 1.2 + 0.25;
      if (q.b < 0.93) { barrelPt(LIP_U, q, pt); reach = pt[0]; if (pt[1] > 0.35 * q.H && q.b < 0.75) reach = 0.3; }
      if (xi <= reach) { this.met.add(w.id); if (xi > -3) out.push({ wave: w, H: q.H, b: q.b, reach }); }
    }
    return out;
  }
  /** Seconds until breaking water arrives here. Drives the timing cue. */
  nextImpact(): { eta: number; H: number; wave: Wave } | null {
    let best: { eta: number; H: number; wave: Wave } | null = null;
    const q = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
    for (const w of this.field.waves) {
      if (this.met.has(w.id)) continue;
      this.field.slice(w, this.x, q);
      const f = w.forecast, i = clamp(Math.round(this.x + 256), 0, 511);
      const broken = q.b > 0 || (f && f.s[i] > this.s - 1.2 * q.H); // will have broken by the time it gets here
      const gap = q.s - this.s - q.H * 1.2 - 0.25;
      if (!broken || gap < -0.5 || q.H < 0.25) continue;
      const c = this.field.speedAt(w, this.x) + Math.max(0, this.v * Math.cos(this.heading));
      const eta = Math.max(0, gap) / c;
      if (!best || eta < best.eta) best = { eta, H: q.H, wave: w };
    }
    return best;
  }

  private paddle(dt: number, inp: Input) {
    const { spec, field } = this;
    const sprint = inp.sprint && inp.my > 0 && this.stamina > 0.03 && this.condition !== 'lungs';
    const tired = lerp(0.62, 1, smooth(0, 0.35, this.stamina));
    const top = inp.my > 0 ? (sprint ? spec.sprint : spec.paddle) * tired * this.speedCap : 0;
    this.v = this.v < top ? Math.min(top, this.v + (top - this.v) * PADDLE.accel * dt) : damp(this.v, top, inp.my < 0 ? 1.8 : PADDLE.coast, dt);
    const nimble = PADDLE.turn * Math.pow(1.83 / spec.len, 0.8) * (inp.my > 0 ? 0.85 : 1);
    this.heading = wrap(this.heading + (inp.mx * nimble + this.dazeDrift()) * dt);
    this.idle = inp.my > 0 || Math.abs(this.v) > 0.7 ? 0 : this.idle + dt;
    this.effort = damp(this.effort, sprint ? 1 : inp.my > 0 ? 0.35 : 0, 3, dt);
    if (inp.my > 0) {
      const b = Math.floor(this.strokes * 2); this.strokes += dt * (sprint ? 1.05 : 0.62) * tired;
      if (Math.floor(this.strokes * 2) > b) this.say({ t: 'stroke', hard: sprint });
    }
    this.stamina = clamp(this.stamina - (sprint ? PADDLE.sprintCost : inp.my > 0 ? PADDLE.paddleCost : -PADDLE.rest) * dt);

    this.x += Math.sin(this.heading) * this.v * dt; this.s += Math.cos(this.heading) * this.v * dt;
    this.s += field.bed.ripCurrent(this.x, this.s) * dt;
    this.s = Math.min(this.s, 215);

    if (this.tryCatch(dt, inp)) return;
    this.onSurface(dt);
    if (this.takeHits(null)) return;
    if (inp.diveHit) { this.startDive(); return; }
    this.maybeStand(inp);
  }

  private maybeStand(inp: Input) {
    const depth = this.field.bed.depth(this.x, this.s) + this.eta();
    if (depth < 0.42 && this.s < 60 && Math.cos(this.heading) < 0.3) { this.mode = 'beach'; this.v = 0.6; this.y = -this.field.bed.depth(this.x, this.s); this.dive = null; }
  }

  private dazeDrift() {
    if (this.condition !== 'dazed' && this.condition !== 'lungs') return 0;
    const t = this.timeOut; return (this.condition === 'dazed' ? 0.42 : 0.2) * (Math.sin(t * 0.9) + 0.6 * Math.sin(t * 2.1 + 1));
  }

  /** A wave picks you up when you are pointing with it and nearly matching its speed on a steep enough face. */
  private tryCatch(dt: number, inp: Input): boolean {
    const sh = -Math.cos(this.heading);
    if (sh < 0.35) return false;
    const q = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
    for (const w of this.field.waves) {
      this.field.slice(w, this.x, q);
      const xi = q.s - this.s, f = frontW(q.H, q.st);
      if (q.H < 0.32 || q.b > 0.5 || xi < -0.15 * f || xi > f * 2.4 + 1) continue;
      const e = 0.15, m = (plainY(xi - e, q) - plainY(xi + e, q)) / (2 * e), c = this.field.speedAt(w, this.x);
      const lift = smooth(this.spec.catchSlope * 0.35, this.spec.catchSlope, m);
      this.v = Math.min(c * 1.12, this.v + G * (m / Math.sqrt(1 + m * m)) * PADDLE.surfPull * lift * sh * dt);
      if (this.v * sh > c * 0.86 && m > this.spec.catchSlope * 0.75 && xi > 0) {
        this.mode = 'ride'; this.met.add(w.id);
        this.ride = new Ride(this.field, this.spec, w, this.x, xi, Math.max(this.v, c), this.heading);
        this.ride.onTrick = (trick, pts) => this.say({ t: 'trick', trick, pts });
        this.say({ t: 'caught', peel: readPeel(w, this.x).peel });
        return true;
      }
    }
    return false;
  }

  startDive() {
    if (this.stamina < 0.02) return;
    this.dive = { t: 0, kind: this.spec.dive, hold: 0, done: null }; this.mode = 'dive';
    this.stamina = Math.max(0, this.stamina - DIVE.cost); this.say({ t: 'dive', kind: this.spec.dive });
  }
  /** 0..1 through the dive animation. */
  get diveT() { const d = this.dive; return !d ? 0 : d.kind === 'duck' ? clamp(d.t / DIVE.duckTime) : clamp((d.t - d.hold) / DIVE.rollTime); }

  private diving(dt: number, inp: Input) {
    const d = this.dive!;
    d.t += dt;
    // Keep C held to stay under in a turtle roll.
    const p = (d.t - d.hold) / DIVE.rollTime;
    if (d.kind === 'roll' && inp.dive && p > 0.5 && d.hold < DIVE.rollHold) d.hold += dt;
    this.v = damp(this.v, 0.4, 1.1, dt);
    this.x += Math.sin(this.heading) * this.v * dt; this.s += Math.cos(this.heading) * this.v * dt;
    this.onSurface(dt, 10);
    if (this.takeHits(d)) return;
    if (this.diveT >= 1) { this.mode = 'paddle'; this.dive = null; this.idle = 0; }
  }

  /** Everything breaking water can do to someone who is not riding it. Returns true if the mode changed. */
  private takeHits(d: Game['dive']): boolean {
    for (const h of this.contacts()) {
      const { H, b } = h, facing = Math.cos(this.heading);
      if (H < 0.22) continue;
      if (!d && facing < -0.35 && this.mode === 'paddle' && b > 0.8 && H < 1.35) { // let the whitewater take you in
        this.mode = 'foam'; this.foamWave = h.wave; this.say({ t: 'hit', H: H * 0.5 }); return true;
      }
      const j = d ? judgeDive(this.spec, d.t, H, this.stamina) : { r: 'bad' as DiveResult, why: 'missed' as const };
      let r = j.r;
      if (d && facing < 0.4 && r === 'good') r = 'poor'; // side-on to the wave
      if (d) { d.done = r; this.say({ t: 'diveResult', r, why: j.why, H }); }
      const weight = this.spec.push, lipOnHead = b < 0.95 && H > 0.7;
      const shove = (m: number) => { this.push = Math.max(this.push, m * H * weight * 1.7); };
      if (r === 'good') { shove(DIVE.goodPush); this.stamina = Math.max(0, this.stamina - 0.02 * H); continue; }
      this.say({ t: 'hit', H });
      if (r === 'poor') {
        shove(DIVE.poorPush * (lipOnHead ? 1.25 : 1)); this.stamina = Math.max(0, this.stamina - 0.07 * H * weight); this.v = 0;
        continue;
      }
      if (H < 0.62 && !lipOnHead) { shove(DIVE.badPush * 0.7); this.stamina = Math.max(0, this.stamina - 0.06); this.v = 0; continue; }
      this.wipe(d ? (j.why === 'early' ? 'early' : 'missed') : 'caught', H, clamp(0.62 + 0.14 * H, 0.6, 1.1) * (lipOnHead ? 1.25 : 1));
      return true;
    }
    return false;
  }

  private foaming(dt: number, inp: Input) {
    const w = this.foamWave!, q = this.field.slice(w, this.x), c = this.field.speedAt(w, this.x);
    this.heading = wrap(this.heading + inp.mx * 0.7 * dt);
    this.v = damp(this.v, c, 3, dt);
    this.s = damp(this.s, q.s - (q.H * 1.2 + 0.3), 6, dt); this.x += Math.sin(this.heading) * this.v * 0.5 * dt;
    this.onSurface(dt, 12); this.effort = damp(this.effort, 0.5, 3, dt);
    const depth = this.field.bed.depth(this.x, this.s);
    if (q.H < 0.2 || depth < 0.3 || inp.my < 0 || !this.field.waves.includes(w)) { this.mode = 'paddle'; this.foamWave = null; this.v = Math.min(this.v, 2); this.maybeStand(inp); }
  }

  // ---------------------------------------------------------------- riding
  private riding(dt: number, inp: Input) {
    const r = this.ride!;
    if (inp.spaceHit && r.popUp()) this.say({ t: 'popup' });
    const st = r.step(dt, { steer: inp.mx, weight: inp.my, pump: inp.space && r.status === 'riding' && r.upTime > 0.25, crouch: inp.dive });
    this.x = r.x; this.s = r.s; this.y = r.y; this.heading = r.heading; this.v = r.v;
    this.stamina = Math.max(0.05, this.stamina - dt * 0.006);
    if (Math.abs(this.x) > 195 && st === 'riding') r.status = 'kickout';
    if (st === 'wipe') { const c = r.cause!; const H = r.H, sev = r.inTube || c === 'lip' || c === 'closeout' ? 1.15 : 0.9; this.endRide(c); this.wipe(c, H, sev); }
    else if (r.status === 'kickout' || r.status === 'bogged') { this.endRide(r.status); this.mode = 'paddle'; this.v = Math.min(this.v, 2.2); this.idle = 0; }
  }
  private endRide(end: RideRecord['end']) {
    const r = this.ride!; this.ride = null;
    if (r.upTime < 1) return;
    const kept = end === 'kickout' ? 1 : end === 'bogged' ? 0.92 : 0.72; // finishing cleanly matters
    const rec: RideRecord = { score: Math.round(r.score * kept * 10) / 10, tricks: r.tricks, dir: r.dir > 0 ? 'left' : 'right', seconds: r.upTime, ft: r.wave.H0 / FT, end };
    this.rides.push(rec); this.say({ t: 'rideEnd', ride: rec });
  }

  // ---------------------------------------------------------------- under
  wipe(cause: HitCause, H: number, severity: number) {
    this.lastWipe = { cause, H }; this.dive = null; this.ride = null; this.foamWave = null; this.say({ t: 'wipe', cause, H });
    const depth = this.field.bed.depth(this.x, this.s), shallow = depth < 0.95;
    this.hold = new HoldDown(H, severity, this.breath, this.condition === 'lungs', this.stamina, shallow);
    this.mode = 'under'; this.v = 0; this.stamina = Math.max(0, this.stamina - 0.1 - 0.06 * H);
    this.push = 0;
  }
  private under(dt: number, inp: Input) {
    const h = this.hold!, was = h.phase, had = h.tookWater;
    const fighting = !!(inp.mx || inp.my || inp.space || inp.sprint || inp.dive);
    h.step(dt, fighting, inp.space ? 1 : 0, clamp(inp.lookY * 1.15, -1, 1));
    this.breath = h.breath;
    if (h.phase === 'tumble') this.s -= (2.6 + 1.5 * h.H) * smooth(0, 0.4, h.time) * (1 - 0.6 * (h.time / h.tumbleFor)) * dt; // dragged in with the wave
    this.s = Math.max(this.s, 4);
    this.y = damp(this.y, this.eta() - Math.min(h.depth, this.field.bed.depth(this.x, this.s)), 5, dt);
    if (!had && h.tookWater) this.say({ t: 'lungs' });
    for (const c of this.contacts()) if (h.phase === 'rise' && h.depth < 1.6 && c.H > 0.8) { h.phase = 'tumble'; h.time = Math.max(0, h.tumbleFor * 0.4); h.depth += 0.7; } // the next one lands on you
    if (h.phase === 'drowned') { this.condition = 'dead'; this.mode = 'dead'; this.deathNote = this.explainDeath(); this.say({ t: 'dead', why: this.deathNote }); return; }
    if (h.phase === 'up' && was !== 'up') {
      const c = h.result();
      if (c !== 'ok') { this.condition = worse(this.condition, c); this.condTime = 0; }
      this.hold = null; this.mode = 'float'; this.floatT = 0; this.say({ t: 'surface', c: this.condition }); this.say({ t: 'splash', power: 1 });
    }
  }
  private floating(dt: number, inp: Input) {
    this.floatT += dt; this.v = 0; this.breath = Math.min(this.breathCap, this.breath + dt * 0.24);
    this.heading = wrap(this.heading + inp.mx * 0.9 * dt); this.onSurface(dt);
    // Without the board under you, going under is the only defence.
    const d = inp.dive ? { t: DIVE.duckBest, kind: 'duck' as const, hold: 0, done: null } : null;
    if (d) for (const h of this.contacts()) { if (h.H > 0.3) { this.push = h.H * 5; this.breath = Math.max(0.05, this.breath - 0.12 * h.H); this.say({ t: 'hit', H: h.H }); } }
    else if (this.takeHits(null)) return;
    if (this.floatT > (this.condition === 'ok' ? 1.4 : 2.4)) {
      const depth = this.field.bed.depth(this.x, this.s);
      if (depth < 0.5) { this.mode = 'beach'; this.y = -depth; } else { this.mode = 'paddle'; this.idle = 0; this.say({ t: 'mount' }); }
    }
  }
  private explainDeath(): string {
    const ft = Math.round((this.lastWipe?.H ?? 1) / FT);
    if (this.condition === 'dead' && this.hold?.tookWater && !this.hold.lungs) return `Held under a ${ft} ft wave until your breath ran out. Hands off the keys while it tumbles you, then swim for the light.`;
    return `You already had water in your lungs when the ${ft} ft wave caught you. After the first lungful, the only safe move is straight to the beach.`;
  }
}
