import type { Clip } from './dsp';
import * as B from './recipes-body';
import { airSpace, dreamSpace } from './recipes-space';
import * as W from './recipes-water';

/** Everything that gets drawn, in order of need. Names ending in a number are variants of one sound. */
const many = (name: string, n: number, f: (i: number) => Clip): [string, () => Clip][] => Array.from({ length: n }, (_, i) => [`${name}${i}`, () => f(i + 1)]);
export const RECIPES: [string, () => Clip][] = [
  ['airSpace', airSpace], ['low', W.lowLoop], ['air', W.airLoop], ['churn', W.churnLoop], ['foam', W.foamLoop], ['dreamSpace', dreamSpace],
  ['warm-lo', () => B.padWarm(98)], ['choir-lo', () => B.padChoir(131)], ['warm-hi', () => B.padWarm(247)], ['glass-hi', () => B.padGlass(330)], ['choir-hi', () => B.padChoir(311)],
  ['bell-lo', () => B.bell(440)], ['bell-hi', () => B.bell(988)], ['glass-lo', () => B.glass(494)], ['glass-top', () => B.glass(1109)], ['pluck', () => B.pluck(247)],
  ...many('stepDry', 6, (i) => W.step('dry', i)), ...many('stepWet', 5, (i) => W.step('wet', i)), ...many('stepWade', 5, (i) => W.step('wade', i)),
  ...many('cricket', 5, W.cricket), ...many('trill', 2, W.trill), ...many('bird', 7, W.bird),
  ...[0, 1, 2, 3].flatMap((s) => many(`impact${s}-`, s < 2 ? 3 : 2, (i) => W.impact(s, i))),
  ...many('runup', 3, W.runup), ...many('strokeSoft', 5, (i) => W.stroke(false, i)), ...many('strokeHard', 4, (i) => W.stroke(true, i)), ...many('lap', 5, W.lap),
  ...many('knock', 3, W.knock), ...many('splashS', 3, (i) => W.splash(0, i)), ...many('splashM', 3, (i) => W.splash(1, i)), ...many('splashL', 2, (i) => W.splash(2, i)),
  ...many('plunge', 2, W.plunge), ...many('emerge', 2, W.emerge), ...many('pass', 2, W.passOver), ...many('spray', 4, W.spray), ...many('thud', 2, W.thud), ...many('blow', 4, W.blow), ['deepBubbles', W.deepBubbleLoop],
  ...many('inSoft', 3, (i) => B.inhale(0.1, i)), ...many('exSoft', 3, (i) => B.exhale(0.1, i)), ...many('inHard', 3, (i) => B.inhale(0.9, i)), ...many('exHard', 3, (i) => B.exhale(0.9, i)),
  ...many('gasp', 3, B.gasp), ...many('cough', 3, B.cough), ['heart0', () => B.heart(0)], ['heart1', () => B.heart(1)], ['ring', B.ringLoop],
  ...Array.from({ length: B.CALL_COUNT }, (_, i): [string, () => Clip] => [`call${i}`, () => B.call(i)]),
];
