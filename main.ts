// Cat Resignation Letter — a formal notice, one line long.
//
// The joke lands because it reads like real HR paperwork, so the
// program treats it that way too: strict validation first, then
// a clean single-line file with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface EntryRules {
  maxChars: number;
  maxWords: number;
}

const RULES: EntryRules = { maxChars: 180, maxWords: 25 };

// The resignation itself. "Effective immediately" does the heavy
// lifting; the ownership claim at the end is the punchline.
const resignation =
  "Effective immediately, I resign from being ignored in the home I clearly own.";

function measure(text: string): { chars: number; words: number } {
  return {
    chars: text.length,
    words: text.trim() === "" ? 0 : text.trim().split(/\s+/).length,
  };
}

function enforceRules(text: string, rules: EntryRules): void {
  const { chars, words } = measure(text);
  if (chars === 0 || text.trim() === "") throw new Error("entry is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (chars > rules.maxChars) throw new Error(`too many chars: ${chars}`);
  if (words > rules.maxWords) throw new Error(`too many words: ${words}`);
}

// Normalize spacing, then insist on formal-notice shape: it must
// open with the effective date phrase and close with a full stop.
const notice = resignation.trim().replace(/\s+/g, " ");
enforceRules(notice, RULES);
if (!notice.startsWith("Effective immediately,")) {
  throw new Error("notice must open with its effective date");
}
if (!notice.endsWith(".")) throw new Error("notice must end with a full stop");

// Output location comes from the environment when the runner sets
// it, otherwise the conventional /output directory is used.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), notice + "\n", "utf8");

const stats = measure(notice);
console.log(`resignation filed: ${stats.chars} chars, ${stats.words} words`);
