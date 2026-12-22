import { FT } from './tuning';
import { rng, range, pick, clamp, type Rng } from './rng';

export type Look = 'night' | 'sunrise' | 'day';
export type DayKind = 'rip' | 'shoulder' | 'lull' | 'heavy';

/** A sandbar peak. Waves break here first, then peel down each side. */
export interface Peak {
  x: number;
  out: number; // how far the bar pushes the break seaward, m
  kNeg: number; // slope of the break line towards -x (a "right"). Small = closes out
  kPos: number; // towards +x (a "left")
}
export interface Rip { x: number; width: number; speed: number }

export interface Session {
  seed: number;
  look: Look;
  kind: DayKind;
  faceFt: number;
  H: number; // set wave face height at the peak, m
  period: number;
  setSize: number;
  lull: number; // seconds of small waves between sets
  steady: boolean; // for practice: a good wave every few seconds, no sets and no lulls
  wind: number; // -1 onshore and messy .. 1 offshore and clean
  hollow: number; // 0 crumbly .. 1 barrelling
  angle: number; // swell angle, radians
  peaks: Peak[];
  floor: number; // how far the break line drops back between peaks, m
  rip: Rip | null;
}

const LOOKS: Look[] = ['night', 'sunrise', 'day'];

export function makeSession(seed: number, opts: Partial<Pick<Session, 'look' | 'kind' | 'faceFt' | 'steady'>> = {}): Session {
  const r = rng(seed * 7919 + 13);
  const roll = r();
  const kind: DayKind = opts.kind ?? (roll < 0.34 ? 'rip' : roll < 0.6 ? 'shoulder' : roll < 0.84 ? 'lull' : 'heavy');
  const faceFt = opts.faceFt ?? (kind === 'heavy' ? range(r, 6.5, 10) : kind === 'lull' ? range(r, 3, 6.5) : range(r, 2, 7));
  const size = clamp((faceFt - 2) / 8);
  const wind = range(r, -0.5, 1);
  return {
    seed,
    kind,
    faceFt,
    look: opts.look ?? pick(r, LOOKS),
    H: faceFt * FT,
    period: range(r, 10, 13) + size * 3,
    setSize: Math.round(range(r, 3, 4.4) + size),
    lull: kind === 'heavy' ? range(r, 32, 40) : range(r, 38, 62),
    steady: opts.steady ?? false,
    wind,
    hollow: clamp(0.35 + 0.35 * wind + 0.35 * size + range(r, -0.1, 0.1), 0.15, 1),
    angle: range(r, -0.07, 0.07),
    ...makeBars(r, kind),
  };
}

function makeBars(r: Rng, kind: DayKind): Pick<Session, 'peaks' | 'floor' | 'rip'> {
  // Three bars along half a kilometre of beach. The middle one is the main peak.
  const gap = kind === 'lull' || kind === 'heavy' ? range(r, 165, 185) : range(r, 192, 212);
  const mid = range(r, -18, 18);
  const xs = [mid - gap, mid, mid + gap];
  const good = () => range(r, 0.9, 1.2);
  const closing = () => range(r, 0.1, 0.22);
  const peaks: Peak[] = xs.map((x, i) => {
    // The main bar always has at least one makeable side. Others can be anything.
    const shape = i === 1 ? pick(r, ['both', 'both', 'left', 'right'] as const) : pick(r, ['both', 'left', 'right', 'shut'] as const);
    return {
      x,
      out: i === 1 ? range(r, 4, 12) : range(r, -10, 6),
      kNeg: shape === 'both' || shape === 'right' ? good() : closing(),
      kPos: shape === 'both' || shape === 'left' ? good() : closing(),
    };
  });
  // A makeable shoulder needs room: the next bar along must not shut it down early.
  if (peaks[1].kPos > 0.5) peaks[2].kNeg = Math.max(peaks[2].kNeg, range(r, 0.8, 1.1));
  if (peaks[1].kNeg > 0.5) peaks[0].kPos = Math.max(peaks[0].kPos, range(r, 0.8, 1.1));
  let rip: Rip | null = null;
  if (kind === 'rip') {
    const side = r() < 0.5 ? 0 : 1;
    rip = { x: (xs[side] + xs[side + 1]) / 2 + range(r, -12, 12), width: range(r, 13, 19), speed: range(r, 0.7, 1.2) };
    // The channel is scoured out: both shoulders facing it are steep enough to fall away into it.
    peaks[side].kPos = Math.max(peaks[side].kPos, 0.95);
    peaks[side + 1].kNeg = Math.max(peaks[side + 1].kNeg, 0.95);
  } else if (kind === 'shoulder') {
    const side = r() < 0.5 ? 0 : 1;
    // Both bars fall away steeply into the gap, so it stays open even as whitewater creeps in.
    peaks[side].kPos = range(r, 1.05, 1.25);
    peaks[side + 1].kNeg = range(r, 1.05, 1.25);
  }
  const floor = kind === 'rip' || kind === 'shoulder' ? range(r, 80, 92) : range(r, 56, 66);
  return { peaks, floor, rip };
}
