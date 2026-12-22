import type { BoardSpec } from './boards';
import { FT, G, RIDE } from '../game/tuning';
import { clamp, damp, lerp, smooth } from '../game/rng';
import { LIP_U, barrelPt, crestY, frontLen, frontPt, plainY, troughY, type Slice } from '../world/profile';
import type { Wave, WaveField } from '../world/waves';

/**
 * Riding one wave. Used by the player and by every other surfer, so everyone obeys the same water.
 *
 * Heading: 0 = out to sea, +90 deg = towards +x, 180 = straight to the beach. Steering right always increases it.
 * The board moves over the face at speed v. The wave travels underneath, so staying put means always sliding down it.
 */
export type Trick = 'bottom' | 'top' | 'snap' | 'cutback' | 'tube' | 'nose' | 'floater';
export type WipeCause = 'late' | 'pearl' | 'lip' | 'closeout' | 'wrongway' | 'slide' | 'foam' | 'collision' | 'knocked';
export interface RideControl { steer: number; weight: number; pump: boolean; crouch: boolean }
export type RideStatus = 'prone' | 'popup' | 'riding' | 'kickout' | 'bogged' | 'wipe';

const pt: [number, number] = [0, 0];

/** Height of the rideable surface: the face under the lip, never the top of the lip. */
export function faceY(w: Slice, xi: number): number {
  if (w.b <= 0 || xi > frontLen(w.H, w.st)) return plainY(xi, w);
  if (w.b >= 1.3) { frontPt(clamp(xi / (w.H * 1.2 + 0.25)) * 0.6, w, pt); return pt[1]; }
  let px = 0, py = 0;
  for (let k = 40; k >= 0; k--) {
    const u = LIP_U + (1 - LIP_U) * (k / 40);
    frontPt(u, w, pt);
    if (k < 40 && (px - xi) * (pt[0] - xi) <= 0 && px !== pt[0]) return lerp(py, pt[1], (xi - px) / (pt[0] - px));
    px = pt[0]; py = pt[1];
  }
  return plainY(xi, w);
}

export class Ride {
  status: RideStatus = 'prone';
  cause: WipeCause | null = null;
  time = 0; upTime = 0;
  // Outputs for the camera and figure.
  y = 0; slope = 0; hf = 0; lean = 0; turn = 0; crouch = 0.3; b = 0; H = 0; peelSpeed = 0;
  /** +1 = going towards +x (a left), -1 = towards -x (a right). */
  dir: 1 | -1 = 1;
  slide = 0; inTube = false; noseTime = 0; tubeTime = 0; topSpeed = 0; length = 0; nose = 0;
  points = 0; tricks: Trick[] = [];
  onTrick: ((t: Trick, pts: number) => void) | null = null;
  private pop = 0; private stall = 0; private foam = 0; private pearl = 0; private rail = 0; private loose = 0; private exit = 0;
  private turnStart = 0; private turnSum = 0; private turnHf = 0; private lastTrick = -9;
  private leaving = false; // punching through the crest on the way out
  private pumpPhase = 0; private startX: number;
  private readonly q = { s: 0, H: 0, st: 0, b: 0, hol: 0 };

  constructor(readonly field: WaveField, readonly spec: BoardSpec, readonly wave: Wave, public x: number, public xi: number, public v: number, public heading: number) {
    this.startX = x;
    this.sample();
  }

  get s() { return this.q.s - this.xi; }
  get score(): number {
    if (this.upTime < 1) return 0;
    const ft = this.wave.H0 / FT;
    const base = Math.min(2.2, this.length * 0.035) + this.points;
    return clamp(base * (0.62 + 0.075 * ft), 0.3, 10);
  }

  private sample() {
    const q = this.field.slice(this.wave, this.x, this.q);
    this.b = q.b; this.H = q.H;
    const y0 = faceY(q, this.xi), e = 0.12 + 0.04 * q.H;
    this.slope = clamp((faceY(q, this.xi - e) - faceY(q, this.xi + e)) / (2 * e), -0.6, RIDE.maxSlope);
    const yt = troughY(q.H, q.st), yc = crestY(q.H);
    this.hf = clamp((y0 - yt) / (yc - yt + 0.01));
    this.y = y0 + this.field.chop(this.x, this.s);
    for (const w of this.field.waves) if (w !== this.wave) this.y += this.field.waveY(w, this.x, this.s);
  }

