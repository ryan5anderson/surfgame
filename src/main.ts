import { PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three';
import { makeSession, type DayKind, type Look } from './game/session';
import { PALETTES } from './view/palettes';
import { Post } from './view/post';
import { Ocean } from './world/ocean';
import { makeSky } from './world/sky';
import { Spray } from './world/spray';
import { SharedUniforms } from './world/uniforms';
import { WaveField } from './world/waves';

const q = new URLSearchParams(location.search);
const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
document.getElementById('app')!.appendChild(renderer.domElement);
const scene = new Scene(), camera = new PerspectiveCamera(55, 1, 0.1, 9000);
const shared = new SharedUniforms();
const session = makeSession(+(q.get('seed') ?? 3), {
  look: (q.get('look') as Look) ?? 'night', kind: (q.get('kind') as DayKind) ?? 'shoulder', faceFt: q.has('ft') ? +q.get('ft')! : 6,
});
const field = new WaveField(session), ocean = new Ocean(shared, field), spray = new Spray(shared, field);
scene.add(makeSky(shared), ocean.group, spray.points);
const post = new Post(renderer, scene, camera);
shared.setPalette(PALETTES[session.look]); post.setPalette(PALETTES[session.look]);

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight);
  post.setSize(innerWidth, innerHeight, dpr);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  (shared.u.uRes.value as Vector2).set(innerWidth * dpr, innerHeight * dpr);
}
addEventListener('resize', resize); resize();
camera.position.set(0, 3, 6); camera.lookAt(0, 1, -80);

const STEP = 1 / 60;
function tick(dt: number, fx: number) {
  field.step(dt); shared.u.uTime.value = field.time; ocean.update(renderer, dt, fx); spray.update(dt, fx);
}
const dbg = {
  field, session, camera, spray, post, ocean, manual: q.has('manual'),
  advance(sec: number, fx = 0, fine = 12) { for (let t = 0; t < sec - fine; t += STEP) field.step(STEP); for (let t = 0; t < Math.min(sec, fine); t += STEP) tick(STEP, fx); },
  look(p: number[], t: number[], fov = 55) { camera.position.set(p[0], p[1], p[2]); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(t[0], t[1], t[2]); },
  draw() { post.draw(field.time); },
};
(window as any).__g = dbg;
let last = performance.now(), acc = 0;
renderer.setAnimationLoop((now) => {
  if (dbg.manual) return;
  acc += Math.min(0.1, (now - last) / 1000); last = now;
  while (acc >= STEP) { tick(STEP, camera.position.x); acc -= STEP; }
  post.draw(field.time);
});
