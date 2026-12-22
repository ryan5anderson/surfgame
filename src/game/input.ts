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
export const idleInput = (): Input => ({ mx: 0, my: 0, sprint: false, space: false, spaceHit: false, dive: false, diveHit: false, focus: false, lookLeft: false, lookRight: false, finish: false, yaw: 0, lookY: 0 });

/** Keyboard and mouse. `yaw`/`pitch` accumulate mouse movement; cameras decide what to do with them. */
export class Controls {
  private keys = new Set<string>(); private hits = new Set<string>();
  dx = 0; dy = 0;
  locked = false;
  onKey: ((code: string) => void) | null = null;
  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code); this.hits.add(e.code); this.onKey?.(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    addEventListener('mousemove', (e) => { if (this.locked) { this.dx += e.movementX; this.dy += e.movementY; } });
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === this.el; });
  }
  lock() { try { void (this.el.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => {}); } catch { /* the game also works without mouse look */ } }
  unlock() { document.exitPointerLock(); }
  down(...c: string[]) { return c.some((k) => this.keys.has(k)); }
  /** True once per press, for whichever fixed step reads it first. */
  hit(c: string) { const h = this.hits.has(c); this.hits.delete(c); return h; }
  clearHits() { this.hits.clear(); }
  read(yaw: number, lookY: number): Input {
    const d = this.down.bind(this);
    return {
      mx: (d('KeyD', 'ArrowRight') ? 1 : 0) - (d('KeyA', 'ArrowLeft') ? 1 : 0), my: (d('KeyW', 'ArrowUp') ? 1 : 0) - (d('KeyS', 'ArrowDown') ? 1 : 0),
      sprint: d('ShiftLeft', 'ShiftRight'), space: d('Space'), spaceHit: this.hit('Space'), dive: d('KeyC'), diveHit: this.hit('KeyC'),
      focus: d('KeyF'), lookLeft: d('KeyQ'), lookRight: d('KeyE'), finish: this.hit('Enter'), yaw, lookY,
    };
  }
}
