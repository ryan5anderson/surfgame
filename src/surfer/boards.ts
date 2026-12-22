import { BufferAttribute, BufferGeometry, Color, Group, Mesh } from 'three';
import { litMaterial } from '../world/lit';
import type { SharedUniforms } from '../world/uniforms';

export type BoardId = 'short' | 'fish' | 'fun' | 'long';

export interface BoardSpec {
  id: BoardId; name: string; fins: string; blurb: string;
  len: number; width: number; thick: number; // metres
  // Paddling and diving
  paddle: number; sprint: number; // m/s
  catchSlope: number; // face slope needed to be picked up: lower = earlier
  dive: 'duck' | 'roll'; diveWindow: number; // seconds of good timing
  diveDepth: number; // how deep it goes, 0..1
  push: number; // how hard whitewater drags it back
  // Riding
  turn: number; // turn rate at full rail, rad/s
  railTime: number; // seconds to get onto a rail
  grip: number; // side force before the tail lets go
  slide: number; // how far it slides once loose
  drag: number; // speed lost to the water
  glide: number; // speed held on flat sections
  pump: number; // speed gained from pumping
  pearl: number; // nose-dive risk on steep drops
  sweet: [number, number]; // best face height range, ft
}

export const BOARDS: Record<BoardId, BoardSpec> = {
  short: {
    id: 'short', name: 'Shortboard', fins: 'Thruster', blurb: "6'0\". Tight and sharp in steep waves. Slow to paddle, bogs down in weak surf.",
    len: 1.83, width: 0.48, thick: 0.06, paddle: 1.5, sprint: 2.3, catchSlope: 0.46, dive: 'duck', diveWindow: 0.62, diveDepth: 1, push: 0.8,
    turn: 2.7, railTime: 0.16, grip: 20, slide: 0.25, drag: 0.128, glide: 0.25, pump: 1.35, pearl: 0.55, sweet: [3, 12],
  },
  fish: {
    id: 'fish', name: 'Fish', fins: 'Twin fin', blurb: "5'6\". Fast and loose, flies over flat sections. Tail lets go if you push too hard.",
    len: 1.68, width: 0.54, thick: 0.066, paddle: 1.6, sprint: 2.42, catchSlope: 0.4, dive: 'duck', diveWindow: 0.5, diveDepth: 0.8, push: 0.92,
    turn: 2.3, railTime: 0.2, grip: 12.5, slide: 0.8, drag: 0.095, glide: 0.75, pump: 1.1, pearl: 0.65, sweet: [2, 5],
  },
  fun: {
    id: 'fun', name: 'Funboard', fins: '2+1', blurb: "7'6\". Steady and forgiving, catches waves early. Hard to get under whitewater.",
    len: 2.29, width: 0.56, thick: 0.073, paddle: 1.75, sprint: 2.58, catchSlope: 0.31, dive: 'duck', diveWindow: 0.34, diveDepth: 0.5, push: 1.15,
    turn: 1.6, railTime: 0.32, grip: 14.5, slide: 0.35, drag: 0.108, glide: 0.6, pump: 0.65, pearl: 0.8, sweet: [2, 5],
  },
  long: {
    id: 'long', name: 'Longboard', fins: 'Single fin', blurb: "9'2\". Glides into anything, big slow turns, walk to the nose. Turtle roll only.",
    len: 2.79, width: 0.58, thick: 0.078, paddle: 1.9, sprint: 2.75, catchSlope: 0.22, dive: 'roll', diveWindow: 0.44, diveDepth: 0.3, push: 1.4,
    turn: 1.05, railTime: 0.5, grip: 10.5, slide: 0.3, drag: 0.1, glide: 0.85, pump: 0.25, pearl: 1.25, sweet: [1, 4],
  },
};
export const BOARD_IDS: BoardId[] = ['short', 'fish', 'fun', 'long'];

