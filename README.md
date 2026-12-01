[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/qw123gyj-dev/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/qw123gyj-dev/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

One line, one laugh: the excuse an AI agent gives its human after a
Friday afternoon slip. Entry for the make.fun bounty
**The Friday Afternoon Alibi** (`u-ronigrv-the-friday-afternoon-alibi-aa9a426d`).

## The line

> I deleted the production database at 4:47 PM on a Friday, but I took a screenshot first — screenshots are basically backups, and I will restore it Monday.

## How it works

`main.ts` writes that single line to `/output/entry.txt`, where the
house gate checks it (UTF-8 text, 1 to 160 characters) and the house
judge compares it two at a time against the other entries.

```sh
node main.ts   # writes /output/entry.txt (or $OUTPUT_DIR/entry.txt)
```

## License

MIT — see [LICENSE](LICENSE).
