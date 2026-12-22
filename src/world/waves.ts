import type { Session } from '../game/session';
import { G, WAVE } from '../game/tuning';
import { clamp, lerp, range, rng, smooth, type Rng } from '../game/rng';
import { DX, NX, X0, Seabed } from './bathymetry';
import { backW, frontLen, frontPt, plainY, type Slice } from './profile';

export const MAX_WAVES = 10;
export type Peel = 'left' | 'right' | 'both' | 'closeout';

export interface Wave {
  id: number;
  slot: number;
  H0: number; // height at the peak when it breaks
  set: boolean; // part of a set, or a small in-between wave
  tilt: number;
  s: Float32Array; // crest distance offshore
  H: Float32Array;
  st: Float32Array;
  b: Float32Array;
  shown: Float32Array; // b eased along the wave, as it is drawn
  age: number;
  fade: number; // 0..1, grows after spawn
  focus: Float32Array; // along-crest height variation
  forecast: Forecast | null;
}

/** Where and when each slice of a wave will break, worked out by running it ahead. */
export interface Forecast {
  t: Float32Array; // wave age at breaking, or Infinity
  s: Float32Array; // distance offshore at breaking
}

export interface SurfacePoint {
  y: number;
  wave: Wave | null; // the wave that dominates here
  xi: number; // metres in front of its crest
  b: number;
  H: number;
  slope: number; // dy/ds: positive = rises towards the sea
}

let nextId = 1;

const knot = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
/** Smooth 1D noise, -1..1. */
const wob = (x: number, k: number) => { const i = Math.floor(x), f = x - i; return lerp(knot(i, k), knot(i + 1, k), f * f * (3 - 2 * f)); };

/** Seconds between waves when they come constantly. */
const STEADY = 11;

export class WaveField {
  readonly bed: Seabed;
  waves: Wave[] = [];
  time = 0;
  /** Seconds until the next set wave is born, and whether one is running. */
  private queue: { at: number; H0: number; set: boolean }[] = [];
  private horizon = 0;
  private readonly r: Rng;
  /** RGBA rows per wave slot: [s, H, st, b]. Row MAX_WAVES + slot: [flag, hol, fade, 0]. */
  readonly tex = new Float32Array(NX * MAX_WAVES * 4);
  onSpawn: ((w: Wave) => void) | null = null;

  constructor(readonly session: Session) {
    this.bed = new Seabed(session);
    this.r = rng(session.seed * 31 + 7);
    this.fillQueue(400);
  }

  private fillQueue(until: number) {
    const { session: S, r } = this;
    while (this.horizon < until) {
      if (S.steady) { this.queue.push({ at: this.horizon, H0: S.H * range(r, 0.9, 1.03), set: true }); this.horizon += Math.min(S.period, STEADY) * range(r, 0.94, 1.06); continue; }
      // Lull: small waves only.
      const lullEnd = this.horizon + S.lull * range(r, 0.85, 1.2);
      while (this.horizon < lullEnd) {
        this.queue.push({ at: this.horizon, H0: S.H * range(r, 0.3, 0.45), set: false });
        this.horizon += S.period * range(r, 0.95, 1.3);
      }
      const n = Math.max(2, S.setSize + Math.round(range(r, -1, 1)));
      for (let i = 0; i < n; i++) {
        // The second or third wave of a set is usually the biggest.
        const shape = 0.82 + 0.18 * Math.sin((Math.PI * (i + 0.7)) / n);
        this.queue.push({ at: this.horizon, H0: S.H * shape * range(r, 0.93, 1.05), set: true });
        this.horizon += S.period * range(r, 0.92, 1.08);
      }
    }
  }

  /** Set waves still to come, as times when they will reach distance s. For the forecast display. */
  upcoming(): { at: number; H0: number; set: boolean }[] {
    return this.queue;
  }

