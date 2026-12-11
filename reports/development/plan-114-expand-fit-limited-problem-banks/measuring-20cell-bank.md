# Plan 114 Stage 1 Deliverable: Curated 20-Cell Measuring Bank (`division-measure-v4`)

- **Decision Anchor:** `DECISION-054` (expand measuring to a curated 20-cell-max bank) · **Queue Item:** `ORQ-09`
- **Status:** Report-local curation and arithmetic validation complete (`src/` untouched pending `ORQ-09` owner approval in Stage 2).
- **Validator & Output:**
  - [measuring-20cell-validate.mjs](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/measuring-20cell-validate.mjs)
  - [measuring-20cell-output.json](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/measuring-20cell-output.json)

## 1. Summary Metrics (Verified via Validator)

| Metric | Value | Notes |
|---|---|---|
| Total arithmetically valid form pairs | 46 | Across candidate numerator/divisor/total forms up to 20 cells |
| Distinct reduced pairs curated | 31 | Deduplicated to unique reduced `(total, divisorFraction)` problems |
| Preserved from v3/v4 (`v34-accepted`) | 9 | Items `01`–`09` preserve existing measuring IDs/forms |
| Narrow tier (`<= 12` cells, `within12CellsCount`) | 19 | Includes the 9 `v34-accepted` items + 10 `narrow-14` items |
| Wide tier (`13..20` cells, `wide13To20CellsCount`) | 12 | All 12 `wide-20` items fit within `total * divisor <= 20` cells |
| Unit-fraction divisors | 18 | Numerator = 1 |
| Non-unit-fraction divisors | 13 | Numerator > 1 (includes 2 unreduced equivalent forms: `2/6`, `2/8`, `2/4` variants) |
| Items with meter crossings (`crossings > 0`) | 8 | Whole boundaries crossed by at least one measured group |

## 2. Curated 31-Item Bank Table

