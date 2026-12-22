import { PerspectiveCamera, Scene, Vector2, Vector3, Vector4, WebGLRenderer } from 'three';
import { Sound } from './audio';
import { Autoplay } from './game/autoplay';
import { Controls, idleInput, type Input } from './game/input';
import { clamp, damp } from './game/rng';
import { makeSession, type DayKind, type Look, type Session } from './game/session';
import { Game } from './game/state';
import { Lineup } from './lineup/npc';
import { PLAYER_STYLE } from './surfer/body';
import { BOARD_IDS, type BoardId } from './surfer/boards';
import { wrap } from './surfer/ride';
import { Hud, type Choice, type Settings } from './ui/hud';
import { PlayerActor } from './view/actor';
import { CameraRig } from './view/camera';
import { Crowd } from './view/crowd';
import { Effects } from './view/effects';
import { Focus } from './view/focus';
import { PALETTES } from './view/palettes';
import { Post } from './view/post';
import { Underwater } from './view/underwater';
import { Beach, SOLIDS } from './world/beach';
import { makeWaterline } from './world/beach-waterline';
import { Ocean } from './world/ocean';
import { makeSky } from './world/sky';
import { Spray } from './world/spray';
import { SharedUniforms } from './world/uniforms';

const query = new URLSearchParams(location.search), manual = query.has('manual'), STEP = 1 / 60;
const settings: Settings = { quality: 'high', volume: 0.8, music: 0.6, sense: 1, ...read('surf.settings') };
function read(k: string) { try { return JSON.parse(localStorage.getItem(k) ?? '{}'); } catch { return {}; } }
function save(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } }

const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: true });
document.getElementById('app')!.appendChild(renderer.domElement);
const scene = new Scene(), camera = new PerspectiveCamera(52, 1, 0.08, 9000), shared = new SharedUniforms();
const sky = makeSky(shared); scene.add(sky);
const post = new Post(renderer, scene, camera), grade = post.grade.uniforms;
const under = new Underwater(shared, scene), controls = new Controls(renderer.domElement), hud = new Hud(document.getElementById('hud')!, settings);

/** Everything that belongs to one day at the beach. */
class Day {
  readonly game: Game; readonly ocean: Ocean; readonly spray: Spray; readonly beach: Beach; readonly focus: Focus; readonly fx: Effects; readonly rig: CameraRig; readonly line: (x: number) => number;
  readonly lineup: Lineup; readonly crowd: Crowd;
  actor!: PlayerActor; frozen = false;
  constructor(readonly session: Session, board: BoardId) {
    this.game = new Game(session, board); const field = this.game.field;
    this.beach = new Beach(shared, field.bed); this.game.setGround({ heightAt: (x, z) => this.beach.heightAt(x, z), solids: SOLIDS });
    this.ocean = new Ocean(shared, field, settings.quality); this.spray = new Spray(shared, field); this.lineup = new Lineup(this.game, query.has('alone') ? 1 : session.steady ? 3 : !query.has('seed') && (read('surf.last').days ?? 0) < 2 ? 4 : undefined) /* fewer people while learning or practising, so your turn comes round sooner */; this.crowd = new Crowd(shared, scene, this.lineup); this.focus = new Focus(shared, scene, this.game, this.lineup); this.fx = new Effects(this.spray);
    this.rig = new CameraRig(camera, (x, z) => this.beach.heightAt(x, z)); this.line = makeWaterline(field);
    scene.add(this.beach.group, this.ocean.group, this.spray.points);
    shared.setPalette(PALETTES[session.look]); post.setPalette(PALETTES[session.look]);
    this.setBoard(board);
  }
  setBoard(id: BoardId) { this.game.setBoard(id); this.actor?.dispose(); this.actor = new PlayerActor(shared, scene, PLAYER_STYLE, id); }
  dispose() { this.actor.dispose(); this.crowd.dispose(); this.ocean.dispose(); this.spray.dispose(); this.focus.dispose(); this.beach.group.removeFromParent(); this.beach.dispose(); }
}