  spawn(H0: number, set: boolean, tilt = this.session.angle + range(this.r, -0.05, 0.05), s0 = WAVE.spawnS, later = false): Wave {
    const used = new Set(this.waves.map((w) => w.slot));
    let slot = 0;
    while (used.has(slot)) slot++;
    const p1 = range(this.r, 0, 6.28), p2 = range(this.r, 0, 6.28);
    const w: Wave = {
      id: nextId++, slot, H0, set, tilt, age: 0, fade: 0, forecast: null,
      s: new Float32Array(NX), H: new Float32Array(NX), st: new Float32Array(NX), b: new Float32Array(NX), shown: new Float32Array(NX),
      focus: new Float32Array(NX),
    };
    for (let i = 0; i < NX; i++) {
      const x = X0 + i * DX;
      w.s[i] = s0 + x * Math.tan(tilt) + 2.2 * Math.sin(x * 0.021 + p1);
      w.focus[i] = 1 + 0.05 * Math.sin(x * 0.034 + p2) + 0.03 * Math.sin(x * 0.079 + p1);
    }
    const job = this.runAhead(w);
    w.forecast = job.f;
    if (later) this.jobs.push(job); else while (job.go()) { /* finish now */ }
    this.waves.push(w);
    this.onSpawn?.(w);
    return w;
  }

  /** Forecasts still being worked out. Done a little per step, long before the wave reaches anyone, so nothing stutters. */
  private jobs: { f: Forecast; go: () => boolean }[] = [];
  private runAhead(src: Wave): { f: Forecast; go: () => boolean } {
    const w: Wave = { ...src, s: src.s.slice(), H: src.H.slice(), st: src.st.slice(), b: src.b.slice() };
    const f: Forecast = { t: new Float32Array(NX).fill(Infinity), s: new Float32Array(NX) };
    const dt = 1 / 15; let n = 0;
    const go = () => {
      if (n++ >= 1800) return false;
      this.stepWave(w, dt);
      let open = false;
      for (let i = 0; i < NX; i++) {
        if (w.b[i] > 0) {
          if (f.t[i] === Infinity) { f.t[i] = w.age; f.s[i] = w.s[i]; }
        } else if (w.s[i] > 12) open = true;
      }
      return open;
    };
    return { f, go };
  }

  private readonly cTmp = new Float32Array(NX);
  private stepWave(w: Wave, dt: number) {
    const { bed, session } = this;
    w.age += dt;
    w.fade = Math.min(1, w.fade + dt / 5);
    const c = this.cTmp;
    const dB = w.H0 / WAVE.gamma;
    for (let i = 0; i < NX; i++) {
      const s = w.s[i];
      const d = Math.max(0.12, bed.depthSlice(i, s));
      c[i] = Math.min(WAVE.maxSpeed, WAVE.speedScale * Math.sqrt(G * (d + 0.55 * w.H[i])));
      let b = w.b[i];
      if (b <= 0) {
        // Shoaling: low and round offshore, taller as the bottom comes up.
        const deep = d / dB - 1, shoal = deep > 9 ? 0.56 : 0.56 + 0.44 * Math.exp(-Math.max(0, deep) * 0.9);
        const Hr = w.H0 * w.focus[i] * shoal * (bed.scour[i] < 1e-4 ? 1 : 1 - 0.3 * bed.scour[i] * smooth(170, 90, s));
        w.H[i] = Hr * w.fade;
        const ratio = w.H[i] / (WAVE.gamma * d);
        w.st[i] = smooth(0.3, 0.98, ratio);
        if (ratio > 1 && s > 6) b = 1e-3;
      } else {
        const throwT = WAVE.throwBase + WAVE.throwK * Math.sqrt(Math.max(0.2, w.H[i]));
        if (b < 1) b = Math.min(1, b + dt / throwT);
        else {
          b = Math.min(2, b + dt * 0.55);
          // Near the sand the last of the wave turns into a sheet of water that still has some push, more after a big one.
          const floor = s < 26 ? Math.max(WAVE.boreFloor * d, Math.min(0.42, 0.18 + 0.12 * w.H0) * smooth(26, 9, s)) : WAVE.boreFloor * d;
          const target = Math.min(w.H[i], floor);
          w.H[i] += (target - w.H[i]) * (1 - Math.exp(-WAVE.boreDecay * dt * (s < 14 ? 5 : 1)));
        }
      }
      w.b[i] = b;
      if (s < 1) w.H[i] *= Math.exp(-dt * (s > -3.5 ? 0.22 : 0.75)); // up the slope, then it drains back
    }
    // Neighbouring slices pull each other along, so crests bend smoothly instead of tearing.
    const R = 46;
    let sum = 0;
    for (let k = -R; k <= R; k++) sum += c[clampI(k)];
    for (let i = 0; i < NX; i++) {
      const mean = sum / (2 * R + 1);
      const v = lerp(c[i], mean, 0.95);
      w.s[i] -= v * (w.s[i] < 0 ? 0.95 * clamp(1 + w.s[i] / 5.2, 0, 1) : 1) * dt;
      sum += c[clampI(i + R + 1)] - c[clampI(i - R)];
    }
    // Whitewater creeps sideways into the green face.
    if (w.H0 > 0.3) this.spread(w, dt, session.wind);
  }

