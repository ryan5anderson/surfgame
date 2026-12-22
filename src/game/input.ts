import { clamp } from './rng';

/** What the player is asking for this step. Built from keys and mouse, or by the test bot. */
export interface Input {
  mx: number; my: number; // A/D and W/S, -1..1. my + = forward
  sprint: boolean;
  space: boolean; spaceHit: boolean; // held, just pressed
  dive: boolean; diveHit: boolean;
  focus: boolean; lookLeft: boolean; lookRight: boolean;
  finish: boolean; // Enter, just pressed
  yaw: number; // where the camera looks: 0 = out to sea, + = towards +x
  lookY: number; // -1 straight down .. 1 straight up
}
const JUMP = 400; // captured mice sometimes report one huge false step
const DRAG = 1.6; // a drag has to stop at the edge of the window, so it turns further
export const idleInput = (): Input => ({ mx: 0, my: 0, sprint: false, space: false, spaceHit: false, dive: false, diveHit: false, focus: false, lookLeft: false, lookRight: false, finish: false, yaw: 0, lookY: 0 });

/** Keyboard and mouse. `dx`/`dy` collect mouse movement for the camera: freely while the browser has captured the mouse, or by holding a button and dragging when it has not. */
export class Controls {
  private keys = new Set<string>(); private hits = new Set<string>();
  dx = 0; dy = 0; private drag: { x: number; y: number } | null = null;
  locked = false;
  onKey: ((code: string) => void) | null = null;
  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code); this.hits.add(e.code); this.onKey?.(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.drag = null; });
    addEventListener('pointerdown', (e) => { if (e.target !== this.el) return; this.drag = { x: e.clientX, y: e.clientY }; try { this.el.setPointerCapture(e.pointerId); } catch { /* the drag then ends at the window's edge */ } });
    for (const k of ['pointerup', 'pointercancel'] as const) addEventListener(k, () => { this.drag = null; });
    addEventListener('pointermove', (e) => {
      if (this.locked) { this.dx += clamp(e.movementX, -JUMP, JUMP); this.dy += clamp(e.movementY, -JUMP, JUMP); }
      else if (this.drag) { this.dx += (e.clientX - this.drag.x) * DRAG; this.dy += (e.clientY - this.drag.y) * DRAG; }
      if (this.drag) this.drag = { x: e.clientX, y: e.clientY };
    });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === this.el; });
  }
  lock() { try { void (this.el.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => {}); } catch { /* the game also works without mouse look */ } }
  unlock() { document.exitPointerLock(); }
  down(...c: string[]) { return c.some((k) => this.keys.has(k)); }
  /** True once per press, for whichever fixed step reads it first. */
  hit(c: string) { const h = this.hits.has(c); this.hits.delete(c); return h; }
  clearHits() { this.hits.clear(); this.dx = this.dy = 0; }
  read(yaw: number, lookY: number): Input {
    const d = this.down.bind(this);
    return {
      mx: (d('KeyD', 'ArrowRight') ? 1 : 0) - (d('KeyA', 'ArrowLeft') ? 1 : 0), my: (d('KeyW', 'ArrowUp') ? 1 : 0) - (d('KeyS', 'ArrowDown') ? 1 : 0),
      sprint: d('ShiftLeft', 'ShiftRight'), space: d('Space'), spaceHit: this.hit('Space'), dive: d('KeyC'), diveHit: this.hit('KeyC'),
      focus: d('KeyF'), lookLeft: d('KeyQ'), lookRight: d('KeyE'), finish: this.hit('Enter'), yaw, lookY,
    };
  }
}
