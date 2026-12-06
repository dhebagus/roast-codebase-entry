import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "The deploy script is 214 lines of bash reimplementing git push because the real one never worked \u2014 and it fails silently every second Tuesday.";

function main(): void {
  // Gate: one line, 1-180 chars, not only whitespace, no newline/control chars.
  if (
    LINE.length < 1 ||
    LINE.length > 180 ||
    LINE.trim().length === 0 ||
    /[\n\r]/.test(LINE) ||
    // eslint-disable-next-line no-control-regex
    /[\u0000-\u001f]/.test(LINE)
  ) {
    throw new Error("entry line violates the 1-180 char single-line gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
