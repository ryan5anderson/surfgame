// A whole session with real mouse clicks and key presses in Chrome:
// node tests/keys.mjs "seed=1&kind=rip&ft=3&board=fish" name [drown]
import { open } from './browser.mjs';
const [, , q = 'seed=1&kind=rip&ft=3', name = 'keys', drown] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&${q}`, { w: 960, h: 540 });
const kb = page.keyboard, held = new Set(), say = (...a) => console.log(`[${name}]`, ...a);
const set = async (k, on) => { if (on && !held.has(k)) { held.add(k); await kb.down(k); } else if (!on && held.has(k)) { held.delete(k); await kb.up(k); } };
const shot = async (n) => { await page.evaluate(() => __g.draw()); await page.waitForTimeout(150); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
await page.click('#menu .go'); await page.mouse.click(480, 270); await page.waitForTimeout(300);
say('screen', await page.evaluate(() => `${__g.screen} mouse locked ${__g.controls.locked}`));
await page.evaluate((d) => { window.seen = {}; window.bot = __g.advisor(d ? { rides: 9, diveWell: false, reckless: true } : { rides: 1 }); }, !!drown);
const N = 5, t0 = Date.now(); let mode = '', my = 270, s;
for (let i = 0; i < 12 * 1000; i++) {
  s = await page.evaluate((N) => {
    const g = __g.game; if (window.adv) __g.run(N / 60); const a = (window.adv = bot.step(N / 60)); bot.after();
    return { a, screen: __g.screen, mode: g.mode, s: g.s, x: g.x, t: g.field.time, rides: g.rides.length, cond: g.condition, yaw: __g.day.rig.yaw, lookY: __g.day.rig.lookY, beach: g.mode === 'beach' };
  }, N);
  if (s.mode !== mode) { say(`${s.t.toFixed(0)}s ${s.mode} s=${s.s.toFixed(0)} x=${s.x.toFixed(0)} ${s.cond} rides=${s.rides}`); if (!await page.evaluate((m) => (seen[m] ? 1 : ((seen[m] = 1), 0)), s.mode)) await shot(s.mode); mode = s.mode; }
  if (s.screen === 'end') break;
  // Keys follow the camera, so turn the advice into "forward, back, left, right as seen on screen".
  const a = s.a; let fwd = a.my, side = a.mx;
  if (s.beach && (a.mx || a.my)) { const w = a.yaw + Math.atan2(a.mx, a.my) - s.yaw; fwd = Math.cos(w); side = Math.sin(w); }
  await set('w', fwd > 0.38); await set('s', fwd < -0.38); await set('d', side > 0.38); await set('a', side < -0.38);
  await set('Shift', a.sprint); await set('c', a.dive || a.diveHit); await set(' ', a.space || a.spaceHit); await set('Enter', a.finish);
  // Under water the way up is found with the mouse.
  if (a.lookY > 0.5 && s.lookY < 0.9) { my -= 12; await page.mouse.move(480, my); }
}
await shot('end'); say('finished on', s.screen, s.mode, 'rides', s.rides, `took ${((Date.now() - t0) / 1000).toFixed(0)}s`);
say('panel:', (await page.evaluate(() => document.querySelector('#end')?.innerText ?? '')).replace(/\s+/g, ' ').slice(0, 300));
say('errors', errors.length, errors.slice(0, 3).join('\n')); await b.close();
