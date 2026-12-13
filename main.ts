import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One home recipe line: a named dish plus the single trick that makes
// Sunday breakfast at Dad's table go quiet.
const dishLine =
  "Dad's omelette: beat the eggs only until streaky, leave one yolk whole in the foaming butter, and whoever gets that gold pocket washes the pan, so Sunday breakfast goes very, very quiet.";

const outputPath = "/output/entry.txt";
const minChars = 1;
const maxChars = 200;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry line has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must stay on a single line");
  }
  const count = [...line].length;
  if (count < minChars || count > maxChars) {
    throw new Error(`entry is ${count} characters, gate allows ${minChars}-${maxChars}`);
  }
}

function main(): void {
  checkLine(dishLine);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, dishLine + "\n", "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== dishLine + "\n") {
    throw new Error("read-back does not match the line that was written");
  }
  checkLine(written.trimEnd());
  console.log(`ok: ${[...dishLine].length} characters written to ${outputPath}`);
}

main();
