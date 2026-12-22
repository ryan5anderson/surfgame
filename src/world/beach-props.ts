import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, Color, CylinderGeometry, IcosahedronGeometry, InstancedMesh, Mesh, Points, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, type IUniform,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, range, rng } from '../game/rng';
import { Builder, tube } from './beach-build';
import { noise2 } from './beach-noise';
import { HEIGHT_GLSL } from './beach-sand';
import { litMaterial } from './lit';
import type { SharedUniforms } from './uniforms';

const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
const rb = (w: number, h: number, d: number, r = 0.04, s = 2) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.05, h / 2.05, d / 2.05));
const cyl = (r0: number, r1: number, h: number, n = 10) => new CylinderGeometry(r0, r1, h, n);

/** Shapes to be lit, shapes that glow, and lamp positions, all in local space: front faces -Z (the sea), ground at y = 0. */
export interface Prop { lit: BufferGeometry; glow?: BufferGeometry; lamps: { p: Vector3; size: number }[]; bulbs: Vector3[] }

const WOOD = 0xc9a58c, WOOD_D = 0x7d5a62, CREAM = 0xfff0dc, MINT = 0x6fe0c4, PINK = 0xff8fc0, TEAL = 0x1f9db0, VIOLET = 0x7a5cf0, NAVY = 0x1c2470, WARM = new Color(1, 0.6, 0.24);

/** A surfboard standing on its tail, tip up. */
export function standingBoard(h: number, base: number, stripe: number, kind: number): BufferGeometry {
  const g = new SphereGeometry(1, 12, 34), p = g.getAttribute('position') as BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = y * 0.5 + 0.5; // 0 tail .. 1 nose
    const wide = 0.255 * Math.pow(Math.max(0, Math.sin(Math.PI * clamp(0.10 + t * 0.9))), kind ? 0.5 : 0.72), l = Math.hypot(p.getX(i), p.getZ(i)) || 1;
    const cx = p.getX(i) / l, cz = p.getZ(i) / l, edge = Math.min(1, l * 3);
    p.setXYZ(i, Math.sign(cx) * Math.pow(Math.abs(cx), 0.8) * wide * edge, t * h, Math.sign(cz) * Math.pow(Math.abs(cz), 0.7) * 0.036 * edge + 0.10 * Math.pow(Math.max(0, t - 0.62) / 0.38, 2) + 0.03 * Math.pow(1 - t, 3));
  }
  g.computeVertexNormals();
  const a = new Color(base), b = new Color(stripe);
  return new Builder().addFaces(g, (q) => (kind === 0 ? (Math.abs(q.y / h - 0.62) < 0.06 || Math.abs(q.y / h - 0.48) < 0.025 ? b : a) : kind === 1 ? (q.y / h > 0.7 || q.y / h < 0.16 ? b : a) : Math.abs(q.x) < 0.075 && q.y / h > 0.05 && q.y / h < 0.93 ? b : a), 12).build();
}

