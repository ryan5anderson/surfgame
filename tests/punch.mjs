// Sit where you should not and see what happens: node tests/punch.mjs "seed=2&look=day&ft=5" prefix
import { open } from './browser.mjs';
const [, , q = 'seed=2&look=day&ft=4&board=fish', name = 'p'] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&play=1&${q}`);
const ev = (f, a) => page.evaluate(f, a), shot = async (n) => { await ev(() => __g.draw()); await page.waitForTimeout(350); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
await ev(() => { const g = __g.game, p = __g.day.lineup.spots[0]; g.mode = 'paddle'; g.enteredWater = true; g.x = p.x + 3; g.s = p.s + 3; g.heading = 0; g.y = g.field.heightAt(g.x, g.s); __g.day.actor.snap(); __g.day.rig.reset(); __g.setBot({ rides: 9, rude: true }); });
for (const act of ['splash', 'shove', 'punch']) {
  const ok = await ev((a) => __g.run(240, () => __g.day.lineup.surfers.some((s) => s.act && (s.act.name === a || (a !== 'splash' && ['shove', 'punch'].includes(s.act.name))) && s.act.t > 0.42)), act);
  const who = await ev(() => { const L = __g.day.lineup, i = L.surfers.findIndex((s) => s.act); if (i < 0) return 'nobody'; const s = L.surfers[i], g = __g.game; window.cam = [i]; return `${s.name} ${s.act.name} at ${Math.hypot(s.x - g.x, s.s - g.s).toFixed(1)} m, tension ${L.tension.toFixed(2)}`; });
  console.log(act, ok, who); if (!ok) continue; await shot(act);
  await ev(() => { const s = __g.day.lineup.surfers[window.cam[0]], g = __g.game, mx = (s.x + g.x) / 2, ms = (s.s + g.s) / 2, dx = s.x - g.x, dz = -(s.s - g.s), l = Math.hypot(dx, dz) || 1; __g.look([mx - (dz / l) * 4, s.y + 1.3, -ms + (dx / l) * 4], [mx, s.y + 0.5, -ms], 45); }); await shot(act + '-side');
  await ev(() => __g.run(1.2)); await shot(act + '-after');
}
console.log('errors', errors.length, errors.slice(0, 3).join('\n')); await b.close();
