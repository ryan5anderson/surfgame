/** Smooth 2D gradient noise for shaping land on the CPU. Range about -1..1. */
const hash = (x: number, y: number) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const grad = (ix: number, iy: number, dx: number, dy: number) => {
  const a = hash(ix, iy) * Math.PI * 2;
  return Math.cos(a) * dx + Math.sin(a) * dy;
};
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

export function noise2(x: number, y: number): number {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fade(fx), v = fade(fy);
  const a = grad(ix, iy, fx, fy), b = grad(ix + 1, iy, fx - 1, fy), c = grad(ix, iy + 1, fx, fy - 1), d = grad(ix + 1, iy + 1, fx - 1, fy - 1);
  return (a + (b - a) * u + (c + (d - c) * u - a - (b - a) * u) * v) * 1.5;
}

export function fbm2(x: number, y: number, oct: number): number {
  let s = 0, a = 0.5, w = 0;
  for (let i = 0; i < oct; i++) { s += noise2(x, y) * a; w += a; a *= 0.5; const t = x * 1.6 - y * 1.2 + 17.3; y = x * 1.2 + y * 1.6 - 5.1; x = t; }
  return s / w;
}

/** Rounded ridges with smooth flanks, 0 in valleys .. 1 on ridge lines. Each octave is stronger on the ridges of the last, like eroded rock. */
export function ridges(x: number, y: number, oct: number): number {
  let s = 0, a = 0.55, w = 0, prev = 1;
  for (let i = 0; i < oct; i++) {
    const n = noise2(x, y), r = 1 - Math.sqrt(n * n + 0.004), k = r * r;
    s += k * a * prev; w += a; prev = Math.min(1, k * 1.25); a *= 0.45;
    const t = x * 1.7 - y * 1.1 + 9.7; y = x * 1.1 + y * 1.7 + 3.3; x = t;
  }
  return s / w;
}
