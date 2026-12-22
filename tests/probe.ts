import { makeSession } from '../src/game/session';
import { WaveField, readPeel } from '../src/world/waves';
for (const [kind, ft] of [['rip',4],['shoulder',5],['lull',5],['heavy',9],['shoulder',2.3]] as const) {
  const S = makeSession(3, { kind, faceFt: ft });
  const f = new WaveField(S);
  const w = f.spawn(S.H, true, 0);
  const fc = w.forecast!;
  console.log(kind, ft, 'peaks', S.peaks.map(p=>`${p.x.toFixed(0)}:${p.kNeg.toFixed(2)}/${p.kPos.toFixed(2)}`).join(' '), 'rip', S.rip?.x.toFixed(0));
  console.log(' breakS', Array.from({length:17},(_,k)=>k*32).map(i=>fc.s[Math.min(511,i)].toFixed(0)).join(' '));
  console.log(' breakT', Array.from({length:17},(_,k)=>k*32).map(i=>fc.t[Math.min(511,i)].toFixed(1)).join(' '));
  for (const p of S.peaks) { const q = readPeel(w, p.x); console.log('  peel', p.x.toFixed(0), q.neg.toFixed(1), q.pos.toFixed(1), q.peel); }
}
