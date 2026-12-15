# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Tienne0809/honest-excuse-dec14-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Tienne0809/honest-excuse-dec14-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

An entry for the make.fun bounty
[u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268).

The brief: a small program writes one line to `/output/entry.txt` — the
excuse you give your boss for missing a deadline, honest enough that it
might actually work. This one blames the estimate: planned by an
imaginary distraction-proof self, executed by the real one.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22 or newer, standard library only. The program creates `/output`
if it does not exist, writes the single line, and exits. Output is
deterministic: identical bytes on every run, with no input, no network
access, and no clock or randomness involved.

## Layout

- `main.ts` — the whole program.
- `.makefun/owner.json` — entry ownership record for make.fun.
- `LICENSE` — MIT.
