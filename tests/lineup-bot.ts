import { Game, type GameEvent } from '../src/game/state';
import { idleInput, type Input } from '../src/game/input';
import { clamp } from '../src/game/rng';
import { makeSession, type DayKind } from '../src/game/session';
import { DIVE } from '../src/game/tuning';
import { RideBrain } from '../src/lineup/brain';
import { Lineup } from '../src/lineup/npc';
import { wrap } from '../src/surfer/ride';
import type { BoardId } from '../src/surfer/boards';
import type { Wave } from '../src/world/waves';

const DT = 1 / 60;
export type Manner = 'patient' // sits where they belong, goes when called or when nobody wants it
  | 'pushy' // sits at the peak and stays there
  | 'sorry' // sits at the peak, but leaves at the first spoken warning
  | 'thief' // goes for every set wave from just down the line, whoever is on it
  | 'absent'; // never leaves the beach
type Heard = GameEvent & { at: number };

/** A player put straight into the lineup, driven through ordinary inputs. */
export class Trial {
  readonly g: Game; readonly L: Lineup; t = 0; log: Heard[] = []; knocks: { from: string; at: number; warnings: number }[] = [];
  private brain: RideBrain | null = null; private wave: Wave | null = null; private side: 1 | -1 = 1; private way = { x: 0, s: 0 }; private warned = 0; private backed = false;
  ranks: number[] = []; peakTension = 0; ownTurns = 0;
  constructor(seed: number, readonly manner: Manner, o: { kind?: DayKind; ft?: number; board?: BoardId; count?: number } = {}) {
    this.g = new Game(makeSession(seed, { kind: o.kind, faceFt: o.ft }), o.board ?? 'fun'); this.L = new Lineup(this.g, o.count);
    if (manner !== 'absent') {
      const g = this.g, sp = this.L.spots, p = manner === 'patient' || manner === 'thief' ? sp[sp.length - 1] : sp[0];
      g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 4; this.side = this.L.map.side;
    }
  }
  get said() { return this.log.filter((e): e is Extract<Heard, { t: 'say' }> => e.t === 'say'); }

  private toward(inp: Input, x: number, s: number, close: number) {
    const g = this.g, dx = x - g.x, ds = s - g.s, d = Math.hypot(dx, ds); if (d < close) { inp.mx = clamp(wrap(0 - g.heading) * 1.5, -1, 1); return; }
    const e = wrap(Math.atan2(dx, ds) - g.heading); inp.mx = clamp(e * 2.5, -1, 1); inp.my = Math.abs(e) < 1.2 ? 1 : 0; inp.sprint = d > 25 && g.stamina > 0.6;
  }
  private input(): Input {
    const { g, L } = this, inp = idleInput();
    if (this.manner === 'absent' || g.mode === 'beach') { if (this.manner !== 'absent') inp.my = 1; return inp; }
    if (g.mode === 'ride') {
      const r = g.ride!; if (r.status === 'prone') { inp.spaceHit = r.time > 0.15; return inp; }
      this.brain ??= new RideBrain(g.field, r, this.side, 0.9, 0.5); const c = this.brain.step(DT); inp.mx = c.steer; inp.my = c.weight; inp.space = c.pump; inp.dive = c.crouch; return inp;
    }
    this.brain = null;
    if (g.mode === 'under') { if (g.hold!.phase === 'rise') { inp.space = true; inp.lookY = 1; } return inp; }
    if (g.mode === 'foam') { inp.my = -1; return inp; }
    if (g.mode !== 'paddle') return inp;
    const f = g.field, hit = this.wave ? null : g.nextImpact();
    if (hit && hit.eta < 3) { const e = wrap(-g.heading); inp.mx = clamp(e * 2.5, -1, 1); if (hit.eta <= (g.spec.dive === 'duck' ? DIVE.duckBest : DIVE.rollBest + 0.1) && Math.cos(g.heading) > 0.4) inp.diveHit = true; return inp; }
    // Going for one?
    if (!this.wave) for (const w of f.waves) {
      const t = L.map.takeoff(w, 5); if (!w.set || !t || t.eta > 8 || t.eta < 5) continue;
      const free = !L.surfers.some((c) => c.wave === w && !c.backup), near = Math.hypot(g.x - t.x, g.s - t.s) < 16;
      if (this.manner === 'thief' || (this.manner === 'patient' && near && (L.yours === w || free))) { this.wave = w; this.side = t.dir; if (L.yours === w) this.ownTurns++; break; }
    }
    if (this.wave) {
      const w = this.wave, t = L.map.takeoff(w, 5), i = clamp(Math.round(g.x + 256), 0, 511);
      if (!t || t.eta < -1.8 || w.s[i] < g.s - 3) { this.wave = null; return inp; }
      const x = t.x + (this.manner === 'thief' ? t.dir * 9 : 0), s = this.manner === 'thief' ? w.forecast!.s[clamp(Math.round(x + 256), 0, 511)] + 5 : t.s, d = Math.hypot(x - g.x, s - g.s);
      const now = w.s[i] - g.s < f.speedAt(w, g.x) * 2.2 - g.spec.sprint * 1.45 + 1 + 0.3 * w.H0;
      if (!now && d > 2 && t.eta > 4) { this.toward(inp, x, s, 1.5); return inp; }
      const e = wrap(Math.PI - this.side * 0.25 - g.heading); inp.mx = clamp(e * 2.5, -1, 1); inp.my = now ? 1 : 0; inp.sprint = now; return inp;
    }
    // Where to sit.
    const sp = L.spots; let p = sp[Math.min(L.playerRank, sp.length - 1)];
    if (this.manner === 'pushy' || (this.manner === 'sorry' && !this.backed)) p = sp[0];
    if (this.manner === 'sorry' && this.warned) { this.backed = true; }
    if (this.manner === 'thief') p = sp[2];
    const v = L.map.route(g.x, g.s, p.x, p.s, this.way); this.toward(inp, v.x, v.s, 2.2); return inp;
  }
  step() {
    const { g, L } = this; g.update(DT, this.input()); L.update(DT); this.t += DT;
    if (g.mode === 'ride') this.wave = null;
    this.peakTension = Math.max(this.peakTension, L.tension);
    this.listen();
    if (g.knock) this.knocks.push({ from: g.knock.from, at: this.t, warnings: this.warnedBefore() });
    for (const e of g.drain()) { if (e.t === 'step' || e.t === 'stroke') continue; this.log.push({ ...e, at: this.t }); }
    if (L.standing.warnings > 0) this.warned++;
    if (Math.round(this.t * 60) % 60 === 0) this.ranks.push(L.playerRank);
  }
  /** Spoken warnings since the last hit that the player could have reacted to: at least two seconds before now. */
  private warnedBefore() { const from = this.knocks.at(-1)?.at ?? 0; return this.warnTimes.filter((w) => w > from && w < this.t - 2).length; }
  private warnTimes: number[] = []; private lastCount = 0;
  private listen() { const n = this.L.standing.warnings; if (n > this.lastCount) this.warnTimes.push(this.t); this.lastCount = n; }
  run(seconds: number, until?: (t: Trial) => boolean) { const end = this.t + seconds; while (this.t < end && this.g.mode !== 'dead' && !until?.(this)) this.step(); return this; }
}
