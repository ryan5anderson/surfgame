import type { BoardId } from '../surfer/boards';
import type { FigureStyle } from '../surfer/types';

export type Voice = 'warm' | 'dry' | 'blunt';
export interface Person {
  name: string; board: BoardId; style: FigureStyle; voice: Voice;
  skill: number; // 0..1: timing, balance, reading the wave
  flair: number; // 0 trims .. 1 throws turns at everything
  temper: number; // 0 lets it go .. 1 starts it
  patience: number; // 1 waits for the best wave of the set, 0 takes the scraps
  giving: number; // how readily they hand a wave over
  chatty: number;
  chat: string[];
}

/** Everyone who surfs here. Cool and pale colours only: orange is the player's. */
export const PEOPLE: Person[] = [
  { name: 'Walt', board: 'long', voice: 'warm', skill: 0.82, flair: 0.15, temper: 0.12, patience: 0.95, giving: 0.85, chatty: 0.8,
    style: { top: 0xdfe6ff, topTrim: 0x4a5cff, shorts: 0x1a2560, skin: 0xe2a478, hair: 0xe8ecf6, sleeves: 'long', build: 0.7, seed: 11 },
    chat: ['Forty years here. Still learning this bank.', 'No hurry. It always comes back.', 'Tide is about right now.', 'Used to be three of us out here.', 'My knees say it gets bigger tomorrow.'] },
  { name: 'Dane', board: 'short', voice: 'blunt', skill: 0.92, flair: 0.85, temper: 1, patience: 0.7, giving: 0, chatty: 0.25,
    style: { top: 0x16206e, topTrim: 0x5fd0ff, shorts: 0x0c1240, skin: 0xc98a5a, hair: 0x20141a, sleeves: 'short', build: 0.95, seed: 12 },
    chat: ['Busy today.', 'Too many people, not enough waves.', 'I surf here before work. Every day.', 'Watch the big one behind it.'] },
  { name: 'Marisol', board: 'short', voice: 'blunt', skill: 0.96, flair: 0.95, temper: 0.6, patience: 0.75, giving: 0.25, chatty: 0.4,
    style: { top: 0x8a5cf0, topTrim: 0xf2e6ff, shorts: 0x1c1650, skin: 0xa86a40, hair: 0x1a0f16, sleeves: 'long', build: -0.5, seed: 13, goofy: true },
    chat: ['Third one in the set. Wait for it.', 'The inside section is running today.', 'I want one good turn. Just one.', 'Nice shape. Really nice shape.'] },
  { name: 'Priya', board: 'fish', voice: 'warm', skill: 0.76, flair: 0.8, temper: 0.28, patience: 0.5, giving: 0.6, chatty: 1,
    style: { top: 0x19c4c8, topTrim: 0xffffff, shorts: 0x232a70, skin: 0x8a5230, hair: 0x1c1018, sleeves: 'short', build: -0.6, seed: 14 },
    chat: ['Look at that light!', 'This board is so fast it scares me.', 'Did you see that last one?', 'I should have been home an hour ago.', 'One more. Then one more after that.'] },
  { name: 'Tomo', board: 'fish', voice: 'dry', skill: 0.88, flair: 0.6, temper: 0.35, patience: 0.9, giving: 0.45, chatty: 0.2,
    style: { top: 0xbfe9f2, topTrim: 0x2a49c8, shorts: 0x1a3a70, skin: 0xe6b48c, hair: 0x15101c, hat: 0x3a6fd8, sleeves: 'none', build: 0, seed: 15 },
    chat: ['Quiet now. Not for long.', 'Listen. You can hear the set.', 'Good bank this year.'] },
  { name: 'Ines', board: 'long', voice: 'dry', skill: 0.93, flair: 0.3, temper: 0.42, patience: 0.8, giving: 0.4, chatty: 0.55,
    style: { top: 0xf7d9f0, topTrim: 0x7a4be0, shorts: 0x2c2468, skin: 0xd79a6c, hair: 0x6a3a2a, sleeves: 'long', build: 0.1, seed: 16 },
    chat: ['My coffee is getting cold on the beach.', 'I do my best thinking out here. It is not very good.', 'If anyone asks, I am at the dentist.', 'That cloud looks like Walt.'] },
  { name: 'Rook', board: 'fun', voice: 'blunt', skill: 0.56, flair: 0.7, temper: 0.55, patience: 0.08, giving: 0.1, chatty: 0.7,
    style: { top: 0x3f8cff, topTrim: 0xe6f2ff, shorts: 0x10205a, skin: 0xf0bd94, hair: 0xe2c98a, sleeves: 'none', build: -0.9, seed: 17, goofy: true },
    chat: ['Come on, come on...', 'I am taking the next one. Any one.', 'Is that something? That is something.', 'I nearly had a turn on that last one.'] },
  { name: 'Bea', board: 'fun', voice: 'warm', skill: 0.42, flair: 0.2, temper: 0.05, patience: 0.4, giving: 0.9, chatty: 0.6,
    style: { top: 0x9fe8c8, topTrim: 0x2a3aa8, shorts: 0x3a2a90, skin: 0x5a3420, hair: 0x140c10, sleeves: 'short', build: 0.5, seed: 18 },
    chat: ['Is it always this deep here?', 'I stood up for four whole seconds.', 'You go if you want it. Really.', 'I swallowed half of the last one.'] },
];

