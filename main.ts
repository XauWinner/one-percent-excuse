// "The One Percent Excuse": the excuse a laptop gives as it dies at 1% battery.
// The entry is a single line, written to /output/entry.txt. One breath, one joke:
// the laptop's last percent goes to the excuse itself, not to the user's work.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse — the laptop spends its last percent on this sentence, not the work.
const LINE =
  "I have 1% left and I am spending it on this sentence, not your spreadsheet.";

const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 200) {
  throw new Error(`line must be 1-200 bytes, got ${bytes}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
// Exactly one sentence: strip one trailing terminator, reject any remaining [.!?].
const stripped = LINE.replace(/[.!?]$/, "");
if (/[.!?]/.test(stripped)) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
