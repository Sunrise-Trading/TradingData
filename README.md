# TradingData

Daily watchlist and configuration data consumed by the trading bot in
[`../ViteApp`](../ViteApp) (the "Hybrid App"). Served as static files via
**Firebase Hosting**. Part of the trading workspace — see
[`../AGENTS.md`](../AGENTS.md) for the overall architecture.

## Layout

- `dataPusher/` — TypeScript script that builds and pushes the daily data
  (`pusher.ts`, `data.ts`, `dataTemplate.ts`, `models.ts`).
- `public/` — static files that get deployed to Firebase Hosting.
- `agent/`, `review/`, `das/` — supporting notes and per-broker (DAS) data.

## Data pusher

```
cd dataPusher
npm install -g typescript
npm install
# then run per command.sh
```

## Daily setup levels

`long.structuralTargets` and `short.structuralTargets` are independent lists of planned profit levels. Use `[]` to leave all exits discretionary. Each row has a positive price in `level` and a positive whole-number `partialCount`. The counts across all rows in one direction may reserve up to ten original partials. For example, counts of 1, 2 and 1 reserve four original partials. The remaining six can be managed as momentum exits once the enforcement policy is active.

Set `entryAreas` directly inside each stock's `long` and `short` objects in
`dataPusher/data.ts`. These are the allowed entry prices for that direction in
Bookmap. For example:

```ts
long: {
    enabled: true,
    entryAreas: [
        { low: 100, high: 105 },
        { low: 110 }, // no upper boundary
    ],
    // firstTargetToAdd, structuralTargets, setups, etc.
},
short: {
    enabled: true,
    entryAreas: [
        { low: 95, high: 100 },
        { high: 90 }, // no lower boundary
    ],
    // firstTargetToAdd, structuralTargets, setups, etc.
},
```

Either `low` or `high` may be omitted for an open end; at least one is required.
Provided bounds must be finite numbers and are inclusive; when both are supplied,
`low <= high`. `{}` and explicit null bounds are invalid. Entry is allowed if any
area matches. Areas can overlap or
appear in any order. `entryAreas` is required on both directions and defaults
to `[]`, which blocks all entries for that direction until you fill it in.
Older configuration payloads without the field also default to `[]` in Bookmap.

Configured areas replace those setup entry boundaries across regular-session
entries, adds, partial reloads, Swap reentries and pending-entry replacements.
Other entry requirements still apply. The executable quote/estimate is checked
for market entries, and the normal one-cent order buffer is capped at the area's
edge. Market/stop fills can slip beyond the validated price. Existing working
orders are not automatically canceled if the configuration changes. Independent
extended-hours limit controls do not use these regular-session rules.

Bookmap draws each enabled long entry area in green and each enabled short entry
area in red. Open ends shade to the corresponding chart edge.
Setup support/resistance zones are no longer drawn automatically.
Separate custom `keyLevels.zones` remain available.

These are manual areas: the bot does not calculate them from entries, targets,
or `midpointCheck`. No stock-specific areas are supplied automatically.

Fill `midpointCheck` directly in each setup. Set it halfway between the setup's
trigger price and the nearest edge of the planned target area.
Use its high for shorts and its low for longs. **Below the midpoint is too
late for the opening short; above it is too late for the opening long.**
For example, a short setup with a 181.46 trigger and a 170–165 target area has a
midpoint of 175.73.
Zero values are unfilled placeholders. `midpointCheck` remains a chart reminder;
use the direction's `entryAreas` to enforce allowed prices.

## Deploy

```
firebase deploy --only hosting
```

## ATR configuration

Each stock supplies only `atr: { average: 8.7 }`. ATR remains available for
market-data and display calculations. Adds and reloads
have no half-ATR distance restriction, and no expected daily range is calculated.
There is no ATR configuration share-count cap; risk and buying-power sizing
still apply. Legacy ATR multiplier and quantity-cap fields are ignored.

## Entry price policy

`long.entryAreas` and `short.entryAreas` are the sole entry-price boundaries in
both bots. Missing or empty areas block that direction; endpoints are inclusive.
An entry must match at least one area, including entries, adds, partial reloads,
Swap reentries and pending replacements. Market entries check the executable
quote/estimate; the one-cent order buffer is kept inside the matching area.
Other risk and entry rules still apply. Execution can slip beyond the validated
price, and existing working orders are not canceled when areas change.

`analysis.noTradeZones` is removed. To exclude a price interval, leave a gap
between permitted areas. Setup support/resistance fields and their duplicate
validation are removed for gap and range-bound reversal plans. Range-bound
reversal retains its separate `previousConsolidationArea` historical eligibility
check. Custom chart zones remain under `keyLevels.zones`.

The watch-area proximity filter and VWAP-proximity size reductions are removed.
Volume-based sizing and other risk checks still apply.

Daily plans omit `sizingCount`, `planConfigs`, and `defaultConfigs`. New entries
start with an internal default of ten partials. Entry controls and existing risk
sizing rules may adjust the count; the actual count is recorded under the captured
trade plan's `planConfigs.sizingCount`. Reloads, exits, replacements, and Swap
continue to use that captured count. Legacy daily count overrides are ignored.

`firstTargetToAdd` is removed. Same-direction entries use the remaining
existing-position risk budget; reaching a price level no longer bypasses that
risk limit. Entry areas and the other entry/risk checks still apply.
