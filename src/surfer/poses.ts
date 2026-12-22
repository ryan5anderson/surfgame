import { Matrix4, Quaternion, Vector3, type Object3D } from 'three';
import type { BoardId } from './boards';
import type { PoseInput, PoseName } from './types';

/*
 * How it works: every pose writes a `Rig`: where the hips, chest and head are, and where the hands and feet should go.
 * A two-bone solver then builds the skeleton, so planted hands and feet stay planted whatever the body does.
 * Changing pose never cuts: the difference between the old and new rig is kept, together with its speed, and dies away.
 *
 * Everything here is written for a regular-foot rider of standard size (index 0 = left, +X) and mirrored for goofy.
 */

const v3 = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
type N3 = [number, number, number];
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ss = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const { sin, cos, PI, abs, exp, max, min, sqrt } = Math, TAU = PI * 2;
const frac = (x: number) => x - Math.floor(x);
/** 0 > 1 > 0 bump between a and b. */
const bump = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return sin(t * PI) ** 2; };

// ---------------------------------------------------------------- skeleton

/** Joint positions in bind space, left side. */
export const RIG = {
  pelvis: [0, 0.93, 0] as N3, spine: [0, 1.05, -0.012] as N3, chest: [0, 1.2, -0.018] as N3, neck: [0, 1.465, -0.024] as N3, head: [0, 1.545, -0.008] as N3,
  shoulder: [0.194, 1.39, -0.018] as N3, upper: 0.285, fore: 0.262, wrist: [0, 0, 0] as N3, elbow: [0, 0, 0] as N3,
  hip: [0.1, 0.885, 0] as N3, knee: [0.114, 0.485, 0.006] as N3, ankle: [0.12, 0.085, 0] as N3, eye: [0, 1.682, 0.1] as N3,
};
{ const q = Math.SQRT1_2, s = RIG.shoulder, a = RIG.upper, b = a + RIG.fore; RIG.elbow = [s[0] + a * q, s[1] - a * q, s[2]]; RIG.wrist = [s[0] + b * q, s[1] - b * q, s[2]]; }

export const SIDE_BONES = 15, BONE_COUNT = 5 + SIDE_BONES * 2;
/** Bone numbers. Side bones are offsets to add to L or R. The "half" bones carry half a joint's bend so skin never pinches. */
export const B = { pelvis: 0, spine: 1, chest: 2, neck: 3, head: 4, L: 5, R: 5 + SIDE_BONES, delt: 0, uarm: 1, elb: 2, farm: 3, ftw: 4, hand: 5, fin1: 6, fin2: 7, thumb: 8, hipH: 9, thigh: 10, kneeH: 11, shin: 12, foot: 13, toe: 14 };

const DIR = v3(Math.SQRT1_2, -Math.SQRT1_2, 0), BACK = v3(Math.SQRT1_2, Math.SQRT1_2, 0);
const along = (u: number, n: number, w: number) => v3(...RIG.wrist).addScaledVector(DIR, u).addScaledVector(BACK, n).add(v3(0, 0, w));
const bindLeft: Vector3[] = [v3(...RIG.shoulder), v3(...RIG.shoulder), v3(...RIG.elbow), v3(...RIG.elbow), v3(...RIG.wrist).addScaledVector(DIR, -0.06), v3(...RIG.wrist), along(0.085, -0.002, 0), along(0.126, -0.002, 0), along(0.028, -0.006, 0.03), v3(...RIG.hip), v3(...RIG.hip), v3(...RIG.knee), v3(...RIG.knee), v3(...RIG.ankle), v3(RIG.ankle[0], 0.026, 0.112)];
const mx = (v: Vector3) => v3(-v.x, v.y, v.z);
const BIND: Vector3[] = [v3(...RIG.pelvis), v3(...RIG.spine), v3(...RIG.chest), v3(...RIG.neck), v3(...RIG.head), ...bindLeft, ...bindLeft.map(mx)];

export interface BoardShape { id: BoardId; len: number; half: Float32Array; deck: Float32Array; under: Float32Array; rail: Float32Array }

// ---------------------------------------------------------------- small maths

/** Yaw (+ = to the left), then pitch (+ = bow forward), then roll (+ = tip to the right). */
const Q = (yaw: number, pitch = 0, roll = 0) => {
  const q = new Quaternion(), a = sin(yaw / 2), b = cos(yaw / 2), c = sin(pitch / 2), d = cos(pitch / 2), e = sin(roll / 2), f = cos(roll / 2);
  return q.set(b * c * f + a * d * e, a * d * f - b * c * e, b * d * e - a * c * f, b * d * f + a * c * e);
};
const mA = new Matrix4(), t1 = v3(), t2 = v3(), t3 = v3(), qA = new Quaternion(), qB = new Quaternion();
/** Rotation whose x axis is `dir` and whose y axis leans towards `up`. */
const frame = (dir: Vector3, up: Vector3, out = new Quaternion()) => {
  t1.copy(dir).normalize(); t3.crossVectors(t1, up); if (t3.lengthSq() < 1e-9) t3.set(t1.z, t1.x, t1.y).cross(t1); t3.normalize(); t2.crossVectors(t3, t1);
  return out.setFromRotationMatrix(mA.makeBasis(t1, t2, t3));
};
const pose = (p: Vector3, q: Quaternion, local: Vector3) => local.clone().applyQuaternion(q).add(p);
const half = (a: Quaternion, b: Quaternion, k: number, out: Quaternion) => out.copy(a).slerp(b, k);

const HAND_BIND = [frame(DIR, BACK).invert(), frame(mx(DIR), mx(BACK)).invert()];
/** Hand rotation from where the fingers point and where the back of the hand faces. */
const grip = (side: number, fingers: Vector3, back: Vector3) => frame(fingers, back).multiply(HAND_BIND[side]);

/** Closed smooth curve through keys [time 0..1, x, y, z]. */
function loop(keys: number[][], t: number, o = 1): Vector3 {
  const n = keys.length; t = frac(t); let i = n - 1; for (let k = 0; k < n; k++) if (t >= keys[k][0]) i = k;
  const a = keys[i], b = keys[(i + 1) % n], z = keys[(i + n - 1) % n], c = keys[(i + 2) % n], w = (u: number, v: number) => { const d = frac(u - v); return d || 1; };
  const h = w(b[0], a[0]), s = frac(t - a[0]) / h, h0 = w(a[0], z[0]), h1 = w(c[0], b[0]), s2 = s * s, s3 = s2 * s;
  const f = (k: number) => { const m0 = ((b[k] - z[k]) / (h + h0)) * h, m1 = ((c[k] - a[k]) / (h + h1)) * h; return (2 * s3 - 3 * s2 + 1) * a[k] + (s3 - 2 * s2 + s) * m0 + (3 * s2 - 2 * s3) * b[k] + (s3 - s2) * m1; };
  return v3(f(o), f(o + 1), f(o + 2));
}
/** Open smooth curve of one number through [time, value]. */
function track(t: number, keys: [number, number][]): number {
  const n = keys.length; if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], h = b[0] - a[0], s = (t - a[0]) / h;
  const slope = (k: number) => { if (k <= 0 || k >= n - 1) return 0; const l = (keys[k][1] - keys[k - 1][1]) / (keys[k][0] - keys[k - 1][0]), r = (keys[k + 1][1] - keys[k][1]) / (keys[k + 1][0] - keys[k][0]); return l * r <= 0 ? 0 : (2 * l * r) / (l + r); };
  const s2 = s * s, s3 = s2 * s; return (2 * s3 - 3 * s2 + 1) * a[1] + (s3 - 2 * s2 + s) * slope(i) * h + (3 * s2 - 2 * s3) * b[1] + (s3 - s2) * slope(i + 1) * h;
}
const wob = (t: number, k: number) => sin(t * 1.0 + k * 1.7) * 0.5 + sin(t * 1.618 + k * 4.1) * 0.3 + sin(t * 2.73 + k * 2.3) * 0.2;

// ---------------------------------------------------------------- the rig a pose fills in

const NK = 14;
class Rig {
  pel = v3(0, 0.93, 0); board = v3(); hand = [v3(), v3()]; elb = [v3(), v3()]; foot = [v3(), v3()]; knee = [v3(), v3()]; shrug = [v3(), v3()];
  pelQ = new Quaternion(); chQ = new Quaternion(); headQ = new Quaternion(); boardQ = new Quaternion(); handQ = [new Quaternion(), new Quaternion()]; footQ = [new Quaternion(), new Quaternion()];
  /** curl L R, thumb L R, toe bend L R, foot planted L R, hand planted L R, leash, cloth flutter, eyes tipped down, eyes drawn back */
  k = new Float64Array(NK);
  readonly vs = [this.pel, this.board, ...this.hand, ...this.foot, ...this.elb, ...this.knee, ...this.shrug];
  readonly qs = [this.pelQ, this.chQ, this.headQ, this.boardQ, ...this.handQ, ...this.footQ];
  copy(r: Rig) { this.vs.forEach((v, i) => v.copy(r.vs[i])); this.qs.forEach((q, i) => q.copy(r.qs[i])); this.k.set(r.k); return this; }
  /** Moves the whole figure (and the board unless told not to) into another frame. */
  move(p: Vector3, q: Quaternion, withBoard = true) {
    for (const v of [this.pel, ...this.hand, ...this.foot]) v.applyQuaternion(q).add(p); for (const v of [...this.elb, ...this.knee]) v.applyQuaternion(q);
    for (const r of [this.pelQ, this.chQ, this.headQ, ...this.handQ, ...this.footQ]) r.premultiply(q);
    if (withBoard) { this.board.applyQuaternion(q).add(p); this.boardQ.premultiply(q); }
    return this;
  }
  mix(a: Rig, b: Rig, t: number) {
    this.vs.forEach((v, i) => v.lerpVectors(a.vs[i], b.vs[i], t)); this.qs.forEach((q, i) => q.slerpQuaternions(a.qs[i], b.qs[i], t)); for (let i = 0; i < NK; i++) this.k[i] = mix(a.k[i], b.k[i], t); return this;
  }
  mirror() {
    const f = (v: Vector3) => void (v.x = -v.x), g = (q: Quaternion) => void q.set(q.x, -q.y, -q.z, q.w); this.vs.forEach(f); this.qs.forEach(g);
    for (const p of [this.hand, this.foot, this.elb, this.knee, this.shrug]) { t1.copy(p[0]); p[0].copy(p[1]); p[1].copy(t1); } for (const p of [this.handQ, this.footQ]) { qA.copy(p[0]); p[0].copy(p[1]); p[1].copy(qA); }
    for (let i = 0; i < 10; i += 2) { const s = this.k[i]; this.k[i] = this.k[i + 1]; this.k[i + 1] = s; }
    return this;
  }
}
const CURL = 0, THUMB = 2, TOE = 4, PLANT = 6, HOLD = 8, LEASH = 10, FLAP = 11, GAZE = 12, DRAW = 13;
/** First person: how far the eyes tip down (rad) and sit back (m) from the face, so your own arms stay in the frame. */
const VIEW: Partial<Record<PoseName, [number, number]>> = { stand: [0.1, 0.05], walk: [0.12, 0.05], run: [0.12, 0.05], wade: [0.2, 0.08], sit: [0.22, 0.1], paddle: [0.34, 0.27], sprint: [0.28, 0.27], duck: [0.0, 0.12], popup: [0.24, 0.12], ride: [0.3, 0.13], tube: [0.12, 0.12], nose: [0.32, 0.1], shout: [0.1, 0.1], splash: [0.2, 0.1], shove: [0.24, 0.14], punch: [0.22, 0.14] };
const LAND = new Set<PoseName>(['stand', 'walk', 'run', 'collapse']);
const ONE_SHOT = new Set<PoseName>(['duck', 'roll', 'popup', 'fall', 'collapse', 'shout', 'splash', 'shove', 'punch', 'hit']);
/** How fast the old pose lets go. Higher is snappier; 14 is about a third of a second. */
const RATE: Partial<Record<PoseName, number>> = { run: 13, fall: 20, hit: 22, punch: 20, shove: 18, splash: 16, duck: 17, popup: 20, tumble: 9, swim: 9, float: 9, collapse: 9, sit: 11, wade: 9, stand: 11, paddle: 12, tube: 13 };
/**
 * Where the feet are in the wade pose, relative to the deck, for a figure of standard size: x is measured out from the rail.
 * Give the pose an optional `depth` (metres from the deck down to the sand) and the feet go there instead, bending over the board in the shallows.
 */
