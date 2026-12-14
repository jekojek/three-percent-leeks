// What Your Phone Battery Really Thinks of You — entry (Node 22,
// standard library only, no network, no input). The grader runs this
// file bare; it writes the one line, in the voice of a phone battery
// down to its last 3%, to entry.txt inside the output folder.
// The text is fixed, so every run writes identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "At 3%, I'd like to thank Tuesday's 2 a.m. soup video; " +
  'the leeks remain unbought.';

// Brief gate, checked before writing: one line, 25 words or fewer.
// Words are whitespace-separated tokens, the plain reading of the cap.
const words = line.trim().split(/\s+/).length;
if (line.includes('\n') || words > 25) {
  console.error(`line breaks the brief: ${words} words`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, 'entry.txt');
writeFileSync(entryPath, line + '\n', 'utf8');

// Verify the write landed exactly; a mismatch should fail loudly
// rather than hand the judge a different line than intended.
const written = readFileSync(entryPath, 'utf8');
if (written !== line + '\n') {
  console.error('entry.txt does not match the intended line');
  process.exit(1);
}

console.log(
  `wrote ${entryPath} (${words} words, ${line.length} chars, one line)`,
);
