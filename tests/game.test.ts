import { describe, expect, it } from 'vitest';
import { Game } from '../src/game/state';
import { idleInput, type Input } from '../src/game/input';
import { makeSession } from '../src/game/session';
import { FT } from '../src/game/tuning';
import type { BoardId } from '../src/surfer/boards';

const run = (g: Game, sec: number, inp: Partial<Input> | (() => Partial<Input>)) => { for (let t = 0; t < sec; t += 1 / 60) g.update(1 / 60, { ...idleInput(), ...(typeof inp === 'function' ? inp() : inp) }); };
/** Put a surfer in the path of whitewater of a known size and dive `lead` seconds before it lands. lead < 0 = never. */
function meet(board: BoardId, ft: number, lead: number) {
  const g = new Game(makeSession(4, { kind: 'lull', faceFt: ft }), board); g.field.waves = []; g.field.upcoming().forEach((q) => (q.at += 9999));
  const w = g.field.spawn(ft * FT, true, 0, 260); g.mode = 'paddle'; g.x = g.session.peaks[1].x; const i = Math.round(g.x + 256);
  while (w.b[i] < 1.6) g.field.step(1 / 60);
  g.s = w.s[i] - 25; g.enteredWater = true; const s0 = g.s; let dived = false, r = '', t = 0;
  while (t < 14 && !r) { const n = g.nextImpact(); const hit = !dived && lead >= 0 && !!n && n.eta <= lead; if (hit) dived = true; g.update(1 / 60, { ...idleInput(), diveHit: hit }); t += 1 / 60; for (const e of g.drain()) { if (e.t === 'diveResult') r = e.r; if (e.t === 'wipe') r = r || 'wipe'; } }
  const mode = g.mode; run(g, 7, {}); // long enough to be back at the surface
  return { r, lost: s0 - g.s, mode, g };
}
describe('getting under waves', () => {
  it('good timing loses little ground, bad timing gets you hammered', () => {
    const good = meet('short', 5, 0.72), bad = meet('short', 5, -1);
    expect(good.r).toBe('good'); expect(good.lost).toBeLessThan(4); expect(bad.mode).toBe('under'); expect(bad.lost).toBeGreaterThan(good.lost + 5);
  });
  it('the turtle roll costs more ground than a duck dive', () => { const a = meet('short', 4, 0.72), b = meet('long', 4, 1.1); expect(b.r).toBe('good'); expect(b.lost).toBeGreaterThan(a.lost); });
});
describe('ending the session', () => {
  it('only works on the sand, after going in, and not while hurt', () => {
    const g = new Game(makeSession(2, { kind: 'shoulder', faceFt: 3 }), 'fish');
    run(g, 0.1, { finish: true }); expect(g.mode).toBe('beach'); // never went in
    g.enteredWater = true; g.condition = 'dazed'; run(g, 0.1, { finish: true }); expect(g.mode).toBe('rest'); // must recover first
    run(g, 10, {}); expect(g.condition).toBe('ok'); run(g, 0.1, { finish: true }); expect(g.mode).toBe('done');
    const h = new Game(makeSession(2, { kind: 'shoulder', faceFt: 3 }), 'fish'); h.mode = 'paddle'; h.s = 90; h.enteredWater = true; run(h, 0.5, { finish: true }); expect(h.mode).not.toBe('done');
  });
  it('dazed and lungs never clear in the water', () => {
    const g = new Game(makeSession(2, { kind: 'shoulder', faceFt: 2 }), 'fish'); g.mode = 'paddle'; g.s = 180; g.enteredWater = true;
    for (const c of ['dazed', 'lungs'] as const) { g.condition = c; run(g, 60, {}); expect(g.condition).toBe(c); }
    g.condition = 'winded'; run(g, 30, {}); expect(g.condition).toBe('ok');
  }, 20000);
});

/** One beating after another at the same spot, with a short gap to breathe between them. */
function beatings(ft: number, calm: boolean) {
  const g = new Game(makeSession(3, { faceFt: ft }), 'fish'); let n = 0; g.mode = 'paddle'; g.enteredWater = true; g.x = 40; g.s = 70;
  const still = idleInput();
  for (; n < 30 && (g.mode as string) !== 'dead'; n++) {
    g.mode = 'paddle'; g.s = 70; g.wipe('caught', ft * FT, 1);
    for (let t = 0; t < 40 && (g.mode as string) === 'under'; t += 1 / 60) g.update(1 / 60, { ...still, mx: calm ? 0 : 1, space: g.hold?.phase === 'rise', lookY: 1 });
    for (let t = 0; t < 8 && (g.mode as string) !== 'dead' && (g.mode as string) !== 'under'; t += 1 / 60) g.update(1 / 60, still);
  }
  return n;
}
describe('repeated hold-downs', () => {
  it('add up on a heavy day, sooner if you fight them', () => { const bad = beatings(9, false), good = beatings(9, true); expect(bad).toBeLessThan(10); expect(good).toBeGreaterThan(bad); }, 30000);
  it('do not drown a calm surfer on a small day', () => expect(beatings(2.5, true)).toBe(30), 30000);
});
