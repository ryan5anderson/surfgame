import { it } from 'vitest';
import { watchOthers } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[1, 'rip', 2], [2, 'rip', 4], [3, 'rip', 7]] as const)('everyone surfs and comes back: seed %i, %s, %f ft', (seed, kind, ft) => { watchOthers(seed, kind, ft, 420); }, 120000);
