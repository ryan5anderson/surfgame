import { it } from 'vitest';
import { beatsTheQueue } from './lineup-check';
// Long simulations live in files of their own so they run side by side.
it.each([[4, 'shoulder', 6], [5, 'lull', 3], [6, 'heavy', 7]] as const)('waiting your turn pays: seed %i, %s, %f ft', (seed, kind, ft) => { beatsTheQueue(seed, kind, ft, 420); }, 120000);
