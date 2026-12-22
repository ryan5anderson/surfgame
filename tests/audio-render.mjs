// Renders scenes from src/lab/audio.ts to WAV: node tests/audio-render.mjs FOLDER '[["name","scene",{options},["only","these","layers"]|null,music]]'
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createServer } from 'vite';
import { open } from './browser.mjs';
import { wav } from './audio-dump.mjs';
export async function renderer() {
  // Its own quiet server: the shared one reloads the page whenever anyone saves a file.
  const srv = await createServer({ server: { port: 5190 + Math.floor(Math.random() * 300), hmr: false, watch: null }, cacheDir: `${tmpdir()}/surf-audio-vite`, logLevel: 'error' }); await srv.listen();
  const { b, page, errors } = await open(`${srv.resolvedUrls.local[0]}lab.html?what=audio`);
  await page.evaluate(() => __g.bank.ready);
  return { b, page, errors, close: async () => { await b.close(); await srv.close(); }, async render(scene, o = {}, only = null, music = 1) { const r = await page.evaluate(([s, o, y, m]) => __g.render(s, o, y, m), [scene, o, only, music]); const ch = r.pcm.map((s) => { const k = Buffer.from(s, 'base64'); return new Float32Array(k.buffer.slice(k.byteOffset, k.byteOffset + k.length)); }); return { ...r, pcm: null, ch }; } };
}
if (process.argv[1].endsWith('audio-render.mjs')) {
  const [, , out, spec] = process.argv; mkdirSync(out, { recursive: true }); const R = await renderer();
  for (const [name, scene, o, only, music] of JSON.parse(spec)) { const r = await R.render(scene, o, only, music); wav(`${out}/${name}.wav`, r.ch, r.rate); console.log(name, `${r.sec}s in ${(r.ms / 1000).toFixed(1)}s, frame ${r.perFrame.toFixed(3)} ms, worst ${r.worst.toFixed(2)} ms`, r.marks.filter((m) => m.e !== 'stroke').map((m) => `${m.t}:${m.e}`).join(' ').slice(0, 400)); }
  console.log('errors', R.errors.length, R.errors.slice(0, 5).join('\n')); await R.close(); process.exit(0);
}
