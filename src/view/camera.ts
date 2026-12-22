import { Euler, Matrix4, Quaternion, Vector3, type PerspectiveCamera } from 'three';
import type { Controls } from '../game/input';
import type { Game } from '../game/state';
import { clamp, damp, lerp } from '../game/rng';
import { wrap } from '../surfer/ride';
import type { Figure } from '../surfer/types';

const v = new Vector3(), f = new Vector3(), up = new Vector3(0, 1, 0), m = new Matrix4(), e = new Euler(), q = new Quaternion();
const angDamp = (a: number, b: number, k: number, dt: number) => a + wrap(b - a) * (1 - Math.exp(-k * dt));

/** Drone view behind and above, first person through the eyes, and a tumbling view underwater. Yaw 0 looks out to sea, + towards +x. */
export class CameraRig {
  first = false;
  /** Direction the player is looking, fed back into the controls. */
  yaw = 0; lookY = 0;
  /** True once the player has moved the mouse: the view then points where they left it until they press R. */
  held = false; private pitch = -0.12;
  private orbit = 0; private tilt = 0; // the head's turn from the body in first person, and nudges while the view settles on a new ride
  private settle = 0; private ease = 0; private nudged = false; private wasRiding = false; private wasFirst = false; private pull = 5;
  private side = 0; focus = 0; shake = 0;
  // Smoothed drone parameters.
  private p = { yaw: 0, pitch: -0.12, dist: 5, lift: 1.25, fov: 52, y: 0, roll: 0 };
  private at = new Vector3(); private water = new Quaternion(); private wasUnder = false; private spinV = new Vector3(); private seen = false;
  submerged = 0; private rideHead = 0; private t = 0;
  constructor(readonly cam: PerspectiveCamera, private ground: (x: number, z: number) => number) {}

  reset(yaw = 0) { this.yaw = yaw; this.follow(); this.side = 0; this.seen = false; this.wasUnder = false; }
  /** Back to following along behind the surfer. */
  follow(heading?: number) { if (heading !== undefined) this.yaw = heading; this.held = this.nudged = false; this.orbit = this.tilt = this.settle = 0; }

  update(dt: number, g: Game, ctl: Pick<Controls, 'dx' | 'dy'>, inp: { lookLeft: boolean; lookRight: boolean; focus: boolean }, fig: Figure) {
    const mx = ctl.dx * 0.0022, my = ctl.dy * 0.0018; ctl.dx = ctl.dy = 0; this.t += dt;
    this.side = damp(this.side, (inp.lookRight ? 1 : 0) - (inp.lookLeft ? 1 : 0), 6, dt);
    this.focus = damp(this.focus, inp.focus && g.mode !== 'under' && g.mode !== 'ride' ? 1 : 0, 4.5, dt);
    this.shake = damp(this.shake, 0, 3.5, dt);
    const under = g.mode === 'under' || g.mode === 'dead';
    if (under) { this.underwater(dt, g, mx, my); } else this.above(dt, g, mx, my, fig);
    this.wasUnder = under;
    if (this.shake > 0.002) { const k = this.shake * 0.05, t = this.t * 31; this.cam.rotateX(k * Math.sin(t)); this.cam.rotateY(k * Math.sin(t * 1.3 + 1)); this.cam.rotateZ(k * 1.4 * Math.sin(t * 0.8 + 2)); }
    const surf = g.field.heightAt(this.cam.position.x, -this.cam.position.z);
    this.submerged = damp(this.submerged, this.cam.position.z < 2 && this.cam.position.y < surf ? 1 : 0, 14, dt);
  }

  /** Mouse movement always turns the view, from wherever it is now, and it stays where it is left. */
  private steer(mx: number, my: number) {
    if (!mx && !my) return;
    if (!this.held && this.settle <= 0) { this.held = true; if (!this.first) { this.yaw = this.p.yaw; this.pitch = this.p.pitch; } }
    if (this.held) { this.yaw = wrap(this.yaw + mx); this.pitch = clamp(this.pitch - my, LOW, HIGH); } else this.nudged = true;
    this.orbit = wrap(this.orbit + mx); this.tilt -= my;
  }

