# Plan 114 Stage 1 Deliverable: Line & Whole Fit Probes + Plan 106 House Shell Scope

- **Queue Item:** `ORQ-11` (aligned with `DECISION-055` 3-tier representation policy)
- **Status:** Consolidated empirical probe synthesis (`src/` untouched pending `ORQ-11` owner bounds decisions for Stage 2).
- **Primary Evidence Sources:**
  - [probe-checkpoint.md](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/probe-checkpoint.md)
  - [owner-fit-options.md](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/owner-fit-options.md)
  - [sharing-line-followup.md](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/sharing-line-followup.md)
  - [phase-3-follow-up-obligations.md](file:///C:/AI/FractionFlow/docs/development/phase-3-follow-up-obligations.md#L190-L222)

## 1. Consolidated Fit-Probe Summary (`360px` Width / `200%` Text)

| Family | Current Bank | Theoretical / Probed Capacity | Measured Narrow Layout (`360px / 200%`) & Bottleneck | `DECISION-055` Tier Fit Assessment |
|---|---|---|---|---|
| **One-whole placement** (`fraction-on-number-line`) | 8 IDs / 7 distinct | 11 proper / 13 including endpoints (`0/b`, `b/b`) | Fits cleanest of all 5 line families (`0–1` span only) | **Tier 1 (Exact Fit):** Ready to expand within `0–1` with acceptable denominators without layout redesign. |
| **Two-whole placement** | 8 IDs / 6 distinct | 17 eighth positions on `0–2` | `7.4375px` tick steps on `0–2` at `360px / 200%` | **Tier 1 vs Tier 2 boundary:** Halves/thirds/fourths (plus optional fifths/sixths) sit comfortably in Tier 1; dense eighths on `0–2` drop to `7.4375px` steps, hitting tap/visual density limits unless zoomable or capped at fourths/sixths. |
| **Whole plus remainder** | 6 IDs / 5 distinct | 9 amounts in `0–2` using halves & fourths | Bounded by `0–2` fourths in current single-whole-span bar/line frame | **Tier 1:** Can expand cleanly within halves/fourths (or thirds) up to `0–2` / `0–3` without micro-ticks, OR add Tier 2 collapsed whole-number blocks for larger mixed wholes later. |
| **Mixed-to-improper recognition** | 4 IDs / 3 distinct | 7 staged amounts in `0–2` | `10.4375px` tick spacing obscured by point marker | **Tier 1 / Tier 2 boundary:** Limited to coarse denominators (halves/thirds/fourths) under fixed `0–2` marker rendering; needs explicit cap or smaller/cleaner marker + coarse ticks if expanded. |
| **Plan 106 line-to-notation** | 6 IDs / 5 distinct | 16 above-one theoretical values on `0–2` / `0–3` | `0–2` eighth/tenth = `13.29px` / `10.63px`; `0–3` eighth/tenth = `8.86px` / `7.09px` against `9.60px` marker (small-marker `r=4` probe = `5.49px`, rated tiny) | **Tier 1 (scoped) + House Shell Migration:** `0–2` eighths/tenths clear the `9.60px` marker width (`13.29px` / `10.63px`), whereas `0–3` eighths/tenths (`8.86px` / `7.09px`) collide with the `9.60px` marker and `r=4` (`5.49px`) becomes too small. |

## 2. Plan 106 Ordinary House-Shell Integration Checklist

Per [phase-3-follow-up-obligations.md](file:///C:/AI/FractionFlow/docs/development/phase-3-follow-up-obligations.md#L190-L222), bringing **Plan 106 line-to-notation** into ordinary release polish requires:

1. **Mount inside the house app shell** with normal `Check`, inline feedback/recovery, top/bottom progression navigation, and `Help` toggle (replacing isolated prototype-style controls).
2. **Preserve historical `v28` replay** schema compatibility for existing items and envelopes.
3. **Recheck eighth-scale readability** at narrow viewport (`360px`) and enlarged text (`200%`), enforcing the chosen range/denominator bounds (`0–2` eighths at `13.29px` step vs capping `0–3` to coarser denominators).

## 3. Owner Decisions Requested for `ORQ-11` (Stage 2 Bounds)

Please confirm one bound per family (each option keeps Release 1 calm and accessible on phone-width screens):

1. **One-whole placement (`0–1`):** Expand within `0–1` to **11–13 distinct items** (Recommendation: expand with unique reduced targets; include `0/b` or `b/b` endpoints if pedagogically desired).
2. **Two-whole placement (`0–2`):** Choose between **(A) Tier 1 cap at fourths/sixths on `0–2`** (keeps tick steps well above `7.4375px` without horizontal scroll) vs **(B) Keep eighths on `0–2`** with larger target container or step-ladder zoom.
3. **Whole plus remainder:** Expand to **all ~9+ distinct amounts in `0–2` (halves/thirds/fourths)** under Tier 1 exact bars/lines.
4. **Mixed-to-improper recognition:** Cap at **halves/thirds/fourths on `0–2`** (avoiding `10.4375px` marker occlusion) or accept marker refinement for fifths/sixths.
5. **Plan 106 line-to-notation:** Approve **house-shell integration (normal Check, Help, feedback, navigation, `v28` replay)** + cap dense eighths/tenths to **`0–2` only (`13.29px` / `10.63px`)** while restricting `0–3` items to halves/thirds/fourths/fifths?
