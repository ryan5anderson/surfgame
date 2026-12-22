import './hud.css';
import { clamp } from '../game/rng';
import type { Look, Session } from '../game/session';
import { judgeDive, type Game, type GameEvent, type HitCause, type RideRecord } from '../game/state';
import { FT } from '../game/tuning';
import { BOARDS, BOARD_IDS, type BoardId } from '../surfer/boards';
import type { Trick } from '../surfer/ride';
import type { BreakReport } from '../view/focus';

const TRICK: Record<Trick, string> = { bottom: 'Bottom turn', top: 'Top turn', snap: 'Snap', cutback: 'Cutback', tube: 'In the barrel', nose: 'Nose ride', floater: 'Floater' };
const WHY: Record<HitCause, string> = {
  late: 'Too late to your feet.', pearl: 'The nose dug in.', lip: 'The lip caught you.', closeout: 'The wave shut down.', wrongway: 'Wrong way. It was open on the other side.', slide: 'The fins let go.', foam: 'Caught in the whitewater.', collision: 'You ran into someone.', knocked: 'Knocked off your board.',
  early: 'You dived too early and floated back up into it.', missed: 'You dived too late.', caught: 'Caught by the wave.',
};
/** What the player picks on the menu besides the board. */
export interface Choice { look: Look; ft: number; start: 'shore' | 'out'; waves: 'sets' | 'steady' }
const LOOKS: [Look, string][] = [['night', 'Night'], ['sunrise', 'Sunrise'], ['day', 'Day']], STARTS: [Choice['start'], string][] = [['shore', 'On the beach'], ['out', 'Out past the waves']];
const WAVES: [Choice['waves'], string][] = [['sets', 'In sets'], ['steady', 'Constant']];
export const SIZES = [2, 3, 4, 6, 8, 10];
const segments = (key: keyof Choice, label: string, items: [string | number, string][]) => `<div class="pick" role="group" aria-label="${label}"><span>${label}</span><div>${items.map(([v, t]) => `<button data-k="${key}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
const el = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
export interface Settings { quality: 'high' | 'low'; volume: number; music: number; sense: number }

