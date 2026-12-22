import type { WaveField } from './waves';

/** Finds the water's edge on the beach face: the largest z the sea reaches at x. Pass the result to Beach.update. */
export function makeWaterline(field: WaveField): (x: number) => number {
  const wet = (x: number, z: number) => field.heightAt(x, -z) > 0.055 * z + 0.004;
  return (x) => {
    // March down the beach from the highest point the water mesh reaches, then narrow it down.
    for (let z = 12.5; z > -4; z -= 0.75) if (wet(x, z)) { let a = z, b = z + 0.75; for (let i = 0; i < 4; i++) { const m = (a + b) / 2; if (wet(x, m)) a = m; else b = m; } return a; }
    return -4;
  };
}
