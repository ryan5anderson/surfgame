import { clamp } from '../game/rng';
import { RIDE, WAVE } from '../game/tuning';
import { wrap, type Ride, type RideControl } from '../surfer/ride';
import type { WaveField } from '../world/waves';

/** Metres of unbroken wave between the rider and the whitewater behind them (negative = it has caught up). */
export function gapBehind(field: WaveField, r: Ride): number {
  const b = r.wave.b, i = clamp(Math.round(r.x + 256), 1, 510);
  if (b[i] > 0.6) return -1;
  for (let k = 1; k < 45; k++) { const j = i - r.dir * k; if (j < 0 || j > 511) break; if (b[j] > 0.6) return k; }
  return 45;
}

/** Steers a ride like a surfer: trim across the face, turn when there is room, race when there is not. skill 0..1. */
export class RideBrain {
  private phase: 'trim' | 'down' | 'up' | 'cut' = 'trim'; private t = 0; private out = false; private wait = 1.6; private hf = -1; private climb = 0;
  constructor(private field: WaveField, private ride: Ride, readonly dir: 1 | -1, private skill = 0.8, private flair = 0.6) {}
  step(dt: number): RideControl {
    const r = this.ride; this.t += dt;
    // How fast we are moving up the face. A slow-turning board has to be aimed well before it gets there.
    if (this.hf >= 0) this.climb += ((r.hf - this.hf) / dt - this.climb) * Math.min(1, dt * 8); this.hf = r.hf;
    const lead = clamp(this.climb, -1.5, 1.5) * (0.25 + 0.9 * r.spec.railTime);
    const c = Math.min(WAVE.maxSpeed, this.field.speedAt(r.wave, r.x));
    const gap = gapBehind(this.field, r), carry = c * (1 - RIDE.carry * r.hf);
    const hold = Math.asin(clamp(carry / Math.max(r.v, 0.5), 0, 0.98)); // angle down the face that keeps pace with the wave
    const spare = r.v / Math.max(carry, 1) - 1; // speed beyond what it takes to stay with the wave
    // The angle that drifts us gently towards the middle of the face at the speed we have.
    const aim = (mid: number, k: number) => Math.asin(clamp((carry + k * r.H * (r.hf - mid)) / Math.max(r.v, 0.5), -0.3, 0.98));
    let want = aim(0.55, 1.6) + lead, pump = false, crouch = false, weight = 0;
    if (r.upTime < 0.45) want = Math.max(aim(0.5, 1.6), r.slope > 0.6 ? 0.75 : 0.3); // take a steep drop first, angle off early on a soft one
    else if (r.b > 0.12 || gap < 5) { this.phase = 'trim'; want = aim(0.5, 1.3) - 0.12 + lead; pump = r.b < 0.2; crouch = r.b > 0.12; weight = 0.4; }
    else if (this.phase === 'trim') { pump = gap < 10 || r.v < 5; if (this.t > this.wait && this.flair > 0 && gap > 4 && spare > 0.12 + 0.5 * r.spec.railTime && r.hf > 0.3) { this.phase = gap > 12 && gap < 40 && r.hf > 0.4 && r.upTime > 2.5 ? 'cut' : 'down'; this.t = 0; } }
    // A longboard with open face and speed walks to the nose instead of turning.
    if (r.spec.id === 'long' && this.phase === 'trim' && r.upTime > 2 && gap > 7 && r.H < 2 && r.hf > 0.3 && r.hf < 0.85 && spare > 0) { weight = 1; this.t = 0; }
    if (this.phase === 'down') { want = Math.min(1.15, hold + 0.55); if (r.hf + Math.min(0, this.climb) * r.spec.railTime < 0.28 || this.t > 1.1) { this.phase = 'up'; this.t = 0; } }
    else if (this.phase === 'up') { want = hold - (0.35 + 2.2 * clamp(spare, 0, 0.6)); if (r.hf + Math.max(0, this.climb) * (0.1 + 1.1 * r.spec.railTime) > 0.66 || this.t > 1.0 || spare < 0.05) { this.phase = 'trim'; this.t = 0; this.wait = 0.5 + (1 - this.flair) * 2; } }
    else if (this.phase === 'cut') { want = 2.2; weight = -0.3; if (gap < 6 || this.t > 1.5) { this.phase = 'trim'; this.t = 0; this.wait = 1; } }
    // Out of wave: leave over the shoulder.
    if (r.upTime > 2 && (r.H < 0.4 || (gap >= 45 && r.slope < 0.12 && r.b <= 0))) want = -1.1;
    // It is about to shut down in front: get out while the exit is open.
    let shut = 0; const f = r.wave.forecast!;
    for (let k = 8; k < 32; k += 3) { const j = Math.round(r.x + 256) + this.dir * k; if (j > 0 && j < 511 && (r.wave.b[j] > 0 || f.t[j] - r.wave.age < k / 8.6 - 0.1)) shut++; }
    if (r.upTime > 2 && (shut >= 4 + 2 * (1 - this.skill) || gap < 0)) this.out = true;
    if (this.out) { want = -1.4; pump = false; crouch = r.b > 0.1; weight = 0; }
    const target = this.dir * (Math.PI / 2 + want);
    const err = wrap(target - r.heading);
    const gain = 1.8 + 2.4 * this.skill;
    return { steer: clamp(err * gain, -1, 1), weight, pump, crouch };
  }
}
