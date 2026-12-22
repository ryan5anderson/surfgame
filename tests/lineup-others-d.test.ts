import { it } from 'vitest';
import { watchOthers } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[10, 'heavy', 6.5], [11, 'heavy', 8], [12, 'heavy', 10]] as const)('everyone surfs and comes back: seed %i, %s, %f ft', (seed, kind, ft) => { watchOthers(seed, kind, ft, 420); }, 120000);
