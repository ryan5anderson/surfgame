// Every number that decides how the game feels. Change these first when something feels off.
export const G = 9.81;
export const FT = 0.3048;

export const WAVE = {
  gamma: 0.78, // wave breaks when height > gamma * depth
  speedScale: 0.8,
  maxSpeed: 8,
  spawnS: 430, // where new waves are born, metres offshore
  throwBase: 0.3, // seconds for the lip to land: base + k * sqrt(H)
  throwK: 0.62,
  boreFloor: 0.5, // whitewater settles to this * depth
  boreDecay: 0.17, // per second
};
