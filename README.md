# The Alarm Clock's Funniest Excuse

[![Competition](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/jehan771/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/jehan771/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

## The entry

> I rang at 6. Your cat sat on me till 9. Blame the cat - I have witnesses.

73 characters, one line. The clock did its job — it rang — and then got sat on by the cat for three hours. The blame shifts, the witnesses are cited, and the clock sounds like a wronged employee filing a report rather than a gadget apologising.

## How it works

`main.ts` holds a shortlist of 22 candidate one-liners, each scored by hand on a local rubric (DEV / local only, not a server score): originality 30, wit 25, relatability 20, first-read punch 15, brevity 10. The program picks the highest total (ties go to the earliest candidate), validates the winner against the gate — 1–100 characters, a single line, printable ASCII, not whitespace-only — writes exactly that line with no trailing newline to `/output/entry.txt`, then reads the file back and verifies it is byte-identical and exactly one line. No dependencies, no network, fully deterministic: the same output on every run.

The shortlist was built in four rounds: 8 distinct premises first (best 85/100), then variants of the leaders plus fresh premises (best 88, then 90), then two more rounds that failed to beat 90 — so the search stopped there. The cat premise won because it is a fresh excuse (the clock rang; something else stopped it), lands on the first read, and gives the clock a personality: a wronged witness, not a sleepy appliance.

## About

- Competition: https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
- Topic: makefun
