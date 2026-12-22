import { clamp, damp, lerp, smooth, type Rng } from '../game/rng';
import { judgeDive } from '../game/state';
import { DIVE, G, PADDLE } from '../game/tuning';
import type { BoardSpec } from '../surfer/boards';
import { HoldDown } from '../surfer/holddown';
import { Ride, wrap, type RideControl } from '../surfer/ride';
import { LIP_U, backW, barrelPt, frontW, plainY } from '../world/profile';
import type { Wave, WaveField } from '../world/waves';
import { RideBrain } from './brain';

export type BodyMode = 'paddle' | 'dive' | 'ride' | 'fall' | 'under' | 'float';
const q = { s: 0, H: 0, st: 0, b: 0, hol: 0 }, pt: [number, number] = [0, 0];

/** Water height, leaving out waves too far away to matter. Several surfers ask for this every step. */
export function waterY(f: WaveField, x: number, s: number): number {
  let y = f.chop(x, s);
  const i = clamp(Math.round(x + 256), 0, 511);
  for (const w of f.waves) { const xi = w.s[i] - s; if (xi < 52 && xi > -52) y += f.waveY(w, x, s); }
  return y;
}

/**
 * A surfer's body in the water: paddling, catching, diving, being held down. The same rules and numbers as `Game`,
 * except that nobody here can drown and surface height is worked out more cheaply.
 */
export class Body {
  mode: BodyMode = 'paddle';
  y = 0; v = 0; pitch = 0; tilt = 0; stamina = 1;
  // What the mind wants this step.
  steer = 0; go = false; sprint = false; target: Wave | null = null; dir: 1 | -1 = 1;
  idle = 1; strokes: number; time = 0; // seconds in the current mode
  dive: { t: number; done: boolean } | null = null;
  ride: Ride | null = null; hold: HoldDown | null = null;
  /** Set by the mind to make a rider leave the wave. */
  bail = false;
  lastRide: { up: number; end: string } | null = null; rides = 0; wipes = 0;
  /** Breaking water on its way: refreshed a few times a second. */
  impact: { eta: number; H: number; wave: Wave } | null = null;
  private brain: RideBrain | null = null; private popAt = 0.3; private lastHf = 0; private climb = 0;
  private push = 0; private met = new Set<number>(); private n: number; private seen = -1; private nerve = 0;
  private slopeL = 0; private slopeP = 0;

  constructor(readonly field: WaveField, readonly spec: BoardSpec, private r: Rng, readonly skill: number, readonly flair: number, public x: number, public s: number, public heading: number) {
    this.n = Math.floor(r() * 60); this.strokes = r() * 3; this.y = waterY(field, x, s);
  }
  get prone() { return this.mode === 'paddle' && this.idle < 0.7; }
  get sitting() { return this.mode === 'paddle' && this.idle >= 0.7; }
  get diveT() { return !this.dive ? 0 : clamp(this.dive.t / (this.spec.dive === 'duck' ? DIVE.duckTime : DIVE.rollTime)); }

  private to(m: BodyMode) { this.mode = m; this.time = 0; }

  step(dt: number) {
    this.n++; this.time += dt;
    if (this.push > 0.01) { this.s -= this.push * dt; this.push *= Math.exp(-1.7 * dt); }
    switch (this.mode) {
      case 'paddle': this.paddle(dt); break;
      case 'dive': this.diving(dt); break;
      case 'ride': this.riding(dt); break;
      case 'fall': this.falling(dt); break;
      case 'under': this.under(dt); break;
      case 'float': this.floating(dt); break;
    }
    this.x = clamp(this.x, -205, 205); this.s = clamp(this.s, 16, 215);
  }

  private onSurface(dt: number, follow = 16) {
    const f = this.field, y = waterY(f, this.x, this.s);
    if (this.n % 4 === 0) {
      const e = Math.max(0.35, this.spec.len * 0.32), sx = Math.sin(this.heading), ss = Math.cos(this.heading);
      const a = waterY(f, this.x + sx * e, this.s + ss * e), l = waterY(f, this.x + ss * 0.25, this.s - sx * 0.25);
      this.slopeP = clamp(Math.atan2(a - y, e), -1, 1); this.slopeL = clamp(Math.atan2(y - l, 0.25), -0.6, 0.6);
    }
    this.y = damp(this.y, y, follow, dt); this.pitch = damp(this.pitch, this.slopeP, 9, dt); this.tilt = damp(this.tilt, this.slopeL, 7, dt);
  }

