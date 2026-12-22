import { clamp, lerp, smooth } from '../game/rng';

/**
 * Cross-section of a wave. THE GLSL COPY IS IN profile.glsl.ts. Change both together; tests compare them by structure.
 *
 * xi is metres in front of the crest (positive = towards the beach). Heights are relative to still water.
 *   H     face height
 *   st    steepness 0..1 (0 = open-ocean swell, 1 = about to break)
 *   b     breaking: 0 unbroken, 0..1 lip throwing, 1 = lip lands, 1..2 whitewater
 *   hol   hollowness 0..1
 */
export interface Slice { H: number; st: number; b: number; hol: number }

export const backW = (H: number, st: number) => lerp(17, 3.2 + 2.3 * H, st * 0.85);
export const frontW = (H: number, st: number) => lerp(17, 0.45 + 0.95 * H, st);
export const crestY = (H: number) => 0.78 * H;
export const troughY = (H: number, st: number) => -0.22 * H * st;
/** Length of the front sheet from crest to flat water. */
export const frontLen = (H: number, st: number) => frontW(H, st) * 3.4 + 2 * H;

const sech2 = (x: number) => { const c = Math.cosh(clamp(x, -12, 12)); return 1 / (c * c); };

/** Plain height profile, used for everything except the overhanging lip. */
export function plainY(xi: number, w: Slice): number {
  const { H, st } = w;
  if (xi <= 0) return crestY(H) * sech2(xi / backW(H, st));
  const f = frontW(H, st);
  const q = (xi - 2.1 * f) / (1.3 * f + 0.4);
  return crestY(H) * sech2(xi / f) + troughY(H, st) * Math.exp(-q * q);
}

const cr = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

export const LIP_U = 0.36; // share of the front sheet used by the top of the lip

/** Overhanging curve while the lip throws. Returns [xi, y]. */
export function barrelPt(u: number, w: Slice, out: [number, number]): [number, number] {
  const { H, st, hol } = w;
  const b = clamp(w.b);
  const yc = crestY(H), yt = troughY(H, st);
  const tx = H * (0.05 + (0.6 + 0.75 * hol) * Math.pow(b, 1.3));
  const ty = yc - (yc - yt) * b * b;
  if (u < LIP_U) {
    const q = u / LIP_U;
    out[0] = tx * q;
    out[1] = yc - (yc - ty) * q * q;
    return out;
  }
  const L = frontLen(H, st);
  const th = H * (0.13 + 0.05 * (1 - b));
  const px = [tx, tx * 0.62, tx * 0.16 + 0.02 * H, H * (-0.02 - 0.13 * hol * b), H * (0.26 + 0.1 * b), H * 1.15 + 0.3, L];
  const py = [ty, yc - (yc - ty) * 0.38 - th, yc - th * 1.5, lerp(yc, yt, 0.5), yt + 0.13 * H, yt * 0.95, 0];
  const v = ((u - LIP_U) / (1 - LIP_U)) * 6;
  const i = Math.min(5, Math.floor(v)), t = v - i;
  const a = Math.max(0, i - 1), d = Math.min(6, i + 2);
  out[0] = cr(px[a], px[i], px[i + 1], px[d], t);
  out[1] = cr(py[a], py[i], py[i + 1], py[d], t);
  return out;
}

/** Tumbling whitewater front. */
export function borePt(u: number, w: Slice, out: [number, number]): [number, number] {
  const { H, st } = w;
  const L = frontLen(H, st);
  const R = H * 1.2 + 0.25;
  if (u < 0.6) {
    const a = (u / 0.6) * Math.PI * 0.5;
    out[0] = R * Math.pow(Math.sin(a), 0.8);
    out[1] = crestY(H) * Math.pow(Math.max(0, Math.cos(a)), 0.7);
  } else {
    out[0] = lerp(R, L, (u - 0.6) / 0.4);
    out[1] = 0;
  }
  return out;
}

const A: [number, number] = [0, 0], B: [number, number] = [0, 0];
/** Front of the wave from crest (u=0) to flat water (u=1), any breaking stage. */
export function frontPt(u: number, w: Slice, out: [number, number]): [number, number] {
  const L = frontLen(w.H, w.st);
  const xi = L * (0.35 * u + 0.65 * u * u);
  let x = xi, y = plainY(xi, w);
  const k1 = smooth(0, 0.5, w.b), k2 = smooth(0.93, 1.3, w.b);
  if (k1 > 0) {
    barrelPt(u, w, A);
    x = lerp(x, A[0], k1);
    y = lerp(y, A[1], k1);
  }
  if (k2 > 0) {
    borePt(u, w, B);
    x = lerp(x, B[0], k2);
    y = lerp(y, B[1], k2);
  }
  out[0] = x;
  out[1] = y;
  return out;
}
