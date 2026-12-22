import { expect } from 'vitest';
import type { DayKind } from '../src/game/session';
import { Trial, type Manner } from './lineup-bot';

/** Runs a session and checks that nobody gets lost, stuck or stranded, and that waves are ridden. */
export function watchOthers(seed: number, kind: DayKind, ft: number, seconds: number, manner: Manner = 'absent') {
  const T = new Trial(seed, manner, { kind, ft }), L = T.L, name = `${seed} ${kind} ${ft} ft`;
  const back = new Map<number, number>(), returned = new Map<number, number>(), left = new Set<number>(), seen = new Set<number>(); let sets = 0;
  const p0 = L.spots[0], i0 = Math.round(p0.x + 256);
  while (T.t < seconds && T.g.mode !== 'dead') {
    T.step();
    for (const c of L.surfers) {
      const at = `${name}: ${c.name} at ${T.t.toFixed(0)}s x ${c.x.toFixed(0)} s ${c.s.toFixed(0)} ${c.plan}`;
      if (!(c.s > 14 && c.s < L.map.peakS + 45 && Math.abs(c.x - L.map.peakX) < 190)) throw new Error(`out of bounds: ${at}`);
      if (!Number.isFinite(c.y + c.heading + c.pitch + c.tilt + c.pose.t + c.pose.look + c.pose.lean)) throw new Error(`broken numbers: ${at}`);
      if (c.plan === 'back') { left.add(c.id); back.set(c.id, (back.get(c.id) ?? 0) + 1 / 60); if (back.get(c.id)! > 260) throw new Error(`stuck: ${at}`); }
      else { if (back.get(c.id) && c.plan === 'wait') returned.set(c.id, (returned.get(c.id) ?? 0) + 1); back.set(c.id, 0); }
    }
    for (const w of T.g.field.waves) if (w.set && !seen.has(w.id) && w.s[i0] < p0.s - 2) { seen.add(w.id); sets++; }
  }
  const rides = L.surfers.reduce((n, c) => n + c.body.rides, 0);
  expect(rides, `${name}: ${rides} rides in ${sets} set waves`).toBeGreaterThanOrEqual(manner === 'absent' ? sets * 0.5 : sets * 0.25);
  // Everyone who left early enough to make it has been back in the queue.
  let total = 0; for (const n of returned.values()) total += n; expect(total, `${name}: returned`).toBeGreaterThanOrEqual(Math.min(3, rides - 2));
  expect(L.surfers.filter((c) => c.body.rides > 0).length, `${name}: how many got a wave`).toBeGreaterThanOrEqual(Math.min(L.surfers.length - 2, 5) - (sets < 9 ? 2 : 0));
  return T;
}
/** A player who waits their turn reaches the peak within a few set waves, unharmed, and gets waves of their own. */
export function beatsTheQueue(seed: number, kind: DayKind, ft: number, seconds: number) {
  const T = new Trial(seed, 'patient', { kind, ft }), L = T.L, p0 = L.spots[0], i0 = Math.round(p0.x + 256), seen = new Set<number>(), name = `${seed} ${kind} ${ft} ft`;
  const start = L.playerRank; let waves = -1; expect(start).toBe(L.surfers.length);
  while (T.t < seconds && T.g.mode !== 'dead') { T.step(); for (const w of T.g.field.waves) if (w.set && w.s[i0] < p0.s - 2) seen.add(w.id); if (waves < 0 && ((L.playerRank === 0 && T.g.mode === 'paddle') || T.ownTurns > 0)) waves = seen.size; } // at the front, or waved into one before that
  expect(waves, `${name}: set waves before the peak`).toBeGreaterThan(0); expect(waves, `${name}: set waves before the peak`).toBeLessThanOrEqual(6);
  expect(T.knocks, name).toEqual([]); expect(T.ownTurns, name).toBeGreaterThan(0); expect(T.g.rides.length, name).toBeGreaterThan(0); expect(L.standing.respect, name).toBeGreaterThan(0.35);
  return T;
}
