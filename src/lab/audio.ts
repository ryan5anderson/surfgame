import { Sound } from '../audio';
import { Bank, SR } from '../audio/bank';
import { MIX } from '../audio/tuning';
import { Autoplay } from '../game/autoplay';
import { idleInput } from '../game/input';
import { makeSession, type DayKind, type Look } from '../game/session';
import { Game, type GameEvent } from '../game/state';
import { FT } from '../game/tuning';
import type { Trick } from '../surfer/ride';

/*
 * The soundboard. Every sound and every state on its own button, over a real moving sea.
 * window.__g.render(scene, options) draws a scene to samples without playing it; tests/audio-check.mjs measures those.
 */
const q = new URLSearchParams(location.search), D = 1 / 60;
type Cam = { x: number; y: number; z: number; yaw: number; submerged: number };
/** A puppet replaces the game's own rules: it sets fields by hand each step while the sea keeps moving. */
type Puppet = (t: number, g: Game, dt: number) => void;
interface Stage { g: Game; cam: Cam; puppet: Puppet | null; bot: Autoplay | null; t: number; slow: number; follow: boolean }

const newGame = (look: Look, ft = 5, kind: DayKind = 'shoulder', seed = 3) => new Game(makeSession(seed, { look, kind, faceFt: ft }), 'fish');
const stage = (g: Game): Stage => ({ g, cam: { x: 0, y: 1.7, z: 14, yaw: 0, submerged: 0 }, puppet: null, bot: null, t: 0, slow: 1, follow: true });
const calm = (g: Game) => { g.field.waves = []; g.field.upcoming().forEach((e) => (e.at += 1e5)); };
/** One wave of a chosen height, run forward until it is about to break. */
function oneWave(g: Game, H0: number, untilS: number) { calm(g); const w = g.field.spawn(H0, true, 0, 300); for (let i = 0; i < 9000 && w.s[256] > untilS; i++) g.field.step(D); return w; }

function advance(st: Stage, snd: Sound, dt: number) {
  const { g, cam } = st; st.t += dt;
  if (st.puppet) { g.field.step(dt); st.puppet(st.t, g, dt); } else if (st.bot) { g.update(dt, st.bot.step(dt)); st.bot.after(); } else g.field.step(dt);
  for (const e of g.drain()) snd.event(e);
  if (st.follow) { cam.x = g.x; cam.z = g.z; cam.y = g.y + (g.mode === 'paddle' ? 0.7 : 1.65); if (g.mode === 'under' && g.hold) cam.y = -g.hold.depth; if (st.bot) cam.yaw = g.mode === 'beach' || g.mode === 'paddle' || g.mode === 'ride' ? g.heading : 0; cam.submerged = g.mode === 'under' || g.mode === 'dead' ? 1 : g.mode === 'dive' ? Math.max(0, Math.sin(g.diveT * Math.PI) * 1.4 - 0.3) : 0; }
}

