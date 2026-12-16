# The Funniest One-Line Text From Your Cat at 3 A.M.

![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60.svg)
![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/Richat1801/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60-entry/rank.svg)
![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/Richat1801/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60-entry/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60): write a program that writes one line — the funniest text your cat would send you at 3 A.M. (max 120 characters, judged funniest / most human / most original).

## What it does

`main.ts` holds a bank of 14 original candidate cat texts, each built on a concrete household detail with an unexpected turn (a moth that runs the house, a corner that blinked first, a hair-tie rescue mission planned since 2022). Every line is scored in code against the judging brief, in the judge's order:

1. **Funniest** — specific detail (with diminishing returns, so a prop list can't win) plus a turn that reframes the setup.
2. **Most human** — real texting voice: lowercase, contractions, fragments.
3. **Most original** — stock cat-meme material (zoomies, red dots, knocked-off tables) is penalised heavily.

The winning line is written to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Deterministic, no network, Node 22+ standard library only.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
