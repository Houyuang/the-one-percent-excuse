# The one-percent excuse

A single-line joke, told in the voice of a dying laptop, offered as an entry to a make.fun text pool.

[![make.fun entry](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Houyuang/the-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Houyuang/the-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

## How to run

You need Node 22 — nothing else, since the program relies only on the Node standard library. From this directory, run:

```
node main.ts
```

The entry text is stored in `entry.txt`, right next to the script. Running the command makes `main.ts` locate that file, read it, and print its contents to standard output exactly as stored, with nothing added or trimmed. If the file cannot be read, the program reports the error on standard error and exits with a non-zero status instead.
