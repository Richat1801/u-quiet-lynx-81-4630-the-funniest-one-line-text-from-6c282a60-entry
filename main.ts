// The Funniest One-Line Text From Your Cat at 3 A.M.
// Node 22+ stdlib only, deterministic, no network.
//
// Method: a hand-written bank of candidate texts is scored against the
// published judging brief, in the judge's own order:
//   1. funniest  — a concrete, specific detail plus an unexpected turn
//   2. most human — sounds like a real 3 A.M. text, not a polished joke
//   3. most original — penalises stock cat-meme material
// The highest-scoring line (<= 120 chars, one line) is written out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CANDIDATES: string[] = [
  "pspsps yourself. i've been staring at the corner for an hour and the corner blinked first",
  "there's a moth in the bathroom and it has been running the house since tuesday. i work for it now",
  "i threw up in your left shoe so you'd think of me at work. the right one is a surprise for tomorrow",
  "the hallway is haunted again, but only the part near my empty bowl. feed me and we find out",
  "i sat on the wifi router and now i can hear everyone's thoughts. yours are mostly snacks",
  "there's a hair tie under the fridge from 2022 and tonight we finally go back for it. bring a flashlight",
  "you snore like a broken printer, so i bit your ankle in a professional capacity",
  "i live in the sink now. the dishes have been relocated to the bathtub. do not negotiate",
  "your alarm goes off in 4 hours. i've decided that's a group project and i'm starting now",
  "i brought you a dead leaf. please don't eat it in front of me, i'm sensitive about my cooking",
  "the other cat in the mirror owes me money and she's hiding in your closet again. check the coats",
  "come watch me drink from the wrong side of the bowl. it's important. bring the good chair",
  "i knocked your mug off the table but i caught it emotionally, so legally nothing happened",
  "3am zoomies are cancelled. instead i will scream at the door i asked you to close",
];

// Stock cat-meme material the brief warns against ("not a generic meme").
const STOCK = [
  "zoomies", "pspsps", "red dot", "laser", "knocked", "off the table",
  "feed me human", "i am the boss", "dogs drool", "nine lives",
];

// Concrete household details: specificity is what makes a line feel real.
const CONCRETE = [
  "corner", "moth", "bathroom", "shoe", "hallway", "bowl", "wifi router",
  "hair tie", "fridge", "flashlight", "printer", "ankle", "sink", "dishes",
  "bathtub", "alarm", "leaf", "mirror", "closet", "coats", "chair", "mug",
  "door", "tuesday", "2022", "4 hours",
];

// Turn markers: the second half reframes the first.
const TURNS = [
  "blinked first", "i work for it now", "surprise for tomorrow", "we find out",
  "mostly snacks", "go back for it", "professional capacity",
  "do not negotiate", "group project", "sensitive about my cooking",
  "check the coats", "bring the good chair", "legally nothing happened",
];

function score(line: string): number {
  let s = 0;
  const lower = line.toLowerCase();

  // 1. Funniest: specific detail + an unexpected turn. Detail has
  // diminishing returns (a prop list is not a joke); the turn carries it.
  const details = CONCRETE.filter((w) => lower.includes(w)).length;
  s += Math.min(details, 2) * 3 + Math.max(0, details - 2);
  for (const turn of TURNS) if (lower.includes(turn)) s += 14;
  if (line.includes(". ")) s += 4; // setup, then punchline

  // 2. Most human: real texting voice — lowercase, contractions, fragments.
  if (line === lower) s += 6;
  if (/\b(i've|it's|don't|you're|there's|she's)\b/.test(lower)) s += 4;
  if (/\b(u|ur|pls|omg)\b/.test(lower)) s += 2;

  // 3. Most original: stock meme material costs heavily.
  for (const stock of STOCK) if (lower.includes(stock)) s -= 12;

  // Length sweet spot: long enough for a turn, short enough to land.
  const len = [...line].length;
  if (len >= 70 && len <= 105) s += 6;
  else if (len > 115) s -= 8;

  return s;
}

function pickWinner(lines: string[]): string {
  const valid = lines.filter(
    (l) => [...l].length >= 1 && [...l].length <= 120 && !/[\r\n]/.test(l),
  );
  if (valid.length === 0) throw new Error("no valid candidate lines");
  // Deterministic: highest score wins; ties break to the earlier line.
  return valid.reduce((best, line) =>
    score(line) > score(best) ? line : best,
  );
}

const winner = pickWinner(CANDIDATES);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(`${winner} (${[...winner].length} chars, score ${score(winner)})`);
