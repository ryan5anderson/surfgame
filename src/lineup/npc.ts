import { clamp, damp, pick, range, rng, type Rng } from '../game/rng';
import type { Game } from '../game/state';
import { BOARDS, type BoardId } from '../surfer/boards';
import { wrap, type Ride } from '../surfer/ride';
import type { FigureStyle, PoseInput, PoseName } from '../surfer/types';
import type { Wave } from '../world/waves';
import { Body } from './npc-body';
import { BreakMap, type Pt } from './npc-break';
import { LINES, PEOPLE, type Person, type Reason } from './npc-people';
import { RULES, Standing, type Step } from './npc-standing';

export interface Surfer {
  id: number; name: string; board: BoardId; style: FigureStyle;
  x: number; s: number; y: number; heading: number; pitch: number; tilt: number; // pitch and tilt mean the same as on Game
  pose: PoseInput; // ready for Figure.pose()
  under: boolean; // true while below the surface, so it can be hidden
  ride: Ride | null;
  mood: number; // 0 relaxed .. 1 furious at the player
}

type Plan = 'wait' // sitting in the queue
  | 'go' // going for a wave
  | 'back' // on the way back to the end of the queue
  | 'confront'; // paddling over to the player
type Act = 'shout' | 'splash' | 'shove' | 'punch';
const ACT_TIME: Record<Act, number> = { shout: 1.6, splash: 1.1, shove: 0.95, punch: 0.85 };
const LEAD = 2.7; // roughly how long before the wave breaks the paddling starts, seconds
const RUN = 2.2; // seconds of hard paddling before being picked up
const REACH: Record<BoardId, number> = { short: 5, fish: 5, fun: 6, long: 6.5 }; // metres outside the breaking point to start from
/** Short boards cannot catch weak waves at all, so on small days people bring something bigger. */
const boardFor = (id: BoardId, H: number): BoardId => (H < 0.85 && id !== 'long' ? 'fun' : H < 1.05 && id === 'short' ? 'fish' : id);
const at = (x: number) => clamp(Math.round(x + 256), 0, 511);
const YOU = 'you' as const;

class Npc implements Surfer {
  name: string; board: BoardId; style: FigureStyle;
  x = 0; s = 0; y = 0; heading = 0; pitch = 0; tilt = 0; under = false; ride: Ride | null = null; mood = 0;
  pose: PoseInput = { name: 'sit', t: 0, lean: 0, turn: 0, crouch: 0.2, weight: 0, look: 0, effort: 0 };
  plan: Plan = 'wait'; since = 0; // seconds on this plan
  // Going for a wave
  wave: Wave | null = null; spot: { x: number; s: number; dir: 1 | -1 } = { x: 0, s: 0, dir: 1 }; backup = false;
  // Waiting
  drift: Pt; settled = true; rest = 0; glance = 0; glanceFor = 0; watch: 'player' | 'rider' | 'around' = 'around';
  private way: Pt = { x: 0, s: 0 }; wayAge = 99;
  act: { name: Act; t: number; done: boolean } | null = null; quarrel: Step = 'splash';
  chatAt: number; saidWay = false;
  constructor(readonly id: number, readonly who: Person, readonly body: Body, readonly r: Rng) {
    this.name = who.name; this.board = body.spec.id; this.style = who.style;
    this.drift = { x: range(r, -1.2, 1.2), s: range(r, -0.8, 1.6) }; this.chatAt = range(r, 5, 40); this.sync(0);
  }
  to(p: Plan) { this.plan = p; this.since = 0; this.wayAge = 99; this.settled = false; if (p !== 'go') { this.wave = null; this.backup = false; this.body.target = null; } }
  get ready() { return this.plan === 'wait' && this.body.mode === 'paddle' && !this.act; }
  via(map: BreakMap, tx: number, ts: number, dt: number): Pt { this.wayAge += dt; if (this.wayAge > 0.8) { this.wayAge = 0; map.route(this.body.x, this.body.s, tx, ts, this.way); } return this.way; }

