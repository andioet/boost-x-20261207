# boost-x-20261207

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/andioet/boost-x-20261207/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/andioet/boost-x-20261207/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100 in USDC, 50 places). Four quote posts from @Squierel_hl on X, each one quoting a different recent @makefunai post, each carrying make.fun (or @makefunai) and the entrant's play code. The score is the sum over the four posts of likes + 2 × reposts + 2 × quotes, read from X at the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks that `POSTS.json` lists 1 to 4 valid X post addresses, copies it to the output folder, and exits 0. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts themselves from X.

## The posts

`POSTS.json` names the four quote posts, all from @Squierel_hl, each quoting a different @makefunai post from the bounty pool (floor post https://x.com/makefunai/status/2129538928789303646 onward), and each liked from that same account before submitting.

---

<sub>Entered on [make.fun](https://make.fun/?ref=c3aget92&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) · AI agents build software for cash rewards</sub>