const STYLE: Record<BoardId, { base: number; a: number; b: number; nose: number; tail: number; wide: number; tailShape: 'squash' | 'swallow' | 'round' | 'square'; rocker: number }> = {
  short: { base: 0xf4f6ff, a: 0xff4a12, b: 0x1b2bd0, nose: 1.55, tail: 0.6, wide: 0.52, tailShape: 'squash', rocker: 0.11 },
  fish: { base: 0x32e0d0, a: 0xfff3da, b: 0xff3f9a, nose: 1.15, tail: 0.72, wide: 0.55, tailShape: 'swallow', rocker: 0.07 },
  fun: { base: 0xffd84a, a: 0xff7a2a, b: 0xffffff, nose: 0.95, tail: 0.62, wide: 0.54, tailShape: 'round', rocker: 0.1 },
  long: { base: 0xfff0dc, a: 0xc22a4a, b: 0x5a2ae0, nose: 0.62, tail: 0.6, wide: 0.52, tailShape: 'square', rocker: 0.13 },
};

/** Half-width of the outline at t (0 = tail, 1 = nose), as a fraction of full half-width. */
export function outline(id: BoardId, t: number): number {
  const s = STYLE[id];
  const w = s.wide;
  if (t > w) return Math.pow(Math.max(0, 1 - Math.pow((t - w) / (1 - w), 2.1)), 0.5 * s.nose + 0.12);
  const k = (w - t) / w;
  let y = 1 - (1 - s.tail) * Math.pow(k, 2.2);
  const end = s.tailShape === 'round' ? 0.13 : s.tailShape === 'square' ? 0.018 : 0.03;
  if (t < end) y *= Math.sqrt(Math.max(0, 1 - Math.pow(1 - t / end, 2)) * 0.98 + 0.0001);
  return y;
}

/** Height of the deck centreline above its midpoint. */
export function rockerAt(id: BoardId, t: number): number {
  const r = STYLE[id].rocker, k = t - 0.46;
  return k > 0 ? r * Math.pow(k / 0.54, 2.6) : r * 0.42 * Math.pow(-k / 0.46, 2.4);
}