  private above(dt: number, g: Game, mx: number, my: number, fig: Figure) {
    const P = this.p, land = g.mode === 'beach' || g.mode === 'rest' || g.mode === 'done', riding = g.mode === 'ride' && g.ride;
    // Coming up from under water: keep facing the way the swimmer was looking, and let the horizon level out.
    if (this.wasUnder) { this.cam.getWorldDirection(f); this.yaw = P.yaw = Math.atan2(f.x, -f.z); this.pitch = -0.15; this.ease = 1; P.pitch = Math.asin(clamp(f.y, -1, 1)); this.held = true; this.orbit = wrap(this.yaw - g.heading); this.tilt = 0; }
    // Standing up on a wave swings round to the open face once. After that the view is the player's again.
    if (riding && !this.wasRiding) { this.held = this.nudged = false; this.orbit = this.tilt = 0; this.settle = 1.3; }
    this.wasRiding = !!riding;
    if (this.settle > 0) { this.settle -= dt; if (!riding) this.settle = 0; if (this.settle <= 0 && this.nudged) { this.held = true; this.yaw = P.yaw; this.pitch = P.pitch; } }
    if (this.ease > 0) this.ease = my ? 0 : this.ease - dt;
    this.steer(mx, my);

    let yaw: number, pitch: number, dist: number, lift: number, fov: number, roll = 0, rate = 6;
    if (land) { yaw = this.yaw; pitch = -0.1; dist = 5; lift = 1.32; fov = 52; if (g.mode !== 'beach') { pitch = -0.2; dist = 4.2; lift = 0.7; } }
    else if (riding) {
      const r = g.ride!, d = r.dir, along = d * Math.PI / 2;
      // Behind and above, a little towards the beach, so the open face ahead and the curl behind are both in view.
      yaw = d * 1.0 + wrap(r.heading - along) * 0.22; pitch = -0.13; dist = 4.7 + 0.62 * r.H; lift = 0.72; fov = 58 + clamp((r.v - 5) * 1.6, 0, 9); roll = -r.lean * 0.035; rate = r.time < 1.6 ? 2.4 : 3.4;
      if (r.status !== 'riding') { yaw = lerp(Math.PI * Math.sign(wrap(r.heading) || 1), yaw, 0.55); }
      if (r.inTube) { dist = 3.4; pitch = -0.02; lift = 0.8; yaw = d * 1.35; }
    } else { const sit = g.idle > 0.9; yaw = g.heading; pitch = sit ? -0.16 : -0.2; dist = sit ? 5.6 : 5; lift = sit ? 1.05 : 0.75; fov = 52; rate = g.mode === 'dive' ? 3 : 4; }

    if (this.first) {
      // Through the eyes the view turns with the body, plus wherever the player has turned the head. The head never turns itself back.
      this.rideHead = angDamp(this.rideHead, g.heading, 9, dt);
      const body = riding ? this.rideHead + wrap(g.ride!.dir * 1.35 - this.rideHead) * 0.28 * clamp(g.ride!.upTime) : g.heading, rest = riding ? -0.37 : land ? -0.06 : g.idle > 0.9 ? -0.12 : -0.2;
      if (!this.wasFirst) { this.orbit = wrap(this.yaw - body); this.tilt = this.held ? this.pitch - rest : 0; this.wasFirst = true; }
      this.tilt = clamp(this.tilt, LOW - rest, HIGH - rest);
      const base = land ? this.yaw : wrap(body + this.orbit); this.yaw = base; this.pitch = clamp(rest + this.tilt, LOW, HIGH); if (land) { this.held = true; this.orbit = wrap(base - body); }
      fig.root.updateWorldMatrix(true, false); fig.eyes.updateWorldMatrix(true, false); v.setFromMatrixPosition(fig.eyes.matrixWorld);
      this.cam.position.copy(v); if (riding) this.cam.position.addScaledVector(f.set(Math.sin(base), 0, -Math.cos(base)), 0.07);
      e.set(this.pitch, -(base + this.side * 1.35), riding ? -g.ride!.lean * 0.16 : 0, 'YXZ');
      q.setFromEuler(e);
      if (g.mode === 'dive') { fig.eyes.getWorldQuaternion(this.water); q.slerp(this.water.multiply(FLIP), 0.55); } // go under with the head
      this.cam.quaternion.slerp(q, this.seen ? 1 - Math.exp(-22 * dt) : 1);
      const fv = lerp(riding ? 80 : 70, 38, this.focus); this.setFov(fv, dt); this.seen = true;
      this.cam.getWorldDirection(f); this.lookY = f.y;
      P.yaw = base; P.pitch = this.pitch; P.y = g.y; return;
    }
    this.wasFirst = false;

    // Until the mouse is used the view follows along behind; afterwards it only goes where the mouse sends it.
    const rest = pitch; if (this.held) { yaw = this.yaw; pitch = this.pitch; rate = 30; } else { if (!land) yaw = wrap(yaw + this.orbit); pitch = clamp(pitch + this.tilt, LOW, HIGH); this.yaw = yaw; this.pitch = pitch; }
    if (Math.abs(this.side) > 0.01) yaw += this.side * (riding ? 1.1 : 1.25);
    // Focus: the drone climbs and lengthens its lens, so the whole break reads like a map.
    if (this.focus > 0.01) { const k = this.focus; pitch = clamp(lerp(pitch, (land ? -0.17 : -0.4) + (pitch - rest), k), LOW, HIGH); lift = lerp(lift, land ? 13 : 5, k); dist = lerp(dist, land ? 12 : 27, k); fov = lerp(fov, land ? 36 : 52, k); }
    if (!this.seen) { if (this.wasUnder) Object.assign(P, { dist: 2.9, lift: 0.35, y: g.y, roll: 0 }); else Object.assign(P, { yaw, pitch, dist, lift, fov, y: g.y, roll }); this.seen = true; }
    P.yaw = angDamp(P.yaw, yaw, rate, dt); P.pitch = damp(P.pitch, pitch, this.ease > 0 ? 4 : this.held ? 24 : 7, dt); P.dist = damp(P.dist, dist, 3.2, dt); P.lift = damp(P.lift, lift, 3.2, dt); P.roll = damp(P.roll, roll, 4, dt);
    P.y = damp(P.y, g.y, riding ? 7 : land ? 9 : 2.6, dt);
    this.at.set(g.x, P.y + P.lift, -g.s);
    f.set(Math.sin(P.yaw) * Math.cos(P.pitch), Math.sin(P.pitch), -Math.cos(P.yaw) * Math.cos(P.pitch));
    // Looking up puts the lens low behind the surfer. It moves in closer rather than going through the sand or the sea.
    let reach = P.dist; const c = this.cam.position;
    const clear = (d: number) => { c.copy(this.at).addScaledVector(f, -d); return c.y >= this.lowest(g, c); };
    if (f.y > 0 && !clear(reach)) { let lo = NEAR, hi = reach; for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2; if (clear(mid)) lo = mid; else hi = mid; } reach = lo; }
    this.pull = reach < this.pull ? reach : damp(this.pull, reach, 6, dt); if (this.pull > P.dist) this.pull = P.dist;
    c.copy(this.at).addScaledVector(f, -this.pull);
    // Looking steeply up would put the lens inside the surfer, so it stays a body's width behind.
    const gap = 1.9 * clamp(P.pitch / 0.35) - this.pull * Math.cos(P.pitch); if (gap > 0) { c.x -= Math.sin(P.yaw) * gap; c.z += Math.cos(P.yaw) * gap; }
    // Shoulder room: the figure sits slightly off centre so the view ahead stays open.
    if (land) c.addScaledVector(v.set(Math.cos(P.yaw), 0, Math.sin(P.yaw)), 0.35 * (1 - this.focus));
    // A wave passing under the lens lifts it. The view tips down just enough to keep the surfer in the frame, unless the player is looking up.
    const min = this.lowest(g, c); let tip = 0; if (c.y < min) { tip = Math.max(0, Math.atan2(min - c.y, this.pull) - 0.22) * clamp(-P.pitch / 0.1); c.y = min; }
    this.cam.quaternion.setFromEuler(e.set(clamp(P.pitch - tip, LOW, HIGH), -P.yaw, P.roll, 'YXZ'));
    this.setFov(fov, dt);
    this.lookY = f.y;
  }
  /** The lowest the lens may be at this spot: clear of the sand and of the water. */
  private lowest(g: Game, c: Vector3) { const s = -c.z; return Math.max(s < 3 ? this.ground(c.x, c.z) + 0.4 : -99, s > -6 ? this.crestNear(g, c.x, s) + 0.45 : -99); }
  /** Highest water within a short reach, so the lens never dips through a passing wave. */
  private crestNear(g: Game, x: number, s: number) { const h = g.field; return Math.max(h.heightAt(x, s), h.heightAt(x, s + 0.6), h.heightAt(x, s - 0.6)); }
  private setFov(fov: number, dt: number) { const c = this.cam, n = damp(c.fov, fov, 5, dt); if (Math.abs(n - c.fov) > 1e-3) { c.fov = n; c.updateProjectionMatrix(); } }

  /** No horizon to hold on to. The wave turns you; the mouse turns your head; up is wherever the light is. */
  private underwater(dt: number, g: Game, mx: number, my: number) {
    const h = g.hold, W = this.water, cam = this.cam;
    if (!this.wasUnder) { W.copy(cam.quaternion); this.spinV.set((Math.random() - 0.3) * 3, (Math.random() - 0.5) * 3, Math.random() < 0.5 ? -4 : 4); }
    const tumbling = h && h.phase === 'tumble' && g.mode === 'under', T = h ? h.time : 0;
    const k = tumbling ? 1 - 0.55 * (T / h!.tumbleFor) : 0;
    const want = v.set(Math.sin(T * 1.9) * 3.2 + 1.6, Math.sin(T * 1.3 + 2) * 2.2, Math.sin(T * 0.8 + 0.5) * 3 + 1.8).multiplyScalar(k);
    this.spinV.lerp(want, 1 - Math.exp(-(tumbling ? 4 : 2.2) * dt));
    q.setFromEuler(e.set((this.spinV.x) * dt - my, this.spinV.y * dt - mx, this.spinV.z * dt, 'XYZ')); W.multiply(q).normalize();
    if (!tumbling) { // the body slowly rights itself, which helps a little but not in time
      f.set(0, 0, -1).applyQuaternion(W); if (Math.abs(f.y) < 0.95) { m.lookAt(v.set(0, 0, 0), f, up); q.setFromRotationMatrix(m); W.slerp(q, 1 - Math.exp(-0.7 * dt)); }
    }
    f.set(0, 0, -1).applyQuaternion(W); this.lookY = f.y; this.yaw = Math.atan2(f.x, -f.z);
    const back = this.first ? 0 : 2.9, sea = g.field.heightAt(g.x, g.s), c = v.set(g.x, g.y + 0.35, -g.s).addScaledVector(f, -back);
    c.y = Math.min(c.y, sea - 0.22); c.y = Math.max(c.y, Math.min(sea - 0.22, -g.field.bed.depth(c.x, -c.z) + 0.25));
    cam.position.lerp(c, this.wasUnder ? 1 - Math.exp(-10 * dt) : 0.6); cam.quaternion.copy(W);
    if (g.mode === 'dead') { m.lookAt(v.set(0, 0, 0), f.set(0.05, 1, -0.12), up); q.setFromRotationMatrix(m); W.slerp(q, 1 - Math.exp(-0.5 * dt)); }
    this.setFov(this.first ? 74 : 62, dt); this.p.y = g.y; this.seen = false;
  }
}
/** How far up and down the view can go: just short of straight, where left and right stop meaning anything. */
const LOW = -1.48, HIGH = 1.4, NEAR = 1.7;
const FLIP = new Quaternion().setFromAxisAngle(up, Math.PI); // eyes look along +Z, cameras along -Z
