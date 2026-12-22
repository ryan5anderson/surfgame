// The camera belongs to the mouse: node tests/camera.mjs [lock]   (real mouse in Chrome; `lock` = with the browser capturing the mouse)
import { open } from './browser.mjs';
const W = 1280, H = 720, { b, page, errors } = await open('http://localhost:5173/?seed=1&kind=rip&ft=3&board=fish&alone', { w: W, h: H });
let bad = 0; const ok = (n, v, info = '') => { if (!v) bad++; console.log(v ? '  ok ' : 'FAIL ', n, info); };
const ev = (f, a) => page.evaluate(f, a), wait = (ms) => page.waitForTimeout(ms);
// What is really drawn: the camera's own direction, not the rig's idea of it.
const view = () => ev(() => { const c = __g.camera, e = c.matrixWorld.elements, g = __g.game; return { yaw: Math.atan2(-e[8], e[10]), pitch: Math.asin(-e[9]), mode: g.mode, x: g.x, s: g.s, flat: Math.hypot(c.position.x - g.x, c.position.z + g.s), far: Math.hypot(c.position.x - g.x, c.position.z + g.s, c.position.y - g.y) }; });
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), deg = (r) => (r * 57.3).toFixed(0) + '°';
let mx = 640, my = 360;
/** One drag from the middle of the window. */
const drag = async (dx, dy) => { mx = 640; my = 360; if (lock) { await push(dx, dy); return; } await page.mouse.move(mx, my); await wait(60); await page.mouse.down(); await page.mouse.move(mx + dx, my + dy, { steps: 12 }); await page.mouse.up(); await wait(350); };
/** Captured mice have no position, only movement, so keep going in one direction; the test mouse is allowed outside the window. */
let px = 640, py = 360; const push = async (dx, dy) => { px += dx * 1.4; py += dy * 1.4; await page.mouse.move(px, py, { steps: 12 }); await wait(350); };
const sea = () => ev(() => { const g = __g.game, f = g.field.bed; g.ride = g.hold = null; g.mode = 'paddle'; g.enteredWater = true; g.x = 20; g.s = 190; g.heading = 0; g.v = 0; g.y = g.field.heightAt(g.x, g.s); g.stamina = g.breath = 1; });
// Without capture: what happens when the browser refuses it, as some embedded previews do.
const lock = process.argv[2] === 'lock';
if (!lock) await ev(() => { HTMLElement.prototype.requestPointerLock = () => Promise.reject(new Error('refused')); });
await page.click('#menu .go'); await wait(1200); if (lock) { await page.mouse.click(640, 360); await wait(300); } ok(lock ? 'mouse captured' : 'mouse not captured', await ev(() => __g.controls.locked) === lock);
for (const [place, first] of [['beach', 0], ['water', 0], ['water', 1]]) {
  if (place === 'water') { await sea(); await wait(700); }
  await ev((f) => { __g.day.rig.first = !!f; }, first); await wait(400); const tag = `${place}${first ? ' first person' : ''}`;
  let a = await view(), turned = 0, stuck = 0;
  for (let i = 0; i < 8; i++) { await drag(500, 0); const c = await view(), d = wrap(c.yaw - a.yaw); turned += d; if (d < 0.3) stuck++; a = c; }
  ok(`${tag}: turns all the way round`, turned > 6.4 && !stuck, `${deg(turned)} in 8 drags, ${stuck} stuck`);
  await drag(300, 0); a = await view(); await wait(4000); let c = await view();
  ok(`${tag}: stays where it is left`, Math.abs(wrap(c.yaw - a.yaw)) < 0.03 && Math.abs(c.pitch - a.pitch) < 0.05, `moved ${deg(wrap(c.yaw - a.yaw))} / ${deg(c.pitch - a.pitch)} in 4 s`);
  for (let i = 0; i < 4; i++) await drag(0, 340); const lo = await view(); await page.screenshot({ path: `tests/shots/cam-${place}${first}-down.png` });
  await drag(0, -120); const back = await view(); ok(`${tag}: comes straight back from the lowest view`, back.pitch - lo.pitch > 0.12, deg(back.pitch - lo.pitch));
  for (let i = 0; i < 6; i++) await drag(0, -340); const hi = await view(); await page.screenshot({ path: `tests/shots/cam-${place}${first}-up.png` });
  if (!first) ok(`${tag}: never inside the surfer`, hi.flat > 1.5, hi.flat.toFixed(1) + ' m away');
  ok(`${tag}: looks right down and up`, lo.pitch < -1.2 && hi.pitch > 1, `${deg(lo.pitch)} to ${deg(hi.pitch)}`);
  await drag(0, 340); await drag(0, 250);
}
await ev(() => { __g.day.rig.first = false; });
// Turning the board leaves the view alone; R brings it back behind the surfer, and it then follows.
await drag(300, 0); let a = await view(); await page.keyboard.down('d'); await wait(2500); let c = await view(); ok('water: turning the board leaves the view alone', Math.abs(wrap(c.yaw - a.yaw)) < 0.03, deg(wrap(c.yaw - a.yaw))); await page.keyboard.up('d');
await page.keyboard.press('r'); await wait(1800); c = await view(); const hd = await ev(() => __g.game.heading); ok('R: back behind the surfer', Math.abs(wrap(c.yaw - hd)) < 0.12, `${deg(c.yaw)} for heading ${deg(hd)}`);
console.log(bad ? `${bad} FAILED` : 'all good', '| errors', errors.length, errors[0] ?? ''); await b.close();