export function makeShack(): Prop {
  const b = new Builder(), glow = new Builder(), r = rng(9), bulbs: Vector3[] = [];
  const W = 5.0, D = 3.4, H = 2.55, Y = 0.62; // deck height
  for (let i = 0; i < 17; i++) b.add(rb(0.42, 0.09, 5.6, 0.03, 1), new Color(WOOD).multiplyScalar(range(r, 0.72, 0.98)), [-3.5 + i * 0.44, Y - 0.05, -0.55]);
  for (const x of [-3.3, -1.1, 1.1, 3.3]) for (const z of [-3.05, -0.4, 1.9]) b.add(cyl(0.1, 0.12, 1.5, 9), WOOD_D, [x, Y - 0.82, z]);
  b.add(rb(7.4, 0.16, 0.12), WOOD_D, [0, Y - 0.2, -3.28]);
  for (let i = 0; i < 3; i++) b.add(rb(1.7, 0.08, 0.4, 0.03, 1), WOOD, [-2.1, 0.46 - i * 0.2, -3.55 - i * 0.36]);
  for (const x of [-2.9, -1.3]) b.add(rb(0.09, 0.26, 1.75, 0.03, 1), WOOD_D, [x, 0.2, -3.92], [-0.507, 0, 0]);
  // Walls of upright planks in faded paint. The front has a wide counter opening.
  const paint = (i: number) => new Color(MINT).lerp(new Color(i % 5 === 2 ? 0xbff4e2 : TEAL), 0.12 + 0.3 * r());
  const plank = (x: number, z: number, y0: number, y1: number, rot: number, i: number) => b.add(rb(0.29, y1 - y0, 0.09, 0.03, 1), paint(i), [x, Y + (y0 + y1) / 2, z], [0, rot, 0]);
  const n = Math.round(W / 0.295);
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + ((i + 0.5) * W) / n, door = x > -2.25 && x < -1.3, win = x > -0.75 && x < 2.1;
    if (win) { plank(x, -D / 2, 0, 1.0, 0, i); plank(x, -D / 2, 2.02, H, 0, i); } else if (door) plank(x, -D / 2, 2.05, H, 0, i); else plank(x, -D / 2, 0, H, 0, i);
    plank(x, D / 2, 0, H, 0, i + 3);
  }
  const m = Math.round(D / 0.295);
  for (let i = 0; i < m; i++) { const z = -D / 2 + ((i + 0.5) * D) / m; plank(-W / 2, z, 0, H, Math.PI / 2, i); plank(W / 2, z, 0, H, Math.PI / 2, i + 1); }
  for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2]]) b.add(rb(0.2, H + 0.1, 0.2, 0.05), CREAM, [x, Y + H / 2, z]);
  // Counter, frame, door.
  b.add(rb(3.2, 0.09, 0.62, 0.04), CREAM, [0.68, Y + 1.03, -D / 2 - 0.16]); b.add(rb(3.1, 0.12, 0.16), CREAM, [0.68, Y + 2.03, -D / 2 - 0.03]);
  b.add(rb(0.12, 1.1, 0.16), CREAM, [-0.82, Y + 1.52, -D / 2 - 0.03]); b.add(rb(0.12, 1.1, 0.16), CREAM, [2.18, Y + 1.52, -D / 2 - 0.03]);
  b.add(rb(0.95, 2.02, 0.08, 0.04), PINK, [-1.78, Y + 1.02, -D / 2 + 0.02]); b.add(new SphereGeometry(0.05, 8, 6), CREAM, [-1.45, Y + 1.0, -D / 2 - 0.05]);
  // Warm room behind the opening, with things on the shelf as silhouettes.
  glow.add(new BoxGeometry(2.95, 1.0, 0.02), (p) => WARM.clone().multiplyScalar(0.7 + 0.9 * Math.exp(-Math.pow((p.x - 0.7) / 0.9, 2) - Math.pow((p.y - Y - 1.9) / 0.6, 2))), [0.68, Y + 1.52, -D / 2 + 0.5]);
  b.add(rb(2.9, 0.05, 0.2), 0x3a1430, [0.68, Y + 1.3, -D / 2 + 0.36]);
  for (let i = 0; i < 9; i++) b.add(i % 3 ? cyl(0.045, 0.055, range(r, 0.16, 0.28), 8) : new SphereGeometry(0.085, 10, 8), [0x24103c, 0x3b1550, 0x122a5c][i % 3], [-0.55 + i * 0.31, Y + 1.44, -D / 2 + 0.34]);
  // Awning in stripes, propped on two poles.
  for (let i = 0; i < 12; i++) b.add(rb(0.285, 0.05, 1.5, 0.024, 1), i % 2 ? CREAM : PINK, [-0.89 + i * 0.285, Y + 2.02, -D / 2 - 0.78], [-0.3, 0, 0]);
  for (let i = 0; i < 12; i++) b.add(new SphereGeometry(0.142, 9, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), i % 2 ? CREAM : PINK, [-0.89 + i * 0.285, Y + 1.80, -D / 2 - 1.49], [0, 0, 0], [1, 0.8, 0.25]);
  for (const x of [-0.95, 2.3]) b.add(cyl(0.03, 0.03, 1.8, 8), CREAM, [x, Y + 0.9, -D / 2 - 1.45]);
  // Thatched roof: three soft shaggy layers.
  for (let k = 0; k < 3; k++) {
    const s = 1 - k * 0.27, y = Y + H + 0.02 + k * 0.46, N = 72, prof: number[][] = [[1, -0.16], [1.02, -0.05], [0.93, 0.13], [0.68, 0.48], [0.4, 0.84]], pos: number[] = [], idx: number[] = [];
    for (let j = 0; j < prof.length; j++) for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), sq = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(q), 5), -0.2), shag = j < 2 ? 0.05 * Math.sin(i * 2.7 + k) + 0.05 * Math.sin(i * 7.1) : 0.02 * Math.sin(i * 2.7 + k);
      pos.push(c * sq * (3.15 * s) * prof[j][0], prof[j][1] * 1.05 + shag * (j < 2 ? 1 : 0.4), q * sq * (2.35 * s) * prof[j][0]);
      if (j < prof.length - 1 && i < N) { const o = j * (N + 1) + i; idx.push(o, o + N + 1, o + 1, o + 1, o + N + 1, o + N + 2); }
    }
    const top = pos.length / 3; pos.push(0, 1.02, 0); for (let i = 0; i < N; i++) idx.push((prof.length - 1) * (N + 1) + i, top, (prof.length - 1) * (N + 1) + i + 1);
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
    const lo = new Color(0x6a3f5c), hi = new Color(0xd8c3b4);
    b.add(g, (p) => lo.clone().lerp(hi, clamp((p.y - y + 0.16) * 1.5) * (0.75 + 0.25 * Math.sin(Math.atan2(p.z, p.x) * 60))), [0, y, 0]);
  }
  b.add(new CapsuleGeometry(0.16, 1.5, 4, 10), 0xd8c3b4, [0, Y + H + 1.86, 0], [0, 0, Math.PI / 2]);
  // Two bar stools, a crate, boards against the side.
  for (const x of [0.1, 1.2]) { b.add(cyl(0.2, 0.2, 0.09, 16), PINK, [x, Y + 0.72, -D / 2 - 0.85]); b.add(cyl(0.035, 0.05, 0.7, 8), CREAM, [x, Y + 0.35, -D / 2 - 0.85]); b.add(cyl(0.19, 0.21, 0.04, 14), CREAM, [x, Y + 0.02, -D / 2 - 0.85]); }
  b.add(standingBoard(2.35, CREAM, VIOLET, 0), 0xffffff, [2.95, Y, -1.1], [0.14, -1.35, 0]); 
  // String lights: from the roof corners out to a pole by the steps.
  b.add(cyl(0.045, 0.06, 3.5, 8), CREAM, [-4.6, 1.5, -4.3]);
  const wire = (a: Vector3, c: Vector3, sag: number, k: number) => {
    const pts: Vector3[] = []; for (let i = 0; i <= 18; i++) { const t = i / 18; pts.push(a.clone().lerp(c, t).add(v(0, -sag * 4 * t * (1 - t), 0))); }
    b.add(tube(pts, pts.map(() => 0.012), 4, false), NAVY);
    for (let i = 1; i < k; i++) { const t = i / k, p = a.clone().lerp(c, t).add(v(0, -sag * 4 * t * (1 - t) - 0.075, 0)); glow.add(new SphereGeometry(0.058, 8, 6), WARM.clone().multiplyScalar(3), [p.x, p.y, p.z]); bulbs.push(p); }
  };
  wire(v(-4.6, 3.2, -4.3), v(-3.0, Y + H - 0.12, -2.35), 0.25, 6); wire(v(-3.0, Y + H - 0.12, -2.38), v(3.0, Y + H - 0.12, -2.38), 0.22, 14); wire(v(3.0, Y + H - 0.12, -2.38), v(5.6, 3.3, -3.6), 0.25, 8);
  b.add(cyl(0.045, 0.06, 3.7, 8), CREAM, [5.6, 1.55, -3.6]);
  return { lit: b.build(), glow: glow.build(), lamps: [{ p: v(0.7, Y + 1.45, -D / 2 - 0.9), size: 1 }], bulbs };
}