  private readonly near = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
  /** Breaking stage at x, as drawn. */
  shownAt(x: number): number { const i = clamp(Math.floor(x + 256), 0, 510), k = this.wave.shown; return lerp(k[i], k[i + 1], clamp(x + 256 - i)); }
  /** Water height on this wave's face at any point near the rider. */
  surfaceAt(x: number, s: number): number {
    const q = this.field.slice(this.wave, x, this.near); q.b = this.shownAt(x);
    let y = faceY(q, q.s - s) + this.field.chop(x, s);
    for (const w of this.field.waves) if (w !== this.wave) y += this.field.waveY(w, x, s); return y;
  }

  popUp(): boolean {
    if (this.status !== 'prone') return false;
    this.status = 'popup'; this.pop = 0;
    return true;
  }
  /** 0..1 through the pop-up. */
  get popT() { return this.status === 'popup' ? this.pop : this.status === 'prone' ? 0 : 1; }

  wipe(cause: WipeCause) { if (this.status !== 'wipe') { this.status = 'wipe'; this.cause = cause; } }

  step(dt: number, ctl: RideControl): RideStatus {
    if (this.status === 'kickout' || this.status === 'bogged' || this.status === 'wipe') return this.status;
    const { spec, q } = this;
    this.time += dt;
    const c = this.field.speedAt(this.wave, this.x);
    const ft = this.H / FT;

    // --- standing up
    const standing = this.status === 'riding';
    if (this.status === 'popup') {
      this.pop += dt / RIDE.popup;
      if (this.pop >= 1) this.status = 'riding';
    }
    if (this.status === 'prone' && (this.time > RIDE.popupLate || (this.b > 0.42 && this.H > 0.5))) { this.wipe('late'); return this.status; }

    // --- steering: the board rolls onto its rail first, then turns
    const control = standing ? 1 : this.status === 'popup' ? 0.45 : 0.3;
    this.rail = damp(this.rail, ctl.steer * control, 1 / spec.railTime, dt);
    const [lo, hi] = spec.sweet;
    const misfit = Math.max(0, ft - hi) * 0.05 + Math.max(0, lo - ft) * 0.12; // the wrong board for the day
    const bite = smooth(1.2, 5.5, this.v) * (1 - 0.5 * clamp(misfit)) * (1 + 0.28 * -ctl.weight);
    let rate = this.rail * spec.turn * bite;
    // Fins hold until the side force beats them. Steep, fast and hard lets go.
    const force = Math.abs(rate) * this.v * (1 + 0.32 * Math.max(0, this.slope - 0.7));
    const over = force / (spec.grip * (1 - 0.35 * clamp(misfit))) - 1;
    this.slide = damp(this.slide, over > 0 ? clamp(over * 1.2 * (0.6 + spec.slide)) : 0, over > 0 ? 7 : 3.2, dt);
    rate *= 1 + this.slide * spec.slide * 0.9;
    this.heading = wrap(this.heading + rate * dt);
    this.loose = this.slide > 0.85 && standing ? this.loose + dt : 0;
    if (this.loose > RIDE.slideFall) { this.wipe('slide'); return this.status; }

    // --- speed
    const sh = -Math.cos(this.heading); // share of travel towards the beach
    const incl = Math.atan(this.slope), grav = G * Math.sin(incl) * sh;
    const nosed = spec.id === 'long' ? clamp(ctl.weight) : 0;
    this.nose = damp(this.nose, standing ? nosed : 0, 1.6, dt);
    let a = grav - spec.drag * RIDE.drag * this.v * Math.abs(this.v) - RIDE.turnLoss * Math.abs(rate) * this.v * (1 + spec.railTime) - RIDE.slideLoss * this.slide * this.v * 0.5;
    const flat = 1 - smooth(0.05, 0.4, Math.abs(this.slope));
    a -= RIDE.flatLoss * flat * (1 - spec.glide) * clamp(this.v / 4);
    a += clamp(ctl.weight) * 0.5 * smooth(0.1, 0.5, this.slope) - clamp(-ctl.weight) * 0.55; // lean forward to go, back to stall
    if (ctl.pump && standing) {
      this.pumpPhase += dt * 1.9;
      const push = Math.max(0, Math.sin(this.pumpPhase * Math.PI * 2));
      a += push * RIDE.pumpGain * spec.pump * smooth(0.12, 0.45, this.slope) * (1 - smooth(8, 11.5, this.v));
    } else this.pumpPhase = 0;
    this.v = Math.max(0, this.v + a * dt);

    // --- motion. Water near the crest already moves with the wave, so high on the face you need less speed to stay with it.
    const carry = c * (1 - RIDE.carry * this.hf * q.st);
    this.xi += (this.v * sh * Math.cos(incl) - carry) * dt;
    // The crest holds you in unless you clearly aim out the back, so turning at the top does not end the ride by accident.
    const edge = 0.12 + 0.05 * this.H;
    const out = Math.cos(this.heading), meant = -ctl.steer * this.dir > 0.4; // still turning towards the back
    this.leaving = standing && meant && out > 0.35 && q.b < 0.5 && this.xi < edge + 0.3 * this.H;
    if (standing && this.xi < edge && q.b < 0.5) {
      if (out > (meant ? 0.6 : 0.72)) this.exit += dt; else this.exit = 0;
      if (this.exit < 0.2) { this.xi = Math.max(this.xi, edge); if (out > 0.2 && !meant) this.heading = wrap(this.heading + this.dir * out * 2.4 * dt); }
    } else this.exit = 0;
    const vx = this.v * Math.sin(this.heading);
    this.x += vx * dt; this.length += Math.hypot(vx, c) * dt * (standing ? 1 : 0);
    if (standing) { this.upTime += dt; this.topSpeed = Math.max(this.topSpeed, this.v); if (Math.abs(vx) > 0.8) this.dir = vx > 0 ? 1 : -1; }
    // Whitewater shoves you ahead of it instead of running you over at once.
    if (this.b >= 1) { const r = this.H * 1.2 + 0.35; if (this.xi < r) { this.xi = damp(this.xi, r, 5, dt); this.v = damp(this.v, c, 1.5, dt); } }
    this.sample();

    // --- pose
    this.lean = damp(this.lean, clamp(this.rail * smooth(1, 6, this.v) * 1.1, -1, 1), 12, dt);
    this.turn = damp(this.turn, clamp(rate / 2.2, -1, 1), 10, dt);
    this.crouch = damp(this.crouch, ctl.crouch ? 1 : clamp(0.25 + 0.4 * Math.abs(this.rail) + 0.22 * smooth(0.6, 1.5, this.slope) - (this.pumpPhase ? 0.3 * Math.sin(this.pumpPhase * 6.283) : 0)), 9, dt);

    this.hazards(dt, ctl, ft, sh, standing);
    if (standing && this.status === 'riding') this.scoreTurns(dt, rate, ctl);
    return this.status;
  }