  private look() {
    // The nearest breaking wave that will land here.
    this.impact = null;
    for (const w of this.field.waves) {
      if (w === this.target || this.met.has(w.id)) continue;
      this.field.slice(w, this.x, q);
      const gap = q.s - this.s - q.H * 1.2 - 0.25; if (gap < -0.5 || gap > 95 || q.H < 0.25) continue;
      const i = clamp(Math.round(this.x + 256), 0, 511);
      if (!(q.b > 0 || (w.forecast && w.forecast.s[i] > this.s - 1.2 * q.H))) continue;
      const eta = Math.max(0, gap) / (this.field.speedAt(w, this.x) + Math.max(0, this.v * Math.cos(this.heading)));
      if (!this.impact || eta < this.impact.eta) this.impact = { eta, H: q.H, wave: w };
    }
  }

  private paddle(dt: number) {
    const { spec, field } = this, sprint = this.sprint && this.go && this.stamina > 0.03, tired = lerp(0.62, 1, smooth(0, 0.35, this.stamina));
    if (this.n % 8 === 0) this.look(); else if (this.impact) this.impact.eta -= dt;
    const top = this.go ? (sprint ? spec.sprint : spec.paddle) * tired : 0;
    this.v = this.v < top ? Math.min(top, this.v + (top - this.v) * PADDLE.accel * dt) : damp(this.v, top, this.go ? PADDLE.coast : 1.1, dt);
    const nimble = PADDLE.turn * Math.pow(1.83 / spec.len, 0.8) * (this.go ? 0.85 : 1);
    this.heading = wrap(this.heading + this.steer * nimble * dt);
    this.idle = this.go || Math.abs(this.v) > 0.45 ? 0 : this.idle + dt;
    if (this.go) this.strokes += dt * (sprint ? 1.05 : 0.62) * tired;
    this.stamina = clamp(this.stamina - (sprint ? PADDLE.sprintCost : this.go ? PADDLE.paddleCost : -PADDLE.rest) * dt);
    this.x += Math.sin(this.heading) * this.v * dt; this.s += (Math.cos(this.heading) * this.v + field.bed.ripCurrent(this.x, this.s)) * dt;
    if (this.target && this.tryCatch(dt)) return;
    this.onSurface(dt);
    if (this.hits(false)) return;
    const h = this.impact;
    if (h && Math.cos(this.heading) > 0.3) {
      if (h.wave.id !== this.seen) { this.seen = h.wave.id; this.nerve = (this.r() + this.r() - 1) * (1.05 - this.skill) * 0.75; } // how well this one gets timed
      if (h.eta <= (spec.dive === 'duck' ? DIVE.duckBest : DIVE.rollBest + 0.1) + this.nerve) { this.dive = { t: 0, done: false }; this.stamina = Math.max(0, this.stamina - DIVE.cost); this.to('dive'); }
    }
  }

  private tryCatch(dt: number): boolean {
    const w = this.target!, sh = -Math.cos(this.heading); if (sh < 0.35) return false;
    this.field.slice(w, this.x, q);
    const xi = q.s - this.s, f = frontW(q.H, q.st);
    if (q.H < 0.32 || q.b > 0.5 || xi < -0.15 * f || xi > f * 2.4 + 1) return false;
    const e = 0.15, m = (plainY(xi - e, q) - plainY(xi + e, q)) / (2 * e), c = this.field.speedAt(w, this.x), k = this.spec.catchSlope;
    this.v = Math.min(c * 1.12, this.v + G * (m / Math.sqrt(1 + m * m)) * PADDLE.surfPull * smooth(k * 0.35, k, m) * sh * dt);
    if (!(this.v * sh > c * 0.86 && m > k * 0.75 && xi > 0)) return false;
    this.met.add(w.id); this.target = null; this.bail = false;
    this.ride = new Ride(this.field, this.spec, w, this.x, xi, Math.max(this.v, c), this.heading);
    this.brain = new RideBrain(this.field, this.ride, this.dir, this.skill, this.flair);
    this.popAt = 0.12 + this.r() * 0.2 + (1 - this.skill) * this.r() * 0.9 + (this.r() < (1 - this.skill) * 0.35 ? 2.6 : 0); // nerves, and now and then a frozen take-off
    this.lastHf = this.ride.hf; this.climb = 0; this.to('ride'); return true;
  }