type Screen = 'menu' | 'play' | 'pause' | 'end';
let screen: Screen = 'menu', board: BoardId = (query.get('board') as BoardId) ?? read('surf.last').board ?? 'fish', day!: Day, sound: Sound | null = null, bot: Autoplay | null = null, inp: Input = idleInput(), menuT = 0, endT = 0;
if (!BOARD_IDS.includes(board)) board = 'fish';

function nextSession(): Session {
  const done = read('surf.last').days ?? 0, seed = query.has('seed') ? +query.get('seed')! : 1 + Math.floor(Math.random() * 1e6);
  // The first days have an easy way out, so there is room to learn. Big surf comes with short lulls.
  const big = (choice.ft ?? 0) >= 7, first: DayKind | undefined = !query.has('seed') && done < 2 ? (done === 0 ? 'rip' : 'shoulder') : undefined;
  return makeSession(seed, { look: choice.look, faceFt: choice.ft, steady: choice.waves === 'steady', kind: (query.get('kind') as DayKind) ?? (big ? 'heavy' : first) });
}
/** Time of day, wave size and where to start. A test page with a seed leaves what it does not name to that seed. */
const choice: Partial<Choice> = { ...(query.has('seed') ? {} : { look: 'night', ft: 3, start: 'shore', waves: 'sets', ...read('surf.choice') }), ...(query.has('look') ? { look: query.get('look') as Look } : {}), ...(query.has('ft') ? { ft: +query.get('ft')! } : {}), ...(query.has('steady') ? { waves: 'steady' as const } : {}) };
function newDay(s = nextSession()) { day?.dispose(); day = new Day(s, board); bot = null; if (sound) sound.setGame(day.game); else { sound = new Sound(day.game); sound.setVolume(settings.volume, settings.music); } hud.reset(); placeForMenu(); warm(); }
function placeForMenu() { const g = day.game; g.x = 2; g.s = -30; g.heading = 0; g.y = day.beach.heightAt(g.x, g.z); day.rig.reset(0); hud.menu(day.session, board, choice.start ?? 'shore'); }
/** Lets foam and spray build up so the sea never starts empty. */
function warm() { for (let i = 0; i < 90; i++) { day.game.field.step(1 / 20); shared.u.uTime.value = day.game.field.time; day.ocean.update(renderer, 1 / 20, day.game.x); } }