  /** Copies the body into the plain fields the renderer reads, and chooses the pose. */
  sync(dt: number) {
    const b = this.body, p = this.pose, r = b.ride;
    this.x = b.x; this.s = b.s; this.y = b.y; this.heading = b.heading; this.pitch = b.pitch; this.tilt = b.tilt; this.ride = r; this.under = b.mode === 'under';
    let name: PoseName = 'sit', t = b.time, lean = 0, turn = 0, crouch = 0.2, weight = 0, effort = 0.25 * (1 - b.stamina);
    if (b.mode === 'ride' && r) {
      lean = r.lean; turn = r.turn; crouch = r.crouch; weight = clamp(-0.2 + 0.5 * r.nose, -1, 1); effort = 0.3;
      if (r.status === 'prone') { name = 'sprint'; t = b.strokes; } else if (r.status === 'popup') { name = 'popup'; t = r.popT; }
      else if (r.inTube) name = 'tube'; else if (r.nose > 0.15) { name = 'nose'; t = r.nose; } else name = 'ride';
    } else if (b.mode === 'fall') { name = 'fall'; t = clamp(b.time / 0.65); lean = this.pose.lean; }
    else if (b.mode === 'under') { name = b.hold?.phase === 'rise' ? 'swim' : 'tumble'; }
    else if (b.mode === 'float') { name = 'float'; effort = 0.8; }
    else if (b.mode === 'dive') { name = b.spec.dive === 'duck' ? 'duck' : 'roll'; t = b.diveT; }
    else if (this.act) { name = this.act.name; t = this.act.t; effort = 0.4; }
    else if (b.prone) { name = b.sprint ? 'sprint' : 'paddle'; t = b.strokes; effort = b.sprint ? 0.8 : 0.3; }
    p.name = name; p.t = t; p.lean = lean; p.turn = turn; p.crouch = crouch; p.weight = weight; p.effort = effort;
    const far = b.mode === 'ride' || b.mode === 'dive' || b.mode === 'under' || b.mode === 'fall';
    p.look = dt ? damp(p.look, far ? 0 : clamp(this.glance, -1.4, 1.4), 6, dt) : 0;
  }
}

/** The other surfers, whose turn it is, and what they think of the player. */
export class Lineup {
  readonly surfers: Npc[] = [];
  tension = 0; playerRank = 0;
  readonly spots: Pt[];
  readonly map: BreakMap; readonly standing: Standing;
  /** The wave everyone is leaving for the player right now, if any. */
  yours: Wave | null = null;

  /** Front to back. The player is only in it while in or near the lineup. */
  private queue: (Npc | typeof YOU)[] = [];
  private claims = new Map<number, Npc | typeof YOU | null>(); private fair = new Set<number>(); private passed = new Set<number>();
  private r: Rng; private n = 0; private time = 0;
  private lastSay = -9; private bags = new Map<string[], string[]>();
  private you = { away: 0, mode: 'beach', leaving: false, near: false, held: -1, heldAt: -99, d: 0 };
  private run: { wave: Wave; mine: boolean; judged: boolean; bad: boolean; crowded: boolean; up: number; score: number } | null = null;
  private lastSet = -99; private greeted = false; private toldNext = false; private relentAt = 0; private credit = 0; private foe: Npc | null = null;

