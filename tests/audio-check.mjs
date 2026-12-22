// The sea and the space around it: levels, spectra, direction, clicks. node tests/audio-check.mjs [states|events]   (each about a minute)
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { wav } from './audio-dump.mjs';
import { renderer } from './audio-render.mjs';
const what = process.argv[2] ?? 'sea', out = `${tmpdir()}/surf-audio-${what}`.replaceAll('\\', '/'); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const R = await renderer(), info = {}, go = async (name, ...a) => { const r = await R.render(...a); wav(`${out}/${name}.wav`, r.ch, r.rate); info[name] = { perFrame: r.perFrame, worst: r.worst, marks: r.marks }; };
if (what === 'sea') {
  for (const [n, H] of [['small', 0.7], ['mid', 1.5], ['big', 2.9]]) { await go(`wave-${n}`, 'wave', { H, sec: 7 }, null, 0); await go(`only-${n}`, 'wave', { H, sec: 7 }, ['waveLow', 'waveRoar', 'waveFoam', 'impact'], 0); }
  await go('wave-far', 'wave', { H: 1.5, dist: 110, sec: 7 }, ['waveLow', 'waveRoar', 'waveFoam', 'impact'], 0); await go('wave-near', 'wave', { H: 1.5, dist: 12, sec: 7 }, ['waveLow', 'waveRoar', 'waveFoam', 'impact'], 0);
  await go('wave-left', 'wave', { H: 1.5, side: -45, sec: 4 }, ['impact'], 0); await go('wave-right', 'wave', { H: 1.5, side: 45, sec: 4 }, ['impact'], 0); await go('wave-right-turned', 'wave', { H: 1.5, side: 45, yaw: 3.1416, sec: 4 }, ['impact'], 0);
  await go('chase', 'chase', {}, ['waveLow', 'waveRoar', 'waveFoam'], 0); await go('dip', 'dip', {}, null); await go('set', 'set', { sec: 24 }, null); await go('set alone', 'set', { sec: 24 }, ['swell'], 0); await go('abuse', 'abuse', {}, null); await go('storm', 'wave', { H: 3.9, dist: 5, sec: 7 }, null);
} else if (what === 'states') { const names = await R.page.evaluate(() => __g.STATES); for (let i = 0; i < names.length; i++) if (names[i] !== 'drowning') await go(`${i} ${names[i].replace(/\W+/g, ' ')}`, 'state', { i, sec: 9 }, null); await go('drowning', 'drown', {}, null); await go('duck dive', 'duck', {}, null); await go('heart alone', 'state', { i: names.indexOf('air running out'), sec: 6 }, ['heart'], 0); }
else { const names = await R.page.evaluate(() => __g.EVENTS); for (let i = 0; i < names.length; i++) await go(`${String(i).padStart(2, '0')} ${names[i].replace(/\W+/g, ' ')}`, 'event', { i, sec: 3.5 }, ['step', 'stroke', 'strokeHard', 'mount', 'splash', 'plunge', 'emerge', 'pass', 'sprayBurst', 'breath', 'cough', 'gasp', 'bubbles', 'tones', 'call', 'thud'], 0); }
writeFileSync(`${out}/info.json`, JSON.stringify(info)); const errs = R.errors; await R.close();
const p = spawnSync('python', ['tests/audio-judge.py', what, out], { encoding: 'utf8' }); console.log(p.stdout, p.stderr); console.log(`console errors: ${errs.length}`, errs.slice(0, 3).join('\n'), `\nfiles in ${out}`);
process.exit(p.status || errs.length ? 1 : 0);
