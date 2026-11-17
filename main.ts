// make.fun ai-judge-relax-01 entry: writes one fixed, quiet text to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The bakery on the corner is still dark at six, except for the oven's small orange window. Rolls cool on a rack, and a thin, even layer of flour has settled on the sill. The first bus is twenty minutes away, and the cat asleep on the flour sacks has not opened one eye for it.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
