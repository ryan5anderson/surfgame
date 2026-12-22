import { Color, Vector2, Vector3, type IUniform, type Texture } from 'three';
import type { Palette } from '../view/palettes';
import { makeNoise } from './noise';

/** One set of uniform objects shared by every custom material, so changing the look updates everything at once. */
export class SharedUniforms {
  readonly u: Record<string, IUniform>;
  constructor() {
    const n = makeNoise();
    this.u = {
      uTime: { value: 0 }, uRes: { value: new Vector2(1, 1) },
      uNoise: { value: n.noise as Texture }, uNormals: { value: n.normals as Texture }, uPuffs: { value: n.puffs as Texture },
      uSkyTop: { value: new Color() }, uSkyMid: { value: new Color() }, uSkyLow: { value: new Color() },
      uBand: { value: new Color() }, uBandW: { value: 0.01 }, uHalo: { value: new Color() },
      uSun: { value: new Color() }, uSunDir: { value: new Vector3(0, 1, 0) }, uSunSize: { value: 0.001 },
      uAmbient: { value: new Color() }, uHaze: { value: new Color() }, uHazeDist: { value: 1000 },
      uShadow: { value: new Color() }, uCloud: { value: new Color() }, uCloudLit: { value: new Color() },
      uStars: { value: 0 }, uSparkle: { value: 1 },
      uDeep: { value: new Color() }, uMid: { value: new Color() }, uShallow: { value: new Color() },
      uGlow: { value: new Color() }, uFoamCol: { value: new Color() }, uFoamShade: { value: new Color() },
      uSandDry: { value: new Color() }, uSandWet: { value: new Color() },
    };
  }
  setPalette(p: Palette) {
    const u = this.u, set = (k: string, c: Color) => (u[k].value as Color).copy(c);
    set('uSkyTop', p.skyTop); set('uSkyMid', p.skyMid); set('uSkyLow', p.skyLow); set('uBand', p.band); set('uHalo', p.halo);
    set('uSun', p.sun); set('uAmbient', p.ambient); set('uHaze', p.haze); set('uShadow', p.shadowTint); set('uCloud', p.cloud);
    set('uCloudLit', p.cloudLit); set('uDeep', p.waterDeep); set('uMid', p.waterMid); set('uShallow', p.waterShallow);
    set('uGlow', p.glow); set('uFoamCol', p.foam); set('uFoamShade', p.foamShade); set('uSandDry', p.sandDry); set('uSandWet', p.sandWet);
    (u.uSunDir.value as Vector3).copy(p.sunDir);
    u.uBandW.value = p.bandWidth; u.uSunSize.value = p.sunSize; u.uStars.value = p.stars; u.uHazeDist.value = p.hazeDist; u.uSparkle.value = p.sparkle;
  }
}
