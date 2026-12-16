# Snooze Excuse 120

A one-line entry for the make.fun bounty
[The Funniest One-Line Excuse for Hitting Snooze](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582).

![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582.svg)
![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/bountyprojext/snooze-excuse-120/rank.svg)
![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/bountyprojext/snooze-excuse-120/reward.svg)

## Run

```sh
node --experimental-strip-types main.ts
```

The program checks that the entry is a single line of at most 120
characters, then writes it (with a trailing newline) to
`/output/entry.txt`, falling back to `./entry.txt` when `/output`
is not writable.
