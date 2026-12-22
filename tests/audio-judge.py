"""Measures the scenes rendered by audio-check.mjs and says what is wrong. Loudness is K-weighted (ITU-R BS.1770), ungated, in LUFS."""
import sys, os, json, glob
import numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, butter, sosfiltfilt
def load(p): sr, x = wavfile.read(p); x = x.astype(np.float64); return sr, (x[:, None] if x.ndim == 1 else x)
def kweight(x):  # 48 kHz coefficients from the standard
    x = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], x, axis=0)
    return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], x, axis=0)
db = lambda v: 10 * np.log10(np.maximum(v, 1e-14))
def lufs(x): return -0.691 + db((kweight(x) ** 2).mean(0).sum())
def momentary(x, sr=48000, win=0.4, hop=0.1):
    p = (kweight(x) ** 2).sum(1); c = np.concatenate([[0], np.cumsum(p)]); w, h = int(win * sr), int(hop * sr); i = np.arange(0, len(p) - w, h); return -0.691 + db((c[i + w] - c[i]) / w)
def peak(x): return 20 * np.log10(np.abs(x).max() + 1e-9)
def bands(x, edges, sr=48000):
    F = (np.abs(np.fft.rfft(x, axis=0)) ** 2).sum(1); f = np.fft.rfftfreq(len(x), 1 / sr); t = F[f > 20].sum() + 1e-20; return [float(db(F[(f >= a) & (f < b)].sum() / t)) for a, b in zip(edges, edges[1:])]
def centroid(x, sr=48000): F = (np.abs(np.fft.rfft(x, axis=0)) ** 2).sum(1); f = np.fft.rfftfreq(len(x), 1 / sr); return float((F * f).sum() / (F.sum() + 1e-20))
def balance(x): return float(db((x[:, 1] ** 2).mean()) - db((x[:, 0] ** 2).mean()))  # + = right
def clicks(x, sr=48000):
    """A click is a jump much larger than the fine detail around it. Returns the worst ratio, where it is, and its size."""
    worst = (0, 0, 0)
    for c in range(x.shape[1]):
        d = np.abs(np.diff(x[:, c], 2)); n = len(d) // 64 * 64; b = d[:n].reshape(-1, 64); m = b.max(1); near = np.sqrt((b ** 2).mean(1)); w = 24
        pad = np.pad(near, w, mode='edge'); around = np.array([np.r_[pad[i:i + w - 1], pad[i + w + 2:i + 2 * w + 1]].max() for i in range(len(near))]); r = m / (around + 2e-4); i = int(r.argmax())
        if r[i] > worst[0]: worst = (float(r[i]), i * 64 / sr, float(m[i]))
    return worst

