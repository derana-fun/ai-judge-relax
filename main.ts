// make.fun ai-judge-relax-01 entry: writes one fixed text, a quiet record-player scene, to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.
// The text has no trailing line end, and both runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The record is nearly at the end of its side, and nobody has got up. You are small, on the sofa under the green blanket, and your aunt is at the table with the crossword, her pencil resting.

The last song thins out. First the drums leave. Then the bass, so softly you only know because the room feels wider. Then one voice, alone, taking its time.

The needle reaches the quiet groove. Hiss. A click. Hiss. A longer hiss, and a click, slower.

The pencil moves once across the page, and stops. The lamp makes a small gold room on the ceiling. Someone has put a second blanket over your feet, and you do not remember when.

Click. A while. Click. The turntable turns with nothing left to carry.

Your eyes are closed now, and you did not close them. You are asleep before the record is, and the needle goes on turning in the dark without you.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