  private riding(dt: number) {
    const r = this.ride!;
    if (r.status === 'prone') { if (r.time > this.popAt) r.popUp(); r.step(dt, { steer: this.dir * -0.2, weight: 0, pump: false, crouch: false }); }
    else {
      const c = this.brain!.step(dt), climb = (r.hf - this.lastHf) / dt; this.lastHf = r.hf; this.climb = damp(this.climb, climb, 14, dt);
      this.trim(r, c);
      // Off the wave before it reaches the shallows or the next bar, or when someone is in the way.
      if (this.bail || r.s < 26 || Math.abs(r.x) > 165) this.bail = true;
      // Leaving means turning hard all the way through the crest. Easing off half way is how the lip gets you.
      if (this.bail || this.brain!['out']) { c.steer = -r.dir; c.pump = c.crouch = false; c.weight = 0; }
      r.step(dt, c);
    }
    this.x = r.x; this.s = r.s; this.y = r.y; this.heading = r.heading; this.v = r.v;
    const k = r.slope, h = r.heading; this.pitch = damp(this.pitch, clamp(Math.atan(k * Math.cos(h)), -1, 1), 12, dt); this.tilt = damp(this.tilt, clamp(Math.atan(k * Math.sin(h)), -0.6, 0.6), 12, dt);
    this.stamina = Math.max(0.05, this.stamina - dt * 0.006);
    if (r.status === 'wipe') { this.wipes++; this.endRide(r.cause!); this.wipe(r.H, r.inTube || r.cause === 'lip' || r.cause === 'closeout' ? 1.15 : 0.9, true); }
    else if (r.status === 'kickout' || r.status === 'bogged') { this.endRide(r.status); this.v = Math.min(this.v, 2.2); this.idle = 0; this.to('paddle'); }
  }
  /**
   * What the shared brain does not know: long boards answer late, so level off before the crest rather than at it,
   * and once stuck up there with the lip about to throw, go over the back while there is still time.
   */
  private trim(r: Ride, c: RideControl) {
    const leaving = this.brain!['out'] || r.H < 0.4 || r.slope < 0.12;
    if (r.upTime > 0.3 && !leaving) { const soon = r.hf + this.climb * (0.2 + 1.1 * this.spec.railTime); if (soon > 0.7 && this.climb > 0) c.steer = clamp(c.steer + r.dir * (soon - 0.7) * 6, -1, 1); }
    // Big boards bury the nose when pointed too far down something steep.
    const down = r.dir * r.heading - Math.PI / 2, swing = r.dir * r.turn * 2.2;
    if (this.spec.pearl > 0.7 && r.hf > 0.2 && r.slope > 0.6 && down + swing * (0.15 + this.spec.railTime) > 1.15 - 0.3 * this.spec.pearl) { c.steer = -r.dir * 0.6; c.weight = -0.6; }
    if (r.upTime > 0.9 && r.hf > 0.86 && r.b > 0.05 * (1 - this.skill) && r.b < 0.35 && r.v < this.field.speedAt(r.wave, r.x) * (0.9 + 0.25 * this.skill)) this.bail = true;
  }
  private endRide(end: string) { const r = this.ride!; this.lastRide = { up: r.upTime, end }; if (r.upTime > 1) this.rides++; this.ride = null; this.brain = null; this.impact = null; }

