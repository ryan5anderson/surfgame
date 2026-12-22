import { DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import { PLAYER_STYLE, makeFigure } from '../surfer/body';
import { makeBoard, type BoardId } from '../surfer/boards';
import type { Figure, FigureStyle, PoseInput, PoseName } from '../surfer/types';
import { COMMON_GLSL, GLINTS_GLSL } from '../world/common.glsl';
import { makeLab } from './lab';

/* The surfer on a plain stage: sand for land poses, see-through water for the rest. Drive it from window.__g. */

const LAND: PoseName[] = ['stand', 'walk', 'run', 'collapse'];
let style: FigureStyle = { ...PLAYER_STYLE }, boardId: BoardId = 'short', first = false, wet = 0, bench = false;
let p: PoseInput = { name: 'stand', t: 0, lean: 0, turn: 0, crouch: 0.2, weight: 0, look: 0, effort: 0 }, snap = true, play: { from: number; rate: number } | null = null;

const lab = makeLab((dt) => {
  if (play) p = { ...p, t: p.t + play.rate * dt };
  if (bench) return; fig.pose(p, dt, snap); snap = false;
  if (first) { fig.eyes.updateWorldMatrix(true, false); const e = fig.eyes.matrixWorld.elements, c = lab.camera; c.position.set(e[12], e[13], e[14]); c.up.set(e[4], e[5], e[6]); c.lookAt(e[12] + e[8], e[13] + e[9], e[14] + e[10]); c.up.set(0, 1, 0); }
}, { setPose, playPose, setBoardId, setStyle, firstPerson, setWet: (w: number) => { wet = w; fig.setWet(w); }, setSoft: (on: boolean) => { soft = on; setBoardId(boardId); }, setFloor: (m: 'auto' | 'none') => { floorMode = m; stage(); }, crowd, getFig: () => fig, getInput: () => p });

let floorMode: 'auto' | 'none' = 'auto';
const floorMat = (water: boolean) => new ShaderMaterial({
  uniforms: { ...lab.shared.u }, transparent: water, depthWrite: !water, side: DoubleSide,
  vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: water
    ? `varying vec3 vW; ${COMMON_GLSL} uniform vec3 uDeep,uMid,uGlow; void main(){ vec3 V=normalize(cameraPosition-vW); vec2 w=(texture2D(uNormals,vW.xz*.11+uTime*.004).xy-.5)*.16; vec3 n=normalize(vec3(w.x,1.,w.y)); n=normalize(mix(n,vec3(0.,1.,0.),smoothstep(3.,12.,length(vW-cameraPosition)))); float f=pow(1.-abs(dot(n,V)),4.); vec3 c=mix(uMid*.8,skyBase(reflect(-V,n)),clamp(f+.12,0.,1.)); gl_FragColor=vec4(applyHaze(c,vW),mix(.62,.97,f)); }`
    : `varying vec3 vW; ${COMMON_GLSL}${GLINTS_GLSL} uniform vec3 uSandDry; void main(){ vec3 V=normalize(cameraPosition-vW); float n=texture2D(uNoise,vW.xz*.12).r*.6+texture2D(uNoise,vW.xz*.9).b*.4; vec3 c=uSandDry*(.45+.5*n)*(uAmbient*.6+uSun*.32); c+=glints(vW.xz,9.,5.,V,.32)*uSparkle*1.4+glints(vW.xz,3.,9.,V,.2)*uSparkle*1.6; gl_FragColor=vec4(applyHaze(c,vW),1.); }`,
});
const sand = new Mesh(new PlaneGeometry(400, 400).rotateX(-Math.PI / 2), floorMat(false)), sea = new Mesh(new PlaneGeometry(400, 400).rotateX(-Math.PI / 2), floorMat(true)); sea.position.y = -0.035; sea.renderOrder = 3; lab.scene.add(sand, sea);

/** `&soft` in the URL: boards with a highlight limit like the figure's own, to judge contact without the white board's glow. */
let soft = new URLSearchParams(location.search).has('soft');
function soften(g: Group) { g.traverse((o) => { const m = (o as Mesh).material as ShaderMaterial | undefined; if (m?.fragmentShader && !m.fragmentShader.includes('float mc=')) { m.fragmentShader = m.fragmentShader.replace('gl_FragColor=', 'float mc=max(col.r,max(col.g,col.b)); if(mc>.45) col*=(.45+.3*(1.-exp(-(mc-.45)/.6)))/mc; gl_FragColor='); m.needsUpdate = true; } }); }
let fig!: Figure, board: Group | null = null; const extras: Figure[] = [];
function build() { fig?.dispose(); fig = makeFigure(lab.shared, style); fig.root.rotation.y = Math.PI; lab.scene.add(fig.root); setBoardId(boardId); firstPerson(first); fig.setWet(wet); snap = true; }
function setBoardId(id: BoardId) { boardId = id; board?.removeFromParent(); board = makeBoard(lab.shared, id); if (soft) soften(board); fig.setBoard(id); fig.boardMount.add(board); snap = true; }
function setStyle(s: Partial<FigureStyle>) { style = { ...style, ...s }; build(); stage(); }
function stage() { const land = LAND.includes(p.name); sand.visible = land && floorMode === 'auto'; sea.visible = !land && floorMode === 'auto'; fig.setGround(sand.visible ? 0 : null, 0, 0); }
/** Holds a pose. `extra` sets lean, turn, crouch, weight, look, effort, and blend: true to blend in instead of cutting. */
function setPose(name: PoseName, t = 0, extra: Partial<PoseInput> & { blend?: boolean } = {}) { const { blend, ...e } = extra; p = { lean: 0, turn: 0, crouch: 0.2, weight: 0, look: 0, effort: 0, ...e, name, t }; play = null; if (!blend) snap = true; stage(); }
/** Runs a pose for `seconds` per unit of t (one-shots take that long; walk goes 1 m; paddle does one stroke cycle). Blends in. */
function playPose(name: PoseName, seconds = 1, extra: Partial<PoseInput> = {}) { setPose(name, 0, { ...extra, blend: true }); play = { from: 0, rate: 1 / seconds }; }
function firstPerson(on: boolean) { first = on; fig.setFirstPerson(on); }
/** A row of other surfers, to check colours and builds. */
function crowd(styles: FigureStyle[], pose: PoseName = 'stand', boards: BoardId[] = ['fish', 'fun', 'long', 'short']) {
  for (const e of extras.splice(0)) e.dispose();
  styles.forEach((s, i) => { const f = makeFigure(lab.shared, s), id = boards[i % boards.length]; f.setBoard(id); f.boardMount.add(makeBoard(lab.shared, id)); f.root.rotation.y = Math.PI; f.root.position.set((i + 1) * 1.6, 0, 0); f.pose({ ...p, name: pose, t: 0 }, 0, true); f.setGround(LAND.includes(pose) ? 0 : null, 0, 0); lab.scene.add(f.root); extras.push(f); });
}
build(); stage(); lab.look([0, 2.1, 4.4], [0, 0.95, 0], 40);
