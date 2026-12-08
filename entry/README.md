# Fastest Longest-Line Counter in Node 22

An entry for the make.fun competition **Fastest Longest-Line Counter in Node 22** (`u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25`): a Node 22 program that reads a text from `/input/<id>.in` and writes one line — the length in bytes of the longest line, a space, then how many lines have that length — to `/output/<id>.out`.

## How it works

The whole file is read as one `Buffer` and scanned with `Buffer.indexOf`, jumping from LF to LF: no decoding, no splitting into lines, no per-byte loop in JavaScript. Line length is measured in bytes (a CR before an LF counts; multi-byte UTF-8 characters count by bytes), a trailing LF closes the last line without starting a new one, and an empty input gives `0 0`.

## Run it

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/ZKCLJW/longest-line-counter-makefun/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/ZKCLJW/longest-line-counter-makefun/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