  wipe(H: number, severity: number, standing = false) {
    if (this.ride) this.endRide('knocked');
    this.dive = null; this.target = null; this.push = 0;
    this.hold = new HoldDown(H, severity, 1, false, this.stamina, this.field.bed.depth(this.x, this.s) < 0.95);
    this.stamina = Math.max(0.1, this.stamina - 0.1 - 0.06 * H);
    this.to(standing ? 'fall' : 'under');
  }
  private falling(dt: number) { // still visible while they go over
    this.v = damp(this.v, 0, 2, dt); this.x += Math.sin(this.heading) * this.v * dt; this.s += Math.cos(this.heading) * this.v * dt;
    this.onSurface(dt, 7); if (this.time > 0.65) this.to('under');
  }
  private under(dt: number) {
    const h = this.hold!; h.step(dt, false, h.phase === 'rise' ? 1 : 0, 0.55 + 0.4 * this.skill);
    if (h.phase === 'tumble') this.s -= (2.6 + 1.5 * h.H) * smooth(0, 0.4, h.time) * (1 - 0.6 * (h.time / h.tumbleFor)) * dt;
    this.y = damp(this.y, waterY(this.field, this.x, this.s) - Math.min(h.depth, this.field.bed.depth(this.x, this.s)), 5, dt);
    this.sweep((_w, H) => { if (h.phase === 'rise' && h.depth < 1.6 && H > 0.8) { h.phase = 'tumble'; h.time = h.tumbleFor * 0.4; h.depth += 0.7; } });
    if (h.phase === 'up' || h.phase === 'drowned') { this.hold = null; this.to('float'); }
  }
  private floating(dt: number) {
    this.v = 0; this.onSurface(dt); this.stamina = Math.min(1, this.stamina + PADDLE.rest * dt);
    if (this.hits(true)) return;
    if (this.time > 2.2) { this.idle = 0; this.to('paddle'); }
  }

  private diving(dt: number) {
    const d = this.dive!; d.t += dt; this.v = damp(this.v, 0.4, 1.1, dt);
    this.x += Math.sin(this.heading) * this.v * dt; this.s += Math.cos(this.heading) * this.v * dt; this.onSurface(dt, 10);
    if (this.hits(false)) return;
    if (this.diveT >= 1) { this.dive = null; this.idle = 0; this.impact = null; this.to('paddle'); }
  }

  /** Calls back once for each breaking wave that reaches this surfer. */
  private sweep(hit: (w: Wave, H: number, b: number) => void) {
    const f = this.field, i = clamp(Math.round(this.x + 256), 0, 511);
    for (const w of f.waves) {
      const gap = w.s[i] - this.s; if (gap > 14 || gap < -40 || this.met.has(w.id)) continue;
      f.slice(w, this.x, q); const xi = q.s - this.s;
      if (q.b <= 0.05) { if (xi < -backW(q.H, q.st) * 0.3) this.met.add(w.id); continue; }
      let reach = q.H * 1.2 + 0.25;
      if (q.b < 0.93) { barrelPt(LIP_U, q, pt); reach = pt[0]; if (pt[1] > 0.35 * q.H && q.b < 0.75) reach = 0.3; }
      if (xi <= reach) { this.met.add(w.id); if (xi > -3) hit(w, q.H, q.b); }
    }
    if (this.met.size > 60) { const live = new Set(f.waves.map((w) => w.id)); for (const id of this.met) if (!live.has(id)) this.met.delete(id); }
  }

  /** What breaking water does to someone not riding it, as in `Game.takeHits`. True if the mode changed. */
  private hits(ducking: boolean): boolean {
    let changed = false;
    this.sweep((_w, H, b) => {
      if (H < 0.22 || changed) return;
      const lip = b < 0.95 && H > 0.7, weight = this.spec.push, shove = (m: number) => { this.push = Math.max(this.push, m * H * weight * 1.7); };
      if (ducking) { this.push = Math.max(this.push, H * 5); return; } // no board under them: they just sink below it
      const d = this.dive; let r = d ? judgeDive(this.spec, d.t, H, this.stamina).r : 'bad';
      if (d && r === 'good' && Math.cos(this.heading) < 0.4) r = 'poor';
      if (d) d.done = true;
      if (r === 'good') { shove(DIVE.goodPush); return; }
      if (r === 'poor') { shove(DIVE.poorPush * (lip ? 1.25 : 1)); this.stamina = Math.max(0, this.stamina - 0.07 * H * weight); this.v = 0; return; }
      if (H < 0.62 && !lip) { shove(DIVE.badPush * 0.7); this.stamina = Math.max(0, this.stamina - 0.06); this.v = 0; return; }
      this.wipes++; this.wipe(H, clamp(0.62 + 0.14 * H, 0.6, 1.1) * (lip ? 1.25 : 1)); changed = true;
    });
    return changed;
  }
}