function go(s: Screen) {
  screen = s; sound?.pause(s === 'pause'); hud.panel(s === 'play' ? null : s);
  if (s === 'play') { controls.clearHits(); if (!manual) controls.lock(); } else controls.unlock();
}
hud.onBoard = (b) => { board = b; day.setBoard(b); save('surf.last', { ...read('surf.last'), board }); hud.menu(day.session, b, choice.start ?? 'shore'); };
let stale = false; const rebuild = () => { if (stale) { stale = false; newDay(); } };
hud.onChoice = (c) => {
  Object.assign(choice, c); save('surf.choice', choice); const S = day.session, start = choice.start ?? 'shore';
  if (c.look) { S.look = c.look; shared.setPalette(PALETTES[c.look]); post.setPalette(PALETTES[c.look]); sound?.setGame(day.game); } // same waves, different light
  const steady = choice.waves === 'steady';
  if ((c.ft && c.ft !== S.faceFt) || (c.waves && steady !== S.steady)) { stale = true; curtain(rebuild, 350); } // the sea has to be built again
  hud.menu({ ...S, faceFt: c.ft ?? S.faceFt, steady }, board, start);
};
hud.onStart = () => { if (choice.start === 'out') { if (!manual) controls.lock(); curtain(() => { rebuild(); placeOut(); go('play'); }, 500); } else { rebuild(); go('play'); } };
/** Skips the walk and the paddle: on the board at the back of the lineup, facing out to sea. */
function placeOut() {
  const g = day.game, L = day.lineup, p = L.spots[L.surfers.length] ?? L.spots.at(-1)!;
  g.mode = 'paddle'; g.enteredWater = true; g.x = p.x; g.s = p.s + 3; g.heading = 0; g.v = 0; g.y = g.field.heightAt(g.x, g.s); g.insight = Math.max(g.insight, 0.4); day.rig.reset(0);
}
hud.onResume = () => go('play');
hud.onQuit = () => curtain(() => { newDay(); go('menu'); });
hud.onAgain = () => curtain(() => { newDay(); go('menu'); });
hud.onSettings = (s) => { save('surf.settings', s); applyQuality(); sound?.setVolume(s.volume, s.music); };
let drawn: ReturnType<typeof setTimeout> | undefined;
/** Fades out, changes the scene, fades back. A second call replaces the first. */
function curtain(f: () => void, ms = 900) { hud.veil(1, ms); clearTimeout(drawn); drawn = setTimeout(() => { f(); hud.veil(0); }, manual ? 0 : ms); }
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && screen === 'play' && !manual && !bot) go('pause'); });
renderer.domElement.addEventListener('click', () => { if (screen === 'play') controls.lock(); });
controls.onKey = (k) => {
  if (k === 'KeyV' && screen === 'play') day.rig.first = !day.rig.first;
  if (k === 'KeyR' && screen === 'play') day.rig.follow(day.game.heading);
  if (k === 'Escape' && screen === 'play' && !document.pointerLockElement) go('pause');
  if (screen === 'menu' && (k === 'ArrowDown' || k === 'ArrowUp')) hud.onBoard(BOARD_IDS[(BOARD_IDS.indexOf(board) + (k === 'ArrowDown' ? 1 : 3)) % 4]);
};

let quality = '';
function applyQuality() { if (quality === settings.quality) return; const first = !quality; quality = settings.quality; resize(); if (!first && day) { day.ocean.dispose(); (day as { ocean: Ocean }).ocean = new Ocean(shared, day.game.field, settings.quality); scene.add(day.ocean.group); } }
function resize() {
  const dpr = Math.min(devicePixelRatio, settings.quality === 'high' ? 2 : 1) * (settings.quality === 'high' ? 1 : 0.75);
  renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight); post.setSize(innerWidth, innerHeight, dpr);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); (shared.u.uRes.value as Vector2).set(innerWidth * dpr, innerHeight * dpr);
}
addEventListener('resize', resize); applyQuality();
// Browsers only allow sound after a click or a key.
for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => { if (!manual) sound?.start(); }, { capture: true });

/** One fixed step of the world. */
function step() {
  const g = day.game;
  if (screen === 'menu' || screen === 'end') { g.field.step(STEP); day.lineup.update(STEP); g.drain(); if (screen === 'end' && g.mode === 'dead') endT += STEP; }
  else {
    inp = bot ? bot.step(STEP) : controls.read(day.rig.yaw, day.rig.lookY);
    g.update(STEP, inp); day.lineup.update(STEP); bot?.after();
    if (g.ride) day.fx.ride(g.ride, STEP); day.fx.wade(g, STEP);
    day.crowd.spray(day.fx, STEP);
    for (const e of g.drain()) {
      day.fx.event(e, g); hud.event(e, g); sound?.event(e);
      if (e.t === 'step' && !e.wet) { const k = e.left ? 0.11 : -0.11; day.beach.footprint(e.x + Math.cos(e.yaw) * -k, e.z - Math.sin(e.yaw) * k, Math.PI - e.yaw, e.left); }
      if (e.t === 'hit') day.rig.shake = Math.max(day.rig.shake, Math.min(1.4, e.H * 0.8)); if (e.t === 'wipe') day.rig.shake = 1.5;
      if (e.t === 'done' || e.t === 'dead') endT = 0;
    }
    if (g.mode === 'done' || g.mode === 'dead') { endT += STEP; if (endT > (g.mode === 'dead' ? 6.5 : 1.6)) { const l = read('surf.last'); save('surf.last', { ...l, days: (l.days ?? 0) + 1 }); hud.end(g, g.mode === 'dead'); go('end'); } }
  }
  shared.u.uTime.value = g.field.time; day.spray.update(STEP, g.x);
}