// ---------------------------------------------------------------- states, held by hand
const STATES: Record<string, (g: Game) => Puppet> = {
  'on the sand': (g) => { g.mode = 'beach'; g.s = -14; g.y = 0.8; return () => {}; },
  'at the edge': (g) => { g.mode = 'beach'; g.s = -1; return () => {}; },
  'walking, dry': (g) => { g.mode = 'beach'; g.s = -16; return walk(0, 1.7); },
  'running, wet': (g) => { g.mode = 'beach'; g.s = -2; return walk(0, 4); },
  wading: (g) => { g.mode = 'beach'; g.s = 6; return walk(0.45, 1); },
  paddling: (g) => { g.mode = 'paddle'; g.s = 90; g.v = 1.3; return strokes(0.8, false); },
  sprinting: (g) => { g.mode = 'paddle'; g.s = 90; g.v = 2; let s = 1; const k = strokes(0.48, true); return (t, h, dt) => { k(t, h, dt); s = Math.max(0.05, s - dt * 0.07); h.stamina = s; }; },
  'waiting outside': (g) => { g.mode = 'paddle'; g.s = 135; g.v = 0; g.stamina = 1; return (t, h) => { h.idle = t; }; },
  'tired (stamina 10%)': (g) => { g.mode = 'paddle'; g.s = 120; g.v = 0.4; return (_t, h) => { h.stamina = 0.1; }; },
  'riding, speed up and turn': (g) => ride(g, (t, r) => { r.v = 3 + 7.5 * Math.min(1, t / 6); r.turn = t > 6 ? Math.sin(t * 2.2) : 0; }),
  'in the barrel': (g) => ride(g, (t, r) => { r.v = 8; const k = t % 7; r.b = k < 1.5 ? 0 : k < 5 ? 0.6 : 0; r.inTube = k > 2 && k < 5; }),
  'tumbling, then up': (g) => { g.wipe('lip', 2, 1.1); g.s = Math.max(g.s, 70); return drown(false); },
  'air running out': (g) => { g.mode = 'under'; g.wipe('lip', 2.6, 1.6); g.breath = g.hold!.breath = 0.55; return drown(false); },
  drowning: (g) => { g.condition = 'lungs'; g.wipe('lip', 2.4, 1.8); g.breath = g.hold!.breath = 0.5; return drown(true); },
  dazed: (g) => { g.mode = 'float'; g.s = 80; g.condition = 'dazed'; g.breath = 0.2; g.events.push({ t: 'surface', c: 'dazed' }); return (t, h) => { h.breath = Math.min(1, 0.2 + t * 0.11); h.floatT = t; if (t > 3) h.mode = 'paddle'; }; },
  'water in the lungs': (g) => { g.mode = 'float'; g.s = 80; g.condition = 'lungs'; g.breath = 0.1; g.events.push({ t: 'surface', c: 'lungs' }); return (t, h) => { h.breath = Math.min(0.5, 0.1 + t * 0.11); h.floatT = t; if (t > 3) h.mode = 'paddle'; }; },
  recovering: (g) => { g.mode = 'rest'; g.s = -8; g.condition = 'dazed'; g.restT = 0; return (t, h) => { h.restT = t; if (t > 9 && h.mode === 'rest') { h.mode = 'beach'; h.condition = 'ok'; h.events.push({ t: 'recovered' }); } }; },
};
function walk(depth: number, v: number): Puppet { let d = 0, n = 0; return (_t, g, dt) => { g.v = v; g.wadeDepth = depth; g.heading = 1.57; const x = d; d += v * dt; if (Math.floor(d / 0.75) > Math.floor(x / 0.75)) g.events.push({ t: 'step', left: n++ % 2 === 0, x: g.x, z: g.z, yaw: 0, wet: depth > 0.02 }); }; }
function strokes(every: number, hard: boolean): Puppet { let next = 0; return (t, g) => { if (t >= next) { next = t + every; g.events.push({ t: 'stroke', hard }); } }; }
interface FakeRide { v: number; turn: number; slide: number; b: number; inTube: boolean; H: number; status: string; dir: 1 | -1 }
function ride(g: Game, f: (t: number, r: FakeRide) => void): Puppet { const r: FakeRide = { v: 5, turn: 0, slide: 0, b: 0, inTube: false, H: 1.7, status: 'riding', dir: 1 }; return (t, h) => { h.mode = 'ride'; h.s = 80; f(t, r); h.v = r.v; h.ride = r as unknown as Game['ride']; }; }
/** Runs the game's own hold-down rules. */
function drown(toTheEnd: boolean): Puppet { return (_t, g, dt) => { if (g.mode === 'under' || g.mode === 'float') { if (g.s < 60) g.s = 60; if (toTheEnd && g.hold && g.hold.phase === 'rise') { g.hold.phase = 'tumble'; } const w = g.field.waves; g.field.waves = []; const step = g.field.step; g.field.step = () => {}; g.update(dt, idleInput()); g.field.step = step; g.field.waves = w; } }; }

