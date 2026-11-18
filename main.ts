// make.fun ai-judge-relax-01 entry: writes one fixed text, a record-player scene, version 5, to entry.txt.
// Node 22, standard library only. Output dir is /output, or MAKEFUN_OUTPUT_DIR when set.
// The text has no trailing line end, and both runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = `The record is nearly at the end of its side, and nobody has got up.

You lie on the sofa under the green blanket, and your aunt is at the table with the crossword, her pencil resting.

The last song thins out. First the drums go, then the bass, so softly you only know because the room feels wider. One voice is left, taking its time over each word.

The needle reaches the quiet groove. Hiss, and a click. Hiss, and a click.

Between the clicks your eyes close, and open a little less each time.

The lamp makes a small gold room on the ceiling. The pencil moves once across the page, and stops.

Click. A long while. Click. A longer while.

The blanket smells of the house, and the cushion under your cheek is still warm from the afternoon.

Someone covers your hand on the blanket, and the weight goes on holding you after the hand has gone.

The turntable turns with nothing left to carry. Your breathing has taken the record's slower speed.

Click.

The song ends without you.`;

const length = [...TEXT].length;
if (TEXT.trim().length === 0) throw new Error('entry text is empty or only white space');
if (length > 1000) throw new Error(`entry text is ${length} characters, over the 1000 limit`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