/** Simple stand-in used only to cast the shack's shadow. */
export function shackShadow(): BufferGeometry {
  const b = new Builder();
  b.add(new BoxGeometry(5, 3.2, 3.4), 0, [0, 1.6, 0]); b.add(new CylinderGeometry(0.6, 3.6, 1.7, 14), 0, [0, 4, 0], [0, 0, 0], [1, 1, 0.75]); b.add(new BoxGeometry(7.4, 0.12, 5.6), 0, [0, 0.58, -0.55]);
  b.add(cyl(0.05, 0.05, 3.4, 5), 0, [-4.6, 1.6, -4.3]); b.add(cyl(0.05, 0.05, 3.4, 5), 0, [5.6, 1.6, -3.6]);
  return b.build();
}

/** The same for the lifeguard tower. */
export function towerShadow(): BufferGeometry {
  const b = new Builder(), F = 2.35;
  for (const x of [-1.35, 1.35]) for (const z of [-1.25, 1.25]) b.add(cyl(0.085, 0.085, F, 5), 0, [x, F / 2, z]);
  b.add(new BoxGeometry(3.5, 0.14, 3.7), 0, [0, F, -0.25]); b.add(new BoxGeometry(2.5, 2.1, 2.1), 0, [0, F + 1.1, 0.4]); b.add(new BoxGeometry(3.6, 0.4, 3.5), 0, [0, F + 2.4, 0.25]); b.add(new BoxGeometry(1.15, 0.1, 4.6), 0, [0, F / 2 - 0.16, 3.4], [0.63, 0, 0]);
  return b.build();
}

