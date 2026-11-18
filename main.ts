// make.fun ai-judge-relax-01 entry: writes one fixed text, a quiet night-station scene, to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.
// The text has no trailing line end, and both runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The night train is late, and the little station has stopped minding. You are on the bench by the stove with your coat over your knees, and the clerk is counting coins into a tin, one by one, in no hurry.

Outside, the rails tick as the cold takes hold of them. Tick. Then a long while. Tick. A moth goes round the lamp three times, then settles on the shade and folds itself small.

The clerk finishes the coins. He puts the lid on the tin, and the tin on the shelf, and turns the sign on the door to the side that says nothing in particular.

The kettle on the stove has been warm for hours and sees no reason to change. Your hands are warm. The window holds the lamp and the stove and the bench, and a little rain beginning: one drop, then a while, then one more.

Somewhere far off the train may be coming. It will take as long as it takes. The stove ticks. Then a long while. Then it does not need to tick again.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
