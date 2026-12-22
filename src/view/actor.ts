import { Euler, Quaternion, Vector3, type Group, type Scene } from 'three';
import type { Game } from '../game/state';
import { clamp, damp, smooth } from '../game/rng';
import { makeFigure } from '../surfer/body';
import { makeBoard, type BoardId } from '../surfer/boards';
import type { Ride } from '../surfer/ride';
import type { Figure, FigureStyle, PoseInput } from '../surfer/types';
import type { SharedUniforms } from '../world/uniforms';

export interface Placement { x: number; s: number; y: number; heading: number; pitch: number; tilt: number }

const e = new Euler(), q = new Quaternion();
/** One person with their board, placed on land, water or a wave face. */
export class Actor {
  readonly fig: Figure; readonly board: Group;
  private wet = 0; private rot = new Quaternion(); private fresh = true;
  constructor(shared: SharedUniforms, scene: Scene, style: FigureStyle, id: BoardId) {
    this.fig = makeFigure(shared, style); this.board = makeBoard(shared, id);
    this.fig.setBoard(id); this.fig.boardMount.add(this.board); scene.add(this.fig.root);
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
  snap() { this.fresh = true; }
  dispose() {
    this.board.traverse((m) => { const k = m as unknown as { geometry?: { dispose(): void }; material?: { dispose(): void } }; k.geometry?.dispose(); k.material?.dispose(); });
    this.fig.dispose();
  }
}

/** Board attitude on a sloping wave face, from the ride. */
export function rideAttitude(r: Ride): { pitch: number; tilt: number } {
  return { pitch: Math.atan(r.slope * Math.cos(r.heading)) * 0.92, tilt: Math.atan(r.slope * Math.sin(r.heading)) * 0.8 };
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
        p.y -= d.kind === 'duck' ? down * down * (0.35 + 0.75 * g.spec.diveDepth) : down * 0.12; break;
      }
      case 'ride': {
        const r = g.ride!, a = rideAttitude(r); p.pitch = a.pitch; p.tilt = a.tilt;
        this.weight = damp(this.weight, inp.my, 5, dt); pose = ridePose(r, clamp(look, -1.5, 1.5)); pose.weight = this.weight; break;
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
    return p;
  }
  private deadT = 0;
}
