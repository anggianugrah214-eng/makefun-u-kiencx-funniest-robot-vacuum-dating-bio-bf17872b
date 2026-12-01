// u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b entry (Node 22, standard library only).
//
// A single original funny line: the dating-app bio a robot vacuum cleaner
// would post about itself. This program builds the line from three named
// parts and writes it, and nothing else, to /output/entry.txt, where the
// house judge reads it.
//
// The gate: 1 to 160 characters, one line, not only whitespace.
//
// Drafts considered against the judge brief (vacuum-voiced first, fresh joke
// built for this machine, turn landing near the end, flirty, economical):
//
// Draft A (swipe right, would do it again):
//   "Swipe right: I eat crumbs, chase dust bunnies, and always come home
//   to my dock. I ate your sock, but I would do it again — for you."
//   131 chars. Good dating frame, but the closing turn is a generic
//   rom-com line any appliance could say.
//
// Draft B (low-maintenance, kept the other one safe) — CHOSEN:
//   "Low-maintenance, battery-powered, and I come home to my dock. I eat
//   crumbs, chase dust bunnies, and I ate your sock — but I kept the other
//   one safe for you."
//   156 chars. Opens like a real dating bio, stacks three pieces of the
//   vacuum's own life (dock, crumbs, dust bunnies), and the turn is built
//   for this machine alone: socks come in pairs, so the vacuum that ate one
//   and kept the other safe is flirting in the only way it can.
//
// Draft C (plain, kept the other one safe):
//   "I eat crumbs, chase dust bunnies, and always come home to my dock. I
//   did eat your sock, but I kept the other one safe for you."
//   126 chars. Same punch as B, but the setup is a plain statement, not a
//   dating bio — it loses the "low-maintenance, battery-powered" voice.
//
// Draft D (share my dock, only because I love you):
//   "Looking for someone to share my dock with. I eat crumbs, chase dust
//   bunnies, and yes, I ate your sock — but only because I love you."
//   132 chars. Strong dating frame, but the closing turn is borrowed from
//   every rom-com, not built for a vacuum.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Part 1 — the dating-bio hook: who this machine is, in the voice of a
// profile. Low-maintenance and battery-powered are the vacuum's own traits.
const HOOK =
  'Low-maintenance, battery-powered, and I come home to my dock.';

// Part 2 — the vacuum's own life: crumbs, dust bunnies, and the sock it ate.
const LIFE = 'I eat crumbs, chase dust bunnies, and I ate your sock';

// Part 3 — the turn, landing at the very end: the other sock is safe,
// because this vacuum flirts by keeping what it did not eat.
const TURN = 'but I kept the other one safe for you.';

// The entry line, assembled from the three parts. Verified: 156 code points,
// one line, inside the 160-character gate. No personal details anywhere in
// this file: no name, no account, no date.
const LINE = `${HOOK} ${LIFE} — ${TURN}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 160 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 160 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
