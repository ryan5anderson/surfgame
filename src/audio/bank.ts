import { SR, type Clip } from './dsp';
import { RECIPES } from './recipes';

export interface Sample { buf: AudioBuffer; base: number }
/**
 * Has the samples drawn on another thread, so neither loading nor the first click stalls. If that thread cannot start,
 * they are drawn here in idle moments instead. A sound that is not ready yet is simply not heard.
 */
export class Bank {
  private have = new Map<string, Sample>(); private groups = new Map<string, string[]>(); private wait = new Map<string, ((s: Sample) => void)[]>();
  private next = 0; private last = new Map<string, number>(); private dead = false; private worker: Worker | null = null; private finish!: () => void;
  readonly ready = new Promise<void>((r) => { this.finish = r; });
  times: Record<string, number> = {};

  constructor(run = true) { for (const [n] of RECIPES) { const g = n.replace(/\d+$/, ''); if (g !== n) this.groups.set(g, [...(this.groups.get(g) ?? []), n]); } if (run) this.hire(); }
  get done() { return this.next / RECIPES.length; }
  private hire() {
    let w: Worker; const giveUp = () => { this.worker?.terminate(); this.worker = null; this.idle(); };
    try { w = this.worker = new Worker(new URL('./draw.worker.ts', import.meta.url), { type: 'module' }); } catch { this.idle(); return; }
    w.onerror = (e) => { e.preventDefault(); if (this.worker) giveUp(); };
    w.onmessage = (e: MessageEvent<{ i: number; clip: Clip; ms: number }>) => { if (this.dead) return; const { i, clip, ms } = e.data; this.next = i + 1; this.keep(RECIPES[i][0], clip, ms); if (this.next === RECIPES.length) { w.terminate(); this.worker = null; this.finish(); } };
  }
  private idle() {
    const again = () => { if (this.dead) return; const t = performance.now(); do { if (!this.one()) { this.finish(); return; } } while (performance.now() - t < 6); go(); };
    const go = () => ('requestIdleCallback' in globalThis ? requestIdleCallback(again, { timeout: 120 }) : setTimeout(again, 12)); go();
  }
  private one(): boolean {
    const e = RECIPES[this.next]; if (!e) return false; this.next++;
    const t = performance.now(), c = e[1](); this.keep(e[0], c, performance.now() - t); return this.next < RECIPES.length;
  }
  private keep(name: string, c: Clip, ms: number) {
    const b = new AudioBuffer({ length: c.ch[0].length, numberOfChannels: c.ch.length, sampleRate: c.rate }), s = { buf: b, base: c.base ?? 0 }; c.ch.forEach((x, i) => b.copyToChannel(x, i));
    this.times[name] = ms; this.have.set(name, s); this.wait.get(name)?.forEach((f) => f(s)); this.wait.delete(name);
  }
  /** Calls f with the sample now or as soon as it exists. */
  when(name: string, f: (s: Sample) => void) { const s = this.have.get(name); if (s) f(s); else this.wait.set(name, [...(this.wait.get(name) ?? []), f]); }
  get(name: string): Sample | null { return this.have.get(name) ?? null; }
  /** A variant of a group, never the same twice in a row. */
  any(group: string): Sample | null {
    const g = this.groups.get(group); if (!g) return this.get(group);
    let i = Math.floor(Math.random() * g.length); if (g.length > 1 && i === this.last.get(group)) i = (i + 1) % g.length;
    this.last.set(group, i); return this.get(g[i]);
  }
  dispose() { this.dead = true; this.worker?.terminate(); this.worker = null; this.have.clear(); this.wait.clear(); }
}
export { SR };