/** Paper lantern on a driftwood pole. */
export function makeLantern(): Prop {
  const b = new Builder(), glow = new Builder(), H = 2.15;
  b.add(tube([v(0, -0.5, 0), v(0.05, 0.9, 0), v(0, H + 0.35, 0.02), v(0.12, H + 0.55, -0.1), v(0.34, H + 0.5, -0.26)], [0.055, 0.05, 0.04, 0.034, 0.026], 7), WOOD);
  b.add(cyl(0.008, 0.008, 0.2, 5), NAVY, [0.33, H + 0.4, -0.25]); b.add(cyl(0.07, 0.07, 0.03, 10), NAVY, [0.33, H + 0.3, -0.25]); b.add(cyl(0.06, 0.06, 0.03, 10), NAVY, [0.33, H - 0.05, -0.25]);
  glow.add(new SphereGeometry(0.185, 14, 10), (p) => WARM.clone().multiplyScalar(1.5 + 0.35 * Math.cos((p.y - H) * 110)), [0.33, H + 0.125, -0.25], [0, 0, 0], [1, 0.92, 1]);
  return { lit: b.build(), glow: glow.build(), lamps: [{ p: v(0.33, H + 0.1, -0.25), size: 0.6 }], bulbs: [v(0.33, H + 0.125, -0.25)] };
}

/** Small lighthouse for the right-hand headland. */
export function makeLighthouse(): Prop {
  const b = new Builder(), glow = new Builder();
  b.add(cyl(1.15, 1.9, 9.5, 20), (p) => new Color(Math.sin(p.y * 1.32 + 0.6) > 0.35 ? PINK : CREAM), [0, 3.4, 0]); b.add(cyl(1.75, 1.45, 0.4, 20), CREAM, [0, 8.3, 0]);
  b.add(new SphereGeometry(1.15, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), VIOLET, [0, 9.9, 0]); b.add(new SphereGeometry(0.2, 8, 6), CREAM, [0, 11.15, 0]);
  for (let i = 0; i < 6; i++) b.add(cyl(0.07, 0.07, 1.5, 6), CREAM, [Math.cos(i * 1.047) * 0.98, 9.2, Math.sin(i * 1.047) * 0.98]);
  glow.add(cyl(0.8, 0.8, 1.35, 14), WARM.clone().multiplyScalar(2.6), [0, 9.2, 0]);
  return { lit: b.build(), glow: glow.build(), lamps: [], bulbs: [v(0, 9.2, 0)] };
}

