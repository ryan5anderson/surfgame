import { it } from 'vitest';
import { beatsTheQueue } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[1, 'rip', 4], [2, 'shoulder', 2.5], [3, 'lull', 6]] as const)('waiting your turn pays: seed %i, %s, %f ft', (seed, kind, ft) => { beatsTheQueue(seed, kind, ft, 420); }, 120000);
