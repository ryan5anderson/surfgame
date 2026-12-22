import { Euler, Matrix4, Quaternion, Vector3, Vector4, type Group, type Scene } from 'three';
import type { Game } from '../game/state';
import { clamp, damp, smooth } from '../game/rng';
import { makeFigure } from '../surfer/body';
import { BOARDS, makeBoard, outline, type BoardId } from '../surfer/boards';
import type { Ride } from '../surfer/ride';
import type { Figure, FigureStyle, PoseInput } from '../surfer/types';
import type { SharedUniforms } from '../world/uniforms';
import { Wake } from './wake';

export interface Placement { x: number; s: number; y: number; heading: number; pitch: number; tilt: number }

const e = new Euler(), q = new Quaternion();
/** One person with their board, placed on land, water or a wave face. */
export class Actor {
  readonly fig: Figure; readonly board: Group; readonly wake: Wake;
  private wet = 0; private rot = new Quaternion(); private fresh = true;
  constructor(protected shared: SharedUniforms, scene: Scene, style: FigureStyle, private id: BoardId) {
    this.fig = makeFigure(shared, style); this.board = makeBoard(shared, id);
    this.fig.setBoard(id); this.fig.boardMount.add(this.board); scene.add(this.fig.root); this.wake = new Wake(shared, scene, this.fig.root, BOARDS[id]);
  }
  place(p: Placement, pose: PoseInput, dt: number, o: { ground?: { y: number; slope: number } | null; wet?: boolean; spin?: Quaternion | null; visible?: boolean } = {}) {
    const root = this.fig.root; root.visible = o.visible ?? true;
    root.position.set(p.x, p.y, -p.s);
    e.set(-p.pitch, Math.PI - p.heading, p.tilt, 'YXZ'); q.setFromEuler(e); if (o.spin) q.multiply(o.spin);
    if (this.fresh) this.rot.copy(q); else this.rot.slerp(q, 1 - Math.exp(-18 * dt)); root.quaternion.copy(this.rot);
    this.wet = o.wet ? 1 : damp(this.wet, 0, 0.03, dt); this.fig.setWet(this.wet);
    const g = o.ground; this.fig.setGround(g ? g.y : null, -p.s, g ? g.slope : 0);
    this.fig.pose(pose, dt, this.fresh); this.fresh = false;
  }
  /** Tells the water where this deck is, so it is never drawn over it. */
  protected keepDry(on: boolean) {
    const u = this.shared.u, z = BOARDS[this.id]; (u.uDrySize.value as Vector4).set(z.width * 0.5, z.len * 0.5, on ? 1 : 0, 0.3); if (!on) return;
    this.fig.root.updateMatrixWorld(true); (u.uDry.value as Matrix4).copy(this.board.matrixWorld).invert();
    const o = u.uDryOut.value as number[]; for (let i = 0; i < 17; i++) o[i] = outline(this.id, i / 16) * 0.97;
  }
  snap() { this.fresh = true; }
  dispose() {
    this.board.traverse((m) => { const k = m as unknown as { geometry?: { dispose(): void }; material?: { dispose(): void } }; k.geometry?.dispose(); k.material?.dispose(); });
    this.wake.dispose(); this.fig.dispose();
  }
}

/** How a board of this length lies on the wave: resting on the water at nose and tail instead of cutting through it. */
export function rideAttitude(r: Ride): { pitch: number; tilt: number; y: number } {
  const L = r.spec.len, sx = Math.sin(r.heading), cs = Math.cos(r.heading), at = (d: number, e = 0) => r.surfaceAt(r.x + sx * d + cs * e, r.s + cs * d - sx * e);
  const f = L * 0.36, b = -L * 0.40, yf = at(f), yb = at(b), k = (yf - yb) / (f - b), w = r.spec.width * 0.5, roll = (at(0, -w) - at(0, w)) / (2 * w);
  const tilt = clamp(Math.atan(roll), -0.95, 0.95) * 0.92, across = Math.tan(tilt);
  let y = -9; for (let i = 0; i <= 6; i++) { const d = b + ((f - b) * i) / 6; for (let j = -1; j <= 1; j++) y = Math.max(y, at(d, j * w * 0.8) - k * d + across * j * w * 0.8 - (j ? 0.03 : 0)); }
  return { pitch: Math.atan(k), tilt, y: y - 0.01 };
}
export function ridePose(r: Ride, look: number): PoseInput {
  const p: PoseInput = { name: 'ride', t: 0, lean: r.lean, turn: r.turn, crouch: r.crouch, weight: 0, look, effort: 0 };
  if (r.status === 'prone') return { ...p, name: 'sprint', t: r.time * 1.2, effort: 0.8 };
  if (r.status === 'popup') return { ...p, name: 'popup', t: r.popT };
  if (r.nose > 0.25) return { ...p, name: 'nose', t: r.nose };
  if (r.inTube) return { ...p, name: 'tube', lean: -r.dir * Math.max(0.3, Math.abs(r.lean)) }; // reach for the wave side
  return p;
}

