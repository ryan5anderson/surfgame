// How well the bot catches and rides from different waiting spots: node tests/run.mjs tests/catch.ts <board> <sit> <edge>
import { Autoplay } from '../src/game/autoplay';
import { Game } from '../src/game/state';
import { makeSession } from '../src/game/session';
import type { BoardId } from '../src/surfer/boards';
declare const process: { argv: string[] };
const [board, sit, edge] = process.argv.slice(-3); let goes = 0, rides = 0, good = 0, pts = 0, time = 0; const ends: Record<string, number> = {};
for (const seed of [2, 4, 7, 11, 13]) {
  const g = new Game(makeSession(seed, { faceFt: 2.6 + (seed % 4) * 0.8 }), board as BoardId), bot = new Autoplay(g, { rides: 99, sit: +sit, edge: +edge }), p = g.session.peaks[1]; let pg = '';
  g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = bot.plan.peakS + 16; bot.goal = 'lineup';
  for (let t = 0; t < 240 && (g.mode as string) !== 'dead'; t += 1 / 60) { g.update(1 / 60, bot.step(1 / 60)); bot.after(); g.drain(); if (bot.goal !== pg) { if ((bot.goal as string) === 'catch') goes++; pg = bot.goal; } }
  for (const r of g.rides) { rides++; pts += r.score; ends[r.end] = (ends[r.end] ?? 0) + 1; if (r.end === 'kickout') good++; } time += 240;
}
console.log(`${board.padEnd(5)} sit ${sit} edge ${edge}: goes ${goes} rides ${rides} clean ${good} avg ${(pts / Math.max(1, rides)).toFixed(1)} ${JSON.stringify(ends)}`);
