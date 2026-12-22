// A long session at normal speed with the sound running: node tests/longplay.mjs [seconds] [query]
import { open } from './browser.mjs';
const sec = +(process.argv[2] ?? 90), { b, page, errors } = await open(`http://localhost:5180/?play=bot&rides=3&${process.argv[3] ?? 'seed=6&ft=4&kind=rip&look=sunrise&board=fun'}`);
await page.mouse.click(640, 360); const t0 = Date.now(); let last = '';
// Skip the long paddle, so the time goes to the busy part.
await page.evaluate(() => { const g = __g.game, p = __g.day.lineup.spots[0]; g.mode = 'paddle'; g.enteredWater = true; g.x = p.x + 6; g.s = p.s + 6; __g.day.lineup.playerRank = 0; __g.day.actor.snap(); __g.day.rig.reset(); });
while (Date.now() - t0 < sec * 1000) { await page.waitForTimeout(500); const m = await page.evaluate(() => __g.game.mode); if (m !== last) { console.log(((Date.now() - t0) / 1000).toFixed(0) + 's', m); last = m; } }
console.log(await page.evaluate(() => JSON.stringify({ rides: __g.game.rides.map((r) => r.end + r.score), heapMB: Math.round(performance.memory.usedJSHeapSize / 1e6), geo: __g.renderer.info.memory })), 'errors', errors.length, errors.slice(0, 2)); await b.close();