const spin = new Quaternion(), axis = new Vector3();
/** Reads the game and decides what the player's body is doing. */
export class PlayerActor extends Actor {
  private fallT = 0; private tum = new Quaternion(); weight = 0;
  private endT = 9; private popped = 0;
  update(g: Game, dt: number, look: number, inp: { my: number; mx: number }, viewPitch: number) {
    const p: Placement = { x: g.x, s: g.s, y: g.y, heading: g.heading, pitch: 0, tilt: 0 };
    let pose: PoseInput = { name: 'stand', t: 0, lean: 0, turn: 0, crouch: 0.2, weight: 0, look: clamp(look, -1.4, 1.4), effort: clamp(1 - g.stamina) * 0.8 };
    let ground: { y: number; slope: number } | null = null, wet = g.inWater, turn: Quaternion | null = null;
    this.endT += dt;
    switch (g.mode) {
      case 'beach': case 'done': {
        const sea = g.s > -3 ? g.field.heightAt(g.x, g.s) : -9;
        if (g.wadeDepth > 0.4) { pose.name = 'wade'; pose.t = g.walked; p.y = Math.max(sea + 0.04, g.y + 0.4); pose.depth = p.y - g.y; }
        else { pose.name = g.v > 2.6 ? 'run' : g.v > 0.12 ? 'walk' : 'stand'; pose.t = g.walked; ground = g.wadeDepth > 0.05 ? null : { y: g.y, slope: 0.055 }; }
        wet = g.wadeDepth > 0.25; break;
      }
      case 'rest': pose.name = 'collapse'; pose.t = clamp(g.restT / 1.6); if (g.restT > 7.6) pose.t = clamp((9 - g.restT) / 1.4); ground = { y: g.y, slope: 0.055 }; break;
      case 'paddle': case 'foam': {
        p.pitch = g.pitch; p.tilt = g.tilt; p.y += 0.075; // boards float on top, not in
        const sitting = g.idle > 0.9 && g.mode === 'paddle';
        pose.name = sitting ? 'sit' : g.effort > 0.6 ? 'sprint' : 'paddle'; pose.t = g.strokes; pose.effort = Math.max(pose.effort, g.effort * 0.7); pose.lean = clamp(inp.mx * 0.35, -1, 1); break;
      }
      case 'dive': {
        const d = g.dive!, t = g.diveT, down = Math.sin(Math.PI * clamp(t * 1.02));
        pose.name = d.kind; pose.t = t; p.pitch = g.pitch * (1 - down); p.tilt = g.tilt * (1 - down);
        // A duck dive goes nose first: the bow is pushed under, the body follows, and the bow comes up on the far side.
        if (d.kind === 'duck') { p.pitch -= 0.5 * Math.sin(clamp(t * 1.05) * Math.PI * 2); p.y -= smooth(0.1, 0.46, t) * (1 - smooth(0.62, 0.98, t)) * (0.35 + 0.75 * g.spec.diveDepth); } else p.y -= down * 0.12;
        break;
      }
      case 'ride': {
        const r = g.ride!, a = rideAttitude(r); p.pitch = a.pitch; p.tilt = a.tilt; p.y = a.y;
        this.weight = damp(this.weight, inp.my, 5, dt); pose = ridePose(r, clamp(look, -1.5, 1.5)); pose.weight = this.weight; pose.tiltRoll = a.tilt; pose.tiltPitch = a.pitch; break;
      }
      case 'under': {
        const h = g.hold!; if (h.time < dt * 2) { this.fallT = 0; this.tum.identity(); }
        this.fallT += dt;
        if (this.fallT < 0.75) { pose.name = 'fall'; pose.t = this.fallT / 0.75; p.y += 0.5 * (1 - this.fallT / 0.75); }
        else if (h.phase === 'tumble') { pose.name = 'tumble'; pose.t = h.time; }
        else { pose.name = 'swim'; pose.t = h.time; p.pitch = viewPitch; this.tum.slerp(spin.identity(), 1 - Math.exp(-3 * dt)); }
        if (h.phase === 'tumble') { const k = 3.4 * (1 - 0.6 * h.time / h.tumbleFor); axis.set(Math.sin(h.time * 1.3) + 0.8, 0.5 * Math.cos(h.time * 0.9), Math.sin(h.time * 0.7 + 1)).normalize(); this.tum.multiply(spin.setFromAxisAngle(axis, k * dt)); }
        turn = this.tum; break;
      }
      case 'float': pose.name = 'float'; pose.t = g.floatT; p.pitch = g.pitch * 0.5; pose.effort = 1; break;
      case 'dead': pose.name = 'tumble'; pose.t = 3 + performance.now() * 0.0002; p.y -= Math.min(2.5, this.deadT * 0.35); this.deadT += dt; turn = this.tum; break;
    }
    void smooth; void this.popped;
    this.place(p, pose, dt, { ground, wet, spin: turn });
    { const f = g.field, wading = g.mode === 'beach' && g.wadeDepth > 0.12, sp = wading ? f.surface(g.x, g.s) : null, want = sp && sp.b > 0.6 && sp.H > 0.2 ? 1 : 0; this.soak = damp(this.soak, want, want ? 9 : 2, dt);
      const y = f.heightAt(g.x, g.s); this.fig.setFoam(y + 0.03, -g.s, clamp((f.heightAt(g.x, g.s - 0.3) - f.heightAt(g.x, g.s + 0.3)) / 0.6, -0.8, 0.8), wading ? this.soak : 0); }
    this.keepDry(g.mode === 'paddle' || (g.mode === 'ride' && g.ride?.status !== 'wipe'));
    this.wake.update(dt, g.ride, g.mode === 'ride' || g.mode === 'paddle' || g.mode === 'foam', pose.lean);
    return p;
  }
  private deadT = 0; private soak = 0;
}