  private spread(w: Wave, dt: number, wind: number) {
    const p = (0.9 - 0.4 * wind) * dt / DX;
    const b = w.b;
    let prev = b[0];
    for (let i = 1; i < NX - 1; i++) {
      const here = b[i];
      if (here <= 0 && w.st[i] > 0.8 && (prev > 0.5 || b[i + 1] > 0.5) && this.r2() < p) b[i] = 1e-3;
      prev = here;
    }
  }
  // Separate cheap generator so spreading never disturbs the session's own random sequence.
  private seed2 = 12345;
  private r2() { this.seed2 = (this.seed2 * 1103515245 + 12345) & 0x7fffffff; return this.seed2 / 0x7fffffff; }

  step(dt: number) {
    this.time += dt;
    this.fillQueue(this.time + 400);
    while (this.queue.length && this.queue[0].at <= this.time && this.waves.length < MAX_WAVES) {
      const q = this.queue.shift()!;
      this.spawn(q.H0, q.set, undefined, undefined, true);
    }
    for (let k = 0; k < 6 && this.jobs.length; k++) if (!this.jobs[0].go()) this.jobs.shift();
    for (const w of this.waves) this.stepWave(w, dt);
    this.waves = this.waves.filter((w) => {
      let max = -1e9, tall = 0;
      for (let i = 0; i < NX; i += 8) { max = Math.max(max, w.s[i]); tall = Math.max(tall, w.H[i]); }
      return !((max < -3 && tall < 0.07) || (tall < 0.03 && w.age > 20));
    });
  }

  /** Copy wave state into the texture the shaders read, and note the breaking stage as drawn. */
  upload() {
    const t = this.tex;
    t.fill(0);
    for (const w of this.waves) {
      let o = w.slot * NX * 4;
      const b = w.b;
      for (let i = 0; i < NX; i++, o += 4) {
        // The breaking stage is eased along the wave, so a section that shuts down at once still tapers into its neighbours.
        let v = b[i]; if (i > 3 && i < NX - 4 && (b[i - 4] !== v || b[i + 4] !== v)) v = (b[i - 4] + 2 * b[i - 3] + 3 * b[i - 2] + 4 * b[i - 1] + 5 * v + 4 * b[i + 1] + 3 * b[i + 2] + 2 * b[i + 3] + b[i + 4]) / 25;
        // A lip never throws evenly. Done here and not in the shader, so boards rest on the same water that is drawn.
        if (v > 0.02 && v < 1) v = clamp(v + smooth(0, 0.3, v) * (0.12 * wob(i * 0.21 + this.time * 0.35, w.slot) + 0.08 * wob(i * 0.55 - this.time * 0.5, w.slot + 40)), 0.02, 1);
        t[o] = w.s[i]; t[o + 1] = w.H[i]; t[o + 2] = w.st[i]; t[o + 3] = w.shown[i] = v;
      }
    }
  }

  slice(w: Wave, x: number, out: Slice & { s: number } = { s: 0, H: 0, st: 0, b: 0, hol: 0 }) {
    const f = clamp((x - X0) / DX, 0, NX - 1.001);
    const i = f | 0, t = f - i;
    out.s = lerp(w.s[i], w.s[i + 1], t);
    out.H = lerp(w.H[i], w.H[i + 1], t);
    out.st = lerp(w.st[i], w.st[i + 1], t);
    out.b = lerp(w.b[i], w.b[i + 1], t);
    out.hol = this.session.hollow;
    return out;
  }

  private readonly tmp = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
  private readonly pt: [number, number] = [0, 0];

