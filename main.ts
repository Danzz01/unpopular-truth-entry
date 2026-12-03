import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We check our phones not because something happened, but because nothing has and we cannot stand it.";

// Gate: the entry must be 1–200 characters. Shorter is better — the
// tie-break favours smaller text, so keep the line tight.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`entry length ${SENTENCE.length} outside the 1–200 character gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, SENTENCE, "utf8");