export type Reason = 'crowd' | 'drop' | 'snake' | 'way';
export const LINES = {
  comment: {
    crowd: {
      warm: ['There is a queue, you know. Back of the line is that way.', 'Easy. A few of us are ahead of you.', 'Slide down the shoulder a bit, would you?'],
      dry: ['You just got here. We can all see that.', 'Interesting place to sit.', 'The line starts back there.'],
      blunt: ['You are too far up.', 'Wait your turn like everyone else.', 'Back up a bit.'],
    },
    drop: {
      warm: ['Hey now, someone was on that already.', 'Look left and right before you go, okay?'],
      dry: ['That one had a driver.', 'I was using that wave.'],
      blunt: ['That was mine.', 'Look before you go!'],
    },
    snake: {
      warm: ['That was not your turn, friend.', 'We take them in order here.'],
      dry: ['Turns. We take turns.', 'And there goes the queue.'],
      blunt: ['Not your wave.', 'Someone was waiting for that.'],
    },
    way: {
      warm: ['Careful! Paddle around, not through.', 'Mind the riders on your way out.'],
      dry: ['I nearly parked on you.', 'That is the road you are sitting in.'],
      blunt: ['Look where you are!', 'Get clear when someone is riding.'],
    },
  } satisfies Record<Reason, Record<Voice, string[]>>,
  shout: {
    crowd: ['Hey! Back of the line!', 'I am not saying it again. Move back!', 'Oi! You do not sit there!'],
    drop: ['Hey! Get off my wave!', 'Stop dropping in!', 'Did you not see me? I was riding that!'],
    snake: ['Hey! Wait your turn!', 'That is every wave you have stolen today!', 'Not yours! Not yours!'],
    way: ['Move! Move!', 'Out of the way!', 'Get out of the line!'],
  } satisfies Record<Reason, string[]>,
  splash: ['Take the hint.', 'Last time I ask nicely.', 'Cool off. Down there.'],
  coming: ['Right. That is it.', 'Okay. We are going to talk.', 'Stay there. I am coming over.'],
  hit: ['Back of the line.', 'Now you know.', 'Find another beach.'],
  relent: ['Good. Stay there.', 'Better.', 'Thank you.', 'See? Easy.'],
  call: ['Go, go!', 'This one is yours!', 'All you! Paddle!', 'Yours, yours! Go!'],
  gift: ['You have this one.', 'Go on, take it. I will wait.', 'After you.'],
  backup: ['You going? No? Mine then.', 'Too slow, I am on it.', 'I will take it if you will not.'],
  moveup: ['Slide up one, you have been waiting.', 'Go in front of me, I am in no rush.', 'You can sit up here.', 'Come up a bit, there is room.'],
  next: ['You are up next.', 'Next good one is yours.', 'Your turn after this.'],
  praise: ['Nice one!', 'Good wave!', 'You made that look easy.', 'That was clean.'],
  hoot: ['Yew!', 'Woo!', 'Look at that!'],
  outside: ['Outside!', 'Set coming.', 'Here we go. Something behind it.', 'Lines on the horizon.'],
  shut: ['Leave it, it shuts down.', 'No good, that one.'],
  hello: ['Morning. Back of the line is down here.', 'Hey. We take turns, you are after me.', 'Hi. Wait a few and you will get yours.'],
};
