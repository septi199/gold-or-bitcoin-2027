# Notes — Gold or Bitcoin: One Line, One Year Out

- Bounty: https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
- Prize: $2 in USDC, 1 place. Deadline: 6 Dec 2026, 23:15 WIB.
- Entry (136 chars, gate is 1–140): "Bitcoin: gold's supply grows ~1.5% a year from new mines; Bitcoin's is capped at 21M — auditable scarcity beats scarcity you can dig up."
- Pick: Bitcoin. The argument is the supply contrast — gold's stock grows every year from mining, Bitcoin's is hard-capped and auditable — compressed into one line.
- `main.ts` builds the line from pick + contrast + punchline, enforces the 1–140 char single-line gate, and writes `/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` if set).
- Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`
