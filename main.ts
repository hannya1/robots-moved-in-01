// Entry for make.fun's "The Robots Moved In" one-line joke contest.
// A self-driving car quietly takes over an everyday fitness routine.
// The gate requires 1-240 UTF-8 characters on a single line.
// Output contains no control characters or trailing newline.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "My self-driving car circles the gym once before taking me to the drive-thru, so we can both say we went.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("Line must not be empty or whitespace.");
  if (line !== line.trim()) throw new Error("Line must not start or end with whitespace.");
  if (/[\u0000-\u001F]/.test(line)) throw new Error("Line must not contain control characters.");
  if (line.length > 240) throw new Error("Line must not exceed 240 characters.");
  if (line.includes("\n")) throw new Error("Line must not contain a newline.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
if (fs.readFileSync(target, "utf8") !== LINE) throw new Error("Written entry does not match the validated line.");
console.log(`${LINE.length} characters | ${target} | ${LINE}`);
