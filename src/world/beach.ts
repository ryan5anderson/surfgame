import { BufferGeometry, DataTexture, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, Quaternion, RGFormat, ShaderMaterial, UnsignedByteType, Vector3, Vector4, type IUniform } from 'three';
import { range, rng, smooth } from '../game/rng';
import type { Seabed } from './bathymetry';
import { landHeight, makeLand } from './beach-land';
import { makeGrass, makePalms, type PalmSpot } from './beach-plants';
import { boulder, boulderMaterial, castShadow, driftwood, glowMaterial, makeHalos, makeLantern, makeLighthouse, makeShack, shackShadow, towerShadow, makeTower, makeVan, standingBoard, VAN_PAINT, type Prop } from './beach-props';
import { Footprints, HMAP, makeGlints, makeHeightTexture, makeSandMesh, sandUniforms, Wetness } from './beach-sand';
import { gridLines, makeSandShape, Terrain, type Pad } from './beach-shape';
import { litMaterial } from './lit';
import type { SharedUniforms } from './uniforms';

// Where things stand. Everything tall is at the back of the beach or beyond it, so the sea is always open in front of the player.
const SHACK = { x: 30, z: 60, yaw: 0.16 }, TOWER = { x: -38, z: 49, yaw: -0.12 }, VAN = { x: 47.5, z: 64, yaw: 0.34 };
const PADS: Pad[] = [{ x: SHACK.x, z: SHACK.z, r: 5.5 }, { x: VAN.x, z: VAN.z, r: 4 }, { x: TOWER.x, z: TOWER.z, r: 4.5 }];
const PALMS: PalmSpot[] = [
  // Behind and beside the shack.
  [21.5, 63, -0.5, 1.12], [24, 67.5, 0.35, 0.92], [38.2, 66, -0.25, 1.2], [40.5, 62, 0.7, 0.86], [34, 71, 0.1, 1.05], [55.5, 67, -0.5, 1.1], [58, 72, 0.4, 0.95], [16, 71, 0.2, 1.0],
  // By the tower.
  [-51, 61, -0.45, 1.1], [-54.5, 65, 0.5, 0.88], [-47, 68, 0.05, 1.18], [-26, 70, 0.25, 0.95], [-30, 74, -0.6, 1.15], [-66, 72, -0.2, 1.0],
  // Along the dunes to both ends.
  [80, 63, -0.35, 1.15], [84, 67, 0.4, 0.95], [77, 71, 0.05, 1.05], [103, 70, -0.5, 1.0], [118, 61, -0.2, 1.2], [122.5, 65, 0.55, 0.9], [147, 57, -0.55, 1.1], [152, 62, 0.15, 1.2], [158, 56, 0.6, 0.92], [176, 50, -0.2, 1.1],
  [-88, 66, 0.4, 1.08], [-93, 62, -0.4, 0.9], [-108, 71, 0.1, 1.15], [-127, 60, 0.5, 1.15], [-132, 64, -0.35, 0.95], [-124, 68, 0.0, 1.05], [-150, 56, 0.45, 1.2], [-156, 60, -0.2, 0.98], [-178, 49, 0.3, 1.12], [-183, 54, -0.5, 0.95],
].map(([x, z, yaw, size]) => ({ x, z, yaw, size }));
const BOULDERS: [number, number, number, number][] = [ // x, z, size, yaw
  [-168, 21, 2.7, 0.4], [-172.5, 26, 1.7, 2.1], [-164, 27.5, 0.95, 3.0], [-181, 15, 3.4, 1.2], [-189, 6, 2.6, 0.2], [-196, -4, 3.6, 2.6],
  [170, 24, 2.3, 1.0], [174.5, 19, 3.1, 0.1], [166.5, 28.5, 1.1, 2.4], [184, 9, 3.0, 2.8], [193, -2, 3.8, 0.7], [-70, 57, 1.25, 0.6], [-72.4, 58.6, 0.7, 2.2], [92, 55, 1.4, 1.9], [94.6, 56.4, 0.75, 0.3], [12, 66, 1.1, 1.4],
];
const LOGS: [number, number, number, number, number][] = [[-17, 33, 0.35, 3.6, 0.19], [64, 30, -0.5, 4.4, 0.23], [-96, 27, 0.15, 5.0, 0.26], [121, 36, 0.8, 3.4, 0.17], [22.5, 51.5, -0.3, 3.0, 0.2]]; // x, z, yaw, length, radius
const BOARDS: [number, number, number, number, number, number, number][] = [ // x, z, yaw, height, colour, stripe, kind
  [20.6, 53.2, 0.2, 2.2, 0xfff0dc, 0x1f9db0, 0], [21.7, 53.7, -0.12, 2.55, 0x8fe8d4, 0xfff0dc, 1], [22.8, 53.1, 0.3, 1.95, 0xff9cc8, 0xfff0dc, 2], [23.8, 53.8, 0.02, 2.75, 0x8a78ff, 0xfff0dc, 2],
];
/** Our props are pale, so they are toned down per look to stay under the bloom. */
const TONE_GLSL = 'base*=.50+.12*smoothstep(0.,.3,uStars)-.12*smoothstep(.5,.95,uStars);';
/** Weathered grain along the length of a log. */
const WOOD_GLSL = `float wg=texture2D(uNoise,vec2(vL.x*.22,vUv2.x*2.)).r*.65+texture2D(uNoise,vec2(vL.x*.6,vUv2.x*5.)).b*.35;
  base=mix(base*.62,base*vec3(1.45,1.25,1.12),smoothstep(.36,.60,wg)); base*=.62+.30*smoothstep(0.,.3,uStars);`;
