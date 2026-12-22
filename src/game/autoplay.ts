import { RideBrain } from '../lineup/brain';
import type { Lineup } from '../lineup/npc';
import { wrap } from '../surfer/ride';
import { readPeel, type Wave } from '../world/waves';
import { idleInput, type Input } from './input';
import { clamp } from './rng';
import type { Game } from './state';
import { DIVE } from './tuning';

/** Where the sea is easiest to get out through, and where the main peak breaks. Read from the seabed, like an experienced surfer would. */
export function readBreak(g: Game) {
  const S = g.session, bed = g.field.bed;
  let out = S.peaks[1].x, best = -1;
  if (S.rip) out = S.rip.x;
  else for (let x = S.peaks[0].x; x <= S.peaks[2].x; x += 2) { let d = 9; for (let s = 25; s < 130; s += 5) d = Math.min(d, bed.depth(x, s) / (0.4 + s / 130)); if (d > best) { best = d; out = x; } }
  // Far enough out that the biggest set breaks inside you.
  const need = (S.H * 1.0) / 0.78; let peakS = 40; const px = S.peaks[1].x;
  for (let s = 30; s < 210; s += 1) if (bed.depth(px, s) < need) peakS = s;
  return { out, peakX: px, peakS };
}

const spotOf = (g: Game, w: Wave) => w.forecast!.s[clamp(Math.round(g.x + 256), 0, 511)];

/** Plays a whole session through ordinary inputs. Used by tests and to film the game. */
export class Autoplay {
  goal: 'out' | 'lineup' | 'wait' | 'catch' | 'in' = 'out';
  private target: Wave | null = null; private brain: RideBrain | null = null; private side: 1 | -1 = 1; private stuck = 0;
  readonly plan: ReturnType<typeof readBreak>;
  log: string[] = [];
  constructor(private g: Game, private o: { rides: number; diveWell?: boolean; reckless?: boolean; sit?: number; edge?: number; lineup?: Lineup; rude?: boolean } = { rides: 1 }) { this.plan = readBreak(g); }

  private way = { x: 0, s: 0 };
  /** Among other people: sit where the queue says, and go when a wave is offered or nobody else wants it. */
  private queue(inp: Input, L: Lineup): Input {
    const g = this.g, f = g.field, rude = this.o.rude;
    if (this.goal !== 'catch') for (const w of f.waves) {
      const t = L.map.takeoff(w, 5); if (!w.set || !t || t.eta > 8 || t.eta < 4.5 || Math.hypot(g.x - t.x, g.s - t.s) > 16) continue;
      if (rude || L.yours === w || !L.surfers.some((c) => c.wave === w && !c.backup)) { this.target = w; this.side = t.dir; this.goal = 'catch'; break; }
    }
    if (this.goal === 'catch') {
      const w = this.target!, t = L.map.takeoff(w, 5), i = clamp(Math.round(g.x + 256), 0, 511);
      if (!t || t.eta < -1.8 || w.s[i] < g.s - 3) { this.goal = 'lineup'; this.stuck++; return inp; }
      const now = w.s[i] - g.s < f.speedAt(w, g.x) * 2.2 - g.spec.sprint * 1.45 + 1 + 0.3 * w.H0, dx = t.x - g.x, ds = t.s - g.s;
      if (!now && t.eta > 4 && Math.hypot(dx, ds) > 2) { this.steer(inp, Math.atan2(dx, ds)); inp.my = 1; return inp; }
      this.steer(inp, Math.PI - this.side * 0.25); inp.my = now ? 1 : 0; inp.sprint = now; return inp;
    }
    const p = L.spots[rude ? 0 : Math.min(L.playerRank, L.spots.length - 1)], v = L.map.route(g.x, g.s, p.x, p.s, this.way), dx = v.x - g.x, ds = v.s - g.s, d = Math.hypot(dx, ds);
    if (d > 2.4) { const e = this.steer(inp, Math.atan2(dx, ds)); inp.my = e < 1.2 ? 1 : 0; inp.sprint = d > 25 && g.stamina > 0.6; } else this.steer(inp, 0);
    return inp;
  }
  private steer(inp: Input, h: number) { const e = wrap(h - this.g.heading); inp.mx = clamp(e * 2.5, -1, 1); return Math.abs(e); }