| # | `itemId` | Total (m) | Divisor | Cells (`total × den`) | Group Count | Meter Crossings | Unit? | Reduced Key | Exact Key | Tier |
|---:|---|---:|---:|---:|---:|---:|---|---|---|---|
| 1 | `division-measure-v4-01` | 3 | `1/4` | 12 | 12 | 0 | Yes | `3 / (1/4)` | `3 / (1/4)` | `v34-accepted` |
| 2 | `division-measure-v4-02` | 1 | `1/2` | 2 | 2 | 0 | Yes | `1 / (1/2)` | `1 / (1/2)` | `v34-accepted` |
| 3 | `division-measure-v4-03` | 2 | `1/3` | 6 | 6 | 0 | Yes | `2 / (1/3)` | `2 / (1/3)` | `v34-accepted` |
| 4 | `division-measure-v4-04` | 2 | `2/3` | 6 | 3 | 1 | No | `2 / (2/3)` | `2 / (2/3)` | `v34-accepted` |
| 5 | `division-measure-v4-05` | 2 | `1/4` | 8 | 8 | 0 | Yes | `2 / (1/4)` | `2 / (1/4)` | `v34-accepted` |
| 6 | `division-measure-v4-06` | 2 | `2/5` | 10 | 5 | 1 | No | `2 / (2/5)` | `2 / (2/5)` | `v34-accepted` |
| 7 | `division-measure-v4-07` | 3 | `1/2` | 6 | 6 | 0 | Yes | `3 / (1/2)` | `3 / (1/2)` | `v34-accepted` |
| 8 | `division-measure-v4-08` | 3 | `3/4` | 12 | 4 | 2 | No | `3 / (3/4)` | `3 / (3/4)` | `v34-accepted` |
| 9 | `division-measure-v4-09` | 1 | `1/5` | 5 | 5 | 0 | Yes | `1 / (1/5)` | `1 / (1/5)` | `v34-accepted` |
| 10 | `division-measure-v4-10` | 1 | `2/6` | 6 | 3 | 0 | No | `1 / (1/3)` | `1 / (2/6)` | `narrow-14` |
| 11 | `division-measure-v4-11` | 1 | `1/6` | 6 | 6 | 0 | Yes | `1 / (1/6)` | `1 / (1/6)` | `narrow-14` |
| 12 | `division-measure-v4-12` | 1 | `2/8` | 8 | 4 | 0 | No | `1 / (1/4)` | `1 / (2/8)` | `narrow-14` |
| 13 | `division-measure-v4-13` | 1 | `1/7` | 7 | 7 | 0 | Yes | `1 / (1/7)` | `1 / (1/7)` | `narrow-14` |
| 14 | `division-measure-v4-14` | 2 | `2/4` | 8 | 4 | 0 | No | `2 / (1/2)` | `2 / (2/4)` | `narrow-14` |
| 15 | `division-measure-v4-15` | 1 | `1/8` | 8 | 8 | 0 | Yes | `1 / (1/8)` | `1 / (1/8)` | `narrow-14` |
| 16 | `division-measure-v4-16` | 2 | `2/7` | 14 | 7 | 1 | No | `2 / (2/7)` | `2 / (2/7)` | `wide-20` |
| 17 | `division-measure-v4-17` | 2 | `1/5` | 10 | 10 | 0 | Yes | `2 / (1/5)` | `2 / (1/5)` | `narrow-14` |
| 18 | `division-measure-v4-18` | 3 | `3/5` | 15 | 5 | 2 | No | `3 / (3/5)` | `3 / (3/5)` | `wide-20` |
| 19 | `division-measure-v4-19` | 2 | `1/6` | 12 | 12 | 0 | Yes | `2 / (1/6)` | `2 / (1/6)` | `narrow-14` |
| 20 | `division-measure-v4-20` | 3 | `2/6` | 18 | 9 | 0 | No | `3 / (1/3)` | `3 / (2/6)` | `wide-20` |
| 21 | `division-measure-v4-21` | 2 | `1/7` | 14 | 14 | 0 | Yes | `2 / (1/7)` | `2 / (1/7)` | `wide-20` |
| 22 | `division-measure-v4-22` | 4 | `2/3` | 12 | 6 | 2 | No | `4 / (2/3)` | `4 / (2/3)` | `narrow-14` |
| 23 | `division-measure-v4-23` | 2 | `1/8` | 16 | 16 | 0 | Yes | `2 / (1/8)` | `2 / (1/8)` | `wide-20` |
| 24 | `division-measure-v4-24` | 4 | `2/4` | 16 | 8 | 0 | No | `4 / (1/2)` | `4 / (2/4)` | `wide-20` |
| 25 | `division-measure-v4-25` | 3 | `1/5` | 15 | 15 | 0 | Yes | `3 / (1/5)` | `3 / (1/5)` | `wide-20` |
| 26 | `division-measure-v4-26` | 4 | `2/5` | 20 | 10 | 2 | No | `4 / (2/5)` | `4 / (2/5)` | `wide-20` |
| 27 | `division-measure-v4-27` | 3 | `1/6` | 18 | 18 | 0 | Yes | `3 / (1/6)` | `3 / (1/6)` | `wide-20` |
| 28 | `division-measure-v4-28` | 4 | `4/5` | 20 | 5 | 3 | No | `4 / (4/5)` | `4 / (4/5)` | `wide-20` |
| 29 | `division-measure-v4-29` | 4 | `1/3` | 12 | 12 | 0 | Yes | `4 / (1/3)` | `4 / (1/3)` | `narrow-14` |
| 30 | `division-measure-v4-30` | 4 | `1/4` | 16 | 16 | 0 | Yes | `4 / (1/4)` | `4 / (1/4)` | `wide-20` |
| 31 | `division-measure-v4-31` | 4 | `1/5` | 20 | 20 | 0 | Yes | `4 / (1/5)` | `4 / (1/5)` | `wide-20` |

## 3. Owner Gate (`ORQ-09`)

1. Confirm admission of this 31-item 20-cell bank (`division-measure-v4`) and whether **Equal sharing** (`sharing-contexts-proposal.md`) + **Measuring fractions** (`division-measure-v4`) share ordinary chooser admission in Stage 2 (plus whether 20-cell narrow-viewport width requires stacked/multi-row meter strips vs scrollable single row at `360px / 200%`).
