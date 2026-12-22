import { describe, expect, it } from 'vitest';
import { judgeDive } from '../src/game/state';
import { DIVE, FT, HOLD } from '../src/game/tuning';
import { BOARDS, BOARD_IDS } from '../src/surfer/boards';
import { HoldDown } from '../src/surfer/holddown';

/** Total seconds of good timing for a board against a wave. */
const window = (id: (typeof BOARD_IDS)[number], ft: number, stamina = 1) => {
  let n = 0; for (let t = 0; t < 4; t += 0.005) if (judgeDive(BOARDS[id], t, ft * FT, stamina).r === 'good') n++; return n * 0.005;
};
describe('duck dive and turtle roll', () => {
  it('small boards are easier to duck dive than big ones', () => {
    for (const ft of [2, 5, 9]) { expect(window('short', ft)).toBeGreaterThan(window('fish', ft)); expect(window('fish', ft)).toBeGreaterThan(window('fun', ft)); }
    expect(BOARDS.long.dive).toBe('roll');
    expect(BOARDS.long.push).toBeGreaterThan(BOARDS.fun.push); expect(BOARDS.fun.push).toBeGreaterThan(BOARDS.short.push);
  });
  it('gets tighter on bigger waves and when tired', () => {
    for (const id of BOARD_IDS) { expect(window(id, 9)).toBeLessThan(window(id, 3)); expect(window(id, 5, 0.1)).toBeLessThan(window(id, 5, 1)); expect(window(id, 9, 0)).toBeGreaterThan(0.08); }
  });
  it('explains what went wrong', () => {
    expect(judgeDive(BOARDS.short, DIVE.duckBest, 1.5, 1)).toEqual({ r: 'good', why: 'timed' });
    expect(judgeDive(BOARDS.short, 1.45, 1.5, 1)).toEqual({ r: 'bad', why: 'early' });
    expect(judgeDive(BOARDS.short, 0.02, 1.5, 1)).toEqual({ r: 'bad', why: 'missed' });
  });
});

/** Plays out a hold-down. calm: hands off while tumbling. aim: how well the swimmer points at the surface. */
function drown(ft: number, o: { calm?: boolean; aim?: number; breath?: number; lungs?: boolean; stamina?: number; sev?: number } = {}) {
  const h = new HoldDown(ft * FT, o.sev ?? 1, o.breath ?? 1, !!o.lungs, o.stamina ?? 1, false);
  for (let t = 0; t < 120 && h.phase !== 'up' && h.phase !== 'drowned'; t += 1 / 60) h.step(1 / 60, !(o.calm ?? true), 1, o.aim ?? 0.9);
  return h;
}
describe('hold-downs', () => {
  it('staying calm always leaves more breath', () => {
    for (const ft of [2, 4, 6, 8, 10]) expect(drown(ft).breath).toBeGreaterThan(drown(ft, { calm: false }).breath - 1e-9);
    expect(drown(5).breath).toBeGreaterThan(drown(5, { calm: false }).breath + 0.15);
  });
  it('last longer on bigger waves', () => { expect(drown(9).time).toBeGreaterThan(drown(5).time + 1.5); expect(drown(5).time).toBeGreaterThan(drown(2.5).time + 1); });
  it('a first hold-down on a small day is always survivable, even played badly', () => {
    for (const ft of [2, 3, 4]) for (const aim of [-0.2, 0.3, 1]) expect(drown(ft, { calm: false, aim, breath: 0.8 }).result()).not.toBe('dead');
  });
  it('step up from winded to dazed to water in the lungs to death', () => {
    expect(['ok', 'winded']).toContain(drown(3).result());
    expect(drown(9).result()).toBe('dazed');
    expect(drown(10, { calm: false }).result()).toBe('lungs');
    expect(drown(9, { calm: false, breath: 0.5, lungs: true }).result()).toBe('dead');
  });
  it('two waves in a row on a heavy day can kill you', () => {
    const first = drown(10, { calm: false }); expect(first.tookWater).toBe(true);
    expect(drown(10, { calm: false, lungs: true, breath: Math.min(0.5, first.breath + 0.4) }).result()).toBe('dead');
  });
  it('swimming the wrong way costs you', () => { expect(drown(6, { aim: -0.15 }).time).toBeGreaterThan(drown(6, { aim: 1 }).time + 2); });
  it('takes seconds on the sand to recover', () => expect(HOLD.restTime).toBeGreaterThan(5));
});