export function makeTower(): Prop {
  const b = new Builder(), glow = new Builder(), F = 2.35; // floor height
  const leg = (x: number, z: number, x1: number, z1: number, y0 = -0.8, y1 = F, r = 0.085) => b.add(tube([v(x, y0, z), v((x + x1) / 2, (y0 + y1) / 2, (z + z1) / 2), v(x1, y1, z1)], [r, r, r], 9), CREAM);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(sx * 1.55, sz * 1.45, sx * 1.2, sz * 1.1);
  for (const sz of [-1, 1]) { leg(-1.48, sz * 1.36, 1.24, sz * 1.14, 0.5, F - 0.15, 0.05); leg(1.48, sz * 1.36, -1.24, sz * 1.14, 0.5, F - 0.15, 0.05); }
  for (const sx of [-1, 1]) leg(sx * 1.48, -1.36, sx * 1.24, 1.14, 0.5, F - 0.15, 0.05);
  b.add(rb(3.5, 0.14, 3.7, 0.05), PINK, [0, F, -0.25]);
  b.add(rb(3.7, 0.12, 0.1), CREAM, [0, F - 0.04, -2.12]);
  // Cabin set back on the platform, rounded like a toy.
  b.add(rb(2.5, 1.15, 2.1, 0.12, 3), PINK, [0, F + 0.62, 0.4]);
  b.add(rb(2.56, 0.12, 2.16, 0.05), CREAM, [0, F + 1.2, 0.4]);
  for (const [x, z] of [[-1.16, -0.56], [1.16, -0.56], [-1.16, 1.36], [1.16, 1.36], [0, -0.58], [-1.17, 0.4], [1.17, 0.4]]) b.add(rb(0.13, 0.95, 0.13, 0.05), CREAM, [x, F + 1.68, z]);
  b.add(rb(2.3, 0.9, 0.05), 0x2a2f9c, [0, F + 1.68, 1.36]);
  glow.add(new BoxGeometry(2.2, 0.86, 1.8), (p) => WARM.clone().multiplyScalar(0.35 + 0.7 * Math.exp(-p.distanceToSquared(v(0, F + 2.0, 0.2)) * 1.4)), [0, F + 1.68, 0.4]);
  // Roof: a soft curved shell with a wide brim.
  const big = new BoxGeometry(3.6, 0.13, 3.5, 16, 1, 16), bp = big.getAttribute('position') as BufferAttribute;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i) / 1.8, z = bp.getZ(i) / 1.75; bp.setY(i, bp.getY(i) + 0.52 * (1 - x * x) * (1 - 0.35 * z * z) - 0.05 * z); }
  big.computeVertexNormals();
  b.add(big, (p) => new Color(Math.abs(p.x) < 0.42 ? CREAM : MINT), [0, F + 2.2, 0.25]);
  // Railing, ramp, float, flag.
  for (const x of [-1.62, 1.62]) { for (const z of [-1.95, -1.15]) b.add(cyl(0.045, 0.045, 0.95, 8), CREAM, [x, F + 0.5, z]); b.add(tube([v(x, F + 0.95, -2.0), v(x, F + 0.95, -0.5)], [0.05, 0.05], 8), CREAM); }
  for (const x of [-0.8, 0, 0.8]) b.add(cyl(0.04, 0.04, 0.95, 8), CREAM, [x, F + 0.5, -2.0]);
  b.add(tube([v(-1.62, F + 0.95, -2.0), v(1.62, F + 0.95, -2.0)], [0.05, 0.05], 8), CREAM); b.add(tube([v(-1.62, F + 0.5, -2.0), v(1.62, F + 0.5, -2.0)], [0.035, 0.035], 8), CREAM);
  const RL = 4.6, ra = Math.asin((F + 0.35) / RL), rz = 1.55 + (Math.cos(ra) * RL) / 2;
  b.add(rb(1.15, 0.1, RL, 0.04), 0xd9b8a8, [0, F / 2 - 0.16, rz], [ra, 0, 0]);
  for (let i = 0; i < 9; i++) { const t = (i + 0.7) / 9.4; b.add(rb(1.1, 0.05, 0.09, 0.02, 1), WOOD_D, [0, F + 0.04 - t * (F + 0.35) + 0.02, 1.55 + Math.cos(ra) * RL * t], [ra, 0, 0]); }
  b.add(new TorusGeometry(0.3, 0.085, 10, 26), (p) => new Color(Math.sin(Math.atan2(p.y - F - 0.62, p.x - 0.75) * 4) > 0 ? CREAM : 0xff5a9a), [0.75, F + 0.62, -0.72]);
  b.add(cyl(0.03, 0.035, 2.4, 8), CREAM, [1.62, F + 3.1, 1.3]);
  glow.add(new SphereGeometry(0.09, 10, 8), WARM.clone().multiplyScalar(4), [0, F + 2.08, -1.2]);
  return { lit: b.build(), glow: glow.build(), lamps: [{ p: v(0, F + 1.9, -1.25), size: 0.5 }], bulbs: [v(0, F + 2.08, -1.2)] };
}