const LANTERNS: [number, number, number][] = [[-142, 53, 0.3], [-112, 56, -0.4], [-82, 57, 0.2], [-58, 54.5, -0.2], [-14, 57, 0.5], [6, 58.5, -0.3], [70, 57.5, 0.3], [97, 59, -0.5], [128, 55.5, 0.1], [160, 50, -0.3]]; // x, z, yaw
const LIGHTHOUSE = { x: 249, z: -186, yaw: 0 };
const local = (o: { x: number; z: number; yaw: number }, x: number, z: number) => ({ x: o.x + x * Math.cos(o.yaw) + z * Math.sin(o.yaw), z: o.z - x * Math.sin(o.yaw) + z * Math.cos(o.yaw) });

/** Circles a walking player should not pass through. */
export const SOLIDS: { x: number; z: number; r: number }[] = [
  { ...local(SHACK, -1.6, -0.4), r: 2.9 }, { ...local(SHACK, 1.6, -0.4), r: 2.9 }, { ...local(SHACK, -4.6, -4.3), r: 0.3 }, { ...local(SHACK, 5.6, -3.6), r: 0.3 },
  { ...local(TOWER, 0, 0), r: 2.2 }, { ...local(TOWER, 0, 3.6), r: 1.1 },
  { ...local(VAN, -1.2, 0), r: 1.15 }, { ...local(VAN, 0, 0), r: 1.15 }, { ...local(VAN, 1.2, 0), r: 1.15 },
  ...PALMS.map((p) => ({ x: p.x, z: p.z, r: 0.4 })),
  ...BOULDERS.map(([x, z, s]) => ({ x, z, r: s * 1.05 })),
  ...LOGS.flatMap(([x, z, yaw, len, r]) => [-0.36, -0.12, 0.12, 0.36].map((t) => ({ ...local({ x, z, yaw }, t * len, 0), r: r + len * 0.09 }))),
  ...BOARDS.map(([x, z]) => ({ x, z, r: 0.35 })),
  ...LANTERNS.map(([x, z]) => ({ x, z, r: 0.2 })),
];

/** Everything on land: sand, headlands, islands, plants and props. */
export class Beach {
  readonly group = new Group();
  private readonly terrain: Terrain;
  private readonly wet = new Wetness();
  private readonly prints: Footprints;
  private readonly lampOn: IUniform;
  private readonly textures: DataTexture[];
  /** Height lookup for shaders, e.g. shadows laid over the dunes. */
  readonly heights: IUniform;

