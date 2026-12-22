import type { Game, GameEvent } from '../game/state';
import { smooth } from '../game/rng';
import type { Ride } from '../surfer/ride';
import type { Spray } from '../world/spray';

/** Water thrown by bodies and boards. */
export class Effects {
  constructor(private spray: Spray) {}
  /** Rooster tails and the wake off a board that is being ridden. */
  ride(r: Ride, dt: number) {
    if (r.status !== 'riding') return;
    const sx = Math.sin(r.heading), sz = -Math.cos(r.heading), c = r.field.speedAt(r.wave, r.x), z = -r.s, tail = 0.75;
    const hard = Math.abs(r.turn) * smooth(3, 8, r.v) + r.slide * 0.8;
    // Turning right throws water off the left rail, and the other way round.
    const side = -Math.sign(r.turn || 1), dx = Math.cos(r.heading) * side, dz = Math.sin(r.heading) * side;
    const x = r.x - sx * tail, zz = z - sz * tail, y = r.y - r.slope * 0.0 + 0.03;
    if (hard > 0.25) this.spray.fan(x, y, zz, dx, dz, r.v * sx, c * 0.8, Math.min(1.6, hard * 1.25), dt);
    if (r.v > 3.5) this.spray.fan(x, y, zz, -sx * 0.5 + (Math.random() - 0.5), -sz * 0.5 + (Math.random() - 0.5) * 0.4, r.v * sx * 0.5, c * 0.9, 0.16 + 0.028 * (r.v - 3.5), dt);
  }
  event(e: GameEvent, g: Game) {
    const { spray: S } = this, x = g.x, z = g.z, y = g.field.heightAt(g.x, g.s), sx = Math.sin(g.heading), sz = -Math.cos(g.heading);
    switch (e.t) {
      case 'stroke': { const side = Math.floor(g.strokes * 2) % 2 ? 1 : -1; S.burst(x + sx * 0.5 + Math.cos(g.heading) * 0.42 * side, y, z + sz * 0.5 + Math.sin(g.heading) * 0.42 * side, -sx * 0.6, -sz * 0.6, e.hard ? 0.75 : 0.35, e.hard ? 16 : 7); break; }
      case 'mount': S.burst(x, y, z, 0, 0, 0.9, 40); break;
      case 'dive': S.burst(x + sx * 0.7, y, z + sz * 0.7, 0, 0, 0.9, 36); break;
      case 'diveResult': if (e.r !== 'good') S.burst(x, y + 0.3, z, 0, 2, 2 + e.H, 160); break;
      case 'hit': S.burst(x, y + 0.2, z, 0, 2, 1 + e.H, 70 + 60 * e.H); break;
      case 'wipe': S.burst(x, y + 0.2, z, sx * 1.5, 1.5, 1.6 + e.H, 220); break;
      case 'splash': S.burst(x, y, z, 0, 0, 1.2, 70); break;
      case 'step': if (e.wet) S.burst(e.x, y, e.z, sx * 0.5, sz * 0.5, 0.4, 10); break;
    }
  }
}
