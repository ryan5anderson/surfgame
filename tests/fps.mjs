// Real frame rate in a visible Chrome window: node tests/fps.mjs [w h] [query]
import { open } from './browser.mjs';
const w = +(process.argv[2] ?? 2560), h = +(process.argv[3] ?? 1440);
const { b, page, errors } = await open(`http://localhost:5180/?play=bot&seed=1&kind=rip&ft=6&${process.argv[4] ?? ''}`, { w, h, headed: true });
const measure = (sec) => page.evaluate((sec) => new Promise((res) => { const t = []; let l = performance.now(), t0 = l; const f = (n) => { t.push(n - l); l = n; if (n - t0 < sec * 1000) requestAnimationFrame(f); else { t.sort((a, b) => a - b); res({ fps: +(1000 / (t.reduce((a, b) => a + b) / t.length)).toFixed(1), p95: +t[Math.floor(t.length * 0.95)].toFixed(1), worst: +t[t.length - 1].toFixed(1), n: t.length, mode: __g.game.mode, dpr: devicePixelRatio, buf: [__g.renderer.domElement.width, __g.renderer.domElement.height] }); } }; requestAnimationFrame(f); }), sec);
const cpu = () => page.evaluate(() => { const g = __g, t = performance.now(); for (let i = 0; i < 60; i++) g.run(1 / 60); return ((performance.now() - t) / 60).toFixed(2); });
await page.waitForTimeout(2500); console.log('beach', JSON.stringify(await measure(5))); await page.waitForTimeout(12000); console.log('later', JSON.stringify(await measure(6))); console.log('sim+present ms per step', await cpu());
console.log('errors', errors.length, errors[0] ?? ''); await b.close();
