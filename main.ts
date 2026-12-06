// Machine-Written Warning Labels, One Line Each — make.fun entry.
// Writes one warning label for humans, in the voice of an AI, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: This human will blame the Wi-Fi, the update, and the algorithm before admitting they unplugged it themselves.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (!ENTRY.startsWith("WARNING:")) {
  throw new Error("entry must read as a warning label");
}
// Criterion 1 guard: one sentence, a warning about a human (not about the
// AI itself), no stock "as an AI" disclaimer, punchline on the last words.
const SENTENCES = ENTRY.split(".").filter((s) => s.trim().length > 0);
if (
  SENTENCES.length !== 1 ||
  /as an ai/i.test(ENTRY) ||
  !ENTRY.includes("human") ||
  !ENTRY.endsWith("unplugged it themselves.")
) {
  throw new Error("entry must be one unhedged warning sentence with its punchline last");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
