import type { Group, Object3D } from 'three';
import type { BoardId } from './boards';

/**
 * Axes for figures and boards: +Z is forward (nose of the board), +Y is up, so the figure's own right hand is at -X.
 * Origin on land: on the ground between the feet. Origin on or with a board in the water: middle of the deck.
 */
export type PoseName =
  | 'stand' // on land, board under the arm, breathing, looking about
  | 'walk' | 'run' // on land, board under the arm. t = distance walked in metres, so feet never slide
  | 'wade' // waist deep, pushing the board alongside. t = distance
  | 'sit' // sitting on the board waiting, legs in the water, slow bob
  | 'paddle' | 'sprint' // prone, alternating strokes. t = stroke cycles (1 = left + right)
  | 'duck' // t 0..1: push nose down, knee on the tail, under, rise back to prone
  | 'roll' // t 0..1: hug the board, roll upside down, hang under it (hold around 0.35..0.65), roll back up
  | 'popup' // t 0..1: prone, hands by ribs, feet land under the chest, rise to riding stance
  | 'ride' // riding stance, driven by lean/turn/crouch/weight/dir
  | 'tube' // deep crouch, trailing hand in the face
  | 'nose' // longboard: weight on the front, cross-stepping. t 0..1 = from the middle to the nose
  | 'fall' // t 0..1: thrown off, limbs loose
  | 'tumble' // underwater, limp and curled, slow spin of limbs. t = seconds
  | 'swim' // underwater swimming up. t = seconds
  | 'float' // on the surface holding the board, catching breath. t = seconds
  | 'collapse' // t 0..1: on hands and knees on the sand, coughing
  | 'shout' | 'splash' | 'shove' | 'punch' // sitting on the board, one-shots, t 0..1
  | 'hit'; // sitting, takes a punch and goes over the side, t 0..1

export interface PoseInput {
  name: PoseName;
  t: number; // see each pose
  lean: number; // -1..1, roll of the board onto a rail: + leans to the figure's right (-X)
  turn: number; // -1..1, how hard the turn is, upper body leads it: + turns to the figure's right
  crouch: number; // 0 tall .. 1 low
  weight: number; // -1 back foot .. 1 front foot
  look: number; // head yaw in radians, + = to the figure's left (+X)
  effort: number; // 0 calm .. 1 straining or exhausted
  tiltRoll?: number; tiltPitch?: number; // riding only: how far the board is tipped by the wave face, so the body can stay upright over it
  depth?: number; // wade only: metres from the board's deck down to the sand
}

export interface FigureStyle {
  top: number; topTrim: number; shorts: number; skin: number; hair: number; hat?: number; // sRGB hex. hat = beanie or cap
  sleeves: 'long' | 'short' | 'none';
  build: number; // -1 slight .. 1 stocky
  seed: number; // small per-person differences: hair shape, height
  goofy?: boolean; // right foot forward
}

export interface Figure {
  root: Group;
  /** Set by the pose every frame, relative to root. The game parents the board mesh here, so poses decide where the board goes (under the arm, underfoot, pushed under, upside down). */
  boardMount: Object3D;
  /** Eye position and direction for first person. Its +Z is where the eyes look. */
  eyes: Object3D;
  setBoard(id: BoardId): void; // board size changes grip, stance and carry
  /** Blends smoothly from the previous pose over about 0.15-0.35 s, except when `snap`. */
  pose(p: PoseInput, dt: number, snap?: boolean): void;
  setFirstPerson(on: boolean): void; // hides the head and hair, keeps arms and legs
  setWet(w: number): void; // 0 dry .. 1 dripping: darker, glossier
  /** Points the shadow at a ground plane, or hides it over water. */
  setGround(y: number | null, z: number, slope: number): void;
  /** White water standing round the legs: its height at z, its slope, and how foamy it is (0..1). */
  setFoam(y: number, z: number, slope: number, amount: number): void;
  dispose(): void;
}