export class Hud {
  onBoard: (b: BoardId) => void = () => {}; onStart = () => {}; onChoice: (c: Partial<Choice>) => void = () => {}; onAgain = () => {}; onResume = () => {}; onQuit = () => {}; onSettings: (s: Settings) => void = () => {};
  private hintNow = ''; private seen: Record<string, number> = {}; private sayT = 0; private rideT = 0; private why = ''; private whyT = 0; private best = 0;
  constructor(root: HTMLElement, private settings: Settings) {
    root.innerHTML = `<div id="ui"><div id="veil"></div>
      <div id="play" class="fade"><div id="body"><svg viewBox="0 0 60 60"><circle r="26" cx="30" cy="30" stroke="rgba(200,215,255,.22)" stroke-width="4.5"/><circle id="sta" r="26" cx="30" cy="30" stroke="#eef3ff" stroke-width="4.5" pathLength="100" stroke-dasharray="100 200"/><circle id="bre" class="fade" r="18" cx="30" cy="30" stroke="#6fd0ff" stroke-width="5" pathLength="100" stroke-dasharray="100 200"/><path class="ico" d="M32.6 18.5 22.4 32.2h6.3l-1.6 9.6 10.6-14.2h-6.5z"/></svg><div id="cond"></div></div>
        <div id="hint" class="fade"></div><div id="say" class="fade"></div>
        <svg id="cue" class="fade" viewBox="-100 -100 200 200"><circle id="cuet" r="30" fill="none" stroke="#fff" stroke-width="3.5"/><circle id="cuer" r="80" fill="none" stroke="#fff" stroke-width="2.5"/><text id="cuek" y="7" text-anchor="middle" fill="#fff" font-size="21" font-weight="600">C</text></svg>
        <div id="tricks"></div><div id="ride" class="fade"><div class="n"></div><div class="t"></div></div><div id="tally" class="fade"></div>
        <div id="read" class="fade"><h2></h2><p></p><div id="chart"><span>Next waves</span><div id="sets"></div><span>75 s</span></div><div id="eta"></div><div id="turn"></div><div id="legend"><i style="color:var(--gold);margin-left:0"></i>Way out<i style="color:var(--mint)"></i>Take off, open face<i style="color:var(--rose)"></i>Shuts down</div></div></div>
      <section id="menu" class="panel"><div class="col"><h1>Surf</h1><div class="boards"></div><p class="blurb"></p><div class="stats"></div><div class="picks"></div><div class="row"><button class="go"></button></div></div></section>
      <section id="end" class="panel"><div class="col"><h2></h2><p class="day"></p><ul id="log"></ul><div class="row"><button class="go">Back to the car</button></div></div></section>
      <section id="pause" class="panel"><div class="col"><h2>Paused</h2><label>Sound<input id="s-vol" type="range" min="0" max="1" step=".05"></label><label>Music<input id="s-mus" type="range" min="0" max="1" step=".05"></label><label>Mouse speed<input id="s-sen" type="range" min=".3" max="2.2" step=".05"></label><label>Detail<button id="s-q" class="alt"></button></label>
        <div class="keys"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>Walk, paddle, steer</span><span><kbd>Shift</kbd></span><span>Run, paddle hard</span><span><kbd>Space</kbd></span><span>Stand up, pump, swim up</span><span><kbd>C</kbd></span><span>Get under a wave, crouch</span><span><kbd>F</kbd></span><span>Read the water</span><span><kbd>Q</kbd><kbd>E</kbd></span><span>Look left and right</span><span><kbd>V</kbd></span><span>Change view</span><span>Mouse</span><span>Look anywhere</span><span><kbd>R</kbd></span><span>View behind you again</span></div>
        <div class="row"><button class="go">Keep surfing</button><button class="alt" id="quit">Leave</button></div></div></section></div>`;
    el('.boards').innerHTML = BOARD_IDS.map((id) => `<button data-b="${id}">${BOARDS[id].name}<small>${BOARDS[id].fins}</small></button>`).join('');
    el('.picks').innerHTML = segments('look', 'Time', LOOKS) + segments('ft', 'Wave size, ft', SIZES.map((n) => [n, String(n)])) + segments('waves', 'Waves', WAVES) + segments('start', 'Start', STARTS);
    el('.picks').addEventListener('click', (e) => { const d = (e.target as HTMLElement).closest('button')?.dataset; if (d) this.onChoice({ [d.k!]: d.k === 'ft' ? +d.v! : d.v } as Partial<Choice>); });
    el('.boards').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button')?.dataset.b as BoardId | undefined; if (b) this.onBoard(b); });
    el('#menu .go').onclick = () => this.onStart(); el('#end .go').onclick = () => this.onAgain(); el('#pause .go').onclick = () => this.onResume(); el('#quit').onclick = () => this.onQuit();
    const s = this.settings, vol = el<HTMLInputElement>('#s-vol'), mus = el<HTMLInputElement>('#s-mus'), sen = el<HTMLInputElement>('#s-sen'), q = el('#s-q');
    const show = () => { vol.value = String(s.volume); mus.value = String(s.music); sen.value = String(s.sense); q.textContent = s.quality === 'high' ? 'High' : 'Low'; }; show();
    const push = () => { s.volume = +vol.value; s.music = +mus.value; s.sense = +sen.value; show(); this.onSettings(s); };
    vol.oninput = mus.oninput = sen.oninput = push; q.onclick = () => { s.quality = s.quality === 'high' ? 'low' : 'high'; push(); };
    try { this.seen = JSON.parse(localStorage.getItem('surf.hints') ?? '{}'); } catch { /* fresh start */ }
  }

  panel(p: 'menu' | 'end' | 'pause' | null) { for (const k of ['menu', 'end', 'pause']) el('#' + k).classList.toggle('on', k === p); el('#play').classList.toggle('on', !p); if (p) el<HTMLButtonElement>(`#${p} .go`).focus({ preventScroll: true }); }
  veil(a: number, ms = 900) { const v = el('#veil'); v.style.transitionDuration = `${ms}ms`; v.style.opacity = String(a); }

