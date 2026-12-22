// Runs a TypeScript file through Vite's own loader: node tests/run.mjs tests/probe.ts
import { createServer } from 'vite';
const s = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, cacheDir: 'node_modules/.vite-run/' + process.pid, appType: 'custom', logLevel: 'error' });
await s.ssrLoadModule('/' + process.argv[2]);
await s.close();