// ---------------------------------------------------------------- single events
const trick = (t: Trick, pts: number): GameEvent => ({ t: 'trick', trick: t, pts });
const EVENTS: Record<string, GameEvent[]> = {
  'step': [{ t: 'step', left: true, x: 0, z: 14, yaw: 0, wet: false }], 'soft stroke': [{ t: 'stroke', hard: false }], 'hard stroke': [{ t: 'stroke', hard: true }], 'mount': [{ t: 'mount' }],
  'splash small': [{ t: 'splash', power: 0.3 }], 'splash big': [{ t: 'splash', power: 1 }], 'pop up': [{ t: 'popup' }], 'caught a wave': [{ t: 'caught', peel: 'left' }],
  'hit 0.5 m': [{ t: 'hit', H: 0.5 }], 'hit 2 m': [{ t: 'hit', H: 2 }], 'dive went well': [{ t: 'diveResult', r: 'good', why: 'timed', H: 1.5 }],
  'bottom turn': [trick('bottom', 0.4)], 'top turn': [trick('top', 0.7)], 'snap': [trick('snap', 1.6)], 'cutback': [trick('cutback', 1.7)], 'tube': [trick('tube', 1.5)], 'nose': [trick('nose', 0.9)], 'floater': [trick('floater', 0.8)],
  'ride scored 2': [rideEnd(2)], 'ride scored 5': [rideEnd(5)], 'ride scored 9': [rideEnd(9)], 'recovered': [{ t: 'recovered' }], 'session done': [{ t: 'done' }], 'water in lungs': [{ t: 'lungs' }],
  'call: Kai!': [{ t: 'say', who: 'Kai', text: 'My wave!' }], 'call: Moana': [{ t: 'say', who: 'Moana', text: 'Go go' }], 'call: Jo?': [{ t: 'say', who: 'Jo', text: 'You okay?' }],
};
function rideEnd(score: number): GameEvent { return { t: 'rideEnd', ride: { score, tricks: [], dir: 'left', seconds: 9, ft: 5, end: 'kickout' } }; }
/** A duck dive, start to finish. */
function duck(st: Stage) { const g = st.g, before = st.puppet, t0 = st.t; g.mode = 'paddle'; g.s = Math.max(g.s, 80); g.v = 0.6; g.startDive(); let told = false; st.puppet = (t, h, dt) => { const u = t - t0; if (h.dive) h.dive.t += dt; if (!told && u > 0.72) { told = true; h.events.push({ t: 'diveResult', r: 'good', why: 'timed', H: 1.5 }); } if (u > 1.5) { h.mode = 'paddle'; h.dive = null; } if (u > 3) st.puppet = before; }; }

