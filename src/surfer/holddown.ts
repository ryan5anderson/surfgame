import { HOLD } from '../game/tuning';
import { clamp, lerp } from '../game/rng';

export type Condition = 'ok' | 'winded' | 'dazed' | 'lungs' | 'dead';
const RANK: Record<Condition, number> = { ok: 0, winded: 1, dazed: 2, lungs: 3, dead: 4 };
export const worse = (a: Condition, b: Condition): Condition => (RANK[a] >= RANK[b] ? a : b);

/** One trip underwater, from being hit to breaking the surface (or not). Breath carries over between hold-downs. */
export class HoldDown {
  phase: 'tumble' | 'rise' | 'up' | 'drowned' = 'tumble';
  time = 0;
  depth: number;
  readonly tumbleFor: number;
  tookWater = false;
  constructor(readonly H: number, severity: number, public breath: number, readonly lungs: boolean, private stamina: number, shallow: boolean) {
    const k = severity * (shallow ? 0.5 : 1);
    this.tumbleFor = (HOLD.tumbleBase + HOLD.tumblePerM * H) * k * lerp(1.18, 1, stamina);
    this.depth = Math.min(shallow ? 0.8 : 9, (HOLD.depthBase + HOLD.depthK * Math.pow(H, 1.3)) * (0.7 + 0.3 * severity));
  }
  /**
   * fighting: any key pressed while being tumbled. swim: 0/1. up: how much of the stroke points at the surface, -1..1.
   */
  step(dt: number, fighting: boolean, swim: number, up: number) {
    if (this.phase === 'up' || this.phase === 'drowned') return;
    this.time += dt;
    const weak = this.lungs || this.tookWater ? 1.35 : 1;
    let burn = HOLD.calmBurn;
    if (this.phase === 'tumble') {
      if (fighting) burn = HOLD.fightBurn;
      if (this.time >= this.tumbleFor) this.phase = 'rise';
    } else {
      if (swim > 0) burn = HOLD.swimBurn;
      // The leash and your own float always win in the end; swimming down only delays it.
      this.depth -= (HOLD.buoyancy + swim * (up < 0 ? up * 0.3 : up) * HOLD.swimSpeed * lerp(0.7, 1, this.stamina)) * dt;
      if (this.depth <= 0) this.phase = 'up';
    }
    this.breath -= burn * weak * dt;
    if (this.breath <= 0 && this.phase !== 'up') {
      // The body breathes in whether you want it to or not. The first time is survivable.
      if (this.lungs || this.tookWater) { this.phase = 'drowned'; this.breath = 0; }
      else { this.tookWater = true; this.breath = HOLD.emergency; }
    }
    this.breath = clamp(this.breath);
  }
  /** State on reaching the surface. */
  result(): Condition {
    if (this.phase === 'drowned') return 'dead';
    if (this.tookWater || this.lungs) return 'lungs';
    if (this.time > HOLD.dazedAfter || this.breath < HOLD.dazedBreath) return 'dazed';
    return this.time > HOLD.windedAfter ? 'winded' : 'ok';
  }
}
