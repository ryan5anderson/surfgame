// Every number that decides how the game feels. Change these first when something feels off.
export const G = 9.81;
export const FT = 0.37; // metres of wave face per surfer's foot: surfers call waves smaller than they measure

export const WAVE = {
  gamma: 0.78, // wave breaks when height > gamma * depth
  speedScale: 0.8,
  maxSpeed: 8,
  spawnS: 430, // where new waves are born, metres offshore
  throwBase: 0.3, // seconds for the lip to land: base + k * sqrt(H)
  throwK: 0.8,
  boreFloor: 0.5, // whitewater settles to this * depth
  boreDecay: 0.17, // per second
};

export const WALK = { walk: 1.7, run: 4.2, wadeSlow: 0.5, floatDepth: 0.62, standDepth: 0.8 };

export const PADDLE = {
  accel: 1.5, // how quickly paddling reaches top speed, per second
  coast: 0.45, // how quickly it slows when you stop
  turn: 1.25, // rad/s at the shortest board
  sprintCost: 0.052, paddleCost: 0.007, rest: 0.034, // stamina per second
  surfPull: 1, // share of gravity along the face that pulls you into a wave
};

export const DIVE = {
  duckTime: 1.5, duckBest: 0.72, // seconds; best = how long before impact to press
  rollTime: 2.3, rollBest: 1.0, rollHold: 1.4, // a turtle roll can be held under
  cost: 0.045,
  goodPush: 1.3, poorPush: 5.5, badPush: 8, // metres lost per metre of wave
};

export const HOLD = {
  tumbleBase: 1.1, tumblePerM: 1.65, // seconds pinned = base + per metre of wave height
  depthBase: 0.35, depthK: 0.62, // metres down = base + k * height^1.3
  calmBurn: 1 / 17, fightBurn: 1 / 6.5, swimBurn: 1 / 10, // breath per second
  swimSpeed: 1.25, buoyancy: 0.4,
  windedAfter: 3.4, dazedAfter: 7.6, dazedBreath: 0.24,
  emergency: 0.5, // breath left after the first lungful of water
  restTime: 9, // seconds on the sand to recover
  wearAfter: 2.6, wearPerSec: 1 / 26, wearShort: 1 / 45, wearOff: 1 / 240, wearBreath: 0.62, // every second past the first few leaves less breath to get back, and short tumbles in big surf add up too; it only fades slowly at sea
};

export const RIDE = {
  drag: 0.27, // multiplies each board's drag
  turnLoss: 0.062, slideLoss: 0.9, flatLoss: 1.5, pumpGain: 2.5,
  popup: 0.72, popupLate: 2.6, // seconds
  maxSlope: 1.9, // tan of the steepest rideable face
  stallSpeed: 1.7, stallTime: 1.0,
  carry: 0.5, // share of the wave's speed the water itself supplies near the crest
  slideFall: 0.4, // seconds of full slide before you go down
  foamTime: 0.85, // seconds you can survive in whitewater, less on bigger waves
};