export const WADE = { fromRail: 0.3, y: -0.98 };

interface Smooth { lean: number; turn: number; turnHead: number; turnHips: number; crouch: number; weight: number; look: number; effort: number; leanV: number; crouchV: number; tr: number; tp: number }

export class Poser {
  readonly bind = BIND; readonly pos = BIND.map((v) => v.clone()); readonly rot = BIND.map(() => new Quaternion());
  readonly boardPos = v3(); readonly boardRot = new Quaternion(); readonly eyePos = v3(); readonly eyeRot = new Quaternion(); readonly ankleAt = v3(); readonly tailAt = v3();
  flap = 0; leash = 0; time = 0;
  private shape!: BoardShape; private len = 1.8; private hw = 0.24; private th = 0.06;
  private name: PoseName | null = null; private lastT = 0; private rate = 14; private since = 9;
  private raw = new Rig(); private out = new Rig(); private prev = new Rig(); private a = new Rig(); private b = new Rig();
  private off: Float64Array; private offV: Float64Array; private vel: Float64Array; private s: Smooth;
  /** Memory that keeps joints from flipping: which way each elbow and knee points, and how far each arm is twisted. */
  private palm: (Quaternion | null)[] = [null, null];
  private side: (Vector3 | null)[] = [null, null, null, null]; private twist: (number | null)[] = [null, null, null, null, null, null]; private step = 0;
  private rootP = v3(); private rootQ = new Quaternion(); private rootV = v3(); private rootSeen = 0; private solved = false;

  constructor(private size: number, private goofy: boolean, private seed: number) {
    const n = this.raw.vs.length * 3 + this.raw.qs.length * 3 + NK; this.off = new Float64Array(n); this.offV = new Float64Array(n); this.vel = new Float64Array(n);
    this.s = { lean: 0, turn: 0, turnHead: 0, turnHips: 0, crouch: 0, weight: 0, look: 0, effort: 0, leanV: 0, crouchV: 0, tr: 0, tp: 0 }; this.time = (seed * 3.7) % 40;
  }
  setBoard(s: BoardShape) { this.shape = s; this.len = s.len / this.size; this.hw = max(...s.half) / this.size; this.th = (s.deck[24] - s.under[24]) / this.size; this.tailAt.set(0, this.sample(s.deck, -s.len / 2 + 0.07) + 0.012, -s.len / 2 + 0.07); }
  /** Reads a table along the board. z in real metres. */
  private sample(tab: Float32Array, z: number) { const f = clamp(z / this.shape.len + 0.5) * 48, i = min(47, f | 0); return mix(tab[i], tab[i + 1], f - i); }
  /** Point on the deck in board space (figure units), and the half width there. */
  private deck(x: number, z: number) { const Z = z * this.size, h = max(0.02, this.sample(this.shape.half, Z)) / this.size, u = clamp(abs(x) / h), top = this.sample(this.shape.deck, Z) / this.size, edge = this.sample(this.shape.rail, Z) / this.size; return top + (edge - top) * (1 - sqrt(max(0, 1 - u ** 3.2))) * 0.9; }
  private halfAt(z: number) { return this.sample(this.shape.half, z * this.size) / this.size; }

  update(p: PoseInput, dt: number, snap: boolean, root: Object3D) {
    dt = min(dt, 0.1); this.time += dt; const s = this.s, m = this.goofy ? -1 : 1, first = this.name === null; snap = snap || first;
    // Overlap: the head answers first, then the shoulders, then the hips, so turns are led and never robotic.
    const f = (cur: number, to: number, tau: number) => (snap ? to : cur + (to - cur) * (1 - exp(-dt / tau)));
    const lean = f(s.lean, clamp(p.lean * m, -1, 1), 0.07), crouch = f(s.crouch, clamp(p.crouch), 0.09); if (dt > 0) { s.leanV = f(s.leanV, (lean - s.lean) / dt, 0.09); s.crouchV = f(s.crouchV, (crouch - s.crouch) / dt, 0.08); } if (snap) s.leanV = s.crouchV = 0;
    const T = clamp(p.turn * m, -1, 1); s.lean = lean; s.crouch = crouch; s.turnHead = f(s.turnHead, T, 0.05); s.turn = f(s.turn, T, 0.12); s.turnHips = f(s.turnHips, T, 0.2); s.weight = f(s.weight, clamp(p.weight, -1, 1), 0.12); s.look = f(s.look, clamp(p.look, -2.6, 2.6) * m, 0.09); s.effort = f(s.effort, clamp(p.effort), 0.3); s.tr = f(s.tr, (p.tiltRoll ?? 0) * m, 0.06); s.tp = f(s.tp, p.tiltPitch ?? 0, 0.06);
    const changed = this.name !== p.name || (ONE_SHOT.has(p.name) && p.t < this.lastT - 0.25); this.lastT = p.t; this.depth = (p as PoseInput & { depth?: number }).depth;
    const R = this.raw; this.fill(R, p.name, p.t); if (this.goofy) R.mirror();
    if (changed) { this.rate = RATE[p.name] ?? 14; this.since = 0; if (LAND.has(p.name) !== LAND.has(this.name ?? p.name)) this.rate = 8; }
    if (snap) { this.side.fill(null); this.twist.fill(null); this.palm.fill(null); } this.step = dt;
    this.settle(R, changed && !snap, snap, dt, root); this.name = p.name;
    this.solve(this.out);
  }

  /** Blends out whatever was going on before. Offsets decay like a critically damped spring, starting at the old speed. */
  private settle(n: Rig, start: boolean, snap: boolean, dt: number, root: Object3D) {
    const { off, offV, vel, out, prev } = this, nv = n.vs.length * 3, nq = n.qs.length, w = this.rate;
    const lin = (r: Rig, i: number) => (i < nv ? r.vs[(i / 3) | 0].getComponent(i % 3) : r.k[i - nv - nq * 3]);
    if (start) {
      // The origin moves when a surfer goes from sand to board. Carry the old pose across in world space.
      t1.copy(this.rootP).addScaledVector(this.rootV, dt); const jump = root.position.distanceTo(t1), turn = root.quaternion.angleTo(this.rootQ);
      if (this.rootSeen > 1 && jump > 0.12 && jump < 3) { const inv = root.quaternion.clone().invert(), d = t1.clone().sub(root.position).applyQuaternion(inv); out.move(d.divideScalar(this.size), turn > 0.1 ? inv.multiply(this.rootQ) : new Quaternion()); }
      for (let i = 0; i < nv + nq * 3 + NK; i++) if (i < nv || i >= nv + nq * 3) { off[i] = lin(out, i) - lin(n, i); offV[i] = clamp(vel[i], -6, 6); }
      for (let i = 0; i < nq; i++) { rotVec(out.qs[i], n.qs[i], t2); const o = nv + i * 3; for (let c = 0; c < 3; c++) { off[o + c] = t2.getComponent(c); offV[o + c] = clamp(vel[o + c], -9, 9); } }
    }
    if (snap) { off.fill(0); offV.fill(0); vel.fill(0); }
    const e = exp(-w * dt); for (let i = 0; i < off.length; i++) { const j = offV[i] + w * off[i]; off[i] = (off[i] + j * dt) * e; offV[i] = (offV[i] - w * j * dt) * e; }
    prev.copy(out);
    for (let i = 0; i < nv; i++) out.vs[(i / 3) | 0].setComponent(i % 3, n.vs[(i / 3) | 0].getComponent(i % 3) + off[i]);
    for (let i = 0; i < NK; i++) out.k[i] = n.k[i] + off[nv + nq * 3 + i];
    for (let i = 0; i < nq; i++) { t2.set(off[nv + i * 3], off[nv + i * 3 + 1], off[nv + i * 3 + 2]); const a = t2.length(); if (a > 1e-6) qA.setFromAxisAngle(t2.divideScalar(a), a); else qA.identity(); out.qs[i].copy(n.qs[i]).premultiply(qA); }
    if (!snap && dt > 1e-4) { const g = 1 - exp(-dt / 0.03); for (let i = 0; i < off.length; i++) { let u: number; if (i < nv || i >= nv + nq * 3) u = (lin(out, i) - lin(prev, i)) / dt; else { const q = ((i - nv) / 3) | 0; if ((i - nv) % 3 === 0) rotVec(out.qs[q], prev.qs[q], t3); u = t3.getComponent((i - nv) % 3) / dt; } vel[i] += (u - vel[i]) * g; } }
    if (dt > 0) { if (this.rootSeen && root.position.distanceTo(this.rootP) < 2) this.rootV.subVectors(root.position, this.rootP).divideScalar(dt); else this.rootV.set(0, 0, 0); }
    this.rootP.copy(root.position); this.rootQ.copy(root.quaternion); this.rootSeen++; this.since += dt;
  }

  // -------------------------------------------------------------- solver

