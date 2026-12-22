// node tests/shot-lab.mjs NAME look out-prefix '[{"n":"back","js":"__g.setPose(...)","p":[0,1.5,3],"t":[0,1,0],"fov":40,"step":0.5}]'
// or pass a path to a JSON file with the same array. Writes tests/shots/<prefix>-<n>.png and prints console errors.
import { readFileSync } from 'node:fs';
import { open } from './browser.mjs';
const [, , name, look = 'night', prefix = name, spec] = process.argv;
const views = JSON.parse(spec.trim().startsWith('[') ? spec : readFileSync(spec, 'utf8'));
const { b, page, errors } = await open(`http://localhost:5173/lab.html?what=${name}&look=${look}&manual`);
for (const v of views) {
  await page.evaluate((v) => { if (v.js) (0, eval)(v.js); __g.step(v.step ?? 0.5); if (v.p) __g.look(v.p, v.t, v.fov ?? 45); __g.draw(); }, v);
  await page.screenshot({ path: `tests/shots/${prefix}-${v.n}.png` });
}
console.log('errors', errors.length, errors.slice(0, 4).join('\n'));
await b.close();
