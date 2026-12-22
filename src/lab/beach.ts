import { CapsuleGeometry, Mesh } from 'three';
import { makeSession, type DayKind, type Look } from '../game/session';
import { Beach } from '../world/beach';
import { castShadow } from '../world/beach-props';
import { makeWaterline } from '../world/beach-waterline';
import { litMaterial } from '../world/lit';
import { Ocean } from '../world/ocean';
import { WaveField } from '../world/waves';
import { makeLab } from './lab';

const q = new URLSearchParams(location.search);
const session = makeSession(+(q.get('seed') ?? 3), { look: (q.get('look') as Look) ?? 'night', kind: (q.get('kind') as DayKind) ?? 'shoulder', faceFt: 6 });
const field = new WaveField(session);
const parts: { ocean?: Ocean; beach?: Beach } = {};
let line: (x: number) => number = () => 0, focus = 0;
const lab = makeLab((dt) => {
  field.step(dt); lab.shared.u.uTime.value = field.time; parts.ocean!.update(lab.renderer, dt, focus); parts.beach!.update(dt, line);
}, { field });
const ocean = (parts.ocean = new Ocean(lab.shared, field)), beach = (parts.beach = new Beach(lab.shared, field.bed));
line = makeWaterline(field);
lab.scene.add(ocean.group, beach.group);
for (let t = 0; t < 60; t += 1 / 30) field.step(1 / 30);

// A stand-in person for scale, in the player's orange.
const man = new Mesh(new CapsuleGeometry(0.24, 1.25, 6, 16), litMaterial(lab.shared, { color: 0xff4a10, rim: 0.8 }));
lab.scene.add(man); man.visible = false;
const manShadow = castShadow(lab.shared, beach.heights, man); lab.scene.add(manShadow); manShadow.visible = false;
Object.assign(lab, {
  beach, ocean, line,
  focus: (x: number) => (focus = x),
  /** Stand a person at x,z with footprints behind, camera `back` metres behind and `up` above the sand under it. */
  stand(x: number, z: number, back = 5, up = 2.1, fov = 50, yaw = 0, pitch = -0.02) {
    man.visible = true; man.position.set(x, beach.heightAt(x, z) + 0.87, z); man.updateMatrixWorld(true); manShadow.matrix.copy(man.matrixWorld); manShadow.visible = true;
    const sx = Math.sin(yaw), cz = Math.cos(yaw), cx = x + sx * back, cz2 = z + cz * back, y = beach.heightAt(cx, cz2) + up;
    lab.look([cx, y, cz2], [cx - sx * 50, y + pitch * 50, cz2 - cz * 50], fov);
  },
  walk(x: number, z0: number, z1: number) { let l = false; const d = Math.sign(z1 - z0); for (let z = z0; (z1 - z) * d > 0; z += 0.68 * d) { l = !l; beach.footprint(x + (l ? -0.1 : 0.1) + 0.6 * Math.sin(z * 0.2), z, d < 0 ? Math.PI : 0, l); } },
  hide() { man.visible = manShadow.visible = false; },
  info: () => lab.renderer.info.render,
});
