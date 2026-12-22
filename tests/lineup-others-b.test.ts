import { it } from 'vitest';
import { watchOthers } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[4, 'shoulder', 3], [5, 'shoulder', 5], [6, 'shoulder', 7]] as const)('everyone surfs and comes back: seed %i, %s, %f ft', (seed, kind, ft) => { watchOthers(seed, kind, ft, 420); }, 120000);
