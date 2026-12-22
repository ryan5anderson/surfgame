// Frame rate where it matters most: sitting in a full lineup, then riding, with the sound on. node tests/fps-ride.mjs [w h]
import { open } from './browser.mjs';
const w = +(process.argv[2] ?? 2560), h = +(process.argv[3] ?? 1440);
const { b, page, errors } = await open(`http://localhost:5180/?play=1&seed=7&ft=5&look=night&board=short`, { w, h, headed: true });
await page.mouse.click(w / 2, h / 2); await page.waitForTimeout(1500);
const measure = (sec) => page.evaluate((sec) => new Promise((res) => { const t = []; let l = performance.now(), t0 = l; const f = (n) => { t.push(n - l); l = n; if (n - t0 < sec * 1000) requestAnimationFrame(f); else { const s = [...t].sort((a, b) => a - b); res(JSON.stringify({ fps: +(1000 / (s.reduce((a, b) => a + b) / s.length)).toFixed(1), p95: +s[Math.floor(s.length * .95)].toFixed(1), p99: +s[Math.floor(s.length * .99)].toFixed(1), worst: +s[s.length - 1].toFixed(1), slowAt: t.map((v, i) => v > 25 ? i : 0).filter(Boolean).slice(0, 8), mode: __g.game.mode })); } }; requestAnimationFrame(f); }), sec);
await page.evaluate(() => { const g = __g.game, L = __g.day.lineup, p = L.spots[0]; g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 4; g.heading = 0; g.y = g.field.heightAt(g.x, g.s); L.playerRank = 0; __g.day.actor.snap(); __g.day.rig.reset(); });
await page.waitForTimeout(800); console.log('lineup', await measure(8));
await page.evaluate(() => { __g.setBot({ rides: 9, rude: true }); __g.run(90, (g) => g.ride && g.ride.status === 'riding'); }); console.log('ride', await measure(5));
await page.waitForTimeout(500); console.log('after', await measure(8));
console.log('errors', errors.length, errors[0] ?? ''); await b.close();
