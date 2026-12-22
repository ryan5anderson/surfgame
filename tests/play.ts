import { Autoplay } from '../src/game/autoplay';
import { Game, type GameEvent } from '../src/game/state';
import { makeSession, type DayKind } from '../src/game/session';
import type { BoardId } from '../src/surfer/boards';

export function play(seed: number, board: BoardId, o: { kind?: DayKind; ft?: number; rides?: number; reckless?: boolean; diveWell?: boolean; max?: number }) {
  const g = new Game(makeSession(seed, { kind: o.kind, faceFt: o.ft }), board), bot = new Autoplay(g, { rides: o.rides ?? 1, reckless: o.reckless, diveWell: o.diveWell });
  const ev: (GameEvent & { at: number; s: number })[] = []; let t = 0;
  while (t < (o.max ?? 900) && g.mode !== 'done' && g.mode !== 'dead') { g.update(1 / 60, bot.step(1 / 60)); bot.after(); t += 1 / 60; for (const e of g.drain()) if (e.t !== 'step' && e.t !== 'stroke') ev.push({ ...e, at: t, s: g.s }); }
  return { g, bot, ev, t };
}