/** Everything that follows the simulation once per drawn frame. */
function present(dt: number) {
  const g = day.game, rig = day.rig;
  const posing = screen === 'menu' || (screen === 'end' && g.mode === 'done');
  if (posing) {
    if (screen === 'end') g.heading = damp(g.heading, 0, 2, dt);
    menuT += dt; const a = 0.52 + 0.05 * Math.sin(menuT * 0.21), y = day.beach.heightAt(g.x, g.z);
    day.actor.update(g, dt, -0.35 + 0.25 * Math.sin(menuT * 0.4), { mx: 0, my: 0 }, 0);
    // The surfer stands to the right of the list, looking at the water.
    camera.position.set(g.x + Math.sin(a) * -3.9 - 0.4, y + 1.35 + 0.05 * Math.sin(menuT * 0.33), g.z + Math.cos(a) * 3.9); camera.up.set(0, 1, 0); camera.lookAt(g.x - 1.5, y + 1.12, g.z - 1.2);
    if (camera.fov !== 46) { camera.fov = 46; camera.updateProjectionMatrix(); }
  } else {
    controls.dx *= settings.sense; controls.dy *= settings.sense;
    const turned = -wrap(rig.yaw + (inp.lookRight ? 1.2 : 0) - (inp.lookLeft ? 1.2 : 0) - g.heading), look = turned * clamp((Math.PI - Math.abs(turned)) / 1.1) /* seen from the front, the surfer looks ahead */, focusing = inp.focus && screen === 'play';
    day.actor.fig.setFirstPerson(rig.first && g.mode !== 'under' && g.mode !== 'dead');
    day.actor.update(g, dt, g.mode === 'ride' ? look * 0.6 + g.ride!.turn * -0.5 : look, inp, Math.asin(clamp(rig.lookY, -1, 1)));
    rig.update(dt, g, controls, { ...inp, focus: focusing }, day.actor.fig);
    day.focus.update(dt, focusing && rig.focus > 0.05);
    hud.update(dt, g, rig.focus, rig.focus > 0.05 ? day.focus.report() : null, !!day.lineup.yours);
  }
  const h = g.hold, turmoil = g.mode === 'under' && h ? (h.phase === 'tumble' ? 1 - 0.35 * (h.time / h.tumbleFor) : 0.12) : 0, sub = posing ? 0 : rig.submerged;
  under.update(dt, camera, sub, turmoil, g.mode === 'dead' ? 3 + endT * 1.2 : h?.depth ?? 0.6);
  sky.visible = day.beach.group.visible = sub < 0.5; day.spray.points.visible = sub < 0.5;
  const s = (k: string, v: number, r = 4) => { grade[k].value = damp(grade[k].value, v, r, dt); }, low = clamp((0.45 - g.breath) / 0.45);
  const dazed = g.condition === 'dazed' ? 0.55 : g.condition === 'lungs' ? 0.32 : 0, beat = Math.pow(0.5 + 0.5 * Math.sin(menuBeat(dt, low)), 6);
  s('uBlur', screen === 'menu' ? 0 : Math.max(dazed, sub > 0.5 ? 0.22 : 0, g.mode === 'under' && h?.phase === 'tumble' ? 0.5 : 0)); s('uWobble', dazed + (sub > 0.5 ? 0.35 : 0)); s('uFocus', screen === 'play' ? rig.focus : 0);
  s('uTunnel', g.mode === 'dead' ? 1 : g.mode === 'under' ? low * (0.75 + 0.25 * beat) : g.condition === 'lungs' ? 0.22 + 0.12 * beat : 0, 5); grade.uFade.value = g.mode === 'dead' ? clamp((endT - 1.5) / 4.5) * 0.94 : damp(grade.uFade.value, 0, 3, dt);
  const inSea = g.inWater && g.mode !== 'ride'; (day.ocean.uniforms.uBody.value as Vector4).set(g.x, g.y, g.z, damp((day.ocean.uniforms.uBody.value as Vector4).w, inSea ? (g.mode === 'dive' ? 0.72 : 0.5) : 0, 6, dt));
  const legs = day.ocean.uniforms.uWade.value as Vector3; legs.set(g.x, g.z, damp(legs.z, g.mode === 'beach' && g.wadeDepth > 0.12 ? 0.55 + 0.45 * clamp(g.v / 1.5) : 0, 5, dt));
  day.crowd.update(dt, camera.position.x, camera.position.z, sub < 0.5);
  sound?.update(dt, { x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw: posing ? 0 : rig.yaw, submerged: sub }, screen === 'play' ? rig.focus : 0);
  day.beach.update(dt, day.line); day.ocean.update(renderer, dt, g.x);
}
let beatP = 0; const menuBeat = (dt: number, low: number) => (beatP += dt * (6 + 7 * low));