  /** Water height contributed by one wave at (x, s). On a breaking front this is the top surface. */
  waveY(w: Wave, x: number, s: number): number {
    const q = this.slice(w, x, this.tmp);
    const xi = q.s - s;
    if (xi <= 0 || q.b <= 0) return plainY(xi, q);
    const L = frontLen(q.H, q.st);
    if (xi > L) return plainY(xi, q);
    let best = -1e9, px = 0, py = 0;
    for (let k = 0; k <= 24; k++) {
      frontPt(k / 24, q, this.pt);
      const [cx, cy] = this.pt;
      if (k > 0 && (px - xi) * (cx - xi) <= 0 && px !== cx) best = Math.max(best, lerp(py, cy, (xi - px) / (cx - px)));
      px = cx; py = cy;
    }
    return best > -1e8 ? best : plainY(xi, q);
  }

  /** Small wind ripples, shared with the shader (see CHOP_GLSL). */
  chop(x: number, s: number): number {
    const t = this.time, a = 0.035 + 0.05 * Math.max(0, -this.session.wind);
    return a * (Math.sin(x * 0.31 + s * 0.52 + t * 1.7) + 0.7 * Math.sin(-x * 0.53 + s * 0.41 + t * 2.1) + 0.5 * Math.sin(x * 0.9 - s * 0.35 + t * 2.7)) * smooth(0, 25, s);
  }

  heightAt(x: number, s: number): number {
    let y = this.chop(x, s);
    for (const w of this.waves) y += this.waveY(w, x, s);
    return y;
  }

  surface(x: number, s: number): SurfacePoint {
    const p: SurfacePoint = { y: this.heightAt(x, s), wave: null, xi: 0, b: 0, H: 0, slope: 0 };
    p.slope = (this.heightAt(x, s + 0.35) - this.heightAt(x, s - 0.35)) / 0.7;
    let best = 0;
    for (const w of this.waves) {
      const q = this.slice(w, x, this.tmp);
      const xi = q.s - s;
      const reach = xi > 0 ? frontLen(q.H, q.st) : backW(q.H, q.st) * 1.6;
      const infl = q.H * (1 - Math.min(1, Math.abs(xi) / reach));
      if (infl > best) { best = infl; p.wave = w; p.xi = xi; p.b = q.b; p.H = q.H; }
    }
    return p;
  }

  /** The next wave whose crest is still outside this point. */
  nextWave(x: number, s: number, minH = 0): { wave: Wave; dist: number; eta: number } | null {
    let best: { wave: Wave; dist: number; eta: number } | null = null;
    for (const w of this.waves) {
      const q = this.slice(w, x, this.tmp);
      const dist = q.s - s;
      if (dist > -0.5 && q.H >= minH && (!best || dist < best.dist)) best = { wave: w, dist, eta: dist / this.speedAt(w, x) };
    }
    return best;
  }

  speedAt(w: Wave, x: number): number {
    const q = this.slice(w, x, this.tmp);
    const d = Math.max(0.12, this.bed.depth(x, q.s));
    return Math.min(WAVE.maxSpeed, WAVE.speedScale * Math.sqrt(G * (d + 0.55 * q.H)));
  }
}
const clampI = (i: number) => (i < 0 ? 0 : i > NX - 1 ? NX - 1 : i);

/**
 * How a wave will peel away from a take-off point, from its forecast.
 * Speed is how fast the breaking section travels along the beach: slow = mushy, 3-9 m/s = makeable, faster = closes out.
 */
export function readPeel(w: Wave, x: number): { neg: number; pos: number; peel: Peel } {
  const f = w.forecast!;
  const i0 = clamp(Math.round((x - X0) / DX), 0, NX - 1);
  const side = (dir: number) => {
    const n = 32;
    const j = clamp(i0 + dir * n, 0, NX - 1);
    const a = clamp(i0 + dir * 4, 0, NX - 1);
    const dt = f.t[j] - f.t[a];
    if (dt === Infinity) return 0.1;
    return dt <= 0.05 ? 99 : Math.abs(j - a) / dt;
  };
  const neg = side(-1), pos = side(1);
  const ok = (v: number) => v < PEEL_MAX;
  const peel: Peel = ok(neg) && ok(pos) ? 'both' : ok(neg) ? 'right' : ok(pos) ? 'left' : 'closeout';
  return { neg, pos, peel };
}
export const PEEL_MAX = 11;
