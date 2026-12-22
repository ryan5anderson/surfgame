// The camera while riding and coming up from under water: node tests/camera-ride.mjs
import { open } from './browser.mjs';
const { b, page, errors } = await open('http://localhost:5173/?manual&seed=1&kind=rip&ft=4&board=fish&look=day&alone'); let bad = 0;
const ev = (f, a) => page.evaluate(f, a), ok = (n, v, i = '') => { if (!v) bad++; console.log(v ? '  ok ' : 'FAIL ', n, i); }, shot = async (n) => { await ev(() => __g.draw()); await page.waitForTimeout(300); await page.screenshot({ path: `tests/shots/camr-${n}.png` }); };
await ev(() => { window.V = () => { const e = __g.camera.matrixWorld.elements; return { y: Math.atan2(-e[8], e[10]), p: Math.asin(-e[9]) }; }; window.D = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  const g = __g.game, p = __g.day.lineup.spots[0]; __g.go('play'); g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 4; g.heading = 0; g.y = g.field.heightAt(g.x, g.s); __g.setBot({ rides: 9 }); });
console.log('standing', await ev(() => __g.run(200, (g) => g.mode === 'ride' && g.ride.time > 2)));
const auto = await ev(() => { __g.camera.updateMatrixWorld(); return { ...V(), dir: __g.game.ride.dir }; }); ok('a new ride swings to the open face', Math.abs(auto.y * auto.dir - 1) < 0.5, (auto.y * 57.3).toFixed()); await shot('auto');
const r = await ev(() => { __g.controls.dx = -500; __g.run(0.4); __g.camera.updateMatrixWorld(); const a = V(); let worst = 0, n = 0; __g.run(3, (g) => { if (g.mode !== 'ride') return true; __g.camera.updateMatrixWorld(); worst = Math.max(worst, D(V().y, a.y)); n++; }); return { a, worst, n }; });
ok('riding: the view stays where the mouse left it', r.worst < 0.03 && r.n > 60, `${(r.worst * 57.3).toFixed(1)}° over ${(r.n / 60).toFixed(1)} s of riding`); await shot('held');
const u = await ev(() => { __g.setBot(null); const g = __g.game; g.ride = null; g.mode = 'paddle'; g.knock = { from: 'test' }; __g.run(0.1); const m0 = g.mode; __g.setBot({ rides: 9 }); const up = __g.run(40, (g) => g.mode !== 'under'); __g.run(1.6); __g.camera.updateMatrixWorld(); const a = V(); __g.run(3); __g.camera.updateMatrixWorld(); return { m0, up, mode: g.mode, p: a.p, turn: D(V().y, a.y) }; });
ok('up from under water: level, and no turning by itself', u.m0 === 'under' && u.up && Math.abs(u.p) < 0.35 && u.turn < 0.03, JSON.stringify(u)); await shot('surfaced');
console.log(bad ? `${bad} FAILED` : 'all good', '| errors', errors.length, errors[0] ?? ''); await b.close();
