import type { Scene } from 'three';
import type { Lineup } from '../lineup/npc';
import type { SharedUniforms } from '../world/uniforms';
import { Actor, rideAttitude } from './actor';
import type { Effects } from './effects';

/** Draws the other surfers. Far ones are posed less often, which nobody can see. */
export class Crowd {
  private actors: Actor[]; private owed: number[]; private n = 0;
  constructor(shared: SharedUniforms, scene: Scene, readonly lineup: Lineup) {
    this.actors = lineup.surfers.map((s) => new Actor(shared, scene, s.style, s.board)); this.owed = lineup.surfers.map(() => 0);
  }
  /** Spray belongs to the fixed step, like the player's. */
  spray(fx: Effects, dt: number) { for (const s of this.lineup.surfers) { if (s.ride) fx.ride(s.ride, dt); if (s.pose.name === 'splash' && s.pose.t > 0.36 && s.pose.t < 0.62) fx.fling(s, this.lineup.game, dt); } }
  update(dt: number, camX: number, camZ: number, show = true) {
    this.n++;
    this.lineup.surfers.forEach((s, i) => {
      const a = this.actors[i], d = Math.hypot(s.x - camX, -s.s - camZ), every = d > 110 ? 3 : d > 55 ? 2 : 1; this.owed[i] += dt;
      if (!show || s.under) { a.fig.root.visible = false; a.wake.update(dt, null, false, 0); a.snap(); this.owed[i] = 0; return; }
      if ((this.n + i) % every && a.fig.root.visible) { a.fig.root.position.set(s.x, s.y, -s.s); return; }
      const t = this.owed[i]; this.owed[i] = 0;
      if (s.ride && d < 110) { const r = rideAttitude(s.ride); a.place({ x: s.x, s: s.s, heading: s.heading, y: r.y, pitch: r.pitch, tilt: r.tilt }, { ...s.pose, tiltRoll: r.tilt, tiltPitch: r.pitch }, t, { wet: true }); }
      else a.place(s, s.pose, t, { wet: true });
      a.wake.update(t, d < 110 ? s.ride : null, true, s.pose.lean);
    });
  }
  dispose() { for (const a of this.actors) a.dispose(); }
}
