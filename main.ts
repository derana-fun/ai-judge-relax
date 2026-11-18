// make.fun ai-judge-relax-01 entry: writes one fixed text, a quiet record-player scene, to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.
// The text has no trailing line end, and both runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The record is nearly at the end of its side, and nobody has got up. You are the size you were then, under the green blanket on the sofa, and your aunt is at the table with the crossword, her pencil resting.

The last song thins out. First the drums leave, then the bass, so softly you only know because the room feels wider, and then one voice is left, taking its time over each word.

The needle reaches the quiet groove and the hiss comes up, steady, with a click inside it every few seconds. At the first click your eyes close and open again. At the next they open a little less.

The pencil moves once across the page and stops. The lamp makes a small gold room on the ceiling, and the clicks come further apart now: one, and a long while, and one more.

Your hand is open on the blanket. Someone covers it, and the weight goes on holding you after the hand has gone.

Your breathing has taken the record's slower speed. The song ends without you.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