  private hazards(dt: number, ctl: RideControl, ft: number, sh: number, standing: boolean) {
    const { spec, q } = this;
    // Nose digs in: straight down something steep with weight forward. Long boards worst.
    const steep = this.slope - (1.05 - 0.36 * spec.pearl + 0.25 * (1 - smooth(2, 6, ft))) - 0.25 * Math.max(0, -ctl.weight) + 0.2 * Math.max(0, ctl.weight) * (1 - this.nose);
    this.pearl = steep > 0 && sh > 0.82 && this.hf > 0.25 ? this.pearl + dt * (1 + steep * 3) : Math.max(0, this.pearl - dt * 2);
    if (this.pearl > 0.42) return this.wipe('pearl');

    this.inTube = false;
    if (q.b > 0 && q.b < 1) {
      barrelPt(LIP_U, q, pt);
      const k = smooth(0, 0.5, q.b), tipX = pt[0] * k, tipY = lerp(plainY(0, q), pt[1], k);
      const base = faceY(q, this.xi), head = base + (ctl.crouch ? 0.75 : 1.35);
      const under = !this.leaving && this.xi < tipX + 0.15 * this.H && q.b > 0.22;
      if (under) {
        // Roof height above the rider at this depth inside the tube.
        const f = clamp(this.xi / Math.max(0.05, tipX)), roof = crestY(q.H) - (crestY(q.H) - tipY) * f * f - 0.1 * q.H;
        if (roof > head - 0.3) { this.inTube = true; }
        else if (q.b < 0.6 && head - roof < 0.5) this.crouch = 1; // ducks under a lip that is only just starting to throw
        else if (this.H > 1.05 || (q.b > 0.85 && this.H > 0.75)) return this.wipe('lip');
      }
      if (q.b > 0.93 && this.xi < tipX && this.H > 0.6) return this.wipe(this.inTube ? 'closeout' : 'lip');
    }
    if (this.inTube && standing) {
      this.tubeTime += dt;
      const before = Math.floor((this.tubeTime - dt) / 0.7), now = Math.floor(this.tubeTime / 0.7);
      if (now > before) this.award('tube', 1.5);
      this.v = Math.max(this.v, this.v + dt * 0.6);
    }
    if (q.b >= 1) {
      this.foam += dt;
      const limit = RIDE.foamTime * clamp(1.9 - 0.42 * this.H, 0.35, 1.7) * (standing ? 1 : 0.7);
      if (this.foam > limit && this.H > 0.35) return this.wipe(this.openFaceOnOtherSide() ? 'wrongway' : 'closeout');
    } else this.foam = Math.max(0, this.foam - dt * 1.5);

    if (this.nose > 0.8 && this.slope > 0.15 && this.v > 2.5) {
      this.noseTime += dt;
      if (Math.floor(this.noseTime) > Math.floor(this.noseTime - dt)) this.award('nose', 0.9);
    }
    // Off the back, or left behind on flat water.
    if (this.xi < -0.25 - 0.12 * this.H) { this.status = this.status === 'riding' ? 'kickout' : 'bogged'; return; }
    this.stall = this.v < RIDE.stallSpeed || this.xi > frontLen(q.H, q.st) * 1.05 ? this.stall + dt : 0;
    if (this.stall > RIDE.stallTime || (q.H < 0.22 && standing)) this.status = 'bogged';
  }