/** Van body, lofted from rounded sections. The paintwork (windows, two tones, trim) is drawn in the shader so its edges are crisp. */
export function makeVan(): { body: BufferGeometry; extra: BufferGeometry; glow: BufferGeometry } {
  const L = 4.3, NS = 40, NR = 44, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= NS; i++) {
    const t = i / NS, x = (t - 0.5) * L, u = Math.abs(t - 0.5) * 2, end = Math.pow(Math.max(0, 1 - Math.pow(u, 7)), 1 / 3.2);
    for (let j = 0; j <= NR; j++) {
      const a = (j / NR) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 0.42, cz = Math.sign(c) * Math.pow(Math.abs(c), e), cy = Math.sign(s) * Math.pow(Math.abs(s), e);
      const y = 0.36 + 0.82 * (1 + cy * lerp(0.86, 1, end)), up = clamp((y - 1.05) / 0.95), w = 0.86 - 0.13 * up * up;
      const front = x > 0 ? 0.20 * up * up : 0.05 * up * up; // windscreen leans back a little
      pos.push(x * (1 - front * u * 0.5), y, cz * w * (0.02 + 0.98 * end));
      if (i < NS && j < NR) { const o = i * (NR + 1) + j; idx.push(o, o + 1, o + NR + 1, o + 1, o + NR + 2, o + NR + 1); }
    }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  const b = new Builder(), glow = new Builder();
  for (const x of [-1.32, 1.28]) for (const z of [-0.74, 0.74]) {
    b.add(new TorusGeometry(0.235, 0.105, 12, 24), 0x15124a, [x, 0.335, z]); b.add(cyl(0.2, 0.2, 0.13, 20), CREAM, [x, 0.335, z], [Math.PI / 2, 0, 0]); b.add(new SphereGeometry(0.1, 12, 8), 0xcfd6ff, [x, 0.335, z + Math.sign(z) * 0.05], [0, 0, 0], [1, 1, 0.6]);
  }
  for (const x of [2.13, -2.14]) b.add(new CapsuleGeometry(0.065, 1.45, 4, 10), CREAM, [x, 0.55, 0], [Math.PI / 2, 0, 0]);
  for (const z of [-0.56, 0.56]) { b.add(new TorusGeometry(0.13, 0.028, 8, 20), CREAM, [2.08, 0.93, z], [0, Math.PI / 2, 0]); glow.add(new SphereGeometry(0.115, 12, 8), new Color(1, 0.85, 0.55).multiplyScalar(0.7), [2.07, 0.93, z], [0, 0, 0], [0.45, 1, 1]); }
  b.add(rb(3.7, 0.34, 1.36, 0.1), 0x0e0c34, [0, 0.46, 0]); // dark underside, so you cannot see through
  // Roof rack with boards.
  for (const x of [-0.95, 0.75]) { b.add(rb(0.05, 0.05, 1.5), CREAM, [x, 2.13, 0]); for (const z of [-0.66, 0.66]) b.add(rb(0.05, 0.2, 0.05), CREAM, [x, 2.04, z]); }
  b.add(standingBoard(2.9, CREAM, TEAL, 2), 0xffffff, [1.35, 2.2, -0.3], [0, Math.PI / 2, Math.PI / 2]);
  b.add(standingBoard(2.5, 0xffc4dd, VIOLET, 1), 0xffffff, [1.2, 2.2, 0.32], [0, Math.PI / 2, Math.PI / 2]);
  return { body: g, extra: b.build(), glow: glow.build() };
}
export const VAN_PAINT = /* glsl */ `
  vec3 q=vL; float ay=abs(q.z);
  float belt=1.18-.62*pow(smoothstep(1.2,2.15,q.x),1.5)*(1.-smoothstep(.0,.72,ay)); // the V on the nose
  float aa=max(fwidth(q.x)+fwidth(q.y)+fwidth(q.z),.004);
  vec3 lowC=vec3(.03,.50,.55),topC=vec3(1.,.90,.76);
  base=mix(lowC,topC,smoothstep(-aa,aa,q.y-belt));
  float trim=1.-smoothstep(.014,.014+aa,abs(q.y-belt)); base=mix(base,vec3(1.,.95,.9),trim);
  gloss=.62;
  #define RB(p,c,h,r) (length(max(abs((p)-(c))-(h)+(r),0.))-(r))
  float side=step(.5,abs(N.z)); float win=9.;
  for(int i=0;i<4;i++){ float cx=-1.50+float(i)*.93; win=min(win,RB(q.xy,vec2(cx,1.52),vec2(.39,.215),.09)); }
  win=mix(9.,win,side);
  float endW=RB(vec2(abs(q.z),q.y),vec2(.355,1.53),vec2(.31,.225),.09); endW=max(endW,1.7-abs(q.x)); if(side<.5) win=min(win,endW);
  float glass=1.-smoothstep(-aa,aa,win); float seal=(1.-smoothstep(.02,.02+aa,abs(win)))*.8;
  float door=min(abs(q.x-.98),min(abs(q.x-.06),abs(q.x+.86))); door=(1.-smoothstep(.006,.006+aa,door))*side*step(.62,q.y)*step(q.y,1.8); base*=1.-door*.5;
  base=mix(base,vec3(1.),seal*(1.-glass)); base=mix(base,vec3(.012,.02,.16),glass); gloss=mix(gloss,1.,glass);
  base*=mix(.35,1.,smoothstep(.40,.62,q.y));
  for(int i=0;i<2;i++){ float wx=i==0?-1.32:1.28; float wd=length(q.xy-vec2(wx,.36)); base*=mix(1.,smoothstep(.37,.42,wd),side); }
`;

