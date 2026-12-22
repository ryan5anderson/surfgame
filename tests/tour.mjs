// Plays a session in real Chrome with the autoplay bot and photographs each stage: node tests/tour.mjs "look=night&kind=rip&ft=4&seed=1" prefix
import { open } from './browser.mjs';
const [, , q = 'look=night&kind=rip&ft=4&seed=1&board=short', name = 't'] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&${q}`);
const shot = async (n) => { await page.evaluate(() => __g.draw()); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
const run = (sec, cond) => page.evaluate(([s, c]) => __g.run(s, c ? new Function('g', 'return ' + c) : undefined), [sec, cond]);
const info = () => page.evaluate(() => { const g = __g.game; return `${g.mode} s=${g.s.toFixed(0)} x=${g.x.toFixed(0)} t=${g.timeOut.toFixed(0)} rides=${g.rides.map((r) => r.score + r.end)}`; });
await run(1.5); await shot('menu');
await page.evaluate(() => { __g.go('play'); __g.setBot({ rides: 1 }); });
const stages = [['walk', 3, null], ['wade', 40, 'g.wadeDepth>.45'], ['paddle', 40, "g.mode==='paddle'&&g.s>30"], ['dive', 200, "g.mode==='dive'&&g.diveT>.4"], ['sit', 300, "g.idle>3&&g.s>70"], ['drop', 400, "g.mode==='ride'&&g.ride.upTime>.3"], ['ride', 4, "g.ride&&g.ride.upTime>2.2"], ['ride2', 4, "g.ride&&g.ride.upTime>4"]];
for (const [n, s, c] of stages) { const ok = await run(s, c); await shot(n); console.log(n, ok, await info()); }
console.log('errors', errors.length, errors.slice(0, 4).join('\n')); await b.close();
