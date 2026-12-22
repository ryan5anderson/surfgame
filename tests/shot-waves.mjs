import { open } from './browser.mjs';
const base = process.env.URL ?? 'http://localhost:5173/';
const { b, page, errors } = await open(base + '?manual&' + (process.argv[2] ?? ''));
await page.addStyleTag({ content: '#hud{display:none}' });
const gpu = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); });
console.log(gpu);
// Run until a set wave is part-way through its break at the middle peak.
const info = await page.evaluate(() => { const { field, session } = __g; let n = 0; const px = session.peaks[1].x, i = Math.round(px + 256);
  const hit = () => field.waves.find((w) => w.set && w.b[i] >= 1.6 && w.b[i] < 1.8);
  while (!hit() && n++ < 60 * 400) field.step(1 / 60);
  __g.advance(0.001); const w = hit(); __g.w = w; return { t: field.time, px, s: w?.s[i], H: w?.H0, waves: field.waves.length }; });
console.log(JSON.stringify(info));
await page.evaluate(() => { __g.advance(3.2, __g.session.peaks[1].x, 3.2); });
const shots = await page.evaluate(() => {
  const { field, session, w } = __g, px = session.peaks[1].x; const at = (x) => { const i = Math.round(x + 256); return { s: w.s[i], b: w.b[i], H: w.H[i] }; };
  let L = px, R = px; for (let x = px; x < 150 && at(x).b > 0.5; x++) R = x; for (let x = px; x > -150 && at(x).b > 0.5; x--) L = x;
  return { px, L, R, sL: at(L).s, sR: at(R).s, sP: at(px).s, H: at(R).H };
});
console.log(JSON.stringify(shots));
const { px, sP, H } = shots; const m = shots.R - px <= px - shots.L ? 1 : -1; const R = m > 0 ? shots.R : shots.L, sR = m > 0 ? shots.sR : shots.sL;
const k = Math.max(1, H / 1.9);
const views = {
  beach: [[px, 3.2, 12], [px, 2, -80], 55], tele: [[px, 5, 10], [px, 1, -sP], 22],
  barrel: [[R + m * 9 * k, 1.1 * k, -(sR - 6 * k)], [R - m * 2 * k, 0.9 * k, -sR - 0.3], 50], face: [[R + m * 14 * k, 2.2, -(sR - 16 * k)], [R + m * 2, 0.8, -sR], 45],
  back: [[R + m * 2, 3.5 * k, -(sR + 16)], [R - m * 6, 0.6, -sR + 5], 55], drone: [[R - m * 4, 9, -(sR + 14)], [R - m * 4, 0, -sR + 10], 60], air: [[R + m * 16, 13, -(sR - 22)], [R - m * 8, 0, -sR + 2], 50],
};
for (const [n, v] of Object.entries(views)) { await page.evaluate((v) => { __g.look(...v); __g.draw(); }, v); await page.screenshot({ path: `tests/shots/${process.argv[3] ?? 'w'}-${n}.png` }); }
console.log('errors', errors.length, errors.slice(0, 3).join('\n'));
await b.close();
