import { clamp } from '../game/rng';
import type { Reason } from './npc-people';

/** Every number that decides how the lineup judges the player. */
export const RULES = {
  // courtesy: places gained per wave let go, on top of those that open up. Respect: 0 = nobody knows you, 1 = a local. It decides how many people you may rejoin ahead of.
  waitPerSec: 0.0012, letGo: 0.02, courtesy: 0.8, turnRide: 0.3, spareRide: 0.18, scrapRide: 0.1, hitCost: 0.3,
  offenceCost: { crowd: 0, drop: 0.15, snake: 0.12, way: 0.04 } as Record<Reason, number>,
  // Tension
  slack: 1.3, // places too far up that nobody minds
  patience: 4, // seconds of being too far up before anyone minds
  crowdBase: 0.015, crowdMore: 0.035, // mood per second, just over the limit and at the very peak
  offence: { crowd: 0, drop: 0.42, snake: 0.34, way: 0.24 } as Record<Reason, number>,
  firstTime: 0.5, // honest mistakes count half
  fade: 0.035, fadeAway: 0.004, // per second: while behaving where people can see it, and while out of sight
  letGoMood: 0.1,
  steps: [0.16, 0.3, 0.55, 0.78, 0.97], // stare, comment, shout, splash, hit
  gap: 4.5, // seconds the player gets to react after each warning
  afterHit: 0.35, calmAfter: 14, // what is left of the mood, and seconds of peace, after a hit
};
export type Step = 'stare' | 'comment' | 'shout' | 'splash' | 'hit';
const STEPS: Step[] = ['stare', 'comment', 'shout', 'splash', 'hit'];

/** What the lineup thinks of the player. No positions or waves in here, so the rules can be tested alone. */
export class Standing {
  readonly mood: number[];
  respect = 0;
  warnings = 0; sinceWarn = 99;
  /** How far things have gone: 0 nothing, 1 stared, 2 commented, 3 shouted, 4 splashed. */
  stage = 0;
  /** Offences people still remember. Fades by one every minute and a half of good behaviour. */
  record = 0;
  reason: Reason = 'crowd';
  private sinceOffence = 999; private tooFar = 0; private peace = 0;

  constructor(private readonly tempers: number[]) { this.mood = tempers.map(() => 0); }
  get tension() { return clamp(Math.max(...this.mood)); }
  private gain(i: number) { return 0.5 + 0.75 * this.tempers[i]; }

  /** Something the player did to `victim` (-1 = nobody in particular). */
  offend(kind: Reason, victim: number, witnesses: (i: number) => boolean = () => true) {
    const k = RULES.offence[kind] * (this.record < 0.5 ? RULES.firstTime : 1 + 0.15 * Math.min(3, this.record));
    this.mood.forEach((m, i) => { if (i === victim || witnesses(i)) this.mood[i] = Math.min(1.12, m + k * this.gain(i) * (i === victim ? 1.35 : 0.6)); });
    this.record++; this.sinceOffence = 0; this.reason = kind; this.respect = clamp(this.respect - RULES.offenceCost[kind]);
  }
  /** The player let a wave go that was not theirs. */
  letGo() { for (let i = 0; i < this.mood.length; i++) this.mood[i] = Math.max(0, this.mood[i] - RULES.letGoMood); this.respect = clamp(this.respect + RULES.letGo); }
  rode(kind: 'turn' | 'spare' | 'scrap') { this.respect = clamp(this.respect + (kind === 'turn' ? RULES.turnRide : kind === 'spare' ? RULES.spareRide : RULES.scrapRide)); }

  /**
   * places: how many places further up than allowed the player is, before slack. near: in or around the lineup.
   * leaving: clearly paddling away from the peak right now.
   */
  update(dt: number, p: { places: number; near: boolean; leaving: boolean; waiting: boolean }, sees: (i: number) => boolean = () => true) {
    this.sinceWarn += dt; this.sinceOffence += dt; this.peace = Math.max(0, this.peace - dt);
    const over = p.near ? p.places - RULES.slack : 0; this.tooHigh = over > 0;
    this.tooFar = over > 0 && !p.leaving ? this.tooFar + dt : Math.max(0, this.tooFar - dt * 2);
    this.crowding = over > 0 && !p.leaving && this.tooFar > RULES.patience && this.peace <= 0;
    if (this.crowding) {
      this.reason = 'crowd'; const rate = RULES.crowdBase + RULES.crowdMore * clamp(over / 3.5);
      for (let i = 0; i < this.mood.length; i++) if (sees(i)) this.mood[i] = Math.min(1.12, this.mood[i] + rate * this.gain(i) * dt);
    } else if (!(over > 0) || p.leaving) {
      const slow = 1 + 0.35 * this.record, rate = p.near ? RULES.fade / slow : RULES.fadeAway / slow;
      for (let i = 0; i < this.mood.length; i++) this.mood[i] = Math.max(0, this.mood[i] - rate * dt);
      if (p.near) this.record = Math.max(0, this.record - dt / 90);
    }
    if (p.waiting && over <= 0) this.respect = clamp(this.respect + RULES.waitPerSec * dt);
    // Calming down walks back along the same steps, so a new offence later is warned about again.
    const t = Math.max(...this.mood);
    while (this.stage > 0 && t < RULES.steps[this.stage - 1] - 0.14) this.stage--;
    if (this.stage === 0) this.warnings = 0;
  }
  /** Further up than their place allows, by more than anyone minds. `crowding` is the same once it has gone on for a while. */
  tooHigh = false; crowding = false;

  /** What surfer `i` should do about the player now, if anything. A hit always needs two warnings and time to react to them. */
  next(i: number): Step | null {
    const m = this.mood[i]; if (this.stage >= 5 || m < RULES.steps[this.stage]) return null;
    if (this.stage > 0 && this.sinceWarn < (this.stage === 1 ? 1.5 : RULES.gap)) return null;
    if (this.stage < 4) return STEPS[this.stage];
    return this.warnings >= 2 && (this.crowding || this.sinceOffence < 25 || this.record >= 3) ? 'hit' : null;
  }
  /** Call when the step has actually happened where the player could notice it. */
  did(step: Step) {
    this.stage = Math.max(this.stage, STEPS.indexOf(step) + 1);
    if (step === 'comment' || step === 'shout' || step === 'splash') { this.warnings++; this.sinceWarn = 0; }
    if (step === 'stare') this.sinceWarn = 0;
    if (step === 'hit') { for (let i = 0; i < this.mood.length; i++) this.mood[i] *= RULES.afterHit; this.stage = 0; this.warnings = 0; this.sinceWarn = 99; this.sinceOffence = 999; this.record = Math.min(this.record, 1); this.peace = RULES.calmAfter; this.tooFar = 0; this.respect = clamp(this.respect - RULES.hitCost); }
  }
  get calm() { return this.peace > 0; }
}
