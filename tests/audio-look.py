"""Spectrogram sheets. python tests/audio-look.py out.png cols a.wav b.wav ...
Each tile: log frequency 30 Hz-16 kHz, 80 dB range, with the waveform underneath. Prints peak, rms, centroid, share below 200 Hz."""
import sys, os, numpy as np
from scipy.io import wavfile
from scipy.signal import stft
from PIL import Image, ImageDraw
def load(p):
    sr, x = wavfile.read(p); x = x.astype(np.float32); return sr, (x[:, None] if x.ndim == 1 else x)
def stats(sr, x):
    m = x.mean(1) if x.shape[1] > 1 else x[:, 0]; P = np.zeros(1); F = np.abs(np.fft.rfft(m)) ** 2; f = np.fft.rfftfreq(len(m), 1 / sr); s = F[1:].sum() + 1e-20
    return dict(peak=20 * np.log10(np.abs(x).max() + 1e-9), rms=20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9), cent=(F * f)[1:].sum() / s, low=F[f < 200].sum() / s, over800=10 * np.log10(F[f > 800].sum() / s + 1e-12))
def tile(p, w=300, h=190):
    sr, x = load(p); m = x.mean(1); n = 2048 if len(m) > sr * 0.6 else 512
    f, t, Z = stft(m, sr, nperseg=n, noverlap=n * 3 // 4, nfft=4096); S = 20 * np.log10(np.abs(Z) + 1e-7)
    fy = np.geomspace(16000, 30, h); iy = np.clip(np.searchsorted(f, fy), 0, len(f) - 1); ix = np.linspace(0, S.shape[1] - 1, w).astype(int)
    A = S[iy][:, ix]; top = S.max(); A = np.clip((A - top + 80) / 80, 0, 1)
    rgb = np.stack([np.clip(A * 2.2 - .9, 0, 1), np.clip(A * 1.6 - .5, 0, 1) ** 1.3, np.clip(A * 1.8, 0, 1) * .5 + .5 * np.clip(A * 1.5 - .5, 0, 1)], -1)
    im = Image.new('RGB', (w, h + 40), (5, 5, 30)); im.paste(Image.fromarray((rgb * 255).astype(np.uint8)), (0, 0)); d = ImageDraw.Draw(im)
    for hz in (100, 1000, 10000): y = int(np.argmin(np.abs(fy - hz))); d.line([(0, y), (5, y)], fill=(255, 255, 255)); d.text((7, y - 6), str(hz), fill=(160, 160, 190))
    c = np.array_split(np.abs(x).max(1), w)
    for i, k in enumerate(c): a = min(19, int(k.max() * 19)) if len(k) else 0; d.line([(i, h + 20 - a), (i, h + 20 + a)], fill=(255, 150, 60))
    d.text((60, 2), f"{os.path.basename(p)[:-4]} {len(m) / sr:.1f}s", fill=(255, 255, 255)); return im
if __name__ == '__main__':
    out, cols, fs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
    w = 300 if cols > 2 else 700 if cols == 2 else 1300; ims = [tile(f, w, 190 if cols > 2 else 260) for f in fs]
    S = Image.new('RGB', (w * cols, ims[0].height * -(-len(ims) // cols)))
    for i, m in enumerate(ims): S.paste(m, (i % cols * w, i // cols * ims[0].height))
    S.save(out)
    for f in fs: s = stats(*load(f)); print(f"{os.path.basename(f)[:-4]:14s} peak {s['peak']:6.1f}  rms {s['rms']:6.1f}  centroid {s['cent']:6.0f} Hz  below 200 Hz {s['low'] * 100:5.1f}%  above 800 Hz {s['over800']:6.1f} dB")
