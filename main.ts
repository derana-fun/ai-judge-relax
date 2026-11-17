// make.fun ai-judge-relax-01 entry: writes one fixed, quiet text to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The kitchen light is the only one on. A pan soaks in the sink, and the water in it has gone from hot to warm to the same temperature as the room. On the table sits a bowl of tangerines, and beside it one peel, left in a single spiral. The refrigerator hums, then stops, and the quiet it leaves behind is a little larger than before. Outside, a neighbour's porch lamp lights a square of wet pavement. A bicycle leans against the fence, not going anywhere. The clock on the stove says 8:42, and nothing is waiting on it. The tea is the colour of old oak. It cools while you hold the cup, and holding it is enough.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