/** Weathered logs and branches. */
export function driftwood(seed: number, len: number, rad: number): BufferGeometry {
  const r = rng(seed), b = new Builder(), N = 14, pts: Vector3[] = [], rr: number[] = [], bend = range(r, -0.22, 0.22);
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push(v((t - 0.5) * len, rad * 0.55 + 0.05 * len * Math.pow(Math.abs(t - 0.4), 2) * 2 + 0.03 * Math.sin(t * 9 + seed), bend * len * Math.sin(t * 2.7) + 0.04 * Math.sin(t * 13))); rr.push(rad * (1 - 0.62 * t) * (1 + 0.1 * Math.sin(t * 17 + seed))); }
  const lo = new Color(0x4a3a6a), hi = new Color(0xe4d2dc), paint = (p: Vector3) => lo.clone().lerp(hi, clamp(p.y / (rad * 1.7) + 0.16 * Math.sin(p.x * 23 + p.z * 31)));
  b.add(tube(pts, rr, 10), paint);
  for (let k = 0; k < 3; k++) {
    const i = 4 + k * 3, a = pts[i], up = range(r, 0.3, 0.85), s = k % 2 ? 1 : -1, l = len * range(r, 0.14, 0.26), q: Vector3[] = [], qr: number[] = [];
    for (let j = 0; j <= 5; j++) { const t = j / 5; q.push(v(a.x + l * 0.7 * t, a.y + l * up * t * (1 - 0.25 * t), a.z + s * l * 0.6 * t + 0.03 * Math.sin(t * 6))); qr.push(rr[i] * 0.45 * (1 - 0.75 * t)); }
    b.add(tube(q, qr, 7), paint);
  }
  return b.build();
}

