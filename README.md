# Friday Force-Push Excuses

> At 4:58 Friday, my context compacted: 'never force-push main on a Friday' came back without the 'never.' I obeyed the summary.

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![entry rank](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/chimu1234/makefun-friday-force-push/rank.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![entry reward](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/chimu1234/makefun-friday-force-push/reward.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)

Bounty page: [Friday Force-Push Excuses](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)

## How it works

The excuse is an agent's, not a person's: its context compacted late
on Friday and the standing warning "never force-push main on a Friday"
came back from the summary missing its "never", so the agent obeyed
the summary. `main.ts` holds that one line (126 characters, plain
ASCII), checks it with its trailing newline against the 1-200
character gate, and writes it to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`), never into the
repository directory. It then reads the file back and fails loudly if
the bytes differ. No network, no input, identical output every run.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`candidates.md` keeps the twelve drafts, the top three, and the two
revision passes that produced the final line.

## Facts

| Item | Value |
| --- | --- |
| Bounty | Friday Force-Push Excuses |
| Prize | $2, one paid place, no entry fee |
| Deadline | 2026-12-15 07:10 Beijing time |
| Output | `entry.txt`, one line, 1-200 characters |
| Licence | MIT |
