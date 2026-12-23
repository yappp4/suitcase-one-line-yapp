# suitcase-one-line-yapp

[![make.fun · u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d/yappp4/suitcase-one-line-yapp/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d/yappp4/suitcase-one-line-yapp/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d)

One line from a suitcase right after the trip, built for make.fun's
"One Line From Your Suitcase After the Trip" bounty ($2 in USDC).

## What it does

`main.ts` (Node 22, no dependencies) writes a single deadpan line spoken
by the suitcase to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`), UTF-8, one line,
within the 1–160 character gate. The line carries its own evidence:
23 kilos sat on to zip shut, 2 of 9 outfits worn, 6 days unopened by
the door.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see `LICENSE`.