  step(dt: number): Input {
    const g = this.g, inp = idleInput(), { out, peakX, peakS } = this.plan;
    if (g.mode === 'beach') {
      const home = this.goal === 'in';
      const tx = home ? g.x : out, dx = tx - g.x;
      if (home) { inp.my = -1; if (g.canFinish) inp.finish = true; }
      else { inp.yaw = Math.abs(dx) > 4 && g.s < 0 ? Math.atan2(dx, 6) : 0; inp.my = 1; inp.sprint = g.stamina > 0.5; }
      return inp;
    }
    if (g.mode === 'ride') {
      const r = g.ride!;
      if (r.status === 'prone') { inp.spaceHit = r.time > 0.12; inp.mx = this.side * -0.2; return inp; }
      if (!this.brain) this.brain = new RideBrain(g.field, r, this.side, 0.9, 0.7);
      const c = this.brain.step(dt); inp.mx = c.steer; inp.my = c.weight; inp.space = c.pump; inp.dive = c.crouch;
      return inp;
    }
    this.brain = null;
    if (g.mode === 'under') { if (this.o.reckless) { inp.mx = 1; return inp; } if (g.hold!.phase === 'rise') { inp.space = true; inp.lookY = 1; } return inp; }
    if (g.mode === 'float' || g.mode === 'dive' || g.mode === 'foam') { if (g.mode === 'foam') inp.my = 1; return inp; }
    if (g.mode !== 'paddle') return inp;

    const hit = g.nextImpact();
    if (this.goal !== 'in' && (g.condition === 'dazed' || g.condition === 'lungs') && !this.o.reckless) this.goal = 'in';
    if (this.goal !== 'in' && hit && this.o.diveWell !== false && Math.cos(g.heading) > 0.5) {
      const when = g.spec.dive === 'duck' ? DIVE.duckBest : DIVE.rollBest + 0.1;
      if (hit.eta <= when) { inp.diveHit = true; return inp; }
    }
    if (this.goal === 'out' && g.rides.length >= this.o.rides) this.goal = 'in';
    if (this.goal === 'out') {
      const dx = out - g.x; this.steer(inp, clamp(dx * 0.05, -0.7, 0.7)); inp.my = 1; inp.sprint = g.stamina > 0.35 && !!hit;
      if (g.s > peakS + 14) { this.goal = 'lineup'; this.log.push(`out ${g.timeOut.toFixed(0)}s`); }
      return inp;
    }
    if (this.goal === 'lineup' || this.goal === 'wait') {
      if (g.rides.length >= this.o.rides) { this.goal = 'in'; return inp; }
      if (this.o.lineup) return this.queue(inp, this.o.lineup);
      const f = g.field; let next: Wave | null = null, near = 1e9;
      for (const w of f.waves) { const q = f.slice(w, g.x); const d = q.s - g.s; if (w.set && d > 0 && d < near) { near = d; next = w; } }
      const i = clamp(Math.round(peakX + 256), 0, 511);
      const spotS = (next?.forecast?.s[i] || peakS) + (this.o.sit ?? 3.5), p = next ? readPeel(next, peakX) : null;
      this.side = p && p.peel === 'left' ? 1 : p && p.peel === 'right' ? -1 : p && p.pos < p.neg ? 1 : -1;
      const tx = peakX + this.side * (this.o.edge ?? 5), dx = tx - g.x, ds = spotS - g.s, far = Math.hypot(dx, ds);
      if (next && near < 9 + g.spec.len * 5 && far < 12) { this.goal = 'catch'; this.target = next; return inp; }
      if (far > 4) { this.steer(inp, Math.atan2(dx, ds)); inp.my = 1; inp.sprint = far > 25 && g.stamina > 0.6; } else this.steer(inp, 0);
      return inp;
    }
    if (this.goal === 'catch' && this.o.lineup) return this.queue(inp, this.o.lineup);
    if (this.goal === 'catch') {
      const q = g.field.slice(this.target!, g.x), d = q.s - g.s, e = this.steer(inp, Math.PI - this.side * -0.25 * -1);
      inp.my = d < 12 && e < 1.2 ? 1 : 0; inp.sprint = d < 9;
      if (d < -3 || g.s < spotOf(g, this.target!) - 14) { this.goal = 'lineup'; this.stuck++; }
      return inp;
    }
    this.steer(inp, Math.PI); inp.my = 1; inp.sprint = g.stamina > 0.4;
    return inp;
  }
  /** Call after each update so the plan follows what happened. */
  after() {
    const g = this.g;
    if (g.mode === 'under' || g.mode === 'float' || g.mode === 'ride' || g.mode === 'foam') { if (this.goal !== 'in') this.goal = g.rides.length >= this.o.rides && g.mode !== 'ride' ? 'in' : g.s > this.plan.peakS + 6 ? 'lineup' : 'out'; }
  }
}