  menu(S: Session, id: BoardId, start: Choice['start']) {
    const near = SIZES.reduce((a, n) => (Math.abs(n - S.faceFt) < Math.abs(a - S.faceFt) ? n : a)), now: Record<string, string> = { look: S.look, ft: String(near), waves: S.steady ? 'steady' : 'sets', start };
    document.querySelectorAll<HTMLElement>('.picks button').forEach((n) => { const on = now[n.dataset.k!] === n.dataset.v; n.classList.toggle('on', on); n.setAttribute('aria-pressed', String(on)); });
    el('#menu .go').textContent = start === 'out' ? 'Start in the lineup' : 'Walk down'; const b = BOARDS[id], [lo, hi] = b.sweet, ft = S.faceFt;
    document.querySelectorAll<HTMLElement>('.boards button').forEach((n) => n.classList.toggle('on', n.dataset.b === id));
    el('#menu .blurb').textContent = b.blurb.replace(/^\S+\s/, '') + (ft > hi + 1 ? ' A handful in surf this big.' : ft < lo - 0.4 ? ' Too small a day for it.' : '');
    const st: [string, number][] = [['Paddling', (b.sprint - 2) / 0.8], ['Turning', (b.turn - 0.6) / 2.2], ['Hold when steep', (b.grip - 7) / 14], ['Getting under', b.dive === 'roll' ? 0.16 : b.diveWindow / 0.65], ['Catching waves', (0.56 - b.catchSlope) / 0.36]];
    el('#menu .stats').innerHTML = st.map(([n, v]) => `<span>${n}</span><u><i style="width:${Math.round(clamp(v, 0.08, 1) * 100)}%"></i></u>`).join('');
  }

  end(g: Game, dead: boolean) {
    el('#end h2').textContent = dead ? 'You didn’t come back in.' : g.rides.length ? g.total.toFixed(1) : 'No waves today.';
    const m = Math.round(g.timeOut / 60);
    el('#end .day').textContent = dead ? g.deathNote : g.rides.length ? `Your best ${g.rides.length > 1 ? 'two waves' : 'wave'}, out of ${g.rides.length > 1 ? 20 : 10}. ${m} ${m === 1 ? 'minute' : 'minutes'} in the water.` : 'You made it back to the sand. That counts.';
    const line = (r: RideRecord) => `${r.dir === 'left' ? 'Left' : 'Right'}, ${Math.round(r.seconds)} s${r.tricks.length ? ', ' + summary(r.tricks) : ''}${r.end === 'kickout' ? ', kicked out clean' : r.end === 'bogged' ? '' : '. ' + WHY[r.end]}`;
    el('#log').innerHTML = dead ? '' : [...g.rides].sort((a, b) => b.score - a.score).map((r) => `<li><b>${r.score.toFixed(1)}</b><span>${line(r)}</span></li>`).join('');
    el('#end .go').textContent = dead ? 'Try again' : 'Another session';
  }
  reset() { this.best = 0; this.rideT = this.sayT = this.whyT = 0; el('#tricks').innerHTML = ''; el('#tally').classList.remove('on'); }

