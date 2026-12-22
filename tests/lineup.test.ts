import { describe, expect, it } from 'vitest';
import { makeSession } from '../src/game/session';
import { Game } from '../src/game/state';
import { Lineup } from '../src/lineup/npc';
import { LINES, PEOPLE } from '../src/lineup/npc-people';
import { RULES, Standing } from '../src/lineup/npc-standing';
import { Trial } from './lineup-bot';

const still = { places: 0, near: true, leaving: false, waiting: true }, tooFar = { places: 5, near: true, leaving: false, waiting: true };
/** Lets the hottest head act on the rules by themselves, without a sea. */
function argue(S: Standing, seconds: number, p: Parameters<Standing['update']>[1]) {
  const did: { step: string; at: number }[] = [];
  for (let t = 0; t < seconds; t += 0.1) { S.update(0.1, p); const n = S.next(0); if (n) { S.did(n); did.push({ step: n, at: t }); } }
  return did;
}

describe('what the lineup thinks of you', () => {
  it('goes stare, comment, shout, splash, hit, with time to react in between', () => {
    const did = argue(new Standing([1, 0.2]), 60, tooFar).slice(0, 5);
    expect(did.map((d) => d.step)).toEqual(['stare', 'comment', 'shout', 'splash', 'hit']);
    for (let i = 2; i < 5; i++) expect(did[i].at - did[i - 1].at).toBeGreaterThanOrEqual(RULES.gap - 0.11);
  });
  it('is slower when you are only a little too far up', () => {
    const first = (places: number) => argue(new Standing([1]), 200, { ...tooFar, places }).find((d) => d.step === 'hit')!.at;
    expect(first(2)).toBeGreaterThan(first(6) * 1.4);
  });
  it('ignores someone passing through, and a place or so too far up', () => {
    expect(argue(new Standing([1]), 3.5, tooFar)).toEqual([]);
    expect(argue(new Standing([1]), 300, { ...tooFar, places: 1.2 })).toEqual([]);
  });
  it('forgives one honest mistake but not a habit', () => {
    const once = new Standing([1, 0.3]); once.offend('drop', 0); expect(once.tension).toBeLessThan(RULES.steps[2]); argue(once, 60, still); expect(once.tension).toBe(0);
    const habit = new Standing([1, 0.3]); const did: string[] = [];
    for (let k = 0; k < 4; k++) { habit.offend('drop', 0); did.push(...argue(habit, 12, still).map((d) => d.step)); }
    expect(did).toContain('hit'); expect(did.indexOf('hit')).toBeGreaterThanOrEqual(3);
  });
  it('never hits without two warnings, whatever happens', () => {
    const S = new Standing([1]); S.offend('drop', 0); S.offend('drop', 0); S.offend('drop', 0); S.offend('snake', 0);
    const did = argue(S, 40, still).map((d) => d.step), hit = did.indexOf('hit');
    if (hit >= 0) expect(did.slice(0, hit).filter((d) => d !== 'stare').length).toBeGreaterThanOrEqual(2);
  });
  it('fades when you back off, and drops a good part of the way after a hit', () => {
    const S = new Standing([1]); argue(S, 14, tooFar); const high = S.tension; expect(high).toBeGreaterThan(0.5);
    argue(S, 8, { ...still, leaving: true }); expect(S.tension).toBeLessThan(high - 0.15); argue(S, 40, still); expect(S.tension).toBe(0);
    const H = new Standing([1]); argue(H, 60, tooFar); H.did('hit'); expect(H.tension).toBeLessThan(0.5);
  });
  it('gives respect for waiting and for riding your own waves', () => {
    const S = new Standing([1]); for (let i = 0; i < 4; i++) S.letGo(); for (let i = 0; i < 3; i++) S.rode('turn'); expect(S.respect).toBeGreaterThan(0.9);
    S.offend('snake', 0); expect(S.respect).toBeLessThan(0.9);
  });
});

describe('the people', () => {
  it('are eight different ones, and none of them wears orange', () => {
    expect(new Set(PEOPLE.map((p) => p.name)).size).toBe(8); expect(new Set(PEOPLE.map((p) => p.style.top)).size).toBe(8); expect(new Set(PEOPLE.map((p) => p.board)).size).toBe(4);
    for (const p of PEOPLE) for (const c of [p.style.top, p.style.topTrim, p.style.shorts, p.style.hat ?? 0]) {
      const r = c >> 16, g = (c >> 8) & 255, b = c & 255; expect(r > 180 && g < r * 0.85 && b < g * 0.8, `${p.name} ${c.toString(16)}`).toBe(false);
    }
  });
  it('speak in short lines', () => {
    const all = JSON.stringify([LINES, PEOPLE.map((p) => p.chat)]).match(/"[^"]*[.!?][^"]*"/g)!; expect(all.length).toBeGreaterThan(90);
    for (const l of all) expect(l.length, l).toBeLessThan(66);
  });
  it('turn up in crowds of 5 to 8', () => {
    const seen = new Set<number>();
    for (let seed = 1; seed <= 14; seed++) { const L = new Lineup(new Game(makeSession(seed), 'short')); seen.add(L.surfers.length); expect(L.surfers.some((s) => s.name === 'Dane')).toBe(true); expect(L.playerRank).toBe(L.surfers.length); }
    expect(Math.min(...seen)).toBeGreaterThanOrEqual(5); expect(Math.max(...seen)).toBeLessThanOrEqual(8); expect(seen.size).toBeGreaterThan(1);
  }, 60000);
});

describe('sitting at the peak as a newcomer', () => {
  for (const [seed, kind, ft] of [[1, 'shoulder', 4], [2, 'lull', 2.5], [3, 'heavy', 8]] as const) it(`gets you warned, then hit: ${kind} ${ft} ft`, () => {
    const T = new Trial(seed, 'pushy', { kind, ft }).run(100, (t) => t.knocks.length > 0);
    expect(T.knocks.length).toBe(1); expect(T.knocks[0].warnings).toBeGreaterThanOrEqual(2); expect(T.t).toBeGreaterThan(15);
    const said = T.said.filter((e) => e.at > 5).map((e) => e.text); expect(new Set(said).size).toBe(said.length); expect(said.length).toBeGreaterThanOrEqual(3);
    T.run(0.5); expect(T.g.mode).toBe('under'); expect(T.L.tension).toBeLessThan(0.6);
  }, 60000);
  it('is forgiven if you leave at the first word', () => {
    for (const [seed, ft] of [[2, 4], [5, 6]] as const) {
      const T = new Trial(seed, 'sorry', { kind: 'shoulder', ft }).run(75); expect(T.knocks).toEqual([]);
      expect(T.peakTension).toBeGreaterThan(0.25); expect(T.peakTension).toBeLessThan(0.7); expect(T.L.tension).toBeLessThan(0.05);
    }
  }, 60000);
  it('goes unnoticed if you never leave the back', () => {
    const T = new Trial(4, 'patient', { kind: 'lull', ft: 5 }).run(45); expect(T.peakTension).toBe(0); expect(T.said.length).toBeGreaterThan(0);
  }, 60000);
});

it('costs well under a millisecond per step', () => {
  const g = new Trial(2, 'pushy', { kind: 'rip', ft: 7, count: 8 }); g.run(5); let cost = 0; const n = 3600;
  for (let i = 0; i < n; i++) { g.step(); } // the sea keeps moving between measurements
  for (let i = 0; i < n; i++) { g.g.field.step(1 / 60); const t = performance.now(); g.L.update(1 / 60); cost += performance.now() - t; g.g.drain(); }
  expect(cost / n).toBeLessThan(0.3);
}, 60000);