  constructor(private shared: SharedUniforms, bed: Seabed) {
    const shape = makeSandShape(bed, PADS);
    const xs = gridLines(-330, [[-190, 4.5], [-170, 2.1], [170, 2.2], [190, 2.2], [330, 6]]);
    const zs = gridLines(-130, [[-60, 6], [-12, 2.4], [-3, 0.8], [16, 0.8], [55, 1.4], [115, 1.7], [215, 6]]);
    // Keep a grid line exactly on the shoreline, where the seabed's slope changes.
    zs[zs.reduce((b, z, i) => (Math.abs(z) < Math.abs(zs[b]) ? i : b), 0)] = 0;
    this.terrain = new Terrain(xs, zs, shape);
    const ground = (x: number, z: number) => this.terrain.at(x, z);

    const place = (o: { x: number; z: number; yaw: number }, p: Vector3) => { const q = local(o, p.x, p.z); return new Vector3(q.x, ground(o.x, o.z) + p.y, q.z); };
    const shack = makeShack(), tower = makeTower(), van = makeVan();
    const lamps: Vector4[] = [];
    for (const [o, pr, k] of [[SHACK, shack, 0.7], [TOWER, tower, 0.4]] as const) for (const l of pr.lamps) { const p = place(o, l.p); lamps.push(new Vector4(p.x, p.y, p.z, k)); }
    { const p = place(SHACK, new Vector3(-4.0, 2.9, -3.9)); lamps.push(new Vector4(p.x, p.y, p.z, 0.3)); }
    const lantern = makeLantern();
    for (const [x, z, yaw] of LANTERNS) { const p = place({ x, z, yaw }, lantern.lamps[0].p); lamps.push(new Vector4(p.x, p.y, p.z, 0.42)); }

    const heights = makeHeightTexture(this.terrain);
    const u = sandUniforms(shared, this.wet.tex, this.occlusion(lamps), heights);
    this.lampOn = u.uLampOn; this.textures = [heights, u.uOcc.value, this.wet.tex]; this.heights = u.uHeights;
    this.prints = new Footprints(this.terrain, u);
    this.group.add(makeSandMesh(this.terrain, u), this.prints.mesh, makeGlints(u), makeLand(shared));

    // Plants.
    const r = rng(31), far: PalmSpot[] = [];
    for (let i = 0; i < 4000 && far.length < 112; i++) {
      const x = range(r, -350, 350), z = range(r, 86, 330), h = Math.max(landHeight(x, z), z < 200 && Math.abs(x) < 320 ? ground(x, z) : -9);
      if (h < 4 || h > 62 || r() > 1.1 - z / 330) continue;
      far.push({ x, z, yaw: range(r, -1.2, 1.2), size: range(r, 0.8, 1.35) });
    }
    const palms = makePalms(shared, PALMS, far, ground, (x, z) => Math.max(landHeight(x, z), Math.abs(x) < 325 && z < 210 ? ground(x, z) : -9));
    const clear = (x: number, z: number) => PADS.every((p) => Math.hypot(x - p.x, z - p.z) > p.r * 1.05);
    const grass = makeGrass(shared, 2300, ground, (x, z) => (clear(x, z) ? Math.max(smooth(53, 62, z) * (1 - smooth(84, 104, z)), smooth(135, 175, Math.abs(x)) * smooth(28, 42, z) * (1 - smooth(84, 104, z))) : 0));
    this.group.add(...palms.near, ...palms.far, grass);
    palms.near.forEach((p, i) => this.group.add(castShadow(shared, u.uHeights, p, palms.shade[i])));

    // Buildings and vehicles share one material.
    const solid = litMaterial(shared, { vertexColors: true, gloss: 0.3, rim: 0.5, wrap: 0.55, uniforms: { uLampOn: this.lampOn }, surface: TONE_GLSL, after: this.lampGlow(lamps) });
    const glow = glowMaterial(shared, this.lampOn), halos: { p: Vector3; size: number }[] = [];
    const put = (g: BufferGeometry, mat: typeof solid, o: { x: number; z: number; yaw: number }, shadow: BufferGeometry | null, y = ground(o.x, o.z)) => {
      const m = new Mesh(g, mat); m.position.set(o.x, y, o.z); m.rotation.y = o.yaw; this.group.add(m);
      if (shadow) this.group.add(castShadow(shared, u.uHeights, m, shadow));
    };
    for (const [o, pr] of [[SHACK, shack], [TOWER, tower]] as [typeof SHACK, Prop][]) {
      put(pr.lit, solid, o, pr === shack ? shackShadow() : towerShadow()); if (pr.glow) put(pr.glow, glow, o, null);
      for (const b of pr.bulbs) halos.push({ p: place(o, b), size: 0.75 });
    }
    halos.push({ p: place(SHACK, new Vector3(0.68, 2.15, -2.0)), size: 4 }, { p: place(TOWER, new Vector3(0, 4.2, -1.0)), size: 2.6 });
    put(van.body, litMaterial(shared, { gloss: 0.6, rim: 0.7, wrap: 0.5, surface: VAN_PAINT + TONE_GLSL }), VAN, van.body); put(van.extra, solid, VAN, null); put(van.glow, glow, VAN, null);
    for (const [x, z, yaw] of LANTERNS) { const o = { x, z, yaw }; put(lantern.lit, solid, o, lantern.lit); put(lantern.glow!, glow, o, null); halos.push({ p: place(o, lantern.bulbs[0]), size: 2.4 }); }
    const house = makeLighthouse(), hy = landHeight(LIGHTHOUSE.x, LIGHTHOUSE.z) - 0.4;
    put(house.lit, solid, LIGHTHOUSE, null, hy); put(house.glow!, glow, LIGHTHOUSE, null, hy); halos.push({ p: new Vector3(LIGHTHOUSE.x, hy + 9.2, LIGHTHOUSE.z), size: 13 });

    // Loose things on the sand.
    const q = new Quaternion(), up = new Vector3(0, 1, 0), M = new Matrix4();
    const wood = litMaterial(shared, { vertexColors: true, gloss: 0.08, rim: 0.4, wrap: 0.6, surface: WOOD_GLSL });
    const own = (g: BufferGeometry, mat: typeof solid, x: number, y: number, z: number, rot: Quaternion) => { const m = new Mesh(g, mat); m.position.set(x, y, z); m.quaternion.copy(rot); this.group.add(m); this.group.add(castShadow(shared, u.uHeights, m)); };
    LOGS.forEach(([x, z, yaw, len, rad], i) => { const n = new Vector3(...this.terrain.normalAt(x, z, 1)); own(driftwood(i * 5 + 3, len, rad), wood, x, ground(x, z) - rad * 0.25, z, new Quaternion().setFromUnitVectors(up, n).multiply(new Quaternion().setFromAxisAngle(up, yaw))); });
    BOARDS.forEach(([x, z, yaw, h, a, b, kind]) => own(standingBoard(h, a, b, kind), solid, x, ground(x, z) - h * 0.13, z, new Quaternion().setFromAxisAngle(up, yaw).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), yaw * 0.3))));
    const rocks = [1, 2, 3].map((i) => [boulder(i), boulder(i, 3)]), rockMat = boulderMaterial(shared);
    rocks.forEach(([g, gs], k) => {
      const mine = BOULDERS.filter((_, i) => i % 3 === k), m = new InstancedMesh(g, rockMat, mine.length);
      mine.forEach(([x, z, s, yaw], i) => m.setMatrixAt(i, M.compose(new Vector3(x, ground(x, z) + s * 0.18, z), q.setFromAxisAngle(up, yaw), new Vector3(s, s, s)).clone()));
      m.frustumCulled = false; this.group.add(m, castShadow(shared, u.uHeights, m, gs));
    });
    this.group.add(makeHalos(shared, this.lampOn, halos));
  }

  /** Warm light from the lamps on nearby objects. */
  private lampGlow(lamps: Vector4[]): string {
    return lamps.slice(0, 3).map((l) => `{ vec3 d=vec3(${l.x.toFixed(2)},${l.y.toFixed(2)},${l.z.toFixed(2)})-vW; float r2=dot(d,d); col+=base*vec3(1.,.50,.19)*uLampOn*${(l.w * 1.5).toFixed(2)}*(.25+.75*max(dot(N,normalize(d)),0.))/(1.+r2*.22)*exp(-r2*.006); }`).join('\n');
  }

  /** R: soft contact shade where things meet the sand. G: pools of lamp light. */
  private occlusion(lamps: Vector4[]): DataTexture {
    const nx = 960, nz = 360, d = new Float32Array(nx * nz), out = new Uint8Array(nx * nz * 2);
    const blob = (x: number, z: number, r: number, a: number) => {
      const i0 = Math.floor(((x - r * 2.2 - HMAP.x0) / HMAP.w) * nx), i1 = Math.ceil(((x + r * 2.2 - HMAP.x0) / HMAP.w) * nx), j0 = Math.floor(((z - r * 2.2 - HMAP.z0) / HMAP.h) * nz), j1 = Math.ceil(((z + r * 2.2 - HMAP.z0) / HMAP.h) * nz);
      for (let j = Math.max(0, j0); j < Math.min(nz, j1); j++) for (let i = Math.max(0, i0); i < Math.min(nx, i1); i++) {
        const q = Math.hypot(HMAP.x0 + ((i + 0.5) / nx) * HMAP.w - x, HMAP.z0 + ((j + 0.5) / nz) * HMAP.h - z) / r, k = a * (1 - smooth(0.55, 2.1, q));
        d[j * nx + i] = 1 - (1 - d[j * nx + i]) * (1 - k);
      }
    };
    for (const p of PALMS) { blob(p.x, p.z, 0.55, 0.7); blob(p.x, p.z - 1.5, 3, 0.22); }
    for (const [x, z, s] of BOULDERS) blob(x, z, s * 1.12, 0.85);
    for (const [x, z, yaw, len, r] of LOGS) for (let t = -0.45; t <= 0.45; t += 0.1) { const p = local({ x, z, yaw }, t * len, 0); blob(p.x, p.z, r * 1.7, 0.4); }
    for (const [x, z] of BOARDS) blob(x, z, 0.4, 0.6);
    for (let x = -3; x <= 3; x += 1) for (let z = -2.4; z <= 1.6; z += 1) { const p = local(SHACK, x, z); blob(p.x, p.z, 1, 0.45); }
    for (let x = -1.6; x <= 1.7; x += 0.8) for (const z of [-0.4, 0.4]) { const p = local(VAN, x, z); blob(p.x, p.z, 0.75, 0.6); }
    for (const x of [-1.55, 1.55]) for (const z of [-1.45, 1.45]) { const p = local(TOWER, x, z); blob(p.x, p.z, 0.4, 0.6); }
    { const p = local(TOWER, 0, 0); blob(p.x, p.z, 1.8, 0.35); }
    for (let j = 0, o = 0; j < nz; j++) for (let i = 0; i < nx; i++, o++) {
      const x = HMAP.x0 + ((i + 0.5) / nx) * HMAP.w, z = HMAP.z0 + ((j + 0.5) / nz) * HMAP.h; let w = 0;
      for (const l of lamps) { const r2 = (x - l.x) ** 2 + (z - l.z) ** 2; if (r2 < 500) w += (l.w * 1.7 * Math.exp(-r2 * 0.012)) / (1 + r2 * 0.11); }
      out[o * 2] = d[o] * 255; out[o * 2 + 1] = Math.min(1, w) * 255;
    }
    const t = new DataTexture(out, nx, nz, RGFormat, UnsignedByteType);
    t.minFilter = t.magFilter = LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
    return t;
  }

  /** Free GPU memory when a new session builds a new beach. */
  dispose(): void {
    this.group.traverse((o) => { const m = o as Mesh; if (!m.geometry) return; m.geometry.dispose(); (m.material as ShaderMaterial).dispose(); if (o instanceof InstancedMesh) o.dispose(); });
    for (const t of this.textures) t.dispose();
  }

  /** Height of the drawn sand. Follows the seabed under water. */
  heightAt(x: number, z: number): number { return this.terrain.at(x, z); }

  /** Press a bare footprint at a foot's position. yaw is the walker's rotation.y (0 = facing +Z). */
  footprint(x: number, z: number, yaw: number, left: boolean): void { this.prints.add(x, z, yaw, left); }

  /** waterlineAt gives the z the water reaches at x right now (see beach-waterline.ts). */
  update(dt: number, waterlineAt: (x: number) => number): void {
    this.wet.update(dt, waterlineAt); this.prints.update(dt, this.wet);
    this.lampOn.value = smooth(0.05, 0.6, this.shared.u.uStars.value as number);
  }
}
