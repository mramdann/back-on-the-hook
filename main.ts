import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spoken by the keys, through the door, to the person who never once hung them up.
const excuse =
  "We locked ourselves in with the burglar, Greg, " +
  "because in nine years he's the only one who's ever put us back on the hook.";

// The bounty's gate allows 200 characters; its judge marks down a second sentence.
const MAX_CHARACTERS = 200;

function problemWith(text: string): string | null {
  const characters = [...text].length;
  if (characters < 1 || characters > MAX_CHARACTERS) return `${characters} characters`;
  if (text !== text.trim() || /[\r\n]/.test(text)) return "stray white space";
  if (!/^[^.!?]+[.!?]$/.test(text)) return "not exactly one sentence";
  return null;
}

const problem = problemWith(excuse);
if (problem) throw new Error(`The keys need a better excuse: ${problem}`);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
