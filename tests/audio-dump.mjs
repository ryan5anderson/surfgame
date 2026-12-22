// Writes every drawn sample as a WAV file: node tests/audio-dump.mjs FOLDER
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
export function wav(path, ch, rate) {
  const n = ch[0].length, k = ch.length, b = Buffer.alloc(44 + n * k * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * k * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(k, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * k * 4, 28); b.writeUInt16LE(k * 4, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(n * k * 4, 40);
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) b.writeFloatLE(ch[j][i], 44 + (i * k + j) * 4);
  writeFileSync(path, b);
}
if (process.argv[1].endsWith('audio-dump.mjs')) {
  const out = process.argv[2]; mkdirSync(out, { recursive: true });
  const s = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' }), { RECIPES } = await s.ssrLoadModule('/src/audio/recipes.ts');
  let total = 0; const slow = []; for (const [name, make] of RECIPES) { const t = performance.now(), c = make(), ms = performance.now() - t; total += ms; if (ms > 40) slow.push(`${name} ${ms.toFixed(0)}`); wav(`${out}/${name}.wav`, c.ch, c.rate); }
  console.log(`drawn in ${total.toFixed(0)} ms; over 40 ms: ${slow.join(', ')}`); await s.close();
}