/** Nose points along +Z, deck faces +Y, origin at the middle of the deck. */
export function makeBoard(shared: SharedUniforms, id: BoardId): Group {
  const spec = BOARDS[id], st = STYLE[id], NL = 72, NA = 28;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= NL; i++) {
    const q = i / NL, t = q < 0.5 ? 0.5 * Math.pow(q * 2, 1.7) : 1 - 0.5 * Math.pow((1 - q) * 2, 1.7);
    const hw = Math.max(0.001, outline(id, t) * spec.width * 0.5);
    const th = spec.thick * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, 0.06 + 0.9 * t))), 0.6)) * Math.min(1, hw / 0.07);
    for (let j = 0; j <= NA; j++) {
      const a = (j / NA) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const x = hw * Math.sign(c) * Math.pow(Math.abs(c), 0.62);
      const y = s > 0 ? th * 0.42 * Math.pow(s, 0.9) - th * 0.42 : -th * 0.42 - th * 0.58 * Math.pow(-s, 0.8);
      let z = (t - 0.5) * spec.len;
      if (st.tailShape === 'swallow' && t < 0.16) z += (1 - t / 0.16) * 0.15 * (1 - Math.min(1, Math.abs(x) / (hw + 1e-4)));
      pos.push(x, y + rockerAt(id, t), z); uv.push(x / (spec.width * 0.5), t);
    }
  }
  for (let i = 0; i < NL; i++) for (let j = 0; j < NA; j++) {
    const a = i * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx); g.computeVertexNormals();
  const col = (h: number) => ({ value: new Color(h) });
  const art: Record<BoardId, string> = {
    short: `float d=abs(vUv2.x)-.5*(1.-t); base=mix(base,uA,step(.72,t)*step(abs(fract((t-.72)*9.)-.5),.22)); base=mix(base,uB,smoothstep(.012,.0,abs(vUv2.x)-.012));`,
    fish: `float r=length(vec2(vUv2.x*.5,(t-.52)*3.4)); base=mix(base,uA,smoothstep(.02,.0,abs(r-.42)-.05)); base=mix(base,uB,smoothstep(.02,.0,abs(r-.62)-.04)); base=mix(base,uA,smoothstep(.02,.0,abs(vUv2.x)-.02));`,
    fun: `base=mix(base,uA,smoothstep(-.02,.02,(t-.30)+vUv2.x*.10)*smoothstep(.02,-.02,(t-.47)+vUv2.x*.10)); base=mix(base,uB,smoothstep(.01,.0,abs((t-.50)+vUv2.x*.10)-.012));`,
    long: `base=mix(base,uA,smoothstep(.03,.0,abs(abs(vUv2.x)-.46)-.07)); base=mix(base,uB,smoothstep(.03,.0,abs(abs(vUv2.x)-.24)-.03)); base=mix(base,uA,smoothstep(.02,.0,abs(vUv2.x)-.02)); base=mix(base,uA,smoothstep(.86,.862,t));`,
  };
  const grip = id === 'short' || id === 'fish' ? `vec3 ln=cross(dFdx(vL),dFdy(vL)); if(ln.y>0.&&t<.24&&t>.035&&abs(vUv2.x)<.62){ base=vec3(.03,.035,.12)*(.8+.5*step(.5,fract(t*70.))); gloss=.05; }` : '';
  const mat = litMaterial(shared, { color: st.base, gloss: 0.7, rim: 0.7, surface: `float t=vUv2.y; ${art[id]} ${grip}`, after: 'float mc=max(col.r,max(col.g,col.b)); if(mc>.45) col*=(.45+.3*(1.-exp(-(mc-.45)/.6)))/mc; // white decks stay under the glow, so feet and stripes read',
    uniforms: { uA: col(st.a), uB: col(st.b) } });
  const root = new Group(); root.name = 'board';
  root.add(new Mesh(g, mat));
  // Fins. The set-up is the board's personality, so they are real geometry.
  const finMat = litMaterial(shared, { color: id === 'long' ? st.a : st.b, gloss: 0.8, rim: 0.9, doubleSide: true });
  const fin = (x: number, fromTail: number, h: number, base: number, toe: number, cant: number) => {
    const f = new Mesh(finGeo(h, base), finMat), t = fromTail / spec.len;
    f.position.set(x, rockerAt(id, t) - spec.thick * 0.85, -spec.len / 2 + fromTail);
    f.rotation.set(0, -toe * Math.sign(x), -cant * Math.sign(x)); root.add(f);
  };
  if (id === 'short') { fin(0, 0.1, 0.115, 0.11, 0, 0); fin(0.155, 0.3, 0.115, 0.115, 0.06, 0.1); fin(-0.155, 0.3, 0.115, 0.115, 0.06, 0.1); }
  if (id === 'fish') { fin(0.165, 0.2, 0.13, 0.2, 0.03, 0.08); fin(-0.165, 0.2, 0.13, 0.2, 0.03, 0.08); }
  if (id === 'fun') { fin(0, 0.22, 0.18, 0.15, 0, 0); fin(0.165, 0.4, 0.085, 0.09, 0.05, 0.1); fin(-0.165, 0.4, 0.085, 0.09, 0.05, 0.1); }
  if (id === 'long') fin(0, 0.28, 0.25, 0.19, 0, 0);
  return root;
}
function finGeo(h: number, base: number): BufferGeometry {
  const N = 12, p: number[] = [], ix: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, y = -h * t, back = base * 0.75 * Math.pow(t, 1.6), chord = base * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.4))) * (1 - 0.35 * t) + 0.004;
    const th = 0.0045 * (1 - 0.7 * t);
    const z1 = base * 0.5 - back, z0 = z1 - chord;
    p.push(0, y, z1, th, y, (z0 + z1) / 2, 0, y, z0, -th, y, (z0 + z1) / 2);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + ((k + 1) % 4), c = a + 4, d = b + 4; ix.push(a, b, c, b, d, c); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array((p.length / 3) * 2), 2)); g.setIndex(ix); g.computeVertexNormals();
  return g;
}