  private solve(r: Rig) {
    const { pos, rot, bind } = this, size = this.size;
    rot[0].copy(r.pelQ).normalize(); rot[2].copy(r.chQ).normalize(); half(rot[0], rot[2], 0.5, rot[1]); rot[4].copy(r.headQ).normalize(); half(rot[2], rot[4], 0.45, rot[3]);
    // Planted feet pull the hips back within reach; bent legs push them away before the knee folds flat.
    const pel = pos[0].copy(r.pel), hipO = [0, 1].map((i) => bind[(i ? B.R : B.L) + B.hipH].clone().sub(bind[0]).applyQuaternion(rot[0]));
    for (let it = 0; it < 5; it++) for (let i = 0; i < 2; i++) { const k = clamp(r.k[PLANT + i]); if (k < 0.01) continue; t1.copy(pel).add(hipO[i]).sub(r.foot[i]); const d = t1.length(), far = 0.792, near = 0.225; if (d > far) pel.addScaledVector(t1, ((far - d) / d) * k * 0.8); else if (d < near) pel.addScaledVector(t1, ((near - d) / max(d, 0.01)) * k * 0.5); }
    const chain = (a: number, b: number) => pos[b].copy(bind[b]).sub(bind[a]).applyQuaternion(rot[a]).add(pos[a]);
    chain(0, 1); chain(1, 2);
    // Planted hands do the same for the chest when the arms run out.
    for (let it = 0; it < 3; it++) for (let i = 0; i < 2; i++) { const k = clamp(r.k[HOLD + i]); if (k < 0.01) continue; t2.copy(bind[(i ? B.R : B.L) + B.delt]).sub(bind[2]).applyQuaternion(rot[2]).add(pos[2]).sub(r.hand[i]); const d = t2.length(), far = 0.59; if (d > far) { t2.multiplyScalar(((far - d) / d) * k * 0.7); pos[2].add(t2); pos[1].addScaledVector(t2, 0.5); } }
    chain(2, 3); chain(3, 4);
    for (let i = 0; i < 2; i++) this.limbs(r, i, i ? B.R : B.L);
    this.boardPos.copy(r.board).multiplyScalar(size); this.boardRot.copy(r.boardQ).normalize();
    this.eyePos.set(RIG.eye[0], RIG.eye[1] + r.k[DRAW] * 0.35, RIG.eye[2] - r.k[DRAW]).sub(bind[4]).applyQuaternion(rot[4]).add(pos[4]).multiplyScalar(size); this.eyeRot.copy(rot[4]).multiply(Q(0, r.k[GAZE]));
    const back = (this.goofy ? B.L : B.R) + B.shin; this.ankleAt.set(0, -0.335, -0.052).applyQuaternion(rot[back]).add(pos[back]);
    this.leash = clamp(r.k[LEASH]); this.flap = r.k[FLAP] * 0.011; this.solved = true;
  }
  private limbs(r: Rig, i: number, o: number) {
    const { pos, rot, bind } = this, sx = i ? -1 : 1, dir = v3(DIR.x * sx, DIR.y, 0), aft = v3(0, 0, -1);
    // Arm. The collarbone gives a little towards the hand, more when the reach is long.
    const S = pos[o + B.delt].copy(bind[o + B.delt]).sub(bind[2]).add(r.shrug[i]).applyQuaternion(rot[2]).add(pos[2]), to = v3().subVectors(r.hand[i], S), L = to.length(), A = RIG.upper, F = RIG.fore, reach = A + F - 0.004;
    const give = dir.clone().applyQuaternion(rot[2]).multiplyScalar(-1).addScaledVector(to, 1 / max(L, 0.05)).multiplyScalar(0.026); S.add(give); to.subVectors(r.hand[i], S); if (to.length() > reach - 0.02) S.addScaledVector(to, clamp((to.length() - reach + 0.02) / to.length(), 0, 0.075 / to.length()));
    pos[o + B.uarm].copy(S); this.bone2(S, r.hand[i], r.elb[i], A, F, o + B.uarm, o + B.farm, dir, dir, aft, 0.13, i);
    // The shoulder's half bone takes half of the arm's lift and a little of its twist.
    this.halfway(rot[2], rot[o + B.uarm], dir, i, rot[o + B.delt]); half(rot[o + B.uarm], rot[o + B.farm], 0.5, rot[o + B.elb]); pos[o + B.elb].copy(pos[o + B.farm]);
    const W = pos[o + B.hand].copy(dir).multiplyScalar(F).applyQuaternion(rot[o + B.farm]).add(pos[o + B.farm]), H = rot[o + B.hand].copy(r.handQ[i]).normalize();

    // The wrist can only bend so far from the forearm; past that the forearm's twist takes it.
    const rel = qA.copy(rot[o + B.farm]).invert().multiply(H), turn = 2 * Math.atan2(rel.x * dir.x + rel.y * dir.y + rel.z * dir.z, rel.w), roll = this.unwind(turn, 2 + i), tw = new Quaternion().setFromAxisAngle(dir, turn);
    const swing = rel.clone().multiply(tw.clone().invert()); if (swing.w < 0) swing.set(-swing.x, -swing.y, -swing.z, -swing.w); const ang = 2 * Math.acos(min(1, swing.w)), lim = 1.25; if (ang > lim) { swing.slerpQuaternions(new Quaternion(), swing.clone(), lim / ang); H.copy(rot[o + B.farm]).multiply(swing).multiply(tw); }
    const was = this.palm[i]; if (was) { was.rotateTowards(H, this.step * 24); H.copy(was); } else this.palm[i] = H.clone();
    rot[o + B.ftw].copy(rot[o + B.farm]).multiply(qA.setFromAxisAngle(dir, roll * 0.55)); pos[o + B.ftw].copy(dir).multiplyScalar(F - 0.06).applyQuaternion(rot[o + B.farm]).add(pos[o + B.farm]);
    // Fingers curl about the hand's thumb axis.
    const curl = r.k[CURL + i], th = r.k[THUMB + i], fin = (b: number, from: number, a: number, ax: Vector3) => { rot[o + b].copy(rot[o + from]).multiply(qA.setFromAxisAngle(ax, a)); pos[o + b].copy(bind[o + b]).sub(bind[o + from]).applyQuaternion(rot[o + from]).add(pos[o + from]); };
    fin(B.fin1, B.hand, -sx * curl * 1.25, v3(0, 0, 1)); fin(B.fin2, B.fin1, -sx * curl * 1.45, v3(0, 0, 1)); fin(B.thumb, B.hand, th * 0.9 * sx, dir); void W;
    // Leg
    const hp = pos[o + B.thigh].copy(bind[o + B.hipH]).sub(bind[0]).applyQuaternion(rot[0]).add(pos[0]), d1 = bind[o + B.shin].clone().sub(bind[o + B.thigh]), d2 = bind[o + B.foot].clone().sub(bind[o + B.shin]);
    pos[o + B.hipH].copy(hp); this.bone2(hp, r.foot[i], r.knee[i], d1.length(), d2.length(), o + B.thigh, o + B.shin, d1.clone().normalize(), d2.clone().normalize(), v3(0, 0, 1), 0.2, 2 + i); this.halfway(rot[0], rot[o + B.thigh], d1.normalize(), 4 + i, rot[o + B.hipH]); half(rot[o + B.thigh], rot[o + B.shin], 0.5, rot[o + B.kneeH]); pos[o + B.kneeH].copy(pos[o + B.shin]);
    pos[o + B.foot].copy(d2).applyQuaternion(rot[o + B.shin]).add(pos[o + B.shin]); rot[o + B.foot].copy(r.footQ[i]).normalize();
    rot[o + B.toe].copy(rot[o + B.foot]).multiply(qA.setFromAxisAngle(v3(1, 0, 0), -r.k[TOE + i])); pos[o + B.toe].copy(bind[o + B.toe]).sub(bind[o + B.foot]).applyQuaternion(rot[o + B.foot]).add(pos[o + B.foot]);
  }
  /** Bone between a body part and a limb: half of the limb's swing and some of its twist. */
  private halfway(from: Quaternion, limb: Quaternion, axis: Vector3, slot: number, out: Quaternion) {
    const rel = from.clone().invert().multiply(limb), sw = new Quaternion().setFromUnitVectors(axis, axis.clone().applyQuaternion(rel)), r = sw.clone().invert().multiply(rel), a = this.unwind(2 * Math.atan2(r.x * axis.x + r.y * axis.y + r.z * axis.z, r.w), slot);
    out.copy(from).multiply(new Quaternion().slerp(sw, 0.5)).multiply(qA.setFromAxisAngle(axis, a * 0.4));
  }
  /** Follows a twist angle through full turns. When a limb is wound up too far it eases back round instead of jumping. */
  private unwind(a: number, slot: number) { a -= TAU * Math.round(a / TAU); const was = this.twist[slot]; if (was !== null) { a += TAU * Math.round((was - a) / TAU); if (abs(a) > 3.7) a -= TAU * Math.sign(a); const lim = this.step * 16; a = was + clamp(a - was, -lim, lim); } return (this.twist[slot] = a); }
  /** Places a two-bone limb from S towards T with its middle joint pushed along `pole`. */
  private bone2(S: Vector3, T: Vector3, pole: Vector3, a: number, b: number, up: number, lo: number, bindA: Vector3, bindB: Vector3, bindPole: Vector3, least: number, slot: number) {
    const { pos, rot } = this, L = v3().subVectors(T, S), d = clamp(L.length(), least, a + b - 0.002); if (L.lengthSq() < 1e-8) L.set(0, -1, 0); L.normalize();
    const axis = v3().crossVectors(L, pole); if (axis.lengthSq() < 1e-6) axis.set(L.y, L.z, L.x).cross(L); axis.normalize(); const out = v3().crossVectors(axis, L);
    // The middle joint may swing round quickly, but never teleport to the other side.
    const was = this.side[slot]; if (was) { t1.copy(was).addScaledVector(L, -was.dot(L)); if (t1.lengthSq() > 1e-4) { t1.normalize(); const ang = Math.atan2(t2.crossVectors(t1, out).dot(L), t1.dot(out)), lim = this.step * (9 + 5 * abs(ang)); if (abs(ang) > lim) { out.copy(t1).applyAxisAngle(L, Math.sign(ang) * lim); axis.crossVectors(L, out).normalize(); } } } (this.side[slot] ??= v3()).copy(out);
    const c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), s = sqrt(1 - c * c); const E = pos[lo].copy(S).addScaledVector(L, a * c).addScaledVector(out, a * s);
    const u = v3().subVectors(E, S).normalize(), w = v3().copy(S).addScaledVector(L, d).sub(E).normalize();
    frame(u, v3().crossVectors(axis, u), rot[up]).multiply(frame(bindA, bindPole, qB).invert()); frame(w, v3().crossVectors(axis, w), rot[lo]).multiply(frame(bindB, bindPole, qB).invert());
  }

  // -------------------------------------------------------------- shared building blocks

  /** Chest joint and shoulder positions for the rig as it stands, before reach fixes. */
  private at(r: Rig, bone: number, from = 2) { const s = new Quaternion().slerpQuaternions(r.pelQ, r.chQ, 0.5), c = BIND[1].clone().sub(BIND[0]).applyQuaternion(r.pelQ).add(r.pel).add(BIND[2].clone().sub(BIND[1]).applyQuaternion(s)); return from === 2 ? BIND[bone].clone().sub(BIND[2]).applyQuaternion(r.chQ).add(c) : c; }
  /** A point given in bind space, carried by the chest. */
  private onChest(r: Rig, x: number, y: number, z: number) { const c = this.at(r, 2); return v3(x, y, z).sub(BIND[2]).applyQuaternion(r.chQ).add(c); }
  private base(r: Rig) { r.k.fill(0); r.k[CURL] = r.k[CURL + 1] = 0.32; r.k[THUMB] = r.k[THUMB + 1] = 0.15; for (const s of r.shrug) s.set(0, 0, 0); r.board.set(0, 0, 0); r.boardQ.identity(); r.elb[0].set(0.3, -0.35, -1); r.elb[1].set(-0.3, -0.35, -1); r.knee[0].set(0.12, 0, 1); r.knee[1].set(-0.12, 0, 1); }
  /** Hand that follows its forearm, back of the hand towards `back`. */
  private follow(r: Rig, i: number, back: Vector3, droop = 0.25) { const S = this.at(r, (i ? B.R : B.L) + B.delt), d = r.hand[i].clone().sub(S).normalize(), p = r.elb[i].clone().addScaledVector(d, -r.elb[i].dot(d)).normalize(), L = clamp(r.hand[i].distanceTo(S), 0.1, 0.54), c = L / 2 / 0.273, f = d.clone().multiplyScalar(c).addScaledVector(p, -sqrt(max(0, 1 - c * c))); f.y -= droop; r.handQ[i] .copy(grip(i, f, back)); }
  private stick(r: Rig, i: number, x: number, z: number, yaw: number, lift = 0) {
    const fx = sin(yaw), fz = cos(yaw), ax = x - fx * 0.045, az = z - fz * 0.045, e = 0.05, slope = Math.atan2(this.deck(x, z + e) - this.deck(x, z - e), 2 * e), q = Q(0, -slope).multiply(Q(yaw));
    // Stand on the highest thing under the sole, so toes near the rail never sink in.
    const top = this.deck(x, z); r.footQ[i].copy(q); r.foot[i].set(ax, top + 0.0865 + (az - z) * Math.tan(slope) + lift, az); r.k[PLANT + i] = 1;
  }

  // -------------------------------------------------------------- poses

  private depth: number | undefined;
  private fill(r: Rig, n: PoseName, t: number) {
    this.base(r); const look = VIEW[n] ?? [0, 0]; this.pick(r, n, t); r.k[GAZE] = look[0]; r.k[DRAW] = look[1];
  }
  private pick(r: Rig, n: PoseName, t: number) {
    r.k[LEASH] = LAND.has(n) ? 0 : 1;
    switch (n) {
      case 'stand': return this.stand(r);
      case 'walk': return this.gait(r, t, false);
      case 'run': return this.gait(r, t, true);
      case 'wade': return this.wade(r, t);
      case 'sit': return this.sit(r);
      case 'paddle': case 'sprint': return this.prone(r, t, n === 'sprint' ? 1 : this.s.effort * 0.5, 1);
      case 'duck': return this.duck(r, clamp(t));
      case 'roll': return this.turtle(r, clamp(t));
      case 'popup': return this.popup(r, clamp(t));
      case 'ride': return this.ride(r, 0);
      case 'tube': return this.ride(r, 1);
      case 'nose': return this.nose(r, clamp(t));
      case 'fall': return this.fall(r, clamp(t));
      case 'tumble': return this.tumble(r, t);
      case 'swim': return this.swim(r, t);
      case 'float': return this.float(r, t);
      case 'collapse': return this.collapse(r, clamp(t));
      case 'shout': return this.shout(r, clamp(t));
      case 'splash': return this.splash(r, clamp(t));
      case 'shove': return this.shove(r, clamp(t));
      case 'punch': return this.punch(r, clamp(t));
      case 'hit': return this.hit(r, clamp(t));
    }
  }

  /** Board on edge under the left arm: deck to the body, fins out, hand hooked under the lower rail. */
  private carry(r: Rig, sway: number, squeeze = 0) {
    const w = this.hw, wide = ss(0.24, 0.3, w), tilt = 0.1 + 0.12 * wide, top = this.onChest(r, 0.262, 1.262, 0), yaw = -0.035, pitch = -0.075 + sway;
    top.lerp(v3(top.x, top.y, r.pel.z), 0.4); const q = Q(yaw, pitch, PI / 2 + tilt), up = v3(1, 0, 0).applyQuaternion(q), out = v3(0, -1, 0).applyQuaternion(q), fwd = v3(0, 0, 1).applyQuaternion(q);
    r.boardQ.copy(q); r.board.copy(top).addScaledVector(up, -w).addScaledVector(out, 0.012).addScaledVector(fwd, 0.05 + 0.02 * this.len);
    const S = this.at(r, B.L + B.delt), rail = r.board.clone().addScaledVector(up, -w), hold = (h: number) => rail.clone().addScaledVector(up, h).addScaledVector(out, this.th + 0.034).addScaledVector(fwd, 0.02 - 0.05);
    const far = 0.468; let lo = 0.112, hi = 0.45; if (hold(lo).distanceTo(S) > far) { for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; hold(m).distanceTo(S) > far ? (lo = m) : (hi = m); } } else hi = lo;
    r.hand[0].copy(hold(hi)); r.handQ[0].copy(grip(0, up.clone().multiplyScalar(-1).addScaledVector(fwd, 0.12), out)); r.elb[0].set(1, 0.3, -0.22); r.shrug[0].set(0.026, 0.014 + squeeze, 0);
    r.k[CURL] = 0.55 * (1 - ss(0.12, 0.2, hi)) + 0.08; r.k[THUMB] = -0.2;
  }

  private stand(r: Rig) {
    const s = this.s, T = this.time, br = sin(T * (1.5 + s.effort * 2.6)), amp = 1 + s.effort * 2.4, shift = wob(T * 0.32, this.seed), gaze = s.look + 0.42 * wob(T * 0.37, this.seed + 3) * (1 - min(1, abs(s.look)));
    r.pel.set(-0.028 - 0.014 * shift, 0.893 + 0.003 * br, 0.006); r.pelQ.copy(Q(0.05 + 0.03 * shift, 0.015, 0.045 + 0.02 * shift)); r.chQ.copy(Q(0.02 + gaze * 0.16, 0.035 - 0.014 * br * amp + s.effort * 0.16, -0.03 - 0.015 * shift)); r.headQ.copy(Q(gaze, 0.03 + s.effort * 0.12 + 0.03 * wob(T * 0.5, 9), -0.02));
    r.foot[0].set(0.185, 0.086, 0.045); r.footQ[0].copy(Q(0.3)); r.foot[1].set(-0.165, 0.086, -0.025); r.footQ[1].copy(Q(-0.24)); r.k[PLANT] = r.k[PLANT + 1] = 1; r.knee[0].set(0.28, 0, 1); r.knee[1].set(-0.22, 0, 1);
    this.carry(r, 0.012 * wob(T * 0.7, 5)); r.shrug[0].y += 0.004 * br * amp; r.shrug[1].set(-0.004, 0.005 * br * amp, 0);
    r.hand[1].copy(this.onChest(r, -0.4 - 0.008 * br, 0.905, 0.045 + 0.012 * shift)); r.elb[1].set(-0.75, 0, -0.8); this.follow(r, 1, v3(-0.85, 0, 0.35), 0.1); r.k[CURL + 1] = 0.42;
    r.k[FLAP] = 0.6;
  }

  /** Walking and running. A planted foot travels back exactly as far as the figure goes forward, so it never slides. */
  private steps(r: Rig, dist: number, stride: number, duty: number, lift: number, width: number, y0: number, strike: number, push: number, toeOut: number) {
    const ph = dist / stride, reach = duty * stride * 0.5;
    for (let i = 0; i < 2; i++) {
      const sx = i ? -1 : 1, u = frac(ph + i * 0.5); let z: number, y = 0, pitch: number, toe = 0;
      if (u < duty) { const q = u / duty; z = reach - u * stride; pitch = -strike * (1 - ss(0, 0.2, q)) + push * ss(0.52, 1, q) ** 1.4; toe = max(0, pitch) * 0.9; r.k[PLANT + i] = 1; }
      else {
        const q = (u - duty) / (1 - duty), v = -stride * (1 - duty), q2 = q * q, q3 = q2 * q; z = (2 * q3 - 3 * q2 + 1) * -reach + (q3 - 2 * q2 + q) * v + (3 * q2 - 2 * q3) * reach + (q3 - q2) * v;
        y = lift * sin(PI * q ** 0.8) ** 1.25; pitch = mix(push, -strike, ss(0, 0.85, q)) + 0.25 * sin(PI * q) * (1 - q); toe = push * 0.9 * (1 - ss(0, 0.35, q)); r.k[PLANT + i] = 1 - 0.5 * sin(PI * q);
      }
      // Roll over the heel in front and over the ball of the foot behind.
      const pv = pitch < 0 ? v3(0, 0.0, -0.075) : v3(0, 0.012, 0.115), a = v3(0, 0.086, 0).sub(pv).applyQuaternion(Q(0, pitch)).add(pv), yw = sx * toeOut; a.applyQuaternion(Q(yw));
      r.foot[i].set(sx * width + a.x, y0 + y + a.y, z + a.z); r.footQ[i].copy(Q(yw, pitch)); r.k[TOE + i] = toe; r.knee[i].set(sx * 0.12, 0, 1);
    }
    return ph * TAU;
  }
  private gait(r: Rig, dist: number, run: boolean) {
    const s = this.s, d = dist / this.size, e = s.effort, stride = run ? 2.05 : 1.34;
    const w = this.steps(r, d, stride, run ? 0.36 : 0.61, run ? 0.21 : 0.085, run ? 0.085 : 0.105, 0, run ? 0.12 : 0.26, run ? 0.85 : 0.66, 0.13), a = w - (run ? 0.36 : 0.61) * PI; // a = 0 when the left foot passes under the body
    const swing = -sin(a), side = cos(a); // swing: + = left leg forward; side: + = weight on the left
    const c2 = cos(2 * a), lag = cos(2 * a - 0.7);
    if (!run) {
      r.pel.set(side * 0.026, 0.876 + 0.017 * c2 - e * 0.02, 0.0); r.pelQ.copy(Q(-swing * 0.13, 0.055 + e * 0.05, side * -0.05)); r.chQ.copy(Q(swing * 0.13 + s.look * 0.12, 0.075 + 0.012 * lag + e * 0.2, side * 0.035)); r.headQ.copy(Q(s.look, 0.05 + 0.012 * lag + e * 0.2, 0));
    } else {
      r.pel.set(side * 0.018, 0.842 - 0.036 * c2, 0.02); r.pelQ.copy(Q(-swing * 0.2, 0.2, side * -0.05)); r.chQ.copy(Q(swing * 0.2 + s.look * 0.1, 0.27 + 0.03 * lag, side * 0.05)); r.headQ.copy(Q(s.look, 0.06 + 0.02 * lag, 0));
    }
    this.carry(r, (run ? 0.03 : 0.016) * sin(2 * a - 0.9), 0.006 * lag);
    // Free arm swings against its leg, a touch late.
    const sw = sin(a - 0.25);
    if (run) { r.hand[1].copy(this.onChest(r, -0.33 + 0.07 * sw, 1.1 - 0.09 * sw, 0.13 - 0.27 * sw)); r.elb[1].set(-0.5, -0.25, -1); this.follow(r, 1, v3(-0.8, 0.3, 0.1), 0); r.k[CURL + 1] = 0.7; }
    else { r.hand[1].copy(this.onChest(r, -0.385 + 0.02 * sw, 0.92 + 0.03 * abs(sw), 0.05 - 0.2 * sw)); r.elb[1].set(-0.6, 0, -0.9); this.follow(r, 1, v3(-0.9, 0, 0.3), 0.06); r.k[CURL + 1] = 0.45; }
    r.k[FLAP] = run ? 1.5 : 0.9;
  }

  private wade(r: Rig, dist: number) {
    const s = this.s, d = dist / this.size, T = this.time, X = -(this.hw + WADE.fromRail), y0 = this.depth === undefined ? WADE.y : -clamp(this.depth / this.size, 0.35, 1.2), stoop = clamp((0.98 + y0) / 0.6);
    const w = this.steps(r, d, 0.86, 0.64, 0.13, 0.14, y0, 0.12, 0.5, 0.15), a = w - 0.64 * PI, swing = -sin(a), side = cos(a);
    r.pel.set(side * 0.04, y0 + 0.868 - 0.1 * stoop + 0.012 * cos(2 * a), -0.12 * stoop); r.pelQ.copy(Q(-swing * 0.2 + 0.06, 0.1, side * -0.06)); r.chQ.copy(Q(swing * 0.12 + 0.16 + s.look * 0.12, 0.2 + s.effort * 0.12 + 0.62 * stoop, side * 0.05 - 0.05)); r.headQ.copy(Q(s.look, 0.04 + 0.2 * stoop, 0)); r.pelQ.multiply(Q(0, 0.3 * stoop, 0));
    for (const v of [r.pel, r.foot[0], r.foot[1]]) v.x += X;
    r.board.set(0.012 * sin(a), 0.012 * sin(T * 1.9), 0.02 * cos(a * 2)); r.boardQ.copy(Q(0.02 * swing, -0.03 + 0.015 * sin(T * 1.6), 0.03 * sin(T * 1.3)));
    // Inside hand presses the deck, outside hand skims the water for balance.
    const hx = -this.hw * 0.42, hz = 0.27; r.hand[0].copy(pose(r.board, r.boardQ, v3(hx - 0.03, this.deck(hx, hz) + 0.052, hz))); r.handQ[0].copy(grip(0, v3(0.45, -0.24, 0.9), v3(0, 1, 0.12)).premultiply(r.boardQ)); r.elb[0].set(0.2, 0.55, -1); r.k[HOLD] = 1; r.k[CURL] = 0.06;
    const sw = sin(a - 0.3); r.hand[1].set(X - 0.47 + 0.06 * stoop, 0.1 + 0.2 * stoop + 0.045 * cos(2 * a), 0.12 - 0.2 * sw); r.elb[1].set(-0.7, 0.35, -0.7); r.handQ[1].copy(grip(1, v3(-0.75, -0.25, 0.65), v3(-0.1, 1, -0.05))); r.k[CURL + 1] = 0.12; r.shrug[1].set(0, 0.02, 0);
  }

  /** Sitting astride the board. Everything else done while sitting starts from this. */
  private sit(r: Rig, still = 0) {
    const s = this.s, T = this.time, br = sin(T * (1.4 + s.effort * 2.5)), amp = 1 + s.effort * 2, big = ss(1.7, 2.7, this.len), z = mix(-0.2, -0.3, big), tip = mix(-0.17, -0.075, big), alive = 1 - still;
    const roll = 0.035 * wob(T * 0.9, this.seed) * alive, wide = max(0, this.hw - 0.235), y = this.deck(0, z) + 0.184 + wide * 0.35, gaze = s.look + 0.35 * wob(T * 0.31, this.seed) * alive * (1 - min(1, abs(s.look)));
    r.pel.set(-roll * 0.3, y, z); r.pelQ.copy(Q(gaze * 0.06, -0.2, 0)); r.chQ.copy(Q(gaze * 0.22, 0.17 - 0.016 * br * amp + s.effort * 0.2, -roll * 0.5)); r.headQ.copy(Q(gaze, 0.02 + s.effort * 0.16 - tip, -roll * 1.2));
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, k = T * 1.25 + i * 2.4; r.foot[i].set(q * (this.hw + 0.13 + 0.02 * sin(k)), -0.335 + 0.025 * cos(k * 0.9), z + 0.4 + 0.075 * sin(k)); r.footQ[i].copy(Q(q * 0.35, 0.42 + 0.14 * sin(k - 0.9))); r.knee[i].set(q * (0.6 + wide * 7), 0.85, 1.1); r.k[PLANT + i] = 0; }
    const deckHand = v3(-0.045, this.deck(0, z + 0.36) + 0.06, z + 0.33);
    r.hand[1].copy(deckHand); r.handQ[1].copy(grip(1, v3(0.35, -0.3, 0.95), v3(0.1, 1, 0.25))); r.elb[1].set(-1, 0.1, -0.4); r.k[HOLD + 1] = 1; r.k[CURL + 1] = 0.12;
    r.hand[0].set(0.232, y + 0.128, z + 0.235); r.handQ[0].copy(grip(0, v3(0.16, -0.5, 0.85), v3(0.42, 0.8, 0.35))); r.elb[0].set(1, 0.05, -0.45); r.k[CURL] = 0.32;
    this.tilt(r, v3(0, -0.028 + 0.014 * sin(T * 1.1) * alive, 0), Q(0.02 * wob(T * 0.5, 2) * alive, tip + 0.018 * sin(T * 1.1 + 0.8) * alive, roll));
  }
  /** The figure was posed on a level board; now move them both together. */
  private tilt(r: Rig, p: Vector3, q: Quaternion) { r.board.set(0, 0, 0); r.boardQ.identity(); r.move(p, q); }

  private proneZ() { return mix(-0.25, -0.4, ss(1.7, 2.75, this.len)); }
  /** Belly down. `hard` 0 cruising .. 1 flat out; `stroke` 0 leaves the hands flat by the ribs. */
  private prone(r: Rig, t: number, hard: number, stroke: number) {
    const s = this.s, T = this.time, z = this.proneZ(), a = t * TAU, twist = sin(a + 0.6) * (0.13 + 0.09 * hard) * stroke, tired = s.effort;
    r.pel.set(0.008 * sin(a) * stroke, this.deck(0, z) + 0.155, z); r.pelQ.copy(Q(0, PI / 2 - 0.05, 0).premultiply(Q(-twist * 0.12, 0, twist * 0.35)));
    r.chQ.copy(Q(0, 1.07 + 0.09 * hard + 0.1 * tired * (1 - hard), 0).premultiply(Q(-twist * 0.35 - s.turn * 0.12, 0, twist))); r.headQ.copy(Q(s.look - s.turnHead * 0.25, 0.02 + 0.13 * hard + 0.12 * tired + 0.02 * sin(a * 2), twist * 0.22));
    const kick = hard * 0.05 * stroke;
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, fz = z - 0.842, end = -this.len / 2, on = this.deck(0.06, max(fz, end + 0.02)); r.foot[i].set(q * 0.074, on + 0.098 + kick * sin(a * 2 + i * PI) + 0.012 * sin(T * 1.7 + i * 2), fz); r.footQ[i].copy(Q(q * 0.12, 2.86 + kick * 2 * sin(a * 2 + i * PI - 0.7), 0)); r.knee[i].set(q * 0.25, -1, 0.1); r.k[TOE + i] = 0; }
    const S = this.at(r, B.neck), sz = S.z, hi = 0.02 + 0.05 * hard, w = max(this.hw + 0.115, 0.35);
    // Reach, catch, pull past the hip, elbow leads out, hand swings low over the water.
    const path = [[0, 0.235, 0.06, sz + 0.47], [0.1, max(0.27, this.halfAt(sz + 0.42) + 0.085), -0.12, sz + 0.45], [0.26, w, -0.36, sz + 0.21], [0.43, w + 0.01, -0.34, sz - 0.12], [0.57, w + 0.055, -0.05, sz - 0.33], [0.68, w + 0.13, 0.15 + hi, sz - 0.24], [0.84, w + 0.1, 0.2 + hi, sz + 0.14]];
    const fing = [[0, 0, -0.35, 1], [0.1, 0, -0.75, 0.75], [0.26, -0.12, -1, 0.05], [0.43, -0.05, -1, -0.15], [0.57, 0.1, -0.75, -0.65], [0.68, 0.25, -0.95, -0.1], [0.84, 0.05, -0.55, 0.85]];
    const back = [[0, 0.15, 1, 0.3], [0.1, 0.2, 0.75, 0.7], [0.26, 0.35, 0.1, 1], [0.43, 0.45, -0.1, 0.95], [0.57, 0.7, -0.4, 0.7], [0.68, 0.95, 0.15, 0.1], [0.84, 0.45, 0.9, 0.25]];
    const pole = [[0, 0.75, 0.55, -0.3], [0.1, 0.9, 0.5, 0], [0.26, 1, 0.35, 0.05], [0.43, 1, 0.45, -0.1], [0.57, 0.75, 0.9, -0.3], [0.68, 0.7, 1, -0.1], [0.84, 0.8, 0.85, -0.15]];
    for (let i = 0; i < 2; i++) {
      const q = i ? -1 : 1, u = t + i * 0.5, f = (v: Vector3) => ((v.x *= q), v); r.hand[i].copy(f(loop(path, u))); r.handQ[i].copy(grip(i, f(loop(fing, u)), f(loop(back, u)))); r.elb[i].copy(f(loop(pole, u))); r.k[CURL + i] = mix(0.12, 0.3, bump(0.55, 0.95, frac(u))); r.k[THUMB + i] = -0.25; r.shrug[i].set(0, 0, 0.0);
      const reach = bump(-0.25, 0.25, frac(u + 0.5) - 0.5); r.shrug[i].y = 0.045 * reach; 
    }
    this.tilt(r, v3(0, 0.006 * sin(a * 2), 0), Q(-0.02 * sin(a) * stroke, 0.014 * sin(a * 2 + 0.5) * stroke, 0.045 * sin(a + 0.4) * stroke + s.lean * 0.22));
    if (stroke < 1) { const h = this.b; void h; }
  }
  /** Lying ready with both hands flat on the deck beside the ribs. `up` straightens the arms. */
  private press(r: Rig, up: number, handZ: number, rails: boolean) {
    const z = this.proneZ(); this.prone(r, 0, 0, 0); r.boardQ.identity(); r.board.set(0, 0, 0);
    r.pel.y = this.deck(0, z) + 0.155; r.chQ.copy(Q(0, 1.07 - up * 0.52, 0)); r.headQ.copy(Q(this.s.look * 0.6, 0.05 - up * 0.1, 0));
    const hz = z + handZ;
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, hx = rails ? this.halfAt(hz + 0.06) * 0.94 : min(this.halfAt(hz + 0.08) * 0.8, 0.205); this.plantHand(r, i, q * hx, hz, rails); }
  }
  /** Palm on the deck, or fingers hooked over the rail. */
  private plantHand(r: Rig, i: number, x: number, z: number, rail: boolean) {
    const q = i ? -1 : 1, y = this.deck(rail ? x * 0.8 : x, z + 0.06);
    if (rail) { r.hand[i].set(x - q * 0.055, y + 0.062, z - 0.035); r.handQ[i].copy(grip(i, v3(q * 0.72, -0.42, 0.6), v3(q * 0.42, 0.95, 0.05))); r.k[CURL + i] = 0.62; r.k[THUMB + i] = 0.1; }
    else { r.hand[i].set(x, y + 0.054, z); r.handQ[i].copy(grip(i, v3(q * 0.1, -0.18, 1), v3(0, 1, 0.16))); r.k[CURL + i] = 0.03; r.k[THUMB + i] = 0; }
    r.elb[i].set(q * 0.55, 0.5, -1); r.k[HOLD + i] = 1;
  }
  /** Runs through key rigs written in board space. */
  private keys(r: Rig, t: number, ks: [number, (r: Rig) => void][]) {
    let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++;
    const { a, b } = this, make = (o: Rig, f: (r: Rig) => void) => { this.base(o); o.k[LEASH] = 1; f(o); }; make(a, ks[i][1]); make(b, ks[i + 1][1]); r.mix(a, b, ss(ks[i][0], ks[i + 1][0], t));
  }

  private duck(r: Rig, t: number) {
    const z = this.proneZ(), back = -this.len / 2, kneeZ = max(back + 0.34, z - 0.42);
    // Arms lock and drive the nose under, a knee and foot drive the tail after it, then the body follows the board down.
    const tuck = (hip: number, arch: number, chest: number, leg: number) => (o: Rig) => {
      this.press(o, 0, 0.42, true); o.pel.set(0, this.deck(0, z) + hip, z + 0.02 - leg * 0.06); o.pelQ.copy(Q(0, PI / 2 - arch, 0)); o.chQ.copy(Q(0, chest, 0)); o.headQ.copy(Q(0, 0.35 + 0.55 * leg, 0));
      // Right knee on the tail pad, left leg kicked up behind.
      o.foot[1].lerp(v3(-0.075, this.deck(0.07, max(back + 0.03, kneeZ - 0.36)) + 0.1, kneeZ - 0.38), leg); o.knee[1].set(-0.2, -1, 0.75 * leg); o.foot[0].lerp(v3(0.1, 0.5, z - 0.72), leg); o.footQ[0].slerp(Q(0.1, 2.5, 0), leg);
    };
    this.keys(r, t, [[0, (o) => this.press(o, 0, 0.3, true)], [0.2, tuck(0.2, 0.0, 1.0, 0.1)], [0.42, tuck(0.4, -0.42, 1.55, 1)], [0.62, tuck(0.26, 0.04, 1.5, 0.3)], [0.8, tuck(0.18, 0.05, 1.12, 0)], [1, (o) => this.press(o, 0, 0.3, false)]]);
    const pitch = track(t, [[0, 0], [0.2, 0.42], [0.36, 0.5], [0.52, 0.06], [0.68, -0.34], [0.84, -0.16], [1, 0]]), down = track(t, [[0, 0], [0.18, -0.14], [0.42, -0.36], [0.6, -0.34], [0.8, -0.1], [1, 0]]); this.tilt(r, v3(0, down, 0), Q(0, pitch, 0));
  }

  private turtle(r: Rig, t: number) {
    const hang = ss(0.2, 0.38, t) * (1 - ss(0.62, 0.8, t)), T = this.time, a = PI * (ss(0.08, 0.36, t) + ss(0.64, 0.94, t));
    this.press(r, 0, 0.36, true); const z = this.proneZ(); r.pel.y += 0.21 * hang; r.pel.z -= 0.05 * hang; r.pelQ.copy(Q(0, PI / 2 - 0.05 + 0.18 * hang, 0)); r.chQ.copy(Q(0, 1.07 + 0.42 * hang, 0)); r.headQ.copy(Q(0, 0.1 + 0.85 * ss(0.05, 0.25, t) * (1 - ss(0.75, 0.95, t)), 0));
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1; r.foot[i].x = q * mix(0.074, 0.15, hang); r.foot[i].y += hang * (0.36 + 0.05 * sin(T * 3 + i * 2)); r.foot[i].z += hang * 0.12; r.elb[i].set(q, 0.25, -0.5 - 0.3 * hang); r.footQ[i].slerp(Q(q * 0.1, 2.5, 0), hang); } void z;
    // The weight shift that tips the board over comes just before it goes.
    r.pel.x += 0.07 * (bump(0.0, 0.26, t) + bump(0.6, 0.84, t)); this.tilt(r, v3(0, -0.05 * sin(a / 2) - 0.03 * hang * sin(T * 2.2), 0), Q(0, 0.03 * hang * sin(T * 1.7), -a));
  }

  private stance() { const k = this.shape.id, L = this.len, back = -L / 2 + { short: 0.33, fish: 0.36, fun: 0.52, long: 0.74 }[k], w = { short: 0.71, fish: 0.7, fun: 0.69, long: 0.66 }[k]; return { back, front: back + w }; }

  /** Riding, on a level board, before leaning. `deep` 0 normal .. 1 in the tube. */
  private ride(r: Rig, deep: number) {
    const s = this.s, T = this.time, { back, front } = this.stance(), L = s.lean, on = abs(L), c = clamp(mix(s.crouch, max(0.82, s.crouch), deep) + on * 0.18 * (1 - deep));
    const t = s.turn, right = max(0, t), left = max(0, -t), live = wob(T * 1.7, 1) * 0.5 + wob(T * 2.9, 6) * 0.3;
    const backside = deep * ss(0.05, 0.3, -L), front_ = deep - backside; // in the tube the wave is on the side you lean to
    this.stick(r, 1, 0, back, -1.48); this.stick(r, 0, 0, front, -1.02);
    const zMid = mix(back, front, 0.47 + 0.17 * s.weight + 0.02 * live), h = mix(0.8, 0.4, Math.pow(c, 1.35)) - 0.05 * s.crouchV * 0.05;
    r.pel.set(0.05 + 0.115 * c, h + this.deck(0, zMid), zMid - 0.02); const bend = mix(0.24, 0.66, c);
    r.pelQ.copy(Q(-0.86 - 0.3 * s.turnHips * (s.turnHips > 0 ? 0.6 : 1.1), bend * 0.72, 0)); r.chQ.copy(Q(-0.5 - 0.62 * right + 0.95 * left + 0.2 * backside, bend + 0.16 * right + 0.05 * left, 0.05 - 0.1 * s.weight + 0.05 * live * 0.3)); r.headQ.copy(Q(s.look - s.turnHead * 0.78 - 0.08, 0.1 + 0.12 * on + 0.1 * deep, 0));
    r.knee[0].set(-0.86, 0.05, 0.42); r.knee[1].set(-0.72, 0.0, 0.8);
    // Bank everything towards the inside of the turn: hips most, head least. The deck takes its own roll.
    const up = clamp(s.tr * 0.78, -0.62, 0.62), nose = clamp(s.tp * 0.6, -0.5, 0.5), bank = clamp(L * 0.62 - up, -0.85, 0.85), roll = L * 0.5, z = (q: Quaternion, k: number) => q.premultiply(Q(0, nose * 0.8 * min(1, k), bank * k));
    r.pel.z -= zMid; r.pel.applyQuaternion(Q(0, nose, bank * 0.9)); r.pel.z += zMid; z(r.pelQ, 0.95); z(r.chQ, 0.72 + 0.1 * right); z(r.headQ, 0.3);
    const dq = Q(0, 0, roll); r.boardQ.copy(dq); for (let i = 0; i < 2; i++) { r.foot[i].applyQuaternion(dq); r.footQ[i].premultiply(dq); r.knee[i].applyQuaternion(Q(0, 0, bank * 0.7)); }
    // Arms hang low and wide in the shoulders' own frame, then answer the turn.
    const yaw = Math.atan2(2 * (r.chQ.w * r.chQ.y + r.chQ.x * r.chQ.z), 1 - 2 * (r.chQ.x ** 2 + r.chQ.y ** 2)), C = this.at(r, 2), lag = clamp(s.leanV * 0.05, -0.16, 0.16), arm = (x: number, y: number, z2: number) => v3(x, y, z2).applyQuaternion(Q(yaw, 0, bank * 0.35)).add(C);
    const fr = arm(0.48 - 0.02 * c, -0.13 + 0.03 * live - 0.012 * s.crouchV + 0.05 * c, 0.2 + 0.05 * c), bk = arm(-0.445, -0.12 - 0.035 * live + 0.1 * c, 0.07);
    fr.add(v3(-0.16 * right + 0.1 * left - lag, -0.27 * right + 0.12 * left, 0.02)); bk.add(v3(0.12 * right - 0.24 * left - lag, 0.26 * right + 0.06 * left, -0.1 * right + 0.2 * left));
    if (deep > 0) { fr.lerp(arm(0.5, -0.02, 0.3), deep); const face = L >= 0 || !backside ? 1 : 0; void face; bk.lerp(v3(-0.66, 0.62, back - 0.12), front_ * 0.95).lerp(v3(0.66, 0.66, back - 0.02), backside * 0.95); }
    r.hand[0].copy(fr); r.hand[1].copy(bk); r.elb[0].set(0.15, -0.9, -0.55); r.elb[1].set(0.2, -0.85, -0.45); r.elb[0].applyQuaternion(Q(yaw)); r.elb[1].applyQuaternion(Q(yaw)); r.elb[1].y += 0.5 * front_ + 1.15 * right; r.elb[1].z -= 0.5 * right;
    this.follow(r, 0, v3(-0.1, 1, -0.1), 0.2 - 0.3 * right); this.follow(r, 1, v3(0.2, 1, 0), 0.22 - 0.1 * right); r.k[CURL] = 0.22; r.k[CURL + 1] = 0.26; r.k[THUMB] = r.k[THUMB + 1] = -0.2; if (deep > 0) r.k[CURL + 1] = mix(0.26, 0.05, deep);
    r.k[FLAP] = 1.6;
  }

  private popup(r: Rig, t: number) {
    const { back, front } = this.stance(), z = this.proneZ(), save = { ...this.s }, s = this.s;
    const rideAt = (o: Rig, crouch: number) => { s.crouch = max(crouch, s.crouch); this.ride(o, 0); Object.assign(s, save); };
    const lay = (up: number) => (o: Rig) => this.press(o, up, 0.3, false);
    const rise = (o: Rig) => { // push off: hips lift clear of the board while the feet are still by the tail
      this.press(o, 0.45, 0.3, false); o.pel.set(0.01, 0.46, z); o.pelQ.copy(Q(-0.1, 1.3, 0)); o.chQ.copy(Q(-0.04, 0.98, 0)); for (let i = 0; i < 2; i++) { o.foot[i].set(i ? -0.08 : 0.09, 0.2 + (i ? 0 : 0.05), z - 0.6); o.footQ[i].copy(Q(i ? -0.1 : 0.1, 1.5, 0)); o.k[TOE + i] = 0.6; o.knee[i].set(i ? -0.2 : 0.2, -0.6, 1); }
    };
    const fly = (o: Rig) => { // hips high, knees driving through, arms straight
      this.press(o, 0, 0.3, false); o.pel.set(0.03, 0.43, z + 0.05); o.pelQ.copy(Q(-0.3, 1.25, 0)); o.chQ.copy(Q(-0.1, 1.0, 0)); o.headQ.copy(Q(s.look * 0.5, 0.0, 0)); this.stick(o, 1, 0, back - 0.02, -1.0, 0.03); this.stick(o, 0, 0.03, mix(back, front, 0.35), -0.6, 0.17); o.k[PLANT] = 0.2; o.k[PLANT + 1] = 0.5; o.knee[0].set(-0.25, 0.3, 1); o.knee[1].set(-0.6, 0.35, 1);
    };
    const land = (o: Rig) => { rideAt(o, 0.92); const e = o.hand.map((v) => v.clone()); o.chQ.copy(Q(-0.42, 0.85, 0)); this.plantHand(o, 0, 0.13, mix(back, front, 0.95) + 0.06, false); o.hand[1].lerp(e[1], 0.5); o.hand[1].y -= 0.12; o.k[HOLD] = 0.3; };
    this.keys(r, t, [[0, lay(0)], [0.22, lay(0.95)], [0.36, rise], [0.5, fly], [0.64, land], [1, (o) => rideAt(o, 0)]]);
    r.boardQ.slerpQuaternions(new Quaternion(), r.boardQ, ss(0.6, 1, t)); const k = ss(0.6, 1, t); if (k < 1) { const p = Q(0, 0.05 * bump(0.1, 0.5, t) - 0.07 * bump(0.45, 0.85, t), 0); this.tilt(r, v3(), p); r.boardQ.multiply(Q(0, 0, s.lean * 0.6 * k)); }
  }

  /** Cross-stepping up a longboard to hang toes over the nose. */
  private nose(r: Rig, t: number) {
    const { back, front } = this.stance(), s = this.s, T = this.time, tip = this.len / 2, F1 = tip - 0.13, B1 = tip - 0.37, span = F1 - front, u = t * 4;
    // Four steps: back over, front through, back over, front to the tip.
    const st = (i: number) => ss(0.06, 0.94, u - i), up = (i: number) => bump(0, 1, u - i), bz = back + (front + span * 0.42 - back) * st(0) + (B1 - front - span * 0.42) * st(2), fz = front + span * 0.74 * st(1) + span * 0.26 * st(3), cross = up(0) + up(2);
    this.stick(r, 1, -0.05 * cross - 0.02 * ss(0, 1, u), bz, -1.5, 0.085 * cross); this.stick(r, 0, 0.03 * (up(1) + up(3)), fz, mix(-1.02, -1.3, t), 0.075 * (up(1) + up(3))); r.k[PLANT + 1] = 1 - 0.6 * min(1, cross); r.k[PLANT] = 1 - 0.6 * min(1, up(1) + up(3));
    const zMid = mix(mix(bz, fz, 0.5), 0.35 * bz + 0.65 * fz, bump(0, 1, u) * 0 + t * 0.4), end = ss(0.85, 1, t), live = wob(T * 1.5, 3), c = s.crouch * (1 - end * 0.6), h = mix(0.8, 0.5, c) + 0.012 * end;
    r.pel.set(0.02 + 0.06 * c - 0.03 * end, h + this.deck(0, zMid), zMid + 0.02 * end); r.pelQ.copy(Q(-1.05 + 0.12 * live * 0.3 + 0.2 * cross, 0.1 + 0.4 * c - 0.18 * end, 0.0)); r.chQ.copy(Q(-0.72 + 0.18 * cross - 0.3 * s.turn, 0.12 + 0.4 * c - 0.3 * end, 0.02 * live)); r.headQ.copy(Q(s.look - 0.1 - 0.5 * s.turnHead, 0.16 - 0.12 * end, 0));
    r.knee[0].set(-1, 0, 0.3); r.knee[1].set(-1, 0, 0.45);
    const L = s.lean, bank = Q(0, 0, L * 0.5), dq = Q(0, 0, L * 0.42); r.pel.applyQuaternion(bank); r.pelQ.premultiply(bank); r.chQ.premultiply(Q(0, 0, L * 0.35)); r.headQ.premultiply(Q(0, 0, L * 0.1)); r.boardQ.copy(dq); for (let i = 0; i < 2; i++) { r.foot[i].applyQuaternion(dq); r.footQ[i].premultiply(dq); }
    const C = this.at(r, 2), arm = (x: number, y: number, z: number) => v3(x, y, z).applyQuaternion(Q(-0.62)).add(C); r.hand[0].copy(arm(0.47 - 0.05 * end, -0.1 + 0.03 * live - 0.09 * end, 0.14 - 0.26 * end)); r.hand[1].copy(arm(-0.46 + 0.04 * end, -0.06 - 0.03 * live - 0.06 * end, 0.04 - 0.24 * end));
    r.elb[0].set(0.3, -1, 0.3); r.elb[1].set(0.4, -1, -0.3); this.follow(r, 0, v3(0, 1, 0), 0.12); this.follow(r, 1, v3(0, 1, 0), 0.12); r.k[CURL] = r.k[CURL + 1] = 0.14; r.k[THUMB] = r.k[THUMB + 1] = -0.3; r.k[FLAP] = 1.4;
  }

  private limp(r: Rig, T: number, spread: number) {
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, w = (k: number) => wob(T * 1.35, k + i * 5 + this.seed); r.hand[i].copy(this.onChest(r, q * (0.3 + 0.24 * spread + 0.07 * w(1)), 1.28 + 0.25 * spread * w(2) - 0.1, 0.25 + 0.14 * w(3))); r.elb[i].set(q * 0.8, -0.4 + 0.4 * w(4), -0.6); this.follow(r, i, v3(q * 0.3, 1, 0.2), 0.1 * w(6)); r.k[CURL + i] = 0.35; }
  }
  private legsAt(r: Rig, i: number, x: number, y: number, z: number, footPitch: number) { const q = i ? -1 : 1; r.foot[i].copy(v3(q * x, y, z).sub(BIND[0]).applyQuaternion(r.pelQ).add(r.pel)); r.footQ[i].copy(r.pelQ).multiply(Q(q * 0.1, footPitch, 0)); r.knee[i].set(q * 0.3, 0.1, 1).applyQuaternion(r.pelQ); }

  private fall(r: Rig, t: number) {
    const s = this.s, side = s.lean < -0.15 ? -1 : 1, T = this.time, { a, b } = this, hit = ss(0, 0.5, t); this.base(a); a.k[LEASH] = 1; this.ride(a, 0); this.base(b); b.k[LEASH] = 1;
    // Feet go out from under, the body rotates over the rail and lands on its back and shoulder.
    const over = track(t, [[0, 0], [0.18, 0.14], [0.55, 1.15], [1, 1.75]]), x = -side * track(t, [[0, 0], [0.2, 0.12], [0.6, 0.72], [1, 1.02]]), y = track(t, [[0, 0.72], [0.22, 0.86], [0.5, 0.66], [1, -0.18]]), z = a.pel.z - 0.25 * t;
    b.pel.set(x, y, z); b.pelQ.copy(Q(-0.7 - 0.5 * t * side, -0.25 * hit, 0).premultiply(Q(0, 0, over * side))); b.chQ.copy(b.pelQ).multiply(Q(0.35 * side * hit, 0.35 * sin(t * 5), -0.2)); b.headQ.copy(b.chQ).multiply(Q(0.1, -0.25 + 0.5 * t, 0.15 * side)); this.limp(b, T * 3.2, 1);
    b.hand[0].addScaledVector(v3(0, 0.3, 0.05), bump(0, 0.8, t) + 0.3); b.hand[1].addScaledVector(v3(0, 0.36, -0.1), bump(0.05, 0.9, t) + 0.3);
    this.legsAt(b, 0, 0.2, 0.33 + 0.14 * sin(t * 6), 0.3 - 0.1 * t, 0.3); this.legsAt(b, 1, 0.24, 0.24 + 0.1 * sin(t * 7 + 1), -0.05 + 0.1 * t, 0.7);
    r.mix(a, b, ss(0, 0.32, t)); const k = ss(0.02, 0.9, t); r.board.set(side * 0.5 * k, 0.26 * bump(0, 0.9, t) - 0.04 * k, 0.55 * k + 0.1 * t); r.boardQ.copy(a.boardQ).multiply(Q(0.35 * side * k, -0.45 * bump(0, 1, t), side * 1.1 * k)); r.k[PLANT] = r.k[PLANT + 1] = 1 - ss(0, 0.12, t); r.k[FLAP] = 1.4;
  }

  private tumble(r: Rig, t: number) {
    const w = (k: number) => wob(t * 0.9, k + this.seed), loose = 0.5 + 0.5 * wob(t * 0.55, 7 + this.seed), calm = 1 - 0.35 * this.s.effort;
    r.pel.set(0.05 * w(1), 0.1 + 0.05 * w(2), -0.05); r.pelQ.copy(Q(0.35 * w(3), 0.3 + 0.35 * w(4), 0.4 * w(5))); r.chQ.copy(r.pelQ).multiply(Q(0.25 * w(6), 0.62 * calm + 0.2 * w(7), 0.18 * w(8))); r.headQ.copy(r.chQ).multiply(Q(0.3 * w(9), 0.35 + 0.15 * w(10), 0.2 * w(11)));
    this.limp(r, t * 0.75, 0.25 + 0.6 * loose); this.legsAt(r, 0, 0.17, 0.42 + 0.12 * w(12), 0.36 - 0.16 * loose + 0.1 * w(13), 0.75); this.legsAt(r, 1, 0.2, 0.36 + 0.14 * w(14), 0.16 - 0.25 * loose + 0.12 * w(15), 0.95);
    r.board.set(0.5 + 0.25 * w(16), 1.35 + 0.15 * w(17), -1.0 + 0.2 * w(18)); r.boardQ.copy(Q(0.6 + 0.6 * w(19), -0.9 + 0.35 * w(20), 0.9 * w(21))); r.k[FLAP] = 2.4;
  }

  private swim(r: Rig, t: number) {
    const e = this.s.effort, rate = 0.62 + 0.3 * e, u = frac(t * rate), pull = u < 0.45 ? ss(0, 0.45, u) : 1 - ss(0.5, 1, u), kick = u < 0.3 ? 1 - ss(0.02, 0.3, u) : ss(0.45, 1, u), surge = bump(0.05, 0.75, u);
    r.pel.set(0, -0.05 + 0.07 * surge, 0); r.pelQ.copy(Q(0, 0.14 + 0.1 * kick, 0)); r.chQ.copy(Q(this.s.look * 0.2, 0.05 - 0.12 * pull, 0)); r.headQ.copy(Q(this.s.look * 0.7, -0.62 + 0.18 * pull, 0));
    // Reach up together, sweep wide and down to the hips, slip back up close to the chest.
    const path = [[0, 0.11, 1.9, 0.13], [0.16, 0.42, 1.73, 0.12], [0.32, 0.57, 1.36, 0.1], [0.46, 0.37, 0.98, 0.1], [0.66, 0.2, 1.17, 0.27], [0.84, 0.12, 1.52, 0.27]], fing = [[0, 0.1, 1, 0.1], [0.16, 0.65, 0.8, 0.1], [0.32, 1, -0.1, 0.15], [0.46, 0.5, -1, 0.1], [0.66, -0.2, 0.75, 0.6], [0.84, 0, 1, 0.25]], bk = [[0, 0.7, -0.05, -0.7], [0.16, 0.1, 0.35, -0.6], [0.32, 0, 1, 0], [0.46, 0.9, 0.4, 0.1], [0.66, 0.6, 0.1, 0.4], [0.84, 0.75, 0, -0.5]];
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, f = (v: Vector3) => ((v.x *= q), v), p = f(loop(path, u)); r.hand[i].copy(this.onChest(r, p.x, p.y, p.z)); r.handQ[i].copy(grip(i, f(loop(fing, u)), f(loop(bk, u)))); r.elb[i].set(q, -0.35, -0.35); r.k[CURL + i] = 0.12; r.k[THUMB + i] = -0.1; this.legsAt(r, i, mix(0.1, 0.27, sin(PI * kick) * 0.6 + kick * 0.5), mix(0.075, 0.42, kick), mix(-0.05, 0.06, kick), mix(1.15, 0.25, kick)); r.knee[i].set(q * (0.25 + 0.7 * kick), 0.1, 1); }
    const T = this.time; r.board.set(0.35 + 0.1 * wob(T, 1), 1.75 + 0.08 * wob(T, 2), -0.75); r.boardQ.copy(Q(0.4 + 0.2 * wob(T * 0.7, 3), -0.5 + 0.1 * wob(T * 0.8, 4), 0.25 * wob(T, 5))); r.k[FLAP] = 2.2;
  }

  /** In the water beside the board, arms over it, getting breath back. */
  private float(r: Rig, t: number) {
    const e = this.s.effort, T = this.time, br = sin(T * (1.7 + 2.4 * e)), amp = 1 + 1.6 * e, bob = sin(T * 1.15), z = 0.02, X = -(this.hw + 0.235);
    r.pel.set(X - 0.07, -0.44 + 0.012 * bob, z - 0.1); r.pelQ.copy(Q(1.15, 0.12, -0.05)); r.chQ.copy(Q(1.02 + 0.03 * bob, 0.42 - 0.03 * br * amp, 0)); r.headQ.copy(Q(0.72 + this.s.look * 0.8 + 0.12 * wob(T * 0.4, 2), 0.12 - 0.05 * br * amp + 0.16 * e, 0.06));
    const set = (i: number, x: number, zz: number, f: Vector3) => { r.hand[i].set(x, this.deck(x, zz) + 0.052, zz); r.handQ[i].copy(grip(i, f, v3(-0.05, 1, 0.02))); r.elb[i].set(-0.8, 0.35, i ? -0.6 : 0.6); r.k[HOLD + i] = 1; r.k[CURL + i] = 0.1; };
    set(0, 0.03, z + 0.25, v3(0.85, -0.16, -0.35)); set(1, 0.0, z - 0.13, v3(0.9, -0.16, 0.3));
    for (let i = 0; i < 2; i++) { const k = t * 2.6 + i * PI, q = i ? -1 : 1; r.foot[i].set(X - 0.16 + 0.16 * sin(k), -1.17 + 0.05 * cos(k), z - 0.1 - q * 0.12); r.footQ[i].copy(Q(1.15, 0.75 + 0.2 * sin(k - 0.8), 0)); r.knee[i].set(0.9, 0.1, 0.4 - i * 0.5); }
    r.shrug[0].y = r.shrug[1].y = 0.035 + 0.006 * br * amp; r.board.set(0, 0, 0); const q = Q(0.02 * wob(T, 1), 0.02 * bob, 0.075 + 0.012 * bob); r.move(v3(0, 0.012 * bob, 0), q);
  }

  private collapse(r: Rig, t: number) {
    const T = this.time, { a, b } = this, cough = ss(0.7, 1, t) * (max(0, sin(T * 2.1)) ** 6 * 1.0 + max(0, sin(T * 2.1 - 0.75)) ** 8 * 0.6), br = sin(T * 3.1), hang = ss(0.55, 0.9, t);
    this.base(a); this.stand(a); this.base(b); const kneel = (o: Rig, fwd: number) => {
      // Knees on the sand, shins behind, then hands down.
      o.pel.set(0, mix(0.5, 0.47, fwd) - 0.012 * cough, mix(-0.03, -0.1, fwd)); o.pelQ.copy(Q(0.03, mix(0.1, 1.22, fwd) + 0.05 * cough, 0)); o.chQ.copy(Q(0.0, mix(0.25, 1.36, fwd) + 0.2 * cough + 0.025 * br, 0.02)); o.headQ.copy(Q(0.08, mix(0.45, 1.5, fwd) + 0.24 * cough + 0.03 * br, 0.04));
      for (let i = 0; i < 2; i++) { const q = i ? -1 : 1; o.foot[i].set(q * 0.145, 0.06, -0.45 - i * 0.03); o.footQ[i].copy(Q(-q * 0.12, 2.75, 0)); o.knee[i].set(q * 0.2, -0.9, 0.7); o.k[PLANT + i] = 0; }
    };
    kneel(b, ss(0.42, 0.78, t)); const down = ss(0.36, 0.7, t);
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1, g = v3(q * 0.235, 0.05, 0.42 + i * 0.05), hangAt = this.onChest(b, q * 0.32, 0.98, 0.25); b.hand[i].lerpVectors(hangAt, g, down); b.handQ[i].slerpQuaternions(grip(i, v3(q * 0.1, -1, 0.3), v3(q * 0.7, 0.2, 0.4)), grip(i, v3(q * 0.14, -0.17, 1), v3(0, 1, 0.17)), down); b.elb[i].set(q * 0.5, 0.2, -1); b.k[HOLD + i] = down; b.k[CURL + i] = mix(0.35, 0.05, down); }
    r.mix(a, b, ss(0.02, 0.44, t)); void hang;
    // Hips sink first; the feet roll up onto their toes and stay on the sand while the knees go down.
    r.pel.y = mix(a.pel.y, b.pel.y, ss(0, 0.32, t)); for (let i = 0; i < 2; i++) { const g = ss(0.04 + i * 0.05, 0.36 + i * 0.05, t); r.foot[i].lerpVectors(a.foot[i], b.foot[i], g); r.footQ[i].slerpQuaternions(a.footQ[i], b.footQ[i], g); r.foot[i].y += 0.1 * sin(PI * g); r.k[TOE + i] = 1.1 * sin(PI * g); }
    // The board drops flat on the sand beside them, fins up.
    const k = ss(0.0, 0.34, t), y = this.th - this.deck(0, 0) + 0.03; r.board.lerpVectors(a.board, v3(0.62 + this.hw * 0.5, y, 0.12), k); r.board.y = mix(a.board.y, y, clamp(t / 0.34) ** 2); r.board.x += 0.16 * bump(0, 0.3, t); r.boardQ.slerpQuaternions(a.boardQ, Q(0.12, 0, PI * 0.995), ss(0.08, 0.36, t)); r.k[FLAP] = 0.5;
  }

  // Sitting one-shots. `look` says where the other person is.

  private act(r: Rig, t: number, yaw: number, lean: number) {
    this.sit(r, 1); const on = ss(0, 0.16, t) * (1 - ss(0.78, 1, t)), y = clamp(this.s.look, -1.5, 1.5) * 0.62 * on; r.pelQ.premultiply(Q(y * 0.25, 0, 0)); r.chQ.copy(Q(y + yaw, 0.17 + lean, 0)); return { on, y };
  }
  private arm(r: Rig, i: number, x: number, y: number, z: number, k: number, curl: number, fingers?: Vector3, back?: Vector3) {
    const p = this.onChest(r, x, y, z), q = i ? -1 : 1; r.hand[i].lerp(p, k); r.elb[i].lerp(v3(q * 0.8, -0.6, -0.5), k); r.k[CURL + i] = mix(r.k[CURL + i], curl, k); r.k[HOLD + i] *= 1 - ss(0, 0.3, k); const was = r.handQ[i].clone();
    if (fingers && back) r.handQ[i].copy(grip(i, fingers, back).premultiply(r.chQ)); else this.follow(r, i, v3(q * 0.3, 1, 0.2).applyQuaternion(r.chQ), 0); r.handQ[i].slerpQuaternions(was, r.handQ[i].clone(), k);
  }
  private shout(r: Rig, t: number) {
    const beat = sin(t * TAU * 2.5) * ss(0.12, 0.25, t) * (1 - ss(0.7, 0.9, t)), { on } = this.act(r, t, 0, 0), k = on; r.chQ.multiply(Q(0.12 * k, 0.12 * k + 0.05 * beat, 0)); r.headQ.multiply(Q(0, -0.08 * k + 0.09 * beat, 0.05 * beat)); r.pel.z += 0.02 * k;
    this.arm(r, 1, -0.36, 1.68 + 0.09 * beat, 0.3 + 0.1 * beat, k, 0.7, v3(0.1, 1, 0.35), v3(-0.3, -0.1, -0.9)); this.arm(r, 0, 0.5, 1.28, 0.28 + 0.03 * beat, k * 0.9, 0.08, v3(0.75, 0.1, 0.65), v3(-0.1, -0.85, 0.5));
  }
  private splash(r: Rig, t: number) {
    const { on } = this.act(r, t, track(t, [[0, 0], [0.22, -0.55], [0.48, 0.42], [0.72, 0.25], [1, 0]]), 0.12), u = track(t, [[0, 0], [0.24, 0], [0.46, 1], [1, 1]]); r.chQ.premultiply(Q(0, 0, 0.16 * on * (1 - u)));
    // Hand sweeps through the water beside the rail and flings it forward.
    const p = v3(-mix(this.hw + 0.26, 0.2, u), track(u, [[0, -0.1], [0.35, -0.13], [0.7, 0.16], [1, 0.52]]), mix(-0.32, 0.56, u)); r.hand[1].lerp(p, on); r.elb[1].lerp(v3(-0.8, 0.5, -0.5), on); r.k[HOLD + 1] *= 1 - on; r.handQ[1].slerp(grip(1, v3(-0.25, mix(-0.9, 0.6, u), mix(0.1, 0.8, u)), v3(-0.3, 0.1 - 0.6 * u, -1)), on); r.k[CURL + 1] = 0.2;
    this.arm(r, 0, 0.42, 1.14, 0.2, on * 0.6, 0.2);
  }
  private shove(r: Rig, t: number) {
    const go = track(t, [[0, 0], [0.26, -0.35], [0.44, 1], [0.58, 0.92], [0.8, 0.2], [1, 0]]), { on } = this.act(r, t, 0, 0.26 * go); r.pel.z += 0.05 * go; r.headQ.multiply(Q(0, 0.1 * go, 0)); const z = mix(0.19, 0.55, clamp(go));
    for (let i = 0; i < 2; i++) { const q = i ? -1 : 1; this.arm(r, i, q * mix(0.21, 0.13, clamp(go)), 1.31, z - 0.03 * min(0, go), on, 0.05, v3(q * 0.18, 1, 0.3), v3(0, 0.3, -1)); r.elb[i].lerp(v3(q, -0.6, -0.4), on); }
  }
  private punch(r: Rig, t: number) {
    const go = track(t, [[0, 0], [0.28, -1], [0.45, 1], [0.56, 0.95], [0.82, 0.15], [1, 0]]), { on } = this.act(r, t, 0.62 * go, 0.1 + 0.12 * max(0, go)); r.pelQ.multiply(Q(0.12 * go, 0, 0)); r.headQ.multiply(Q(-0.1 * go, 0.05, 0)); const f = clamp(go), w = clamp(-go);
    this.arm(r, 1, mix(-0.29, -0.37, f) - 0.05 * w, mix(1.33, 1.5, f), mix(0.2, 0.5, f) - 0.24 * w, on, 1, v3(-0.55 * f, 0.1 * f, 1), v3(-0.35 - 0.2 * w, 1, 0)); r.elb[1].lerp(v3(-1, 0.05 - 0.4 * w, -0.4), on); this.arm(r, 0, 0.17, 1.42, 0.27 - 0.08 * f, on, 0.95, v3(-0.1, 0.9, 0.3), v3(0.3, 0.2, -0.9)); r.k[THUMB] = r.k[THUMB + 1] = 0.5 * on;
  }
  private hit(r: Rig, t: number) {
    const { a, b } = this, T = this.time; this.base(a); a.k[LEASH] = 1; this.sit(a, 1); this.base(b); b.k[LEASH] = 1; const snap = track(t, [[0, 0], [0.1, 1], [0.3, 0.7], [1, 0.4]]);
    // The head goes first, then the shoulders, then the weight slides off the right-hand rail and the legs come over.
    a.headQ.premultiply(Q(-0.9 * snap, 0, 0)).multiply(Q(0, -0.35 * snap, 0.3 * snap)); const lag = ss(0.03, 0.3, t); a.chQ.premultiply(Q(-0.5 * lag, 0, 0)).multiply(Q(0, -0.3 * lag, 0)); this.arm(a, 0, 0.5, 1.42, 0.25, lag, 0.15); this.arm(a, 1, -0.5, 1.2, -0.1, lag, 0.15);
    const over = track(t, [[0.12, 0], [0.45, 0.75], [0.75, 1.55], [1, 1.75]]), X = -(this.hw + 0.12), z = a.pel.z; b.pel.set(track(t, [[0.1, 0], [0.5, X * 0.6], [1, X - 0.28]]), track(t, [[0.1, 0.17], [0.42, 0.21], [0.7, 0.02], [1, -0.36]]), z); b.pelQ.copy(Q(-0.3 * lag, -0.35, 0).premultiply(Q(0, 0, over))); b.chQ.copy(b.pelQ).multiply(Q(-0.3, 0.3, 0.15)); b.headQ.copy(b.chQ).multiply(Q(-0.35, -0.1, 0.2)); this.limp(b, T * 2.6, 0.9);
    b.hand[0].y += 0.22 * bump(0.2, 0.9, t); this.legsAt(b, 0, 0.24, 0.55 + 0.1 * sin(t * 8), 0.42, 0.4); this.legsAt(b, 1, 0.22, 0.46, 0.34 + 0.1 * sin(t * 7), 0.5);
    r.mix(a, b, ss(0.16, 0.46, t)); r.foot[0].y += 0.55 * bump(0.12, 0.6, t); const tip = 0.5 * bump(0.16, 0.8, t); r.board.copy(a.board).add(v3(0.16 * ss(0.3, 1, t), 0.02 * tip, 0)); r.boardQ.copy(a.boardQ).slerp(new Quaternion(), ss(0.3, 0.9, t)).premultiply(Q(0, 0, tip));
  }
}
/** Rotation from b to a as an axis times an angle, the short way round. */
function rotVec(a: Quaternion, b: Quaternion, out: Vector3) { qA.copy(b).invert().premultiply(a); if (qA.w < 0) qA.set(-qA.x, -qA.y, -qA.z, -qA.w); const s = sqrt(max(0, 1 - qA.w * qA.w)), w = 2 * Math.acos(min(1, qA.w)); return s < 1e-6 ? out.set(0, 0, 0) : out.set(qA.x, qA.y, qA.z).multiplyScalar(w / s); }
