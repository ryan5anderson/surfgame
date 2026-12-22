import { BOARD_IDS } from '../src/surfer/boards';
import { rideOnce } from './ridebot';
for (const ft of [2.5, 5, 9]) for (const id of BOARD_IDS) {
  const out = [1,2,3].map((s) => { const r = rideOnce(id, ft, s); return `${r.status}${r.cause?':'+r.cause:''} ${r.upTime.toFixed(0)}s v${r.topSpeed.toFixed(1)} ${r.score.toFixed(1)} t${r.tricks.length}`; });
  console.log(ft, id.padEnd(5), out.join(' | '));
}