  event(e: GameEvent, g: Game) {
    if (e.t === 'trick') { const d = document.createElement('div'); d.innerHTML = `${TRICK[e.trick]}<b>${e.pts.toFixed(1)}</b>`; el('#tricks').append(d); setTimeout(() => d.remove(), 2400); }
    if (e.t === 'rideEnd') {
      el('#ride .n').textContent = e.ride.score.toFixed(1); el('#ride .t').textContent = e.ride.end === 'kickout' ? 'Clean finish' : e.ride.end === 'bogged' ? 'Ran out of wave' : WHY[e.ride.end]; this.rideT = 4; this.whyT = 0;
      el('#tally').innerHTML = `Best two<b>${g.total.toFixed(1)}</b>`; el('#tally').classList.add('on');
    }
    if (e.t === 'wipe' && this.rideT <= 3.9) { this.why = WHY[e.cause]; this.whyT = 4; }
    if (e.t === 'diveResult') { this.why = e.r === 'good' ? (this.teach('good', 3) ? 'Clean.' : '') : e.why === 'early' ? 'A little early.' : 'A little late.'; if (e.r === 'bad') this.why = WHY[e.why === 'early' ? 'early' : 'missed']; this.whyT = 2; }
    if (e.t === 'say') { el('#say').innerHTML = ''; const b = document.createElement('b'); b.textContent = e.who; el('#say').append(b, e.text); this.sayT = 3.2; }
  }
  /** True for the first `max` times something is worth explaining. */
  private teach(k: string, max: number) { const n = (this.seen[k] ?? 0) + 1; this.seen[k] = n; try { localStorage.setItem('surf.hints', JSON.stringify(this.seen)); } catch { /* private window */ } return n <= max; }
  private allowed: Record<string, boolean> = {}; private lastKey = '';
  private hint(key: string, html: string, max = 6) {
    if (key !== this.lastKey) { this.lastKey = key; this.allowed[key] = !key || this.teach('h.' + key, max); }
    const h = key && this.allowed[key] ? html : ''; if (h !== this.hintNow) { if (h) el('#hint').innerHTML = h; el('#hint').classList.toggle('on', !!h); this.hintNow = h; }
  }