// ---------------------------------------------------------------- scenes for the checks
type Scene = { sec: number; make: (o: Record<string, number>) => Stage; each?: (st: Stage, t: number, snd: Sound) => void };
const still = (g: Game, x: number, z: number, yaw = 0): Stage => { const s = stage(g); s.follow = false; s.cam.x = x; s.cam.z = z; s.cam.yaw = yaw; g.s = -z; g.x = x; g.mode = z > 0 ? 'beach' : 'paddle'; s.puppet = () => {}; return s; };
const SCENES: Record<string, Scene> = {
  silence: { sec: 3, make: () => { const g = newGame('night'); calm(g); return still(g, 0, 14); } },
  beach: { sec: 24, make: (o) => still(newGame((['night', 'sunrise', 'day'] as Look[])[o.look ?? 0], o.ft ?? 5), 0, 12) },
  lineup: { sec: 40, make: (o) => { const st = stage(newGame((['night', 'sunrise', 'day'] as Look[])[o.look ?? 0], o.ft ?? 5)); st.puppet = STATES['waiting outside'](st.g); return st; } },
  /** One wave breaks ahead, `H` metres high, heard from `dist` metres inside where it lands, `side` metres to the left or right of its middle. */
  wave: { sec: 9, make: (o) => { const g = newGame('day'), w = oneWave(g, o.H ?? 1.5, 200), f = w.forecast!, x = g.session.peaks[1].x, i = Math.round(x + 256); while (w.age < f.t[i] - 1.5) g.field.step(D); return still(g, x - (o.side ?? 0), -(f.s[i] - (o.dist ?? 25)), o.yaw ?? 0); } },
  /** Whitewater closing in from behind on a ride: the gap goes from 45 m to 2 m over 12 s. */
  chase: { sec: 13, make: () => { const g = newGame('day', 5), w = oneWave(g, 1.7, 90), st = stage(g); st.follow = false; g.mode = 'ride'; g.x = 0; const r = ride(g, (_t, k) => { k.v = 7; }); st.puppet = (t, h, dt) => { r(t, h, dt); g.field.waves = [w]; const gap = Math.max(2, 45 - t * 3.6); for (let i = 0; i < 512; i++) { w.s[i] = 80; w.H[i] = 1.7; w.b[i] = i - 256 < -gap ? Math.min(2, 1.1 + (-gap - (i - 256)) * 0.05) : 0; } }; st.cam = { x: 0, y: 1.6, z: -79, yaw: 1.4, submerged: 0 }; return st; } },
  /** A set wave comes from 330 m out while you sit in the lineup. Nothing else is moving. */
  set: { sec: 40, make: (o) => { const g = newGame('night', 6); oneWave(g, o.H ?? 2.2, 375); const st = stage(g); st.puppet = STATES['waiting outside'](g); st.g.x = g.session.peaks[1].x; return st; } },
  /** Same sea, heard above for 5 s and then below. */
  dip: { sec: 10, make: () => { const g = newGame('day', 6), st = still(g, 0, -40); return st; }, each: (st, t) => { st.cam.submerged = t > 5 ? 1 : 0; st.cam.y = t > 5 ? -1 : 1; } },
  state: { sec: 14, make: (o) => { const g = newGame('night'), st = stage(g); st.puppet = STATES[Object.keys(STATES)[o.i]](g); return st; } },
  drown: { sec: 26, make: () => { const g = newGame('night', 7), st = stage(g); g.s = 80; g.x = 0; st.puppet = STATES.drowning(g); return st; } },
  event: { sec: 5, make: () => { const g = newGame('night'); calm(g); return still(g, 0, -100); }, each: (st, t, snd) => { const o = st as Stage & { i?: number; sent?: boolean }; if (t > 0.5 && !o.sent) { o.sent = true; for (const e of Object.values(EVENTS)[o.i ?? 0]) snd.event(e); } } },
  /** Far more at once than the game can produce, on top of the largest wave. */
  abuse: { sec: 8, make: (o) => SCENES.wave.make({ ...o, H: 3.9, dist: 3 }), each: (_st, t, snd) => { if (t > 2 && t < 6 && Math.round(t * 60) % 9 === 0) for (const es of Object.values(EVENTS)) for (const e of es) snd.event(e); } },
  duck: { sec: 6, make: () => { const g = newGame('day', 5); const st = stage(g); g.mode = 'paddle'; g.s = 90; st.puppet = () => {}; return st; }, each: (st, t) => { const o = st as Stage & { sent?: boolean }; if (t > 1.5 && !o.sent) { o.sent = true; duck(st); } } },
  /** A real session played by the test bot, starting `skip` seconds in, or just before the first `ride` or `wipe`. */
  session: { sec: 60, make: (o) => { const start = (skip: number, stop: string | null) => { const kinds: DayKind[] = ['rip', 'shoulder', 'lull', 'heavy'], g = newGame((['night', 'sunrise', 'day'] as Look[])[o.look ?? 0], o.ft ?? 4, kinds[o.kind ?? 0], o.seed ?? 1), st = stage(g); st.bot = new Autoplay(g, { rides: 3, reckless: !!o.reckless }); let t = 0, hit = false; for (; t < skip && !hit; t += D) { g.update(D, st.bot.step(D)); st.bot.after(); hit = g.drain().some((e) => e.t === stop); } return { st, t }; };
    return start(o.ride ? start(900, 'caught').t - 7 : o.wipe ? start(900, 'wipe').t - 5 : o.skip ?? 0, null).st; } },
};

const bank = new Bank();
interface Rendered { rate: number; sec: number; marks: { t: number; e: string }[]; pcm: string[]; ms: number; perFrame: number; worst: number }
/** Draws a scene. `only` mutes every other layer in the mix table, `music` and `master` are the volume settings. */
async function render(name: string, o: Record<string, number> & { sec?: number; look?: number } = {}, only: string[] | null = null, music = 1): Promise<Rendered> {
  await bank.ready; const sc = SCENES[name], sec = o.sec ?? sc.sec, c = new OfflineAudioContext(2, Math.round(sec * SR), SR), keep = { ...MIX } as Record<string, number>, mix = MIX as Record<string, number>;
  if (only) for (const k of Object.keys(mix)) if (!['master', 'ceiling', ...only].includes(k)) mix[k] = k === 'music' ? 1 : 0;
  const st = sc.make(o); Object.assign(st, { i: o.i }); const snd = new Sound(st.g, c, bank); snd.setVolume(1, music); snd.start(); const marks: Rendered['marks'] = []; let cost = 0, n = 0, worst = 0;
  const say = snd.event.bind(snd); snd.event = (e) => { if (e.t !== 'step') marks.push({ t: +c.currentTime.toFixed(2), e: e.t }); say(e); };
  const frame = () => { advance(st, snd, D); sc.each?.(st, st.t, snd); const t = performance.now(); snd.update(D, st.cam, st.slow); const d = performance.now() - t; cost += d; n++; if (n > 5) worst = Math.max(worst, d); };
  const t0 = performance.now(); frame(); for (let k = 1; k < sec * 60 - 1; k++) void c.suspend(k * D).then(() => { frame(); void c.resume(); });
  const out = await c.startRendering(); Object.assign(MIX, keep); snd.dispose();
  const pcm = [0, 1].map((i) => { const u = new Uint8Array(out.getChannelData(i).buffer.slice(0)); let s = ''; for (let k = 0; k < u.length; k += 32768) s += String.fromCharCode(...u.subarray(k, k + 32768)); return btoa(s); });
  return { rate: SR, sec, marks, pcm, ms: performance.now() - t0, perFrame: cost / n, worst };
}