newDay(); go('menu');
if (query.has('play')) { go('play'); if (query.get('play') === 'bot') bot = new Autoplay(day.game, { rides: +(query.get('rides') ?? 1), lineup: day.lineup }); }

let last = performance.now(), acc = 0;
renderer.setAnimationLoop((now) => {
  if (manual) return;
  const real = Math.min(0.1, (now - last) / 1000); last = now;
  if (screen !== 'pause') { const slow = screen === 'play' ? 1 - 0.5 * day.rig.focus : 1; acc += real * slow; let n = 0; while (acc >= STEP && n++ < 6) { step(); acc -= STEP; } if (n >= 6) acc = 0; present(real); }
  post.draw(day.game.field.time);
});

/** Hooks for tests and screenshots. Add ?manual to stop the clock. */
(window as unknown as { __g: unknown }).__g = {
  get day() { return day; }, get game() { return day.game; }, get field() { return day.game.field; }, get session() { return day.session; }, get screen() { return screen; }, get bot() { return bot; }, get input() { return inp; },
  camera, renderer, post, controls, hud, go, newDay, shared, setBot: (o: { rides: number; diveWell?: boolean; reckless?: boolean; rude?: boolean } | null) => (bot = o ? new Autoplay(day.game, { lineup: day.lineup, ...o }) : null),
  /** A bot that only advises: tests turn its advice into real key presses. */
  advisor: (o: { rides: number; diveWell?: boolean; reckless?: boolean; rude?: boolean }) => new Autoplay(day.game, { lineup: day.lineup, ...o }),
  /** Runs the whole game for `sec` seconds, drawing nothing until draw(). */
  run(sec: number, until?: (g: Game) => boolean) { for (let t = 0; t < sec; t += STEP) { step(); present(STEP); if (until?.(day.game)) return true; } return false; },
  /** Sea only, for wave shots with a free camera. */
  advance(sec: number, fx = 0, fine = 12) { const f = day.game.field; for (let t = 0; t < sec - fine; t += STEP) f.step(STEP); for (let t = 0; t < Math.min(sec, fine); t += STEP) { f.step(STEP); shared.u.uTime.value = f.time; day.ocean.update(renderer, STEP, fx); day.spray.update(STEP, fx); day.beach.update(STEP, day.line); } },
  look(p: number[], t: number[], fov = 55) { camera.up.set(0, 1, 0); camera.position.set(p[0], p[1], p[2]); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(t[0], t[1], t[2]); },
  draw() { post.draw(day.game.field.time); },
};