  /** Was the other direction makeable? Used to explain the wipeout. */
  private openFaceOnOtherSide(): boolean {
    const b = this.wave.b, i = Math.round(this.startX + 256), d = -this.dir;
    for (let k = 6; k < 60; k += 3) { const j = clamp(i + d * k, 0, b.length - 1); if (b[j] <= 0 && this.wave.st[j] > 0.5) return true; }
    return false;
  }

  private award(t: Trick, pts: number) {
    const repeat = this.tricks.filter((k) => k === t).length;
    const p = pts / (1 + 0.35 * repeat);
    this.points += p; this.tricks.push(t); this.onTrick?.(t, p);
  }

  /** A turn is one continuous swing in one direction. It scores when it ends, by size, speed and place on the wave. */
  private scoreTurns(dt: number, rate: number, ctl: RideControl) {
    const same = Math.sign(rate) === Math.sign(this.turnSum) || this.turnSum === 0;
    if (Math.abs(rate) > 0.35 && same) {
      if (this.turnSum === 0) { this.turnStart = this.time; this.turnHf = this.hf; }
      this.turnSum += rate * dt; this.turnHf = Math.max(this.turnHf, this.hf);
      return;
    }
    const size = Math.abs(this.turnSum), took = this.time - this.turnStart;
    // Up the face is "towards the wave": a turn that starts by climbing or by dropping.
    const downward = Math.sign(this.turnSum) * this.dir > 0;
    this.turnSum = 0;
    if (size < 0.75 || this.time - this.lastTrick < 0.35) return;
    this.lastTrick = this.time;
    const speed = smooth(3.5, 8.5, this.v);
    if (!downward) { if (size > 0.8 && speed > 0.2) this.award('bottom', 0.3 + 0.35 * speed); return; }
    if (size > 1.9) this.award('cutback', 1.0 + 0.8 * speed);
    else if (this.turnHf > 0.72 && size / Math.max(0.12, took) > 1.7) this.award('snap', 0.9 + 1.0 * speed);
    else this.award('top', 0.45 + 0.4 * speed);
  }
}

export const wrap = (a: number) => { a = (a + Math.PI) % (Math.PI * 2); return a < 0 ? a + Math.PI : a - Math.PI; };
