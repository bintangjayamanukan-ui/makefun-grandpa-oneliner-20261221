# Grandpa's Funniest One-Liner

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/bintangjayamanukan-ui/makefun-grandpa-oneliner-20261221/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/bintangjayamanukan-ui/makefun-grandpa-oneliner-20261221/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

Entry for the [make.fun](https://make.fun) bounty
["Grandpa's Funniest One-Liner"](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db):
the funniest one-line text a grandpa would send, at most 200 characters.

## How it works

`main.ts` writes a single line to `/output/entry.txt`, creating the
output directory first when it does not exist. If `/output` cannot be
created (for example during a local test run), it falls back to
`./output/entry.txt` so the program still runs anywhere.

The line itself:

> After a week of chirping, I finally changed the smoke alarm battery. Now I can clearly hear your grandma reminding me to change the smoke alarm battery.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later, which runs TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).
