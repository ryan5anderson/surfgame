// Shared Playwright launcher: real Chrome with the real GPU.
import { chromium } from 'playwright';
export async function open(url, { w = 1280, h = 720, headed = false } = {}) {
  const b = await chromium.launch({ channel: 'chrome', headless: !headed, args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
  const page = await b.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /shader|THREE|GL_INVALID/i.test(m.text()))) errors.push(m.text().slice(0, 1500)); });
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e).slice(0, 1500)));
  await page.goto(url.replace('http://localhost:5173', process.env.BASE ?? 'http://localhost:5173')); 
  try { await page.waitForFunction(() => window.__g, null, { timeout: 30000 }); } catch { errors.push('never became ready'); }
  return { b, page, errors };
}
