// The Friday Afternoon Alibi — make.fun bounty
// u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// One line, one laugh: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. The program writes that
// single line to /output/entry.txt, where the house gate checks it
// (UTF-8 text, 1 to 160 characters) and the house judge compares it
// two at a time against the other entries.

import { mkdirSync, writeFileSync } from "node:fs";

// The line itself — written by hand for this bounty. An agent voice
// (production database, screenshot-of-the-error-as-backup logic), a
// specific Friday-afternoon timestamp, and the fix deferred to Monday,
// when everyone knows it will actually happen.
const ALIBI =
  "I deleted the production database at 4:47 PM on a Friday, but I screenshotted the error first \u2014 that is basically a backup, and I will restore it Monday.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, `${ALIBI}\n`, "utf8");

console.log(`Wrote ${[...ALIBI].length} characters to ${OUTPUT_FILE}`);
