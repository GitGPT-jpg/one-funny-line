// One Funny Line — make.fun entry (Node 22).
// The program writes a single funny line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const OUT = resolve(outDir, "entry.txt");
const MAX_CHARS = 200;

// Candidate lines, written for this bounty. The picker favours a line
// with a setup and a turn in the second half — a joke, not a statement —
// and a concrete everyday object doing something absurd.
const candidates: string[] = [
  "I told my Wi-Fi router a joke and now it only answers 'connection unstable', which is also how my therapist describes me.",
  "My bank account and my motivation have a lot in common: both are overdrawn and neither returns my calls.",
  "I put my phone on airplane mode to focus, and it immediately filed for a pilot's licence and left.",
];

function score(line: string): number {
  let points = 0;
  if (/router|bank account|phone/.test(line.toLowerCase())) points += 3;
  if (/therapist|overdrawn|pilot/.test(line.toLowerCase())) points += 2;
  points -= Math.abs(line.length - 110) / 50;
  return points;
}

const line = candidates
  .map((text) => ({ text, points: score(text) }))
  .sort((a, b) => b.points - a.points)[0].text
  .trim();

// Self-check: one non-blank line, inside the cap, no trailing newline
// written (the gate counts every character in the file).
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n") || !/\S/.test(line)) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars on one line; got ${line.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`line written from ${scriptDir} to ${OUT} (${line.length} chars)`);
