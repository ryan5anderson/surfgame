/**
 * Every loudness and colour in the mix. Change these first when something sounds wrong.
 * Levels are linear gains: x2 = +6 dB (clearly louder), x1.4 = +3 dB (just noticeable), x0.7 = -3 dB.
 */
export const MIX = {
  master: 1.3,
  ceiling: 0.86, // nothing ever leaves louder than this (-1.3 dBFS)

  // --- ocean
  bedLow: 0.27, // deep breathing of the far surf
  bedMid: 0.17,
  bedAir: 0.03,
  waveLow: 0.7, // one wave's whitewater: weight, roar, crackle
  waveRoar: 0.78,
  waveFoam: 0.6,
  impact: 1.0, // a lip landing
  swell: 0.34, // the low push of a set still on its way
  shoreWash: 0.34, runup: 0.34,
  wind: 0.22, crickets: 0.05, birds: 0.036,
  lap: 0.15, // water against the board while you sit

  // --- player
  step: 0.22, wade: 0.23, stroke: 0.26, strokeHard: 0.58, mount: 0.46, splash: 0.54, plunge: 0.55, emerge: 0.5, pass: 0.85,
  hiss: 0.23, chatter: 0.25, spray: 0.27, sprayBurst: 0.5, tube: 0.55,
  breath: 0.26, heart: 0.62, ring: 0.020, cough: 0.42, gasp: 0.5,
  under: 0.3, tumble: 0.95, bubbles: 0.26,
  tones: 0.15, call: 0.24, thud: 1.05,

  // --- music
  music: 0.8, pad: 0.12, bells: 0.13, bass: 0.10, pulse: 0.06,
};

export const COLOR = {
  underHz: 430, // cutoff of the world above when just under; lower with depth
  dazedHz: 3000,
  tubeHz: 2600, // the outside, heard from inside the barrel
  focusHz: 5200, // the world while you slow down to watch
  roarLowerWithSize: 0.45, // how much deeper a big wave's whitewater is
};

/** How loud the score is allowed to be in each situation, 0..1. */
export const SCORE = { beach: 0.62, wading: 0.5, paddle: 0.42, waiting: 0.12, foam: 0.5, ride: 0.85, tube: 0.5, rest: 0.3, float: 0.12, done: 0.9 };