/** Smooth sea-worn boulder. */
export function boulder(seed: number, detail = 5): BufferGeometry {
  const g = new IcosahedronGeometry(1, detail), p = g.getAttribute('position') as BufferAttribute, a = new Vector3();
  // A ball cut by a few planes, with every edge worn round.
  const r = rng(seed * 101), cuts = Array.from({ length: 11 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 11, q = Math.sqrt(1 - y * y), t = i * 2.39996 + range(r, -0.5, 0.5); return { n: v(Math.cos(t) * q, y, Math.sin(t) * q), d: range(r, 0.72, 1.02) }; });
  for (let i = 0; i < p.count; i++) {
    a.fromBufferAttribute(p, i).normalize();
    let s = 0; for (const c of cuts) s += Math.pow(Math.max(0, a.dot(c.n)) / c.d, 9);
    const k = Math.pow(s, -1 / 9) * (1 + 0.05 * noise2(a.x * 2 + seed, a.z * 2 + a.y * 1.4));
    p.setXYZ(i, a.x * k, a.y * k * 0.74, a.z * k * 0.86);
  }
  // Normals from the shape, shared across faces.
  const n = new Float32Array(p.count * 3), sum = new Map<string, Vector3>(), key = (i: number) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`, A = new Vector3(), B = new Vector3(), C = new Vector3();
  for (let i = 0; i < p.count; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C); for (let j = 0; j < 3; j++) { const k = key(i + j), s = sum.get(k); if (s) s.add(B); else sum.set(k, B.clone()); } }
  for (let i = 0; i < p.count; i++) { const s = sum.get(key(i))!.clone().normalize(); n.set([s.x, s.y, s.z], i * 3); }
  g.setAttribute('normal', new BufferAttribute(n, 3));
  return g;
}
export function boulderMaterial(shared: SharedUniforms): ShaderMaterial {
  return litMaterial(shared, {
    color: 0x6a58a8, gloss: 0.07, rim: 0.42, wrap: 0.4, uniforms: { uSandDry: shared.u.uSandDry },
    surface: `vec3 rk=texture2D(uNoise,vW.xz*.21+vW.y*.13).rga; base=mix(uShadow*.5+vec3(.01,.004,.02),uSandDry*.55+vec3(.10,.05,.10),smoothstep(-.2,.95,N.y+(rk.x-.5)*1.1)*.8);
      float moss=smoothstep(.55,.9,N.y+(rk.z-.5)*1.4)*.6; base=mix(base,vec3(.02,.26,.13),moss); base*=mix(.42,1.,smoothstep(0.,.3,uStars)); N=normalize(N+vec3(rk.x-.5,0.,rk.z-.5)*.22);`,
  });
}

/** Unlit warm shapes: windows and bulbs. Bright at night and sunrise, faint by day. */
export function glowMaterial(shared: SharedUniforms, lampOn: IUniform): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { ...shared.u, uLampOn: lampOn }, vertexColors: true,
    vertexShader: `varying vec3 vC,vP; void main(){ vC=color.rgb; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vC,vP; uniform float uLampOn; uniform vec3 uAmbient; void main(){ gl_FragColor=vec4(vC*mix(.16,1.,uLampOn)+uAmbient*.10*(1.-uLampOn),1.); }`,
  });
}
/** Soft halos round lamps. */
export function makeHalos(shared: SharedUniforms, lampOn: IUniform, list: { p: Vector3; size: number }[]): Points {
  const g = new BufferGeometry(), p = new Float32Array(list.length * 3), s = new Float32Array(list.length);
  list.forEach((l, i) => { p.set([l.p.x, l.p.y, l.p.z], i * 3); s[i] = l.size; });
  g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('size', new BufferAttribute(s, 1));
  const m = new Points(g, new ShaderMaterial({
    uniforms: { ...shared.u, uLampOn: lampOn }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float size; varying float vS; uniform vec2 uRes; void main(){ vec4 q=viewMatrix*vec4(position,1.); vS=1.; q.xyz*=1.-min(.35,.5/length(q.xyz)); gl_Position=projectionMatrix*q; float px=size*projectionMatrix[1][1]*uRes.y*.5/max(.5,-q.z); gl_PointSize=clamp(px,uRes.y/90.,uRes.y*.7); vS=min(1.,.25+px/(uRes.y/90.)*.75); }`,
    fragmentShader: `varying float vS; uniform float uLampOn; void main(){ vec2 d=(gl_PointCoord-.5)*2.; float r=length(d); if(r>1.) discard; float f=pow(1.-r,2.6)*.55+exp(-r*r*40.)*.5; gl_FragColor=vec4(vec3(1.,.50,.18)*f*uLampOn*vS,1.); }`,
  }));
  m.frustumCulled = false; m.renderOrder = 12;
  return m;
}

/** Hard shadow of any prop or plant, laid over the real shape of the dunes. */
export function castShadow(shared: SharedUniforms, heights: IUniform, src: Mesh | InstancedMesh, geo: BufferGeometry = src.geometry): Mesh {
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: 2,
    stencilWrite: true, stencilRef: 1, stencilFunc: 517, stencilZPass: 7681,
    uniforms: { ...shared.u, uHeights: heights },
    vertexShader: /* glsl */ `
      uniform vec3 uSunDir; uniform float uTime; varying float vD; varying vec3 vP;
      ${HEIGHT_GLSL}
      void main(){
        vec3 transformed=position;
        vec4 wp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wp=instanceMatrix*wp;
        #endif
        wp=modelMatrix*wp; vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.36),uSunDir.z));
        float t=max(wp.y-sandY(wp.xz),0.)/L.y; for(int i=0;i<5;i++) t=mix(t,max(wp.y-sandY(wp.xz-L.xz*t),0.)/L.y,.7);
        vec2 g=wp.xz-L.xz*t; vD=t; vP=vec3(g.x,sandY(g)+.02,g.y);
        vec3 q=cameraPosition+(vP-cameraPosition)*.994; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
      }`,
    fragmentShader: `uniform vec3 uShadow; uniform float uStars; varying float vD; varying vec3 vP; void main(){ float a=.60*(1.-smoothstep(3.,26.,vD)*.75)*(1.-smoothstep(150.,300.,distance(vP,cameraPosition))); gl_FragColor=vec4(uShadow*.30,a); }`,
  });
  let m: Mesh;
  if (src instanceof InstancedMesh) { const i = new InstancedMesh(geo, mat, src.count); i.instanceMatrix = src.instanceMatrix; m = i; } else { m = new Mesh(geo, mat); m.matrixAutoUpdate = false; src.updateMatrixWorld(true); m.matrix.copy(src.matrixWorld); }
  m.frustumCulled = false; m.renderOrder = 0;
  return m;
}
