import { it } from 'vitest';
import { watchOthers } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[7, 'lull', 3], [8, 'lull', 4.5], [9, 'lull', 6.5]] as const)('everyone surfs and comes back: seed %i, %s, %f ft', (seed, kind, ft) => { watchOthers(seed, kind, ft, 420); }, 120000);
