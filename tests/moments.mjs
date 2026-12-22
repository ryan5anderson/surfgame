// Jumps straight to chosen moments and photographs them: node tests/moments.mjs "look=night&ft=5&kind=rip&seed=1" prefix [names]
import { open } from './browser.mjs';
const [, , q = 'look=night&kind=rip&ft=5&seed=1&board=short', name = 'm', only] = process.argv;
const { b, page, errors } = await open(`http://localhost:5173/?manual&play=1&${q}`);
const ev = (f, a) => page.evaluate(f, a);
const shot = async (n) => { await ev(() => __g.draw()); await page.waitForTimeout(450); await page.screenshot({ path: `tests/shots/${name}-${n}.png` }); };
await ev(() => { window.hold = (o) => { const base = __g.input; __g.controls.read = (yaw, lookY) => ({ mx: 0, my: 0, sprint: false, space: false, spaceHit: false, dive: false, diveHit: false, focus: false, lookLeft: false, lookRight: false, finish: false, yaw, lookY, ...(typeof o === 'function' ? o() : o) }); };
  window.sea = (x, s) => { const g = __g.game; g.mode = 'paddle'; g.enteredWater = true; g.x = x; g.s = s; g.heading = 0; g.v = 0; g.idle = 0; g.stamina = 1; g.breath = 1; g.condition = 'ok'; g.y = g.field.heightAt(x, s); g.ride = g.dive = g.hold = null; __g.day.actor.snap(); __g.day.rig.reset(); };
  window.px = () => __g.session.peaks[1].x; });
const M = {
  focusbeach: async () => { await ev(() => { hold({ focus: true }); __g.run(9); }); },
  focussea: async () => { await ev(() => { sea(px() - 30, 60); __g.game.insight = 1; hold({ focus: true }); __g.run(3); }); },
  duck: async () => { await ev(() => { hold({ my: 1 }); const g = __g.game, p = px(); let n = 0; const W = () => g.field.waves.find((w) => w.b[Math.round(p + 256)] > 1.5 && w.H0 > 1); while (!W() && n++ < 20000) g.field.step(1 / 60); const w = W(); sea(p, w.s[Math.round(p + 256)] - 9); hold(() => ({ my: 1, diveHit: (g.nextImpact()?.eta ?? 9) < 0.72 && g.mode === 'paddle' })); __g.run(8, (g) => g.mode === 'dive' && g.diveT > 0.18); }); },
  duck2: async () => { await ev(() => __g.run(8, (g) => g.diveT > 0.5)); },
  tumble: async () => { await ev(() => { const g = __g.game; if (g.s < 40) sea(px(), 90); hold({}); g.wipe('caught', 2.2, 1); __g.run(1.6); }); },
  rise: async () => { await ev(() => { __g.run(8, (g) => g.hold?.phase === 'rise'); hold({ space: true }); __g.controls.dy = -300; __g.run(0.8); }); },
  float: async () => { await ev(() => { hold({ space: true }); for (let i = 0; i < 300 && __g.game.mode === 'under'; i++) { __g.controls.dy = -8; __g.run(1 / 30); } __g.run(0.7); }); },
  fp: async () => { await ev(() => { sea(px() + 20, 100); hold({ my: 1 }); __g.day.rig.first = true; __g.run(2.2); }); },
  fpride: async () => { await ev(() => { const g = __g.game; sea(px(), 110); __g.setBot({ rides: 1 }); __g.run(300, (g) => g.ride && g.ride.upTime > 1.8); }); },
  thirdride: async () => { await ev(() => { __g.day.rig.first = false; __g.run(1.2); }); },
  end: async () => { await ev(() => { __g.run(60, (g) => g.rides.length > 0); __g.setBot(null); hold({}); const g = __g.game; g.ride = g.hold = null; g.mode = 'beach'; g.s = -6; g.y = 0.3; g.condition = 'ok'; __g.day.rig.reset(Math.PI); __g.run(1); hold({ finish: true }); __g.run(0.1); hold({}); __g.run(2.2); }); },
};
for (const [n, f] of Object.entries(M)) { if (only && !only.split(',').includes(n)) continue; await f(); await shot(n); console.log(n, await ev(() => `${__g.screen} ${__g.game.mode} s=${__g.game.s.toFixed(0)} cam y=${__g.camera.position.y.toFixed(2)} sub=${__g.day.rig.submerged.toFixed(2)}`)); }
console.log('errors', errors.length, errors.slice(0, 4).join('\n')); await b.close();
