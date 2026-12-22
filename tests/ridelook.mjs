// Rides from fixed seeds, for judging waves, board contact and poses: node tests/ridelook.mjs "look=sunrise&seed=3&ft=6&board=short" prefix
import { open } from './browser.mjs';
const [, , q = 'look=sunrise&seed=3&ft=6&board=short', name = 'v'] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&play=1&${q}`);
const ev = (f, a) => page.evaluate(f, a), shot = async (n) => { await ev(() => __g.draw()); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
await ev(() => { document.getElementById('hud').style.opacity = +!new URLSearchParams(location.search).has('nohud'); const g = __g.game, L = __g.day.lineup, p = L.spots[0]; g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 4; g.heading = 0; g.y = g.field.heightAt(g.x, g.s); L.playerRank = 0; __g.day.actor.snap(); __g.day.rig.reset(); __g.setBot({ rides: 9, rude: true }); });
for (const [n, u] of [['a', 1.4], ['b', 2.6], ['c', 4], ['d', 5.5]]) { const ok = await ev((u) => __g.run(150, (g) => g.ride && g.ride.status === 'riding' && g.ride.upTime > u), u); if (!ok) break; await shot(n);
  if (n === 'b') { await ev(() => { const r = __g.game.ride, k = r.dir; __g.look([r.x + k * 5.5, r.y + 1.1, -r.s + 4.2], [r.x, r.y + 0.7, -r.s], 45); }); await shot('front'); await ev(() => { const r = __g.game.ride, k = r.dir; __g.look([r.x - k * 3.2, r.y + 1.5, -r.s + 3.4], [r.x + k * 0.5, r.y + 0.45, -r.s], 45); }); await shot('back'); } }
console.log(name, await ev(() => __g.game.rides.map((r) => r.end + r.score.toFixed(1)).join() + ' ' + __g.game.mode), 'errors', errors.length, errors.slice(0, 2).join('\n')); await b.close();