// ---------------------------------------------------------------- the page
let st = stage(newGame((q.get('look') as Look) ?? 'night', +(q.get('ft') ?? 5))), snd = new Sound(st.g, undefined, bank), auto = false; st.puppet = STATES['on the sand'](st.g); let now = 'on the sand';
document.head.insertAdjacentHTML('beforeend', `<style>#app{overflow:auto;color:#dfe6ff;font:13px/1.35 system-ui,sans-serif;padding:18px 22px;box-sizing:border-box;background:linear-gradient(#02063a,#0a1c9c)}
h1{font-size:17px;font-weight:600;margin:0 0 4px}h2{font-size:12px;font-weight:600;color:#9fb2ff;margin:16px 0 6px}button,select{background:#1226b8;color:#eef1ff;border:0;border-radius:9px;padding:7px 11px;margin:0 6px 6px 0;font:inherit;cursor:pointer}button:hover{background:#2440e8}button:focus-visible{outline:2px solid #ffb84e}button.on{background:#ff7a2e;color:#1a0600}
label{margin-right:16px;white-space:nowrap}input[type=range]{vertical-align:middle;accent-color:#ff7a2e;width:120px}.two{display:grid;grid-template-columns:minmax(420px,1fr) 440px;gap:26px}canvas{width:100%;border-radius:12px;background:#010326;margin-bottom:10px}#say{color:#ffcf8a;min-height:18px}</style>`);
const app = document.getElementById('app')!;
app.innerHTML = `<h1>Sound</h1><div id=say>Press anything to start.</div><div class=two><div><h2>Sea and settings</h2><div id=set></div><h2>States</h2><div id=states></div><h2>Single sounds</h2><div id=events></div></div><div><h2>The sea from above (listener in orange)</h2><canvas id=map width=880 height=560></canvas><h2>Spectrum, 30 Hz to 16 kHz</h2><canvas id=spec width=880 height=260></canvas><div id=num></div></div></div>`;
const $ = (id: string) => document.getElementById(id)!, status = $('say');
const button = (to: string, text: string, f: () => void) => { const b = document.createElement('button'); b.textContent = text; b.onclick = () => { snd.start(); f(); }; $(to).append(b); return b; };
const slider = (text: string, lo: number, hi: number, v: number, f: (v: number) => void) => { const l = document.createElement('label'), i = document.createElement('input'); i.type = 'range'; i.min = String(lo); i.max = String(hi); i.step = '0.01'; i.value = String(v); i.oninput = () => f(+i.value); l.append(`${text} `, i); $('set').append(l); };
const mark = (name: string) => { now = name; document.querySelectorAll('#states button').forEach((b) => b.classList.toggle('on', b.textContent === name)); };
const fresh = (look: Look, ft: number) => { st = stage(newGame(look, ft)); snd.setGame(st.g); setState(now); };
function setState(name: string) { auto = false; const g = st.g; g.condition = 'ok'; g.breath = g.stamina = 1; g.hold = null; g.ride = null; g.dive = null; g.v = 0; g.wadeDepth = 0; g.mode = 'beach'; if (name === 'drowning' || now === 'drowning') snd.setGame(g); st.t = 0; st.cam.yaw = 0; st.puppet = (STATES[name] ?? STATES['on the sand'])(g); mark(name); }
let ft = 5, look: Look = (q.get('look') as Look) ?? 'night', vol = 1, mus = 1, water = 0;
for (const l of ['night', 'sunrise', 'day'] as Look[]) button('set', l, () => { look = l; fresh(l, ft); });
for (const f of [2, 5, 9]) button('set', `${f} ft waves`, () => { ft = f; fresh(look, f); });
button('set', 'slow motion', () => { st.slow = st.slow < 1 ? 1 : 0.35; }); button('set', 'pause', () => { paused = !paused; snd.pause(paused); }); button('set', 'play a real session', () => { st = stage(newGame(look, ft, 'rip', 1)); snd.setGame(st.g); st.bot = new Autoplay(st.g, { rides: 3 }); auto = true; mark(''); });
$('set').append(document.createElement('br')); slider('volume', 0, 1, 1, (v) => { vol = v; snd.setVolume(vol, mus); }); slider('music', 0, 1, 1, (v) => { mus = v; snd.setVolume(vol, mus); }); slider('look left / right', -3.14, 3.14, 0, (v) => { st.cam.yaw = v; }); slider('head under water', 0, 1, 0, (v) => { water = v; });
for (const s of Object.keys(STATES)) button('states', s, () => setState(s)); for (const [n, es] of Object.entries(EVENTS)) button('events', n, () => es.forEach((e) => snd.event(e))); button('events', 'duck dive', () => duck(st)); button('events', 'send a big wave', () => { const w = st.g.field.spawn(ft * FT * 1.2, true, 0, 170); w.fade = 1; }); mark(now);

