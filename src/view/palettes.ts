import { Color, Vector3 } from 'three';
import type { Look } from '../game/session';

/** One complete look. Colours are sRGB hex here and converted to linear by three. */
export interface Palette {
  skyTop: Color; skyMid: Color; skyLow: Color;
  band: Color; bandWidth: number; // the thin bright line at the horizon
  cloud: Color; cloudLit: Color;
  stars: number;
  sunDir: Vector3; sun: Color; sunSize: number; halo: Color; // moon at night
  ambient: Color; // light in shadow
  waterDeep: Color; waterMid: Color; waterShallow: Color;
  glow: Color; // light through thin crests
  foam: Color; foamShade: Color;
  sandDry: Color; sandWet: Color; sparkle: number;
  haze: Color; hazeDist: number;
  bloom: number; exposure: number; saturation: number;
  shadowTint: Color;
}
const c = (h: number, k = 1) => new Color(h).multiplyScalar(k);
const dir = (azDeg: number, elDeg: number) => {
  // Azimuth 0 = straight out to sea, positive = to the right when facing the sea.
  const a = (azDeg * Math.PI) / 180, e = (elDeg * Math.PI) / 180;
  return new Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
};

export const PALETTES: Record<Look, Palette> = {
  night: {
    skyTop: c(0x000058), skyMid: c(0x020a9c), skyLow: c(0x1048dc),
    band: c(0xffb84e, 0.95), bandWidth: 0.0027,
    cloud: c(0x1226b8), cloudLit: c(0x7f9bff),
    stars: 1,
    sunDir: dir(24, 17), sun: c(0xc6d4ff, 2.0), sunSize: 0.00016, halo: c(0x2f5cff, 0.42),
    ambient: c(0x2a3cff, 0.75),
    waterDeep: c(0x02034e), waterMid: c(0x0a1cc4), waterShallow: c(0x2450f0),
    glow: c(0x3c9cff, 1.5),
    foam: c(0xe8ecff), foamShade: c(0x2e38d8),
    sandDry: c(0x3b41d6), sandWet: c(0x0d1290), sparkle: 1,
    haze: c(0x1238cc), hazeDist: 1900,
    bloom: 0.46, exposure: 1.12, saturation: 1.12, shadowTint: c(0x10087a),
  },
  sunrise: {
    skyTop: c(0x2a1a9a), skyMid: c(0xb04fd0), skyLow: c(0xff8f7a),
    band: c(0xffd070, 1.2), bandWidth: 0.006,
    cloud: c(0x9a4fc4), cloudLit: c(0xffb38a),
    stars: 0.35,
    sunDir: dir(-20, 8), sun: c(0xffa860, 2.3), sunSize: 0.0007, halo: c(0xff6a5a, 0.55),
    ambient: c(0x8a5cff, 0.8),
    waterDeep: c(0x1c0a70), waterMid: c(0x5226bc), waterShallow: c(0xa458d8),
    glow: c(0xff8fa8, 1.25),
    foam: c(0xffe6de), foamShade: c(0x7a3ccc),
    sandDry: c(0xe08ab0), sandWet: c(0x6a2f98), sparkle: 0.8,
    haze: c(0xf58a90), hazeDist: 1300,
    bloom: 0.42, exposure: 1.0, saturation: 1.1, shadowTint: c(0x2a0a80),
  },
  day: {
    skyTop: c(0x0228b4), skyMid: c(0x0f6cf0), skyLow: c(0x5cc4ff),
    band: c(0xffffff, 1.1), bandWidth: 0.012,
    cloud: c(0x9fd4ff), cloudLit: c(0xffffff, 1.1),
    stars: 0,
    sunDir: dir(38, 40), sun: c(0xfff0cc, 3.3), sunSize: 0.0016, halo: c(0xbfe6ff, 0.5),
    ambient: c(0x3f7cf8, 0.85),
    waterDeep: c(0x021f8c), waterMid: c(0x0462d2), waterShallow: c(0x10c4dc),
    glow: c(0x16dccc, 1.05),
    foam: c(0xeef6ff, 0.86), foamShade: c(0x2f6fe0, 0.9),
    sandDry: c(0xffe2b0), sandWet: c(0xb98a68), sparkle: 0.6,
    haze: c(0x4a9cf4), hazeDist: 2500,
    bloom: 0.2, exposure: 0.92, saturation: 1.18, shadowTint: c(0x0a2a90),
  },
};
