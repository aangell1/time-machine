# TimeMachine

[Launch TimeMachine ↗](https://aangell1.github.io/angell-labs/#time-machine)

Start with $10,000. Pick your allocation and step through real market history one year at a time.

Open index.html in a recent browser. No install, server or network access is required.

## How it works

Uses 1970–2024 nominal annual S&P 500 total returns, 10-year Treasury returns, three-month bill returns and gold returns from the linked table. Balances compound at user-selected beginning-of-year weights. No transaction costs or taxes. Historical game only.

[Aswath Damodaran · NYU Stern](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html)

## Reproduce a market shock

Start in 2008 and advance one year. The S&P 500 benchmark ends at $6,345. Change the weights before advancing again. The historical rows already played keep their original values. Allocations above 100% disable advancement.

## Separate a strategy from a lucky entry year

Open **Reveal historical ten-year outcomes**. The app replays the current weights in 46 overlapping ten-year periods, rebalancing annually. The median averages the two central ending balances. Windows share observations, so the count cannot be treated as 46 independent trials. This panel reveals future history. Keep it closed for a blind run.

The strategy balance compounds the dot product of annual returns and starting weights. Unallocated money earns the bill rate. The worst drawdown compares each year-end balance with the highest balance observed so far. Intrayear losses are invisible. This is a historical exercise and cannot establish future performance.

## Development

The standalone page includes its styles, data and JavaScript. Look between the ENGINE START and ENGINE END comments in [index.html](index.html) for the calculation exercised by [the tests](engine.test.cjs). Run the following from the repository root with Node.js 22 or later.

```sh
node --test engine.test.cjs
```

GitHub Actions runs these tests on pushes and pull requests. The [portfolio browser suite](https://github.com/aangell1/angell-labs/blob/main/smoke.cjs) exercises the embedded version. The portfolio uses a published snapshot, so changing this repository alone does not update the live demo.
