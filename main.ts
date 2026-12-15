import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text a fridge sends its owner at 3am, capped at 160 characters.
// Dry, slightly needy, observant about the kitchen after midnight:
// the fridge and the leftover pasta both witnessed the stare-and-close
// ritual and would like an explanation.
const LINE =
  "It's 3AM. You opened me, stared, and left. The leftover pasta and I would like to know what you were hoping had changed.";

const MAX_CHARS = 160;

function validate(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single line without control characters");
  }
  if (!line.includes("3AM")) {
    throw new Error("entry must be the 3am text");
  }
  return line;
}

const entry = validate(LINE);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