let paused = false, last = performance.now(), cost = 0;
const map = ($('map') as HTMLCanvasElement).getContext('2d')!, spec = ($('spec') as HTMLCanvasElement).getContext('2d')!, bins = new Float32Array(1024), wave = new Float32Array(2048);
function draw() {
  const g = st.g, X = (x: number) => 440 + x * 1.7, Y = (s: number) => 520 - s * 2; map.clearRect(0, 0, 880, 560); map.fillStyle = '#3b41d6'; map.fillRect(0, Y(0), 880, 60);
  for (const w of g.field.waves) for (let i = 0; i < 511; i += 2) { const b = w.b[i]; map.fillStyle = b >= 1 ? `rgba(255,255,255,${1.3 - b * 0.4})` : b > 0 ? '#ffd070' : `rgba(90,140,255,${0.15 + w.H[i] * 0.4})`; map.fillRect(X(i - 256), Y(w.s[i]), 3.4, 1 + w.H[i] * 3); }
  const cx = X(st.cam.x), cy = Y(-st.cam.z); map.fillStyle = '#ff7a2e'; map.beginPath(); map.arc(cx, cy, 6, 0, 7); map.fill(); map.strokeStyle = '#ff7a2e'; map.beginPath(); map.moveTo(cx, cy); map.lineTo(cx + 22 * Math.sin(st.cam.yaw), cy - 22 * Math.cos(st.cam.yaw)); map.stroke();
  const d = snd.debug; if (!d?.tap) return; d.tap.getFloatFrequencyData(bins); d.tap.getFloatTimeDomainData(wave); spec.fillStyle = 'rgba(1,3,38,.5)'; spec.fillRect(0, 0, 880, 260); spec.fillStyle = '#7f9bff'; for (let x = 0; x < 880; x += 4) { const hz = 30 * Math.pow(533, x / 880), v = bins[Math.min(1023, Math.round((hz / SR) * 2048))]; const h = Math.max(0, (v + 110) * 2.6); spec.fillRect(x, 260 - h, 3, h); }
  let p = 0; for (const v of wave) p = Math.max(p, Math.abs(v)); $('num').textContent = `peak ${(20 * Math.log10(p + 1e-6)).toFixed(0)} dB, voices ${d.busy}/16, set coming ${d.coming.toFixed(2)}, whitewater ${d.nearest < 1e8 ? d.nearest.toFixed(0) + ' m' : 'none'}, frame cost ${cost.toFixed(2)} ms`;
  status.textContent = d.drawn < 1 ? `Drawing sounds: ${Math.round(d.drawn * 100)}%` : auto ? `Session: ${g.mode}, ${st.bot!.goal}` : now;
}
function loop(t: number) { requestAnimationFrame(loop); let dt = Math.min(0.1, (t - last) / 1000); last = t; if (paused) return; for (let a = dt * st.slow; a > 0; a -= D) advance(st, snd, Math.min(D, a)); if (water) st.cam.submerged = Math.max(st.cam.submerged, water); const k = performance.now(); snd.update(dt, st.cam, st.slow); cost = cost * 0.95 + (performance.now() - k) * 0.05; draw(); }
requestAnimationFrame(loop);
(window as unknown as { __g: unknown }).__g = { render, bank, STATES: Object.keys(STATES), EVENTS: Object.keys(EVENTS), SCENES: Object.keys(SCENES), live: () => snd, cost: () => cost, stage: () => st, setState, start: () => snd.start() };
