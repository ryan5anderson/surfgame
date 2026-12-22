import { PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three';
import type { Look } from '../game/session';
import { PALETTES } from '../view/palettes';
import { Post } from '../view/post';
import { makeSky } from '../world/sky';
import { SharedUniforms } from '../world/uniforms';

/**
 * A bare stage for building one thing in isolation, with the game's real sky, light and post-processing.
 * URL: /lab.html?what=NAME&look=night|sunrise|day[&manual]. `manual` stops the clock so tests can step it.
 * window.__g: { look(pos,target,fov), step(seconds), draw(), setLook(name), ...extras }
 */
export function makeLab(update: (dt: number, time: number) => void, extras: Record<string, unknown> = {}) {
  const q = new URLSearchParams(location.search);
  const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: true });
  document.getElementById('app')!.appendChild(renderer.domElement);
  const scene = new Scene(), camera = new PerspectiveCamera(45, innerWidth / innerHeight, 0.05, 9000), shared = new SharedUniforms();
  scene.add(makeSky(shared));
  const post = new Post(renderer, scene, camera);
  const setLook = (l: Look) => { shared.setPalette(PALETTES[l]); post.setPalette(PALETTES[l]); };
  setLook((q.get('look') as Look) ?? 'night');
  const resize = () => {
    renderer.setPixelRatio(devicePixelRatio); renderer.setSize(innerWidth, innerHeight); post.setSize(innerWidth, innerHeight, devicePixelRatio);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); (shared.u.uRes.value as Vector2).set(innerWidth * devicePixelRatio, innerHeight * devicePixelRatio);
  };
  addEventListener('resize', resize); resize();
  let time = 0;
  const step = (s: number) => { for (let t = 0; t < s - 1e-6; t += 1 / 60) { time += 1 / 60; shared.u.uTime.value = time; update(1 / 60, time); } };
  const look = (p: number[], t: number[], fov = 45) => { camera.position.set(p[0], p[1], p[2]); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(t[0], t[1], t[2]); };
  const draw = () => post.draw(time);
  const g = { scene, camera, shared, post, renderer, look, step, draw, setLook, ...extras };
  // Ready only after the caller has finished setting up its scene.
  queueMicrotask(() => {
    (window as any).__g = g; let last = performance.now();
    if (!q.has('manual')) renderer.setAnimationLoop((n) => { step(Math.min(0.1, (n - last) / 1000)); last = n; draw(); });
  });
  return g;
}
