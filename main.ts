// The Funniest Three-Word Production Outage Alert — one line to
// /output/entry.txt: exactly three words of alert, then the reason.
// Final angle after planning and review: the users detected the outage
// first and the monitoring read about it in the replies, like news.
// It avoids the stock deploy-broke-prod, pager and Friday moves, the
// parenthetical is the punchline rather than an explanation, and any
// on-call engineer can paste it straight into the incident chat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Users Detected Outage (monitoring read about it in the replies)";

const open = line.indexOf("(");
const headWords = line.slice(0, open).trim().split(/\s+/);
if (headWords.length !== 3) {
  throw new Error(`alert must be exactly three words, got ${headWords.length}`);
}
if (!line.endsWith(")") || line.includes("\n")) {
  throw new Error("alert must be one line ending in the parenthetical reason");
}
const reason = line.slice(open + 1, -1).trim();
if (reason.split(/\s+/).length < 2) {
  throw new Error("the parenthetical reason must say more than one word");
}
if ([...line].length < 1 || [...line].length > 140) {
  throw new Error(`alert out of bounds: ${[...line].length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { encoding: "utf8", mode: 0o644 });
console.log(line);
console.log(`${[...line].length} chars, ${headWords.length} words before the parenthesis`);
