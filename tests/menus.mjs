// Pause, settings, quality and changing days, in real time: node tests/menus.mjs
import { open } from './browser.mjs';
const { b, page, errors } = await open('http://localhost:5173/?seed=2&look=day', { w: 1280, h: 720 });
const ev = (f, a) => page.evaluate(f, a), mem = () => ev(() => { const i = __g.renderer.info; return `geo ${i.memory.geometries} tex ${i.memory.textures} prog ${i.programs.length}`; });
const say = async (n) => console.log(n.padEnd(22), await ev(() => `${__g.screen} ${__g.game.mode} t=${__g.field.time.toFixed(1)} locked=${__g.controls.locked}`), await mem());
const ok = (n, v) => console.log(v ? '  ok  ' : '  BAD ', n);
await page.waitForTimeout(1200); await say('menu');
await page.click('[data-b="long"]'); await page.waitForTimeout(400); ok('board switched', await ev(() => __g.game.spec.id === 'long'));
await page.click('#menu .go'); await page.waitForTimeout(900); await say('playing'); 
const x0 = await ev(() => __g.game.s); await page.keyboard.down('w'); await page.waitForTimeout(1500); await page.keyboard.up('w'); ok('walks with W', await ev((a) => __g.game.s > a + 1, x0));
const yaw0 = await ev(() => __g.day.rig.yaw); await page.mouse.move(700, 360); await page.mouse.move(860, 360, { steps: 6 }); await page.waitForTimeout(200); ok('mouse turns the camera', await ev((a) => Math.abs(__g.day.rig.yaw - a) > 0.05, yaw0));
await page.keyboard.press('v'); await page.waitForTimeout(500); ok('first person', await ev(() => __g.day.rig.first)); await page.screenshot({ path: 'tests/shots/menu-fp.png' }); await page.keyboard.press('v');
// Chrome only frees the mouse on a real Escape, so do what the browser would do.
await ev(() => document.exitPointerLock()); await page.waitForTimeout(500); await say('paused'); await page.screenshot({ path: 'tests/shots/menu-pause.png' });
const t0 = await ev(() => __g.field.time); await page.waitForTimeout(500); ok('time stands still', await ev((a) => __g.field.time === a, t0));
console.log('   settings:', (await ev(() => [...document.querySelectorAll('#pause input, #pause button, #pause select')].map((e) => `${e.id || e.className || e.textContent}`).join(' | '))));
const q = await ev(() => { const e = [...document.querySelectorAll('#pause button')].find((b) => /quality|low|high|fast|sharp/i.test(b.textContent + b.id + b.className)); e?.click(); return e?.outerHTML; }); console.log('   quality:', q);
await page.waitForTimeout(500); await say('quality changed'); await page.screenshot({ path: 'tests/shots/menu-low.png' });
await page.waitForTimeout(900); await page.click('#pause .go'); await page.waitForTimeout(900); await say('resumed'); ok('running again', await ev((a) => __g.field.time > a, t0));
const before = await mem(); for (let i = 0; i < 4; i++) await ev(() => __g.newDay()); await ev(() => __g.go('menu')); await page.waitForTimeout(900); console.log('memory before', before, '| after 4 new days', await mem()); await page.screenshot({ path: 'tests/shots/menu-new.png' });
console.log('errors', errors.length, errors.slice(0, 3).join('\n')); await b.close();
