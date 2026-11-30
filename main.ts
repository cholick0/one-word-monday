// One Word Monday — writes a single word summing up Monday to entry.txt.
// The word: "unpause" — Monday is the weekend unpaused: life resumes whether
// you are ready or not. Short, fresh (not the obvious "again" / "coffee"),
// and it lands the feeling at once with no explanation needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "unpause";

// Gate (mirrors the bounty gate): entry.txt must be UTF-8 text of 1-16
// characters, not only whitespace, and exactly one word or one emoji —
// no spaces, no newlines, no extra text. Fail loudly instead of writing
// an entry the gate would reject.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(
    `entry must be 1-16 characters, got ${chars.length}: ${JSON.stringify(ENTRY)}`,
  );
}
if (/\s/.test(ENTRY)) {
  throw new Error(
    `entry must be exactly one word or one emoji, got whitespace in: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
