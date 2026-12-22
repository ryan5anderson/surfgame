import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Points, ShaderMaterial, type Scene } from 'three';
import { readBreak } from '../game/autoplay';
import { clamp, damp, lerp, smooth } from '../game/rng';
import type { Game } from '../game/state';
import type { Lineup } from '../lineup/npc';
import { readPeel, type Peel, type Wave } from '../world/waves';
import type { SharedUniforms } from '../world/uniforms';

const N = 1500;
const GOLD = new Color(0xffc24a), ROSE = new Color(0xff3f7a), MINT = new Color(0x4dffc3), ICE = new Color(0x8fd0ff), WHITE = new Color(0xffffff);

export interface BreakReport { way: 'rip' | 'shoulder' | 'lull' | 'heavy'; headline: string; detail: string; nextSet: number; setRunning: boolean; wave: { peel: Peel; eta: number } | null; turn: string }

/**
 * Focus mode. The reading of the sea is drawn in points of light floating on the water: gold = the way out,
 * rose = where it breaks, mint = where to sit and which way the wave runs. They start loose and gather as you keep watching.
 */
export class Focus {
  readonly points: Points; amount = 0;
  private pos = new Float32Array(N * 3); private col = new Float32Array(N * 3); private info = new Float32Array(N * 2); private n = 0; private time = 0;
  private plan: ReturnType<typeof readBreak>; private g: BufferGeometry; private mat: ShaderMaterial;
  private jit: Float32Array;
  constructor(shared: SharedUniforms, scene: Scene, private game: Game, private lineup: Lineup | null = null) {
    this.plan = readBreak(game);
    this.jit = new Float32Array(N * 3).map(() => Math.random() * 2 - 1);
    const g = (this.g = new BufferGeometry());
    g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage)); g.setAttribute('tint', new BufferAttribute(this.col, 3).setUsage(DynamicDrawUsage)); g.setAttribute('info', new BufferAttribute(this.info, 2).setUsage(DynamicDrawUsage));
    this.mat = new ShaderMaterial({
      uniforms: { uRes: shared.u.uRes, uTime: shared.u.uTime, uA: { value: 0 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute vec3 tint; attribute vec2 info; varying vec3 vC; varying float vA; uniform vec2 uRes; uniform float uA,uTime;
        void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; float px=info.x*projectionMatrix[1][1]*uRes.y*.5/max(-mv.z,1.); float lo=uRes.y*.0085; gl_PointSize=clamp(px,lo,uRes.y*.06)*2.2; vA=info.y*uA; vC=tint; if(vA<.003) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float r=length(q); float core=exp(-r*r*16.); float star=exp(-q.x*16.)*exp(-q.y*3.2)+exp(-q.y*16.)*exp(-q.x*3.2); float a=(core*1.3+star*.75)*(1.-smoothstep(.75,1.,r)); gl_FragColor=vec4((vC*1.15+core*.5)*a*vA,1.); }`,
    });
    this.points = new Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 30; this.points.visible = false; scene.add(this.points);
  }
  dispose() { this.points.removeFromParent(); this.g.dispose(); this.mat.dispose(); }

  private put(x: number, s: number, c: Color, size: number, a: number, loose: number, lift = 0.25) {
    if (this.n >= N || a < 0.01) return;
    const i = this.n++, j = i * 3, L = loose; x += this.jit[j] * L; s += this.jit[j + 1] * L;
    this.pos[j] = x; this.pos[j + 1] = (s > 0 ? this.game.field.heightAt(x, s) : -0.055 * s) + lift + Math.max(0, this.jit[j + 2]) * L * 0.12; this.pos[j + 2] = -s;
    this.col[j] = c.r; this.col[j + 1] = c.g; this.col[j + 2] = c.b; this.info[i * 2] = size; this.info[i * 2 + 1] = a;
  }

  /** The set wave the player should be thinking about. */
  target(): Wave | null {
    const f = this.game.field; let best: Wave | null = null, near = 1e9;
    for (const w of f.waves) { const d = f.slice(w, this.plan.peakX).s - this.plan.peakS; if (w.set && d > -4 && d < near) { near = d; best = w; } }
    return best;
  }

  update(dt: number, on: boolean) {
    this.amount = damp(this.amount, on ? 1 : 0, on ? 3.2 : 6, dt); this.time += dt;
    this.points.visible = this.amount > 0.01; if (!this.points.visible) return;
    this.mat.uniforms.uA.value = this.amount; this.n = 0;
    const G = this.game, k = G.insight, T = this.time, { out, peakX, peakS } = this.plan, f = G.field, fog = Math.pow(1 - k, 1.5), clear = smooth(0.02, 0.5, k);
    const ride = G.s > 0 ? 1 : 1;
    // Where waves break: a rose line, brighter where the wave shuts down at once and minty where it opens into a shoulder.
    const w = this.target() ?? f.waves.find((q) => q.set) ?? f.waves[0], fc = w?.forecast;
    if (fc) for (let i = 16; i < 496; i += 3) {
      const t = fc.t[i], s = fc.s[i], x = i - 256; if (!isFinite(t) || s < 14 || Math.abs(x - G.x) > 190) continue;
      const j = clamp(i + (x > peakX ? 8 : -8), 0, 511), v = Math.abs(j - i) / Math.max(0.02, fc.t[j] - t), open = fc.t[j] > t && v < 11, c = open ? MINT : ROSE;
      const pulse = 0.55 + 0.45 * Math.sin(T * 2.4 - Math.abs(x - peakX) * 0.12);
      this.put(x, s, c, open ? 0.7 : 0.9, (open ? 0.55 : 0.8) * pulse * (0.35 + 0.65 * clear), fog * 9);
    }
    // The way out: gold lights streaming seaward, then across to the take-off spot.
    if (!this.isOut()) {
      const seat = this.seat(), top = peakS + 16, from = G.s < 0 ? -G.s * -1 : G.s, sx = G.s < top - 8 ? G.x : seat.x;
      const path: [number, number][] = [[sx, from]]; if (G.s < 24) path.push([lerp(sx, out, 0.8), Math.max(6, from + 6)], [out, 26]); else if (G.s < top - 8) path.push([out, Math.min(top, G.s + 26)]);
      if (G.s < top - 8) path.push([out, top]); path.push([lerp(out, seat.x, 0.55), top + 4], [seat.x, seat.s]);
      let len = 0; const seg = path.slice(1).map((p, i) => { const d = Math.hypot(p[0] - path[i][0], p[1] - path[i][1]); len += d; return d; });
      const step = Math.max(1.7, len / 280), off = (T * 9) % step;
      for (let d = off; d < len; d += step) {
        let r = d, i = 0; while (i < seg.length - 1 && r > seg[i]) r -= seg[i++]; const t = seg[i] ? r / seg[i] : 0, a = path[i], b = path[i + 1], wave = Math.pow(0.5 + 0.5 * Math.sin(d * 0.16 - T * 4.2), 3);
        this.put(lerp(a[0], b[0], t) + 0.6 * Math.sin(d * 0.2), lerp(a[1], b[1], t), GOLD, 0.5 + 0.5 * wave, (0.45 + 0.55 * wave) * (0.3 + 0.7 * clear), fog * 7);
      }
    }
    // A rip shows as pale lights drifting out on the current. Only on days that have one.
    const rip = G.session.rip; if (rip) for (let i = 0; i < 90; i++) {
      const u = (i * 0.618) % 1, s = 10 + ((i * 37.7 + T * 6 * rip.speed) % 120), x = rip.x + (u - 0.5) * rip.width * 1.5;
      this.put(x, s, ICE, 0.3, 0.6 * clear * smooth(10, 24, s) * (1 - smooth(105, 130, s)), fog * 6);
    }
    // Where to sit: a mint ring, with a stream showing the way the wave will run.
    const seat = this.seat(), R = 3.2 + 0.3 * Math.sin(T * 2);
    for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.283 + T * 0.35; this.put(seat.x + Math.cos(a) * R, seat.s + Math.sin(a) * R, i % 9 === 0 ? WHITE : MINT, i % 9 === 0 ? 0.9 : 0.6, clear, fog * 8); }
    if (w && fc) { const p = readPeel(w, peakX).peel; for (const d of [-1, 1]) { if (p === 'closeout' || (p === 'left' && d < 0) || (p === 'right' && d > 0)) continue;
      for (let i = 0; i < 26; i++) { const q = (i * 2.2 + T * 13) % 57, x = peakX + d * (6 + q), j = clamp(Math.round(x + 256), 0, 511); if (isFinite(fc.t[j])) this.put(x, fc.s[j] - 4, MINT, 0.7 * (1 - q / 70), 0.9 * clear * (1 - q / 60), fog * 5, 0.7); } } }
    void ride;
    this.g.setDrawRange(0, this.n); for (const a of ['position', 'tint', 'info']) (this.g.attributes[a] as BufferAttribute).needsUpdate = true;
  }
  /** Past the breaking waves, where the question is whose turn it is instead of how to get out. */
  private isOut() { const { peakS } = this.plan, L = this.lineup, back = L ? Math.min(...L.spots.map((p) => p.s)) - 8 : peakS; return this.game.s > Math.min(back, peakS); }
  /** Just outside the peak, on the side the next good wave opens to. */
  seat(): { x: number; s: number } {
    // With people out, your place in the queue. At the front of it, or once a wave is yours, the take-off spot itself.
    const L = this.lineup; if (L && L.playerRank > 0 && !L.yours) return L.spots[Math.min(L.playerRank, L.spots.length - 1)];
    const go = L?.yours ?? (L && this.target()), t = L && go ? L.map.takeoff(go, 4) : null; if (t) return t;
    const w = this.target(), { peakX, peakS } = this.plan; if (!w) return { x: peakX, s: peakS + 5 };
    const p = readPeel(w, peakX), side = p.peel === 'left' ? 1 : p.peel === 'right' ? -1 : p.pos < p.neg ? 1 : -1, s = w.forecast!.s[clamp(Math.round(peakX + 256), 0, 511)];
    return { x: peakX + side * 4, s: (s > 20 ? s : peakS) + 4 };
  }

  report(): BreakReport {
    const G = this.game, S = G.session, f = G.field, { out, peakX, peakS } = this.plan;
    const side = out < G.x - 12 ? 'to your left' : out > G.x + 12 ? 'to your right' : 'straight ahead', far = Math.round(Math.abs(out - G.x) / 10) * 10;
    const at = side === 'straight ahead' ? side : `${far} m ${side}`;
    const T: Record<BreakReport['way'], [string, string]> = {
      rip: [`Channel ${at}`, 'Darker, ruffled water with few breaking waves. The current carries you out.'],
      shoulder: [`Gap ${at}`, 'Waves break late and soft between the two peaks.'],
      lull: ['No channel today', 'Wait for the set to finish, then paddle hard.'],
      heavy: ['No channel, short lulls', 'Expect to get under several big ones. Save your energy.'],
    };
    if (S.steady) { T.lull = ['No channel today', 'The waves never stop. Get under each one as it comes.']; T.heavy = ['No channel, big waves', 'They never stop. Get under each one and save your energy.']; }
    let nextSet = 999, setRunning = false; const travel = (430 - peakS) / 6.6;
    for (const w of f.waves) if (w.set) { const d = f.slice(w, peakX).s - peakS; if (d > 0) { const eta = d / 6.6; if (eta < 16) setRunning = true; nextSet = Math.min(nextSet, eta); } }
    if (nextSet > 900) { const q = f.upcoming().find((u) => u.set); if (q) nextSet = q.at - f.time + travel; }
    const w = this.target(), wave = w ? { peel: readPeel(w, peakX).peel, eta: Math.max(0, (f.slice(w, peakX).s - peakS) / 6.6) } : null;
    const L = this.lineup, r = L?.playerRank ?? 0, turn = L && G.insight >= 0.12 ? `${L.surfers.length} people out. Sit behind them and wait your turn.` : '';
    if (this.isOut()) {
      const [headline, detail] = L?.yours ? ['This one is yours', 'They are leaving it to you. Turn round and paddle.'] : r === 0 ? ['You are next', 'Take the next good one from the mint ring.'] : [`${r} ahead of you`, 'Wait at the mint ring. You move up as they catch waves.'];
      return { turn: L && L.tension > 0.35 ? 'They are getting annoyed. Give them room.' : '', way: S.kind, headline, detail, nextSet, setRunning, wave };
    }
    return { turn, way: S.kind, headline: G.insight < 0.12 ? 'Reading the water' : T[S.kind][0], detail: G.insight < 0.12 ? 'Keep watching.' : T[S.kind][1], nextSet, setRunning, wave };
  }
}