  update(dt: number, g: Game, focus: number, rep: BreakReport | null, yours = false) {
    const set = (s: string, v: number) => el(s).setAttribute('stroke-dasharray', `${Math.max(0.01, v * 100)} 200`);
    set('#sta', g.stamina); set('#bre', g.breath); el('#sta').setAttribute('stroke', g.stamina < 0.22 ? '#ffc95c' : '#eef3ff'); el('#bre').setAttribute('stroke', g.breath < 0.3 ? '#ff5d8a' : '#6fd0ff');
    el('#bre').classList.toggle('on', g.mode === 'under' || g.breath < 0.97);
    const c = el('#cond'), land = g.mode === 'beach' || g.mode === 'rest', t = g.mode === 'rest' ? 'Catching your breath.' : { ok: '', winded: 'Winded.', dazed: 'Dazed. Go in and rest.', lungs: 'Water in your lungs. Go in now.', dead: '' }[g.condition];
    if (c.textContent !== t) c.textContent = t; c.className = g.condition === 'lungs' ? 'bad' : g.condition === 'dazed' ? 'warn' : '';
    el('#play').classList.toggle('under', g.mode === 'under'); // one message at a time down there
    this.sayT -= dt; el('#say').classList.toggle('on', this.sayT > 0); this.rideT -= dt; el('#ride').classList.toggle('on', this.rideT > 0); this.whyT -= dt;

    // The dive cue: a ring closes on the target. It lights up while pressing now would work.
    const n = g.mode === 'paddle' && Math.cos(g.heading) > 0.2 ? g.nextImpact() : null, show = !!n && n.eta < 2.6 && n.H > 0.3, cue = el('#cue'); cue.classList.toggle('on', show);
    if (show) { const j = judgeDive(g.spec, n!.eta, n!.H, g.stamina).r, best = g.spec.dive === 'duck' ? 0.72 : 1.1, col = j === 'good' ? '#5dffc8' : '#ffffff'; el('#cuer').setAttribute('r', String(Math.max(4, 30 + (n!.eta - best) * 46))); for (const k of ['#cuer', '#cuet']) el(k).setAttribute('stroke', col); el('#cuek').setAttribute('fill', col); }

    // One line of help, only for what matters right now.
    if (this.whyT > 0 && this.why) { this.lastKey = ''; if (this.hintNow !== this.why) { el('#hint').textContent = this.why; this.hintNow = this.why; } el('#hint').classList.add('on'); }
    else if (focus > 0.3) this.hint('', '');
    else if (g.mode === 'beach') { if (g.canFinish) this.hint('finish', 'Done for today? <kbd>Enter</kbd> ends the session', 99); else if (g.insight < 0.1 && g.s < -4) this.hint('focus', 'Hold <kbd>F</kbd> to read the water', 5); else if (g.s < 0) this.hint('walk', 'Walk to the water with <kbd>W</kbd> and look with the mouse', 3); else this.hint('wade', 'Keep wading, or <kbd>Space</kbd> to get on the board', 4); }
    else if (g.mode === 'paddle') {
      const back = Math.cos(g.heading) < 0;
      if (show) this.hint('dive', g.spec.dive === 'duck' ? '<kbd>C</kbd> to duck dive as the ring closes' : '<kbd>C</kbd> to turtle roll as the ring closes', 8);
      else if (g.condition === 'dazed' || g.condition === 'lungs') this.hint('goin', 'Turn round and paddle for the beach', 9);
      else if (yours && !back) this.hint('yours', 'This wave is yours. Turn round and paddle in', 99);
      else if (back) this.hint('catch', 'Hold <kbd>Shift</kbd> and <kbd>W</kbd> as the wave lifts you', 6);
      else if (g.stamina < 0.2) this.hint('tired', 'Stop paddling to get your energy back', 4);
      else if (g.idle > 3) this.hint('sit', '<kbd>F</kbd> shows where to sit. <kbd>Q</kbd> <kbd>E</kbd> look down the line', 5);
      else this.hint('paddle', '<kbd>W</kbd> to paddle, <kbd>Shift</kbd> to paddle hard', 3);
    } else if (g.mode === 'ride') { const r = g.ride!; if (r.status === 'prone') this.hint('pop', '<kbd>Space</kbd> to stand up', 99); else if (r.upTime < 3) this.hint('ride', '<kbd>A</kbd> <kbd>D</kbd> to turn along the open face', 5); else if (r.upTime < 6) this.hint('pump', '<kbd>Space</kbd> pumps for speed, <kbd>C</kbd> tucks in', 5); else this.hint('kick', 'Turn up and over the back to finish clean', 5); }
    else if (g.mode === 'under') { if (g.hold!.phase === 'tumble') this.hint('calm', 'Hands off. Save your breath', 6); else this.hint('swim', 'Look for the light. Hold <kbd>Space</kbd> to swim', 99); }
    else this.hint('', ''); void land;

    const rd = el('#read'); rd.classList.toggle('on', focus > 0.35 && !!rep);
    if (rep && focus > 0.05) {
      const h = rd.children[0] as HTMLElement, p = rd.children[1] as HTMLElement; if (h.textContent !== rep.headline) h.textContent = rep.headline; if (p.textContent !== rep.detail) p.textContent = rep.detail;
      const know = g.insight > 0.12, f = g.field, span = 75, px = g.session.peaks[1].x; let m = '<i></i>';
      const bar = (at: number, H0: number, st: boolean) => { if (at > -1 && at < span) m += `<span class="${st ? 'set' : ''}" style="left:${(at / span) * 100}%;height:${4 + (H0 / FT) * 2.2}px;opacity:${1 - at / span * 0.6}"></span>`; };
      if (know) { for (const w of f.waves) bar((f.slice(w, px).s - 90) / 6.6, w.H0, w.set); for (const q of f.upcoming()) bar(q.at - f.time + 340 / 6.6, q.H0, q.set); }
      el('#sets').innerHTML = m; el('#chart').style.visibility = know ? 'inherit' : 'hidden';
      const pe = rep.wave && rep.wave.eta < 25 ? { left: 'This one goes left.', right: 'This one goes right.', both: 'This one goes both ways.', closeout: 'This one shuts down. Let it go.' }[rep.wave.peel] : '';
      const tu = el('#turn'); if (tu.textContent !== rep.turn) tu.textContent = rep.turn;
      el('#eta').textContent = !know ? '' : rep.setRunning ? `Set coming through. ${pe}` : `Next set in about ${Math.max(5, Math.round(rep.nextSet / 5) * 5)} s.`;
    }
  }
}
const summary = (t: Trick[]) => { const c = new Map<string, number>(); for (const k of t) if (k !== 'bottom') c.set(TRICK[k].toLowerCase(), (c.get(TRICK[k].toLowerCase()) ?? 0) + 1); return [...c].slice(0, 3).map(([k, n]) => (n > 1 ? `${n} ${k}s`.replace('in the barrels', 'times in the barrel') : k)).join(', ') || 'trimming'; };
