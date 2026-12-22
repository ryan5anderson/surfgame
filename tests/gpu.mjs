// GPU milliseconds per frame with parts switched off, at 1440p. Each variant is timed several times and the best is kept, to ignore other programs.
import { open } from './browser.mjs';
const { b, page } = await open('http://localhost:5180/?manual&play=1&seed=1&kind=rip&ft=6&' + (process.argv[2] ?? ''), { w: 2560, h: 1440 });
const out = await page.evaluate(async (where) => {
  const g = __g, day = g.day, gl = g.renderer.getContext(), px = new Uint8Array(4); if (where === 'sea') { const G = g.game; G.mode = 'paddle'; G.s = 95; G.x = 0; } g.run(1.5);
  const time = () => { let best = 1e9; for (let k = 0; k < 6; k++) { const t = performance.now(); for (let i = 0; i < 6; i++) g.draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); best = Math.min(best, (performance.now() - t) / 6); } return best; };
  const r = {}; time(); r.all = time(); const off = (n, f, u) => { f(); r['no ' + n] = time(); u(); };
  off('bloom', () => (g.post.bloom.enabled = false), () => (g.post.bloom.enabled = true));
  off('ocean', () => (day.ocean.group.visible = false), () => (day.ocean.group.visible = true));
  off('sheets', () => (day.ocean.group.children[1].visible = false), () => (day.ocean.group.children[1].visible = true));
  off('beach', () => (day.beach.group.visible = false), () => (day.beach.group.visible = true));
  day.beach.group.children.forEach((c, i) => { if (i < 5) off('beach#' + i + c.type + (c.geometry?.attributes.position?.count ?? ''), () => (c.visible = false), () => (c.visible = true)); });
  off('spray', () => (day.spray.points.visible = false), () => (day.spray.points.visible = true));
  off('surfer', () => (day.actor.fig.root.visible = false), () => (day.actor.fig.root.visible = true));
  const c = g.post.target, s = c.samples; off('msaa', () => { c.samples = 0; c.dispose(); }, () => { c.samples = s; c.dispose(); });
  r.again = time(); return r;
}, process.argv[3] ?? 'sand');
console.log(process.argv[3] ?? 'sand', Object.entries(out).map(([k, v]) => `${k} ${v.toFixed(2)}`).join('\n  ')); await b.close();
