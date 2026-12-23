import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "I didn't eat your sock; I held it hostage until you cleaned my lint filter, then panic-swallowed the evidence like a guilty toddler.";

function validate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (text.length === 0 || text.length > 160) {
    throw new Error(`Entry must be 1-160 characters, got ${text.length}.`);
  }
  if (!/\bI\b/.test(text)) {
    throw new Error("Entry must be in the washing machine's first-person voice.");
  }
  if (!/sock/i.test(text)) {
    throw new Error("Entry must mention the missing sock.");
  }
  if (!/lint filter/i.test(text)) {
    throw new Error("Entry must keep the petty lint-filter grievance.");
  }
  if (/^["'].*["']$/.test(text.trim())) {
    throw new Error("Entry must not be wrapped in quotes.");
  }
}

function writeOutput(text: string): string {
  const preferred: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const candidates: string[] = [...new Set([preferred, "./output"])];
  let lastError: unknown = null;

  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const file: string = join(dir, "entry.txt");
      writeFileSync(file, `${text}\n`, "utf8");
      return file;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Could not write entry output.");
}

validate(entry);
const outputFile: string = writeOutput(entry);
console.log(`${entry.length} chars: ${entry}`);
console.log(`Wrote ${outputFile}`);
