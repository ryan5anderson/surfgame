import { RECIPES } from './recipes';

/** Draws every sample away from the main thread and hands each one over as soon as it is done. */
const send = postMessage as unknown as (m: unknown, t: Transferable[]) => void;
RECIPES.forEach(([, make], i) => { const t = performance.now(), clip = make(); send({ i, clip, ms: performance.now() - t }, clip.ch.map((c) => c.buffer)); });
