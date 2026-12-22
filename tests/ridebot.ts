import { makeSession } from '../src/game/session';
import { WaveField, readPeel } from '../src/world/waves';
import { BOARDS, BOARD_IDS, type BoardId } from '../src/surfer/boards';
import { Ride } from '../src/surfer/ride';
import { RideBrain } from '../src/lineup/brain';
import { plainY } from '../src/world/profile';

/** Puts a rider on a set wave at the main peak at the moment this board could catch it. */
export function rideOnce(id: BoardId, ft: number, seed: number, wrongWay = false, flair = 0.6, trace = false, leaveAt = 99) {
  const S = makeSession(seed, { faceFt: ft, kind: 'shoulder' });
  // Force a clean two-way peak unless a one-sided one is wanted.
  S.peaks[1].kNeg = wrongWay ? 0.12 : 1; S.peaks[1].kPos = 1; S.angle = 0;
  S.peaks[2].kNeg = Math.max(0.9, S.peaks[2].kNeg); if (!wrongWay) S.peaks[0].kPos = Math.max(0.9, S.peaks[0].kPos);
  const f = new WaveField(S); f.waves = []; f.upcoming().length = 0; const w = f.spawn(S.H, true, 0, 260), spec = BOARDS[id];
  const dir: 1 | -1 = wrongWay ? -1 : readPeel(w, S.peaks[1].x).pos < 9 ? 1 : -1, x = S.peaks[1].x + dir * 3, i = Math.round(x + 256);
  let xi = 1;
  for (let n = 0; n < 60 * 60; n++) {
    f.step(1 / 60);
    const q = f.slice(w, x); let best = 0;
    for (let k = 0.2; k < 6; k += 0.1) { const m = (plainY(k - 0.1, q) - plainY(k + 0.1, q)) / 0.2; if (m > best) { best = m; xi = k; } }
    if (best > spec.catchSlope || w.b[i] > 0) break;
  }
  const r = new Ride(f, spec, w, x, xi, f.speedAt(w, x), dir * 2.5), brain = new RideBrain(f, r, dir, 0.85, flair);
  r.popUp();
  while (r.time < 60 && (r.status === 'popup' || r.status === 'riding')) {
    const c = brain.step(1 / 60);
    if (r.upTime > leaveAt) { c.steer = -dir; c.pump = c.crouch = false; c.weight = 0; }
    r.step(1 / 60, c); f.step(1 / 60);
    if (trace && Math.round(r.time * 60) % 20 === 0) console.log(r.time.toFixed(1), 'x', r.x.toFixed(0), 'xi', r.xi.toFixed(1), 'v', r.v.toFixed(1), 'hf', r.hf.toFixed(2), 'sl', r.slope.toFixed(2), 'b', r.b.toFixed(2), 'hd', (r.heading * 57.3).toFixed(0), 'H', r.H.toFixed(1), 'sd', r.slide.toFixed(2), r.tricks.join(','));
  }
  return r;
}
