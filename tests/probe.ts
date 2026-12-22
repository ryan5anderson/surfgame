import { makeSession } from '../src/game/session';
import { WaveField } from '../src/world/waves';
import { frontPt } from '../src/world/profile';
import { NX, X0 } from '../src/world/bathymetry';
for (const kind of ['rip','shoulder'] as const) { const out: string[] = [];
  for (let seed = 1; seed <= 25; seed++) { const f = new WaveField(makeSession(seed, { kind, faceFt: 5 })), w = f.spawn(f.session.H, true, 0), b = w.forecast!.s;
    const pk = b[Math.round(f.session.peaks[1].x - X0)]; let m = 1e9, at = 0; for (let i = 40; i < NX - 40; i++) if (b[i] < m) { m = b[i]; at = i + X0; }
    out.push(`${(m/pk).toFixed(2)}@${at}`); } console.log(kind, out.join(' ')); }
for (const H of [0.6,1.5,3]) { let worst=[0,0,0]; for (let b=0;b<=2;b+=.1){ const w={H,st:1,b,hol:.7}; let p:[number,number]=[0,0]; frontPt(0,w,p); for(let k=1;k<=200;k++){const o=[...p]; frontPt(k/200,w,p); const d=Math.hypot(p[0]-o[0],p[1]-o[1]); if(d>worst[0]) worst=[d,b,k/200];} } console.log(H, worst.map(v=>v.toFixed(3)).join(' ')); }
