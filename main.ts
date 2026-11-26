// The GPS Swears It Was a Shortcut — entry for make.fun.
// Writes the GPS's single-line excuse to entry.txt inside the output
// directory. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a smug GPS, caught red-handed, insisting the cemetery
// lane was a shortcut on its map — until the dead-end punchline lands:
// every driver who trusted it before is, permanently, still parked here.
const EXCUSE =
  "That lane through the cemetery was a shortcut on my map — it's only a dead end because everyone who believed me before you is still parked here.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
