// Wallet Horoscopes for Next Week — make.fun entry.
//
// Writes one horoscope line for a crypto wallet's week ahead to
// /output/entry.txt. The gate wants UTF-8 text of 1..140 characters and
// the task wants at most 20 words, so the line below is built to sit
// comfortably inside both: a tired-degen joke about the one security
// review every wallet owner actually performs — reading the contract
// carefully right after signing it.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "You will read a contract carefully this week, right after signing it, and the stars will pretend not to notice.";

// The sealed gate only forwards entries of 1..140 characters, and the
// task caps the line at 20 words. Check both here so a future edit to
// the line fails loudly at run time instead of silently scoring 0.
function checkGate(line: string): void {
  const chars = [...line].length;
  const words = line.trim().split(/\s+/).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`horoscope is ${chars} characters, outside 1..140`);
  }
  if (words > 20) {
    throw new Error(`horoscope is ${words} words, over the 20-word cap`);
  }
}

function main(): void {
  checkGate(HOROSCOPE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the scored text is the line itself, byte for byte.
  writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, {
    encoding: "utf8",
    mode: 0o644,
  });
}

main();
