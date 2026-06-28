# cricket-identity

Shared player-name **normalization** and **fuzzy matching** for my cricket projects — the single source of truth for resolving the same player across feeds that spell their name differently (`"S Mandhana"` ↔ `"Smriti Mandhana"`, `"Wyatt"` ↔ `"Wyatt-Hodge"`, `"Chamari"` ↔ `"Chamari Athapaththu"`).

> **Why this exists:** this matcher was previously hand-copied into [wwc-draft](https://github.com/nishantsingodia/wwc-draft) and [cricket-auction-helper](https://github.com/nishantsingodia/cricket-auction-helper) with a "copy verbatim when you change one" rule. The two drifted, which produced real cross-feed mismatches. It now lives here once; both apps consume it.

## Install

```bash
npm install github:nishantsingodia/cricket-identity
```

Ships compiled ESM + type declarations in `dist/` (committed), so it works with no build step on the consumer side — including on Vercel.

## API

```ts
import { normName, fuzzyMatchName } from "cricket-identity";

normName("Élise Perry");                 // "elise perry"  (diacritics, case, punctuation, hyphens stripped)

fuzzyMatchName("S Mandhana", roster);    // returns the matching candidate string, or null
```

### `fuzzyMatchName(name, candidates)` strategies, in descending confidence

1. **Exact** normalized match
2. **Surname + first initial** — `"A Canning"` ↔ `"Ava Canning"`
3. **Surname prefix + initial** — `"Sciver"` ↔ `"Sciver-Brunt"` (min length 4 guards false positives)
4. **Full-name prefix** either direction — `"Renuka Singh"` ↔ `"Renuka Singh Thakur"`, mononyms
5. **Surname unique** in the candidate set — `"WK Dilhari"` ↔ `"Kaveesha Dilhari"`

Returns `null` (not a guess) when **multiple** candidates match a strategy — ambiguity is surfaced, never silently resolved. That `null`-on-ambiguity contract is the whole point: a wrong guess corrupts live data, a `null` gets flagged.

## Develop

```bash
npm install
npm run build     # tsc → dist/  (commit dist so consumers need no build)
npm test          # node --test against the strategy fixtures
```

The companion points feed ([wwc-points-bot](https://github.com/nishantsingodia/wwc-points-bot)) does its matching in Python and is **not** a consumer of this package — keep the two implementations aligned via the shared fixtures in `src/index.test.ts`.

---

Built by [Nishant Singodia](https://github.com/nishantsingodia) · MIT
