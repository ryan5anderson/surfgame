import { Color, Matrix4, Vector2, Vector3, Vector4, type IUniform, type Texture } from 'three';
import type { Palette } from '../view/palettes';
import { makeNoise } from './noise';

/** Water shaders use this to leave the player's deck dry. */
export const DECK_GLSL = /* glsl */ `uniform mat4 uDry; uniform vec4 uDrySize; uniform float uDryOut[17];
bool onDeck(vec3 w){ // inside the outline of the player's board, just above it
  if(uDrySize.z<.5) return false; vec3 p=(uDry*vec4(w,1.)).xyz; float t=(p.z/uDrySize.y+1.)*8.; if(t<0.||t>15.999||p.y<-.05||p.y>uDrySize.w) return false;
  int i=int(t); return abs(p.x)<mix(uDryOut[i],uDryOut[i+1],t-float(i))*uDrySize.x;
}
`;

/** One set of uniform objects shared by every custom material, so changing the look updates everything at once. */
export class SharedUniforms {
  readonly u: Record<string, IUniform>;
  constructor() {
    const n = makeNoise();
    this.u = {
      uDry: { value: new Matrix4() }, uDrySize: { value: new Vector4() }, uDryOut: { value: new Array(17).fill(0) },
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
