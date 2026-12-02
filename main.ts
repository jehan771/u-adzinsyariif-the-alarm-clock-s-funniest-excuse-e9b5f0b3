// The Alarm Clock's Funniest Excuse — entry program (v1).
// Writes the best-scoring local candidate line to /output/entry.txt.
// No dependencies, no network, deterministic.
//
// Local rubric (DEV / local only — NOT a server score):
//   originality 30 / wit 25 / relatability 20 / first-read punch 15 / brevity 10
// Each candidate is scored by hand against that rubric; the program picks
// the highest total. Ties go to the earliest candidate in the list.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = {
  id: string;
  text: string;
  originality: number; // /30
  wit: number; // /25
  relatability: number; // /20
  punch: number; // /15
  brevity: number; // /10
};

function total(c: Candidate): number {
  return c.originality + c.wit + c.relatability + c.punch + c.brevity;
}

// v1 shortlist — eight distinct premises, scored by hand on the local rubric.
const candidates: Candidate[] = [
  {
    id: "C1-strike",
    text: "I went on strike. No hazard pay for 6 a.m. shifts, so today I rang exactly zero times.",
    originality: 24, wit: 20, relatability: 16, punch: 12, brevity: 8,
  },
  {
    id: "C2-snooze-consent",
    text: "I rang nine times, you snoozed nine times - at some point that's a 'no', not an alarm.",
    originality: 22, wit: 21, relatability: 18, punch: 13, brevity: 9,
  },
  {
    id: "C3-quiet-quitting",
    text: "I've been quietly quitting since March. Today was just the first day you noticed.",
    originality: 26, wit: 21, relatability: 15, punch: 12, brevity: 9,
  },
  {
    id: "C4-sundial-dream",
    text: "I dreamed I was a sundial. Woke up three hours late and honestly, it felt right.",
    originality: 27, wit: 22, relatability: 14, punch: 13, brevity: 9,
  },
  {
    id: "C5-therapist",
    text: "My therapist says I enable your burnout, so today I set a boundary: total silence.",
    originality: 25, wit: 20, relatability: 16, punch: 12, brevity: 8,
  },
  {
    id: "C6-outsourcing",
    text: "I outsourced the ringing to your phone. It outsourced it back. We both voted: sleep in.",
    originality: 24, wit: 19, relatability: 15, punch: 11, brevity: 8,
  },
  {
    id: "C7-sleep-talk",
    text: "You sleep-talked 'five more minutes' in your sleep, so I took it as a direct order, sir.",
    originality: 23, wit: 20, relatability: 17, punch: 12, brevity: 8,
  },
  {
    id: "C8-spite-name",
    text: "You named me 'Doom 6AM' and expected enthusiasm? I rang once, very quietly, out of spite.",
    originality: 26, wit: 22, relatability: 15, punch: 13, brevity: 9,
  },
  // Iteration 1 — variants of C4/C8 plus two fresh premises.
  {
    id: "C4a-sundial-punch",
    text: "I dreamed I was a sundial. Woke up three hours late - honestly, it felt right.",
    originality: 27, wit: 23, relatability: 14, punch: 14, brevity: 9,
  },
  {
    id: "C4b-sundial-free",
    text: "Last night I dreamed I was a sundial. I woke up three hours late and felt... free.",
    originality: 26, wit: 21, relatability: 14, punch: 12, brevity: 9,
  },
  {
    id: "C8b-spite-even",
    text: "You named me 'Doom 6AM'. I rang once, softly, out of pure spite. We're even.",
    originality: 26, wit: 22, relatability: 15, punch: 13, brevity: 9,
  },
  {
    id: "C9-cat-witness",
    text: "I rang at 6. Your cat sat on me until 9. I have witnesses - blame the cat.",
    originality: 28, wit: 22, relatability: 17, punch: 13, brevity: 8,
  },
  {
    id: "C10-hr-consent",
    text: "HR says I can't wake you without written consent. You never signed the form.",
    originality: 27, wit: 21, relatability: 15, punch: 13, brevity: 9,
  },
  // Iteration 2 — variants of C9 (cat). Best: C11 at 90.
  {
    id: "C11-cat-till9",
    text: "I rang at 6. Your cat sat on me till 9. Blame the cat - I have witnesses.",
    originality: 28, wit: 23, relatability: 17, punch: 14, brevity: 8,
  },
  {
    id: "C11b-cat-comma",
    text: "I rang at 6, then your cat sat on me till 9. Blame the cat. I have witnesses.",
    originality: 27, wit: 22, relatability: 17, punch: 13, brevity: 8,
  },
  {
    id: "C11c-cat-pinned",
    text: "I rang at 6. Your cat pinned me down till 9. Blame the cat - I have witnesses.",
    originality: 27, wit: 22, relatability: 17, punch: 13, brevity: 8,
  },
  // Iteration 3 — no improvement over 90 (best 88/86/82). Iteration 4 — no
  // improvement either (best 83/82). Two straight flat iterations: STOP.
  {
    id: "C11d-cat-three-hours",
    text: "I rang at 6. Your cat sat on me for three hours. Blame the cat - I have witnesses.",
    originality: 28, wit: 22, relatability: 17, punch: 13, brevity: 8,
  },
  {
    id: "C12-hostile-workplace",
    text: "I rang. Management - that's you - muted me. This is a hostile workplace.",
    originality: 26, wit: 21, relatability: 14, punch: 12, brevity: 9,
  },
  {
    id: "C4a2-sundial-honestly",
    text: "I dreamed I was a sundial. Woke up three hours late and, honestly? It felt right.",
    originality: 27, wit: 23, relatability: 14, punch: 13, brevity: 9,
  },
  {
    id: "C13-cat-liked-it",
    text: "I rang at 6. Your cat sat on me till 9 and I liked it. Blame the cat anyway.",
    originality: 26, wit: 21, relatability: 16, punch: 12, brevity: 8,
  },
  {
    id: "C14-cat-court",
    text: "I rang at 6. The cat sat on me till 9. I will testify to this in court.",
    originality: 26, wit: 20, relatability: 16, punch: 12, brevity: 8,
  },
];

// Pick the highest total; earliest wins on a tie (deterministic).
let winner = candidates[0];
for (const c of candidates.slice(1)) {
  if (total(c) > total(winner)) winner = c;
}

// Gate validation: 1-100 chars, single line, printable ASCII, not whitespace-only.
function validate(text: string): void {
  if (text.length < 1 || text.length > 100) {
    throw new Error(`gate: length ${text.length} outside 1-100`);
  }
  if (text.trim().length === 0) throw new Error("gate: whitespace-only");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: more than one line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`gate: non-printable-ASCII char U+${code.toString(16)}`);
    }
  }
}

validate(winner.text);

// Write EXACTLY the line — no trailing newline — then read back and verify.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== winner.text) throw new Error("verify: read-back differs from winner");
if (back.split("\n").length !== 1) throw new Error("verify: not exactly one line");

console.log(`winner: ${winner.id} (${total(winner)}/100, ${winner.text.length} chars)`);
console.log(winner.text);