kind, d = sys.argv[1], sys.argv[2]; info = json.load(open(d + '/info.json')); bad = []
X = {os.path.basename(f)[:-4]: load(f)[1] for f in sorted(glob.glob(d + '/*.wav'))}; sr = 48000; cut = lambda x, a, b=None: x[int(a * sr):None if b is None else int(b * sr)]
def ok(c, text): print(('  ok   ' if c else '  FAIL ') + text); c or bad.append(text)
below = lambda x, hz: bands(x, [20, hz, 24000])[0]; above = lambda x, hz: bands(x, [20, hz, 24000])[1]
print(f"{'':22s}  LUFS  loudest  peak   <120  -300  -800 -2500   up   click")
for n, x in X.items(): y = cut(x, .3); m = momentary(y); r, t, s = clicks(y); print(f"{n[:22]:22s} {lufs(y):5.1f} {m.max():7.1f} {peak(x):6.1f}  {' '.join('%5.1f' % b for b in bands(y, [20, 120, 300, 800, 2500, 24000]))}  {r:4.1f} @{t + .3:.2f}")
print(); ok(max(peak(x) for x in X.values()) < -1, f"nothing above -1 dBFS (highest {max(peak(x) for x in X.values()):.2f})"); ok(all(np.isfinite(x).all() for x in X.values()), 'no broken samples')
w = max((clicks(cut(x, .3))[0], n) for n, x in X.items()); ok(w[0] < 9, f"no clicks (worst jump {w[0]:.1f}x the detail around it, in {w[1]})"); ok(all(np.abs(x[:240]).max() < 1e-3 for x in X.values()), 'starts from silence')
c = max(v['perFrame'] for v in info.values()); ok(c < 1.5, f"main thread {c:.3f} ms per frame, worst single frame {max(v['worst'] for v in info.values()):.2f} ms")
if kind == 'sea':
    s, m, b = (cut(X['only-' + k], 2.6, 6.5) for k in ('small', 'mid', 'big'))
    ok(below(s, 120) < below(m, 120) < below(b, 120), f"bigger waves are lower: below 120 Hz {below(s, 120):.1f}, {below(m, 120):.1f}, {below(b, 120):.1f} dB of the total; middle of the spectrum {centroid(s):.0f}, {centroid(m):.0f}, {centroid(b):.0f} Hz"); ok(lufs(s) + 4 < lufs(m) and lufs(m) + 2 < lufs(b), f"and louder: {lufs(s):.1f}, {lufs(m):.1f}, {lufs(b):.1f} LUFS")
    f, n = X['wave-far'], X['wave-near']; ok(lufs(f) + 8 < lufs(n) and above(f, 2500) + 6 < above(n, 2500), f"distance: 110 m {lufs(f):.1f} LUFS, 12 m {lufs(n):.1f}; above 2.5 kHz {above(f, 2500):.1f} against {above(n, 2500):.1f} dB")
    l, r, t = (balance(cut(X[k], .5)) for k in ('wave-left', 'wave-right', 'wave-right-turned')); ok(l < -3 and r > 3 and t < -3, f"direction (right minus left): wave on the left {l:.1f} dB, on the right {r:.1f}, on the right with your back to the sea {t:.1f}")
    q = [cut(X['chase'], a, a + .8) for a in (1.5, 4, 7, 9.5, 11.5)]; L = [lufs(v) for v in q]; H = [above(v, 2500) for v in q]; ok(all(a < b for a, b in zip(L, L[1:])) and L[-1] - L[0] > 12, 'whitewater closing from 40 to 4 m: ' + ', '.join(f'{v:.1f}' for v in L) + ' LUFS; above 2.5 kHz ' + ', '.join(f'{v:.1f}' for v in H) + ' dB'); ok(H[-1] - H[0] > 5, 'and it gets brighter as it gets close')
    a, u = cut(X['dip'], 2, 5), cut(X['dip'], 5.6); ok(above(u, 800) < -22, f"under water: {above(u, 800):.1f} dB above 800 Hz (in air {above(a, 800):.1f})")
    for name, step, total in (('set alone', 1.5, 10), ('set', -3, 4)):  # the far surf breathes by a few dB on its own, so the full mix is judged from end to end
        e = [lufs(sosfiltfilt(butter(4, 300, 'low', fs=sr, output='sos'), cut(X[name], a, a + 3), axis=0)) for a in (3, 9, 14, 18)]; ok(all(b > a + step for a, b in zip(e, e[1:])) and e[3] - e[0] > total, f'a set coming ({"its own layer" if step > 0 else "full mix"}), low end: ' + ', '.join(f'{v:.1f}' for v in e) + ' LUFS at 3, 9, 14, 18 s; it passes at about 22 s')
if kind == 'states':
    x = X['drowning']; j = lambda y: float((y[:, 0] * y[:, 1]).mean() / np.sqrt((y[:, 0] ** 2).mean() * (y[:, 1] ** 2).mean() + 1e-20)); dead = next(v['t'] for v in info['drowning']['marks'] if v['e'] == 'dead'); a, b, c = cut(x, 1, 3), cut(x, dead - .2, dead + 2.5), cut(x, dead + 11)
    ok(j(b) > .9 > j(a), f"drowning (at {dead:.1f} s): the two sides close to one, {j(a):.2f} then {j(b):.2f}"); ok(lufs(c) < -60, f"and leaves: {lufs(a):.1f}, {lufs(b):.1f}, then {lufs(c):.1f} LUFS"); ok(above(b, 800) < -25, f"nothing sharp in it: {above(b, 800):.1f} dB above 800 Hz")
    h = np.abs(sosfiltfilt(butter(2, 12, 'low', fs=sr, output='sos'), np.abs(X['heart alone'][:, 0]))); on = [i / sr for i in range(4800, len(h) - 4800, 480) if h[i] > h.max() * .12 and h[i] == h[max(0, i - 9600):i + 9600:480].max()]; g = np.diff([t for i, t in enumerate(on) if i == 0 or t - on[i - 1] > .1])[1:]
    ok(len(g) > 4 and np.mean(g[-3:]) < np.mean(g[:3]) * .85, 'the heart speeds up as air runs out: seconds between beats ' + ', '.join(f'{v:.2f}' for v in g)); a, b = lufs(cut(X['heart alone'], .2, 2)), lufs(cut(X['heart alone'], 4)); ok(b > a + 3, f"and gets louder: {a:.1f} then {b:.1f} LUFS")
    n = X['duck dive']; ok(above(cut(n, 2.0, 2.4), 800) < above(cut(n, .7, 1.4), 800) - 5, f"duck dive muffles: {above(cut(n, .7, 1.4), 800):.1f} in air, {above(cut(n, 2.0, 2.4), 800):.1f} under, {above(cut(n, 3.0, 3.6), 800):.1f} dB coming up")
print('\n' + ('all good' if not bad else f'{len(bad)} FAILED')); sys.exit(bool(bad))
