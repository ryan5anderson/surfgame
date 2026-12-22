import { BOARD_IDS, makeBoard } from '../surfer/boards';
import { makeLab } from './lab';
const lab = makeLab(() => {});
BOARD_IDS.forEach((id, i) => {
  const a = makeBoard(lab.shared, id); a.rotation.x = -Math.PI / 2; a.position.set(i * 0.95 - 1.9, 1.4, 0); lab.scene.add(a);
  const b = makeBoard(lab.shared, id); b.rotation.set(-Math.PI / 2, 0, Math.PI); b.position.set(i * 0.95 - 1.9, 1.4, -3.4); b.position.y = 4.6; lab.scene.add(b);
});
lab.look([-0.4, 2.6, 7.5], [-0.4, 2.7, 0], 50);
