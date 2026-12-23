// One Line From Your Suitcase After the Trip — make.fun entry.
// The suitcase speaks once, deadpan, with the receipts: the weight it was
// sat on to close, the outfits that never left it, and the days it has
// waited unopened by the door since the trip ended.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "You sat on me to zip 23 kilos shut, wore 2 of 9 outfits, then left me unopened by the door for 6 days. Unpack your own choices.";

// Resolve this repository from the entrypoint's own location, never from
// the process working directory: the grader runs with cwd elsewhere.
const repoDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));

// The output directory comes from the harness environment when it sets
// one, and falls back to the competition's /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

function main(): void {
  if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
    throw new Error(`line must be 1-160 characters on one line, got ${LINE.length}`);
  }
  void repoDir; // anchored above so repo files resolve beside main.ts
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
