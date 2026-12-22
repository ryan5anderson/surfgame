import { describe, expect, it } from 'vitest';
import { idleInput } from '../src/game/input';
import { makeSession } from '../src/game/session';
import { Game } from '../src/game/state';
import { SOLIDS } from '../src/world/beach';

const G = new Game(makeSession(1, { faceFt: 2 }), 'fish'); G.field.step = () => {}; // the sea plays no part up here
G.setGround({ heightAt: () => 0.5, solids: SOLIDS });
/** Holds one direction from a starting place and reports where that leads. */
function walk(x: number, s: number, yaw: number, sec: number, stop: (g: Game) => boolean) {
  const g = G; g.v = 0; g.x = x; g.s = s; g.heading = yaw;
  const inp = { ...idleInput(), my: 1, yaw, sprint: true };
  for (let t = 0; t < sec; t += 1 / 60) { g.stamina = 1; g.update(1 / 60, inp); g.drain(); if (stop(g)) return t; }
  return Infinity;
}

describe('walking on the beach', () => {
  it('never gets you stuck on the way to the water, whatever stands in the way', () => {
    const stuck: string[] = [];
    for (let x = -150; x <= 150; x += 3) for (const yaw of [0, 0.5, -0.5]) { // the beach is about 45 m deep here; running takes 11 s straight down
      if (SOLIDS.some((o) => Math.hypot(o.x - x, o.z - 44) < o.r + 0.4)) continue;
      const t = walk(x, -44, yaw, 26, (g) => g.s > -1); if (t === Infinity) stuck.push(`${x}@${yaw}`);
    }
    expect(stuck).toEqual([]);
  });
  it('lets you walk along the beach through everything on it', () => {
    for (const z of [14, 22, 28, 30, 36]) for (const dir of [1, -1]) for (const slant of [0, 0.35]) {
      const y = dir * (Math.PI / 2 - slant);
      expect(walk(-dir * 140, -z, y, 90, (q) => q.x * dir > 100 || q.s > -1), `z ${z} dir ${dir} slant ${slant}: x ${G.x.toFixed(0)} s ${G.s.toFixed(0)}`).toBeLessThan(90);
    }
  });
});
