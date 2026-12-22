import { describe, expect, it } from 'vitest';
import { FT } from '../src/game/tuning';
import { BOARDS, BOARD_IDS, type BoardId } from '../src/surfer/boards';
import { Ride } from '../src/surfer/ride';
import { WaveField } from '../src/world/waves';
import { makeSession } from '../src/game/session';
import { rideOnce } from './ridebot';

/** A wave frozen in a steep, unbroken state, so every board gets exactly the same face. */
function frozen(ft: number, st = 0.92) {
  const S = makeSession(1, { faceFt: ft, kind: 'shoulder' }); S.angle = 0;
  const f = new WaveField(S); f.waves = []; f.upcoming().length = 0;
  const w = f.spawn(S.H, true, 0, 110);
  w.s.fill(110); w.H.fill(ft * FT); w.st.fill(st); w.b.fill(0);
  return { f, w };
}
/** Hold full rail from a fixed speed and report turn radius, slide and what happened. */
function hardTurn(id: BoardId, ft: number, v: number) {
  const { f, w } = frozen(ft), r = new Ride(f, BOARDS[id], w, 0, 1.2, v, 1.9); r.popUp();
  while (r.status === 'popup') { r.step(1 / 60, { steer: 0, weight: 0, pump: false, crouch: false }); r.xi = 1.2; r.v = v; r.heading = 1.9; }
  let slide = 0, rate = 0;
  for (let i = 0; i < 40 && r.status === 'riding'; i++) { const h = r.heading; r.step(1 / 60, { steer: 1, weight: 0, pump: false, crouch: false }); r.v = v; r.xi = 1.2; rate = Math.max(rate, Math.abs(r.heading - h) * 60 > 6 ? 0 : Math.abs(r.heading - h) * 60); slide = Math.max(slide, r.slide); }
  return { radius: v / rate, slide, status: r.status };
}
const col = (f: (id: BoardId) => number) => BOARD_IDS.map(f); // short, fish, fun, long

describe('boards', () => {
  it('paddle faster and catch waves earlier as they get longer', () => {
    const p = col((id) => BOARDS[id].paddle), c = col((id) => BOARDS[id].catchSlope);
    for (let i = 1; i < 4; i++) { expect(p[i]).toBeGreaterThan(p[i - 1]); expect(c[i]).toBeLessThan(c[i - 1]); }
  });
  it('turn wider as they get longer', () => {
    const r = col((id) => hardTurn(id, 5, 5.5).radius);
    expect(r[0]).toBeLessThan(r[2]); expect(r[1]).toBeLessThan(r[2]); expect(r[2]).toBeLessThan(r[3]);
  });
  it('the thruster holds where the twin fin slides, most of all on big waves', () => {
    for (const ft of [5, 9]) expect(hardTurn('fish', ft, 7.5).slide).toBeGreaterThan(hardTurn('short', ft, 7.5).slide + 0.15);
    expect(hardTurn('fish', 9, 8.5).slide).toBeGreaterThan(hardTurn('fish', 5, 6.5).slide);
  });
  it('the fish keeps its speed on flat sections and the shortboard bogs', () => {
    const coast = (id: BoardId) => { const { f, w } = frozen(3, 0.35), r = new Ride(f, BOARDS[id], w, 0, 3, 5.5, 1.75); r.popUp(); for (let i = 0; i < 90; i++) { r.step(1 / 60, { steer: 0, weight: 0, pump: false, crouch: false }); r.xi = 3; } return r.v; };
    expect(coast('fish')).toBeGreaterThan(coast('short') + 0.3); expect(coast('long')).toBeGreaterThan(coast('short'));
  });
  it('pumping pays most on the shortboard and least on the longboard', () => {
    const gain = (id: BoardId) => { const run = (pump: boolean) => { const { f, w } = frozen(5), r = new Ride(f, BOARDS[id], w, 0, 1.3, 5, 1.9); r.popUp(); for (let i = 0; i < 170; i++) { r.step(1 / 60, { steer: 0, weight: 0, pump, crouch: false }); r.xi = 1.3; } return r.v; }; return run(true) - run(false); };
    const g = col(gain); expect(g[0]).toBeGreaterThan(g[2]); expect(g[1]).toBeGreaterThan(g[2]); expect(g[2]).toBeGreaterThan(g[3]);
  });
  it('longboards nose-dive on drops a shortboard makes', () => {
    const drop = (id: BoardId) => { const { f, w } = frozen(8, 1), r = new Ride(f, BOARDS[id], w, 0, 0.8, 6, Math.PI); r.popUp(); let t = 0; while (t < 1.6 && r.status !== 'wipe') { r.step(1 / 60, { steer: 0, weight: 0, pump: false, crouch: false }); r.xi = 1.4; t += 1 / 60; } return r.cause; };
    expect(drop('long')).toBe('pearl'); expect(drop('short')).not.toBe('pearl');
  });
  it('going the wrong way ends in a wipeout, the right way in a real ride', () => {
    for (const id of BOARD_IDS) {
      const bad = rideOnce(id, 5, 1, true), good = rideOnce(id, 5, 1, false);
      expect(bad.status).toBe('wipe'); expect(good.upTime).toBeGreaterThan(bad.upTime + 2); expect(good.score).toBeGreaterThan(bad.score);
    }
  });
  it('any board can kick out over the back when the rider decides to in time', () => {
    for (const ft of [3, 5, 8]) for (const id of BOARD_IDS) expect([id, ft, rideOnce(id, ft, 1, false, 0, false, 2).status]).toEqual([id, ft, 'kickout']);
  });
});
