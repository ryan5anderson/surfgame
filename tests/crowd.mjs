// The other surfers, up close: node tests/crowd.mjs "seed=2&look=day&ft=5" prefix
import { open } from './browser.mjs';
const [, , q = 'seed=2&look=day&ft=5', name = 'c'] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&play=1&${q}`);
const ev = (f, a) => page.evaluate(f, a), shot = async (n) => { await ev(() => __g.draw()); await page.waitForTimeout(350); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
await ev(() => { window.still = (o = {}) => { __g.controls.read = (yaw, lookY) => ({ mx: 0, my: 0, sprint: false, space: false, spaceHit: false, dive: false, diveHit: false, focus: false, lookLeft: false, lookRight: false, finish: false, yaw, lookY, ...o }); };
  still(); const g = __g.game, L = __g.day.lineup, p = L.spots[L.surfers.length] ?? L.spots.at(-1); g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 2; g.heading = 0; g.y = g.field.heightAt(g.x, g.s); g.insight = 1; __g.day.actor.snap(); __g.day.rig.reset(); __g.run(12); });
console.log(await ev(() => { const L = __g.day.lineup, g = __g.game; return `you ${g.mode} rank ${L.playerRank} tension ${L.tension.toFixed(2)}\n` + L.surfers.map((s) => `${s.name} ${s.pose.name} ${s.x.toFixed(0)},${s.s.toFixed(0)}`).join(' | '); }));
await shot('line'); await ev(() => { still({ focus: true }); __g.run(3); }); await shot('focus'); await ev(() => still());
const near = (i, d = 5, h = 1.3) => ev(([i, d, h]) => { const s = __g.day.lineup.surfers[i]; __g.look([s.x + d * 0.8, s.y + h, -s.s + d * 0.7], [s.x, s.y + 0.6, -s.s], 45); }, [i, d, h]);
await near(0, 4); await shot('close1'); await near(1, 4); await shot('close2');
const who = await ev(() => { __g.run(150, () => __g.day.lineup.surfers.some((s) => s.ride && s.ride.upTime > 1.6 && s.ride.status === 'riding')); return __g.day.lineup.surfers.findIndex((s) => s.ride); });
if (who >= 0) { await ev((i) => { const s = __g.day.lineup.surfers[i], r = s.ride; __g.look([s.x + r.dir * 7, s.y + 1.6, -s.s + 9], [s.x, s.y + 0.7, -s.s], 42); }, who); await shot('ride'); }
console.log('rider', who, 'step ms', await ev(() => { const L = __g.day.lineup, t = performance.now(); for (let i = 0; i < 600; i++) L.update(1 / 60); return ((performance.now() - t) / 600).toFixed(3); }), 'pose ms', await ev(() => { const c = __g.day.crowd, t = performance.now(); for (let i = 0; i < 300; i++) c.update(1 / 60, __g.game.x, __g.game.z); return ((performance.now() - t) / 300).toFixed(3); }));
console.log('errors', errors.length, errors.slice(0, 3).join('\n')); await b.close();
