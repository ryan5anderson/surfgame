// Whole sessions among other people: node tests/run.mjs tests/crowdplay.ts <seed> <board> [rude]
import { Autoplay } from '../src/game/autoplay';
import { Game } from '../src/game/state';
import { makeSession } from '../src/game/session';
import { Lineup } from '../src/lineup/npc';
import type { BoardId } from '../src/surfer/boards';
declare const process: { argv: string[] };
const a = process.argv.slice(process.argv.indexOf('tests/crowdplay.ts') + 1), seed = +a[0], rude = a[2] === 'rude';
const g = new Game(makeSession(seed, { faceFt: 2.6 + (seed % 4) }), a[1] as BoardId), L = new Lineup(g), bot = new Autoplay(g, { rides: 2, lineup: L, rude });
let t = 0, out = 0, pt = 0, low = 1, n = 0, knocked = 0; const said: string[] = [];
for (; t < 900 && g.mode !== 'done' && g.mode !== 'dead'; t += 1 / 60) {
  g.update(1 / 60, bot.step(1 / 60)); L.update(1 / 60); bot.after(); if (g.knock) knocked++;
  for (const e of g.drain()) if (e.t === 'say') said.push(`${t.toFixed(0)} ${e.who}: ${e.text}`);
  if (!out && bot.goal === 'lineup') out = t; if (bot.goal === 'lineup' || bot.goal === 'catch') { low = Math.min(low, g.stamina); n++; } pt = Math.max(pt, L.tension);
}
console.log(`seed ${seed} ${g.session.kind} ${g.session.faceFt.toFixed(1)}ft ${a[1]}${rude ? ' rude' : ''}: out ${out.toFixed(0)}s, ${g.mode} at ${t.toFixed(0)}s, rides ${g.rides.map((r) => `${r.end}:${r.score.toFixed(1)}`).join(' ')} tension ${pt.toFixed(2)} knocked ${knocked} lowest energy ${low.toFixed(2)}\n   ` + said.slice(0, 14).join('\n   '));