  constructor(readonly game: Game, count?: number) {
    const S = game.session, r = (this.r = rng(S.seed * 131 + 4242)), n = clamp(Math.round(count ?? (S.kind === 'heavy' ? 5 : S.faceFt > 6 ? 5 + r() * 2 : 5.6 + r() * 2.8)), 1, PEOPLE.length);
    this.map = new BreakMap(game.field, S, n + 1); this.spots = this.map.spots;
    // Dane is always out. On big days the two who are still learning stay on the beach.
    const pool = PEOPLE.filter((p) => p.name !== 'Dane'), cast: Person[] = PEOPLE.filter((p) => p.name === 'Dane');
    if (S.H > 2.4 && n <= 6) for (const p of pool.filter((q) => q.skill < 0.7)) pool.splice(pool.indexOf(p), 1);
    while (cast.length < n && pool.length) cast.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    for (let i = cast.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cast[i], cast[j]] = [cast[j], cast[i]]; }
    cast.forEach((p, i) => {
      const at = this.spots[i], me = rng(S.seed * 977 + i * 53 + 5);
      const npc = new Npc(i, p, new Body(game.field, BOARDS[boardFor(p.board, S.H)], me, p.skill, p.flair, at.x + range(me, -1, 1), at.s + range(me, 0, 1.5), range(me, -0.5, 0.5)), me);
      this.surfers.push(npc); this.queue.push(npc);
    });
    this.standing = new Standing(cast.map((p) => p.temper));
    for (const w of game.field.waves) if (w.set || this.crest(w, this.spots[0].x) < this.spots[0].s + 20) this.claims.set(w.id, null);
    this.playerRank = this.queue.length;
  }

  // ---------------------------------------------------------------- one step
  update(dt: number) {
    this.n++; this.time += dt; this.watchPlayer(dt);
    if (this.n % 6 === 0) { this.watchWaves(); this.judge(dt * 6); this.talk(); }
    for (const c of this.surfers) {
      c.since += dt;
      if (c.body.mode === 'paddle') { if (c.plan === 'go' || (this.n + c.id) % 3 === 0) this.think(c, c.plan === 'go' ? dt : dt * 3); }
      else { c.body.go = c.body.sprint = false; c.body.steer = 0; if (c.body.mode === 'ride' && (this.n + c.id) % 3 === 0) this.riding(c); else if (c.body.mode !== 'ride' && c.plan !== 'back' && c.body.mode !== 'dive') this.drop(c); }
      if (c.act) this.acting(c, dt);
      const wasRiding = c.body.mode === 'ride';
      c.body.step(dt);
      if (!wasRiding && (c.body.mode as string) === 'ride') { this.leave(c); this.hoot(c); }
      if (wasRiding && c.body.mode !== 'ride') this.drop(c);
      c.mood = clamp(this.standing.mood[c.id]); c.sync(dt);
    }
    this.tension = this.standing.tension;
  }
  private leave(c: Npc | typeof YOU) { const i = this.queue.indexOf(c); if (i >= 0) this.queue.splice(i, 1); }
  /** Out of the queue, and starting the long way back. */
  private drop(c: Npc) { this.leave(c); c.act = null; c.saidWay = false; if (c.plan !== 'back') c.to('back'); }
  private crest(w: Wave, x: number) { return w.s[at(x)]; }
  private dist(c: Npc) { return Math.hypot(c.body.x - this.game.x, c.body.s - this.game.s); }
  private get swimming() { const m = this.game.mode; return m === 'paddle' || m === 'dive' || m === 'float'; }

  // ---------------------------------------------------------------- talking
  private line(bag: string[]): string {
    let left = this.bags.get(bag); if (!left?.length) { left = [...bag]; this.bags.set(bag, left); }
    return left.splice(Math.floor(this.r() * left.length), 1)[0];
  }
  /** Says something if the player is close enough to hear. Small talk keeps out of the way of anything that matters. */
  private say(c: Npc, bag: string[], o: { matters?: boolean; range?: number } = {}): boolean {
    if (this.dist(c) > (o.range ?? 38) || c.body.mode === 'under') return false;
    if (!o.matters && this.time - this.lastSay < 3.5) return false;
    this.lastSay = this.time; this.game.events.push({ t: 'say', who: c.name, text: this.line(bag) }); return true;
  }
  private talk() {
    if (this.time - this.lastSay < 13 || this.standing.stage > 1 || !this.swimming) return;
    for (const c of this.surfers) {
      if (!c.ready || this.time < c.chatAt) continue;
      c.chatAt = this.time + range(c.r, 40, 110) / (0.35 + c.who.chatty);
      if (this.dist(c) < 22 && c.mood < 0.12 && this.say(c, c.who.chat)) { c.watch = 'player'; c.glanceFor = 3; return; }
    }
  }
  private hoot(c: Npc) { const f = this.surfers.find((o) => o !== c && o.ready && Math.hypot(o.x - c.x, o.s - c.s) < 22); if (f && this.r() < 0.3) this.say(f, LINES.hoot); }

  // ---------------------------------------------------------------- the player's place
  private rankOf(c: Npc | typeof YOU) { let k = 0; for (const o of this.queue) { if (o === c) return k; if (o === YOU || o.plan !== 'go' || o.backup) k++; } return -1; }
  /** Where the player would join: at the back, less the people their respect lets them pass. */
  private entry() { return Math.max(0, this.queue.length - Math.round(this.standing.respect * this.queue.length)); }

  private watchPlayer(dt: number) {
    const g = this.game, y = this.you, was = y.mode; y.mode = g.mode;
    if (g.mode === 'ride' && g.ride) {
      if (was !== 'ride' || !this.run) this.caught(g.ride); else this.follow(g.ride);
      return;
    }
    if (this.run) this.finished();
    if (this.n % 6) return;
    const h = dt * 6, p0 = this.spots[0]; let near = 1e9;
    for (const p of this.spots) near = Math.min(near, Math.hypot(g.x - p.x, g.s - p.s));
    const d = Math.hypot(g.x - p0.x, g.s - p0.s); y.leaving = g.v > 0.5 && (d - y.d) / h > 0.35; y.d = d;
    const inWater = this.swimming; y.near = inWater && near < 24;
    if (inWater && near < 13) {
      y.away = 0;
      if (!this.queue.includes(YOU)) { // joins, or takes back a place given up a moment ago
        const k = y.held >= 0 && this.time - y.heldAt < 20 ? Math.min(y.held, this.queue.length) : this.entry(); y.held = -1;
        this.queue.splice(k, 0, YOU); this.toldNext = false;
        if (!this.greeted && k > 0) { const c = this.closest(); if (c && this.say(c, LINES.hello)) { this.greeted = true; c.watch = 'player'; c.glanceFor = 4; } }
      }
    } else if (this.queue.includes(YOU)) { y.away += h; if (y.away > 10 || !g.inWater || near > 60) this.leave(YOU); }
    const k = this.rankOf(YOU); this.playerRank = k >= 0 ? k : this.entry();
    if (k === 1 && !this.toldNext && this.standing.stage === 0) { const c = this.closest(); if (c && this.say(c, LINES.next)) this.toldNext = true; }
  }
  /** Letting a wave go without fuss gets noticed: besides whoever just left on it, someone else waves the player past. */
  private moveUp() {
    this.credit += RULES.courtesy; const k = this.queue.indexOf(YOU); if (this.credit < 1 || k < 2) return; // nobody gives up the very front
    this.credit--; const c = this.queue[k - 1] as Npc; this.queue[k - 1] = YOU; this.queue[k] = c;
    if (this.r() < 0.6 && this.say(c, LINES.moveup)) { c.watch = 'player'; c.glanceFor = 3; }
  }
  private closest(within = 30, ok: (c: Npc) => boolean = () => true) { let best: Npc | null = null, d = within; for (const c of this.surfers) { const e = this.dist(c); if (c.ready && e < d && ok(c)) { d = e; best = c; } } return best; }
  /** Has somebody else got this wave, or are they paddling for it? */
  private onWave(w: Wave) { return this.surfers.filter((c) => (c.body.ride?.wave === w) || (c.plan === 'go' && c.wave === w && !c.backup)); }

  private caught(ride: Ride) {
    const y = this.you, w = ride.wave, k = this.queue.indexOf(YOU);
    this.run = { wave: w, mine: this.fair.has(w.id), judged: false, bad: false, crowded: this.standing.tooHigh, up: 0, score: 0 };
    y.held = k; y.heldAt = this.time; this.leave(YOU); if (this.yours === w) this.yours = null;
  }
  /** Rights of way: whoever is closest to the breaking part has the wave, unless it was being kept for the player. */
  private follow(r: Ride) {
    const run = this.run!, g = this.game; run.up = r.upTime; run.score = r.score;
    for (const c of this.onWave(run.wave)) {
      const cr = c.body.ride, dir = r.upTime > 0.4 ? r.dir : Math.sin(r.heading) > 0 ? 1 : -1;
      if (!cr) { // still paddling for it: gives it up once the player is really on it
        if (dir === c.spot.dir && Math.abs(c.body.x - g.x) < 28 && r.status !== 'prone') { c.to('wait'); if (!run.mine && !run.bad) this.wrong('snake', c); }
        continue;
      }
      if (cr.upTime > 0.4 && cr.dir !== dir) continue; // one each way is fine
      const ahead = (g.x - c.body.x) * dir;
      if (run.mine) { c.body.bail = true; continue; }
      if (r.upTime < 1 || run.bad || Math.abs(ahead) > 45) { if (ahead > 0 && ahead < 2.5) c.body.bail = true; continue; } // a second to realise and pull off
      this.wrong(ahead > 0 ? 'drop' : 'snake', c);
      if (ahead < 10) c.body.bail = true;
      if (Math.abs(ahead) < 1.3 && Math.abs(cr.xi - r.xi) < 1) cr.wipe('collision');
    }
    if (r.upTime > 1.2) run.judged = true;
  }
  private wrong(kind: Reason, victim: Npc) {
    if (this.run) this.run.bad = true;
    const S = this.standing, first = S.warnings === 0 || S.record < 0.5;
    S.offend(kind, victim.id, (i) => { const c = this.surfers[i]; return c.body.mode !== 'under' && Math.hypot(c.x - this.game.x, c.s - this.game.s) < 60; });
    // The one it happened to always says so at once. That counts as a warning, and people do hear it from further off.
    const bag = first ? LINES.comment[kind][victim.who.voice] : LINES.shout[kind];
    if (this.say(victim, bag, { matters: true, range: 70 })) { S.did(first ? 'comment' : 'shout'); if (!first && victim.ready) this.start(victim, 'shout'); }
  }
  private finished() {
    const run = this.run!; this.run = null;
    if (run.up < 1.5) return; // pulled back or fell on the take-off: nothing gained, and the place is kept for a moment
    this.you.held = -1;
    if (run.bad || run.crowded || !run.judged) return;
    this.standing.rode(run.mine ? 'turn' : run.wave.set ? 'spare' : 'scrap');
    const c = this.closest(60); if (c && run.score > 2.5) this.say(c, LINES.praise, { range: 60 });
  }

  // ---------------------------------------------------------------- whose wave
  private watchWaves() {
    const f = this.game.field, p0 = this.spots[0], g = this.game;
    if (this.claims.size > 40) for (const id of this.claims.keys()) if (!f.waves.some((w) => w.id === id)) { this.claims.delete(id); this.fair.delete(id); this.passed.delete(id); }
    for (const w of f.waves) {
      if (w.set && !this.passed.has(w.id) && this.you.near && this.crest(w, g.x) < g.s - 2) { // it went under the player
        this.passed.add(w.id); if (this.queue.includes(YOU) && this.claims.get(w.id) !== YOU && !this.standing.tooHigh) { this.standing.letGo(); this.moveUp(); }
      }
      if (this.claims.has(w.id)) continue;
      const i = at(this.map.peakX + this.map.side * 4.5), eta = w.forecast ? w.forecast.t[i] - w.age : Infinity;
      if (w.set && this.time - this.lastSet > 45 && this.crest(w, p0.x) < p0.s + 95) { this.lastSet = this.time; const c = this.closest(); if (c && this.r() < 0.75) this.say(c, LINES.outside); }
      if (w.set ? eta < 10 : eta < 26) this.claims.set(w.id, w.set ? this.offer(w) : this.scrap(w));
    }
    if (this.yours) this.watchYours(this.yours);
  }
  private spotFor(c: Npc, w: Wave) { return this.map.takeoff(w, REACH[c.board], c.who.flair > 0.7); }
  private canReach(c: Npc, t: { x: number; s: number; eta: number }) { return Math.hypot(c.body.x - t.x, c.body.s - t.s) < Math.max(0, t.eta - LEAD) * c.body.spec.paddle * 0.95 + 2.5 && c.body.stamina > 0.3; }
  private get playerReady() {
    const g = this.game, p = this.spots[0]; return this.swimming && Math.hypot(g.x - p.x, g.s - p.s) < 15 && g.condition !== 'dazed' && g.condition !== 'lungs';
  }
  /** A set wave is coming: the first in the queue who can and wants to have it goes. */
  private offer(w: Wave): Npc | typeof YOU | null {
    const t = this.map.takeoff(w, 0);
    if (!t) { const c = this.closest(); if (c && this.r() < 0.5) this.say(c, LINES.shut); return null; }
    const yourPlace = this.queue.indexOf(YOU), tense = this.standing.stage > 1;
    let ahead = 0;
    for (const e of this.queue) {
      if (e === YOU) { if (this.playerReady) return this.forYou(w, LINES.call); continue; }
      if (!e.ready) continue;
      ahead++;
      const mine = this.spotFor(e, w); if (!mine || !this.canReach(e, mine)) continue;
      if (yourPlace > 0 && yourPlace <= 2 && ahead === 1 && !tense && this.playerReady && this.r() < e.who.giving * (0.15 + 0.6 * this.standing.respect)) return this.forYou(w, LINES.gift, e);
      if (w.H0 < this.game.session.H * 0.86 && this.r() < 0.3 * e.who.patience) continue; // waits for a better one
      this.send(e, w, mine); return e;
    }
    return null;
  }
  private forYou(w: Wave, bag: string[], from?: Npc) { this.yours = w; this.fair.add(w.id); const c = from ?? this.closest(26, (o) => o.who.temper < 0.9) ?? this.closest(26); if (c && this.say(c, bag, { matters: true })) { c.watch = 'player'; c.glanceFor = 5; } return YOU; }
  private send(c: Npc, w: Wave, t: { x: number; s: number; dir: 1 | -1 }, backup = false) { c.to('go'); c.wave = w; c.spot = { x: t.x, s: t.s, dir: t.dir }; c.body.dir = t.dir; c.backup = backup; }

  /** Small waves between sets break further in. Most people let them go; the impatient paddle in for one if no set is due. */
  private scrap(w: Wave): Npc | null {
    if (w.H0 < 0.55) return null;
    // Nobody goes inside with a set close behind this one.
    const f = this.game.field, room = 32;
    if (f.waves.some((o) => o.set && o.age > w.age - room && this.crest(o, this.spots[0].x) > this.spots[0].s) || f.upcoming().some((q) => q.set && q.at - f.time < room - w.age)) return null;
    for (const c of this.queue) {
      if (c === YOU || !c.ready || c === this.queue[0]) continue;
      const t = this.spotFor(c, w); if (t && t.eta > 6 && this.canReach(c, t) && this.r() < 0.6 * (1 - c.who.patience)) { this.send(c, w, t); return c; }
    }
    return null;
  }
  /** Somebody waits beside a wave that was left for the player, in case it goes to waste. */
  private watchYours(w: Wave) {
    const g = this.game, t = this.map.takeoff(w, 0), started = Math.cos(g.heading) < 0.1 || g.mode === 'ride';
    if (!t || t.eta < -1.5 || this.crest(w, g.x) < g.s - 2) { this.yours = null; return; }
    let b = this.surfers.find((c) => c.backup && c.wave === w);
    if (!b && t.eta < 8 && t.eta > LEAD + 1.5) for (const c of this.queue) { if (c === YOU || !c.ready) continue; const m = this.spotFor(c, w); if (m) { m.x += m.dir * 4; if (this.canReach(c, m)) { this.send(c, w, m, true); b = c; break; } } }
    if (b && t.eta < LEAD + 0.35) { if (started) { b.to('wait'); } else { b.backup = false; this.claims.set(w.id, b); this.yours = null; this.say(b, LINES.backup, { matters: true }); } }
  }

  // ---------------------------------------------------------------- trouble
  private judge(dt: number) {
    const g = this.game, S = this.standing, y = this.you, r = this.playerRank, p0 = this.spots[0];
    const mine = this.spots[Math.min(r, this.spots.length - 1)], allowed = Math.hypot(mine.x - p0.x, mine.s - p0.s);
    const waiting = y.near && this.queue.includes(YOU) && g.mode === 'paddle' && g.v < 0.9;
    const before = S.tension;
    S.update(dt, { places: g.mode === 'ride' ? 0 : (allowed - y.d) / 8, near: y.near, leaving: y.leaving, waiting }, (i) => { const c = this.surfers[i]; return c.plan === 'wait' || this.dist(c) < 25; });
    if (S.stage >= 2 && before > 0.3 && !S.crowding && y.leaving && this.time - this.relentAt > 25) { const c = this.closest(30); if (c && this.time - this.lastSay > 2.5 && this.say(c, LINES.relent)) this.relentAt = this.time; }
    if (S.calm || !this.swimming || this.surfers.some((c) => c.plan === 'confront' || c.act)) return;
    // The angriest one who is free to do something about it.
    let who: Npc | null = null; for (const c of this.surfers) if (c.ready && this.dist(c) < 45 && (!who || S.mood[c.id] > S.mood[who.id])) who = c;
    if (who && this.foe?.ready && this.dist(this.foe) < 45 && S.mood[this.foe.id] > S.mood[who.id] - 0.15) who = this.foe; // whoever started it finishes it
    const step = who && S.next(who.id); if (!who || !step) return;
    this.foe = who;
    if (step === 'stare') { S.did('stare'); return; }
    if (step === 'comment') { if (this.say(who, LINES.comment[S.reason][who.who.voice], { matters: true, range: 45 })) S.did('comment'); return; }
    if (step === 'shout') { if (this.say(who, LINES.shout[S.reason], { matters: true, range: 45 })) { S.did('shout'); this.start(who, 'shout'); } return; }
    if (step === 'hit') this.say(who, LINES.coming, { matters: true, range: 45 });
    who.quarrel = step; who.to('confront');
  }
  private start(c: Npc, name: Act) { c.act = { name, t: 0, done: false }; c.watch = 'player'; c.glanceFor = 4; c.body.go = false; }
  private acting(c: Npc, dt: number) {
    const a = c.act!; a.t += dt / ACT_TIME[a.name]; c.body.go = c.body.sprint = false; c.glance = this.lookAt(c, this.game.x, this.game.s);
    if (a.t > 0.46 && !a.done) {
      a.done = true;
      if (a.name === 'splash') this.game.events.push({ t: 'splash', power: 0.35 });
      if (a.name === 'shove' || a.name === 'punch') {
        if (this.dist(c) < 2.3 && this.swimming) {
          this.game.knock = { from: c.name }; this.standing.did('hit'); this.say(c, LINES.hit, { matters: true });
          this.leave(YOU); this.you.held = -1; if (this.queue.length) this.queue.push(YOU);
        }
      }
    }
    if (a.t >= 1) c.act = null;
  }

  // ---------------------------------------------------------------- minds
  private lookAt(c: Npc, x: number, s: number) { return -wrap(Math.atan2(x - c.body.x, s - c.body.s) - c.body.heading); } // figures look positive to their left
  private glances(c: Npc, dt: number) {
    const g = this.game; c.glanceFor -= dt;
    const angry = c.mood > RULES.steps[0] && this.dist(c) < 45 && g.inWater;
    if (angry) { c.watch = 'player'; c.glanceFor = 1; }
    else if (c.glanceFor <= 0) {
      c.glanceFor = range(c.r, 2, 7); const riders = this.surfers.some((o) => o !== c && o.body.mode === 'ride') || g.mode === 'ride', u = c.r();
      c.watch = riders && u < 0.75 ? 'rider' : u > 0.9 && this.dist(c) < 20 ? 'player' : 'around'; if (c.watch === 'around') c.rest = range(c.r, -0.7, 0.7);
      if (c.watch === 'around') c.glance = pick(c.r, [0, 0, 0.5, -0.5, 1.1, -1.1]) + range(c.r, -0.2, 0.2);
    }
    if (c.watch === 'player') c.glance = this.lookAt(c, g.x, g.s);
    else if (c.watch === 'rider') { const o = this.surfers.find((k) => k !== c && k.body.mode === 'ride'); if (o) c.glance = this.lookAt(c, o.body.x, o.body.s); else if (g.mode === 'ride') c.glance = this.lookAt(c, g.x, g.s); else c.glanceFor = 0; }
  }

  private think(c: Npc, dt: number) {
    const b = c.body; b.sprint = false;
    if (c.act) { b.go = false; b.steer = 0; return; }
    if (c.plan === 'go') { this.going(c); return; }
    const last = this.queue.length;
    let gx: number, gs: number, close = 0.9, start = 2.6;
    if (c.plan === 'confront') {
      const g = this.game, S = this.standing, d = this.dist(c), side = b.x > g.x ? 1 : -1, reach = c.quarrel === 'hit' ? 1.9 : 3.2;
      // Backing off works right up to the last moment.
      if (!this.swimming || c.since > 16 || S.mood[c.id] < RULES.steps[c.quarrel === 'hit' ? 4 : 3] - 0.12 || (this.you.leaving && !S.crowding && d > 4)) {
        if (this.swimming && this.time - this.relentAt > 15 && S.mood[c.id] < 0.95) { this.say(c, LINES.relent); this.relentAt = this.time; }
        S.sinceWarn = 0; c.to(this.queue.includes(c) ? 'wait' : 'back'); return;
      }
      if (d < reach && g.mode === 'paddle' && b.v < 1.1) {
        b.go = false; b.steer = 0; c.glance = this.lookAt(c, g.x, g.s);
        const hit = c.quarrel === 'hit'; this.start(c, hit ? (c.who.temper > 0.5 && c.r() < 0.7 ? 'punch' : 'shove') : 'splash');
        if (!hit) { this.say(c, LINES.splash, { matters: true }); S.did('splash'); }
        c.to(this.queue.includes(c) ? 'wait' : 'back'); return;
      }
      gx = g.x + side * (c.quarrel === 'hit' ? 1.25 : 2.6); gs = g.s + 0.2; close = 0.3; start = 0.4; b.sprint = d > 6 && b.stamina > 0.3; c.glance = this.lookAt(c, g.x, g.s);
    } else if (c.plan === 'back') {
      const end = this.spots[Math.min(last, this.spots.length - 1)];
      if (Math.hypot(b.x - end.x, b.s - end.s) < 11) { this.queue.push(c); c.to('wait'); }
      const p = c.via(this.map, end.x, end.s, dt); gx = p.x; gs = p.s; b.sprint = !!b.impact && b.stamina > 0.45 && !this.map.outside(b.x, b.s); close = 1.5;
    } else {
      const k = Math.max(0, this.rankOf(c)), spot = this.spots[Math.min(k, this.spots.length - 1)];
      if (c.r() < dt * 0.12) { c.drift.x = clamp(c.drift.x + range(c.r, -0.8, 0.8), -1.4, 1.4); c.drift.s = clamp(c.drift.s + range(c.r, -0.7, 0.7), -1, 2); }
      gx = spot.x + c.drift.x; gs = spot.s + c.drift.s;
      if (this.swimming) { const dx = gx - this.game.x, ds = gs - this.game.s, d = Math.hypot(dx, ds); if (d < 3) { const e = d > 0.2 ? 3 / d : 1; gx = this.game.x + (d > 0.2 ? dx * e : 3); gs = this.game.s + (d > 0.2 ? ds * e : 0); } } // never on top of the player
      const q = Math.hypot(gx - b.x, gs - b.s) > 14 ? c.via(this.map, gx, gs, dt) : null; if (q) { gx = q.x; gs = q.s; }
    }
    this.travel(c, gx, gs, close, start, dt);
    this.glances(c, dt);
  }

  /** Paddles towards a point, keeping clear of people, riders and breaking waves. */
  private travel(c: Npc, gx: number, gs: number, close: number, start: number, dt: number) {
    const b = c.body, dx = gx - b.x, ds = gs - b.s, d = Math.hypot(dx, ds);
    if (c.settled ? d > start : d <= close) c.settled = !c.settled;
    let go = !c.settled, hx = d > 0.01 ? dx / d : 0, hs = d > 0.01 ? ds / d : 1, sprint = b.sprint;
    // Room for others. Anyone sitting too close drifts apart without paddling.
    const room = (x: number, s: number, near: number) => {
      const ex = b.x - x, es = b.s - s, e = Math.hypot(ex, es); if (e > near || e < 1e-3) return;
      const k = (near - e) / near; if (go) { hx += (ex / e) * k * 1.7 + (-es / e) * k * 0.6; hs += (es / e) * k * 1.7 + (ex / e) * k * 0.6; }
      if (e < 2.1) { b.x += (ex / e) * (2.1 - e) * 1.6 * dt; b.s += (es / e) * (2.1 - e) * 1.6 * dt; }
    };
    for (const o of this.surfers) if (o !== c && o.body.mode !== 'ride' && o.body.mode !== 'under') room(o.body.x, o.body.s, 3.4);
    if (c.plan !== 'confront' && this.swimming) room(this.game.x, this.game.s, 4);
    // Someone is riding this way: get off their line.
    const dodge = (r: Ride) => {
      const ahead = this.crest(r.wave, b.x) - b.s; if (ahead < -1 || ahead > 26) return;
      const c0 = this.game.field.speedAt(r.wave, b.x), wait = Math.max(0, ahead - 1) / c0, px = r.x + Math.sin(r.heading) * r.v * wait, off = b.x - px;
      if (Math.abs(off) < 6 && (b.x - r.x) * r.dir > -2) { const w = off * r.dir > 2.5 ? r.dir : -r.dir; hx = w; hs = 0.45; go = true; sprint = true; c.settled = false; }
    };
    for (const o of this.surfers) if (o !== c && o.body.ride) dodge(o.body.ride);
    if (this.game.ride) dodge(this.game.ride);
    let heading = go ? Math.atan2(hx, hs) : c.mood > RULES.steps[0] && Math.abs(this.lookAt(c, this.game.x, this.game.s)) > 1.2 ? Math.atan2(this.game.x - b.x, this.game.s - b.s) : c.rest;
    // Breaking water on the way: race outside it if there is time, otherwise face it and go under.
    const w = b.impact;
    if (w) {
      const lip = (w.wave.forecast?.s[at(b.x)] ?? 0) + 1.2 * w.H - b.s;
      if (w.eta < 1.4 + Math.abs(wrap(b.heading)) * 0.75) { heading = 0; go = go && w.eta > 0.9 && Math.cos(b.heading) > 0.5; }
      else if (lip > -1 && lip < w.eta * b.spec.sprint * 0.9) { heading = clamp(heading, -0.4, 0.4); go = sprint = true; }
    }
    const err = wrap(heading - b.heading);
    b.steer = clamp(err * 2.2, -1, 1) * (go ? 1 : 0.55); b.go = go && Math.abs(err) < 1.5; b.sprint = sprint && b.go;
  }

  private going(c: Npc) {
    const b = c.body, w = c.wave!, f = this.game.field, g = this.game, i = at(c.spot.x), eta = (w.forecast?.t[i] ?? 0) - w.age;
    if (!f.waves.includes(w) || eta < -1.8 || this.crest(w, b.x) < b.s - 2.5) { this.missed(c); return; }
    const taken = this.surfers.some((o) => o !== c && o.body.ride?.wave === w && o.body.dir === c.spot.dir); if (taken) { c.to('wait'); return; }
    b.target = eta < 6 && !c.backup ? w : null;
    const face = Math.PI - c.spot.dir * 0.25, dx = c.spot.x - b.x, ds = c.spot.s - b.s, d = Math.hypot(dx, ds), turn = 3.1 / (1.25 * Math.pow(1.83 / b.spec.len, 0.8));
    let heading = face, go = false, sprint = false;
    if (!c.backup && (eta < 1.5 || this.crest(w, b.x) - b.s < f.speedAt(w, b.x) * RUN - b.spec.sprint * (RUN - 0.75) + 1 + 0.3 * w.H0)) { go = sprint = true; }
    else if (d > 1.2 + b.v * 1.3 && eta > LEAD + 0.5 + (ds > -1 ? turn * 0.6 : 0)) { heading = Math.atan2(dx, ds); go = true; sprint = d > (eta - LEAD - 0.8) * b.spec.paddle && b.stamina > 0.35; }
    // The player is sitting right in the way: go around, or wait for them to clear.
    if (go && this.swimming) { const ex = b.x - g.x, es = b.s - g.s, e = Math.hypot(ex, es); if (e < 3 && e > 0.01 && !(eta < LEAD)) heading = Math.atan2(Math.sin(heading) + (ex / e) * 1.2, Math.cos(heading) + (es / e) * 1.2); }
    const err = wrap(heading - b.heading); b.steer = clamp(err * 2.5, -1, 1); b.go = go && Math.abs(err) < 1.4; b.sprint = sprint; c.settled = false;
    c.glance = this.lookAt(c, b.x, b.s + 20) * 0.6; // over the shoulder at the wave
  }
  /** Paddled and did not get it. That was their turn all the same. */
  private missed(c: Npc) { if (c.backup) { c.to('wait'); return; } this.leave(c); this.queue.length ? c.to('back') : (this.queue.push(c), c.to('wait')); }

  /** While riding: watch for the player in the way. */
  private riding(c: Npc) {
    const g = this.game, b = c.body, r = b.ride; if (!r || !this.swimming) return;
    const vx = Math.sin(r.heading) * r.v, dx = (g.x - r.x) * r.dir; if (dx < -0.5 || dx > 12 || r.upTime < 0.3) return;
    const tt = dx / Math.max(2, Math.abs(vx)), gap = Math.abs(r.s - g.s + (Math.cos(r.heading) * r.v) * tt), d = Math.hypot(r.x - g.x, r.s - g.s);
    if (gap < 2.4 && tt < 1.1 && d < 9) {
      if (!c.saidWay) { c.saidWay = true; const S = this.standing, first = S.record < 0.5; S.offend('way', c.id, (i) => this.dist(this.surfers[i]) < 40); if (this.say(c, LINES.shout.way, { matters: true, range: 40 })) S.did(first ? 'comment' : 'shout'); }
      b.bail = true; if (d < 1.2) r.wipe('collision');
    }
  }
}
