# FractionFlow Owner Review Queue

Updated 2026-12-11. Maintained by the orchestrator. Earlier wave history lives in [plans-93-99-owner-review-queue.md](plans-93-99-owner-review-queue.md) and [plans-112-114-integration-gates.md](plans-112-114-integration-gates.md).

## Review & Sidecar Protocol

1. **Disjoint file ownership:**
   - **Orchestrator** owns `reports/orchestration/owner-review-queue.md` (adds, updates, and clears items).
   - **Owner Review thread** owns [owner-review-sidecar.md](owner-review-sidecar.md) (records the owner's decisions as each item is processed). The Owner Review thread must never edit `owner-review-queue.md`, packet frontmatter, or application source, and must never push.
2. **Preview discipline:**
   - Walk **one open item at a time** in queue order, unless the owner explicitly steers elsewhere.
   - Before presenting any live preview URL, verify that the local port responds and serves the expected commit pin. If a port is down, recreate the pinned preview from its exact Git commit in an isolated worktree or `git archive` and run Vite on an available local port. Never present an unpinned working tree as a pinned review.
   - Keep the learner's browser-local history intact; use a fresh disposable profile for any storage or replay check.
3. **Gate separation:**
   - **Rendered acceptance**, **policy/bounds approval**, **named ordinary admission**, and **production deployment** are separate decisions. Never treat one as authorizing another.

## Active Queue

Checkpoint 2 items from Stage 2 execution are ready for owner review (walk one item at a time into [owner-review-sidecar.md](owner-review-sidecar.md)):

### `ORQ-12` — Plan 113 Combined Subtraction (`ORQ-02` `"That's right."` Fix) & Combined Addition Ordinary Chooser Placement (Pin: `3f79790d`)

- **What changed:** Admitted both 12-problem combined arithmetic choices (**Add fractions with same and different denominators** and **Subtract fractions with same and different denominators**) into ordinary `'Add and subtract'` chooser entries, with full house-style migration enabled so exact takeaway subtraction leads with `"That's right."` (`ORQ-02` fix) while keeping equivalent subtraction amounts informative.
- **How to review:** Build or preview from commit `3f79790d` in an ordinary URL (no `?review-*` flags) using a fresh disposable profile. Open **Subtract fractions with same and different denominators**, verify `"Take away"`, `"Need help?"` before `"Check"`, and confirm `5/8 - 2/8 = 3/8` displays `"That's right."`. Spot-check **Add fractions with same and different denominators** chooser placement and progression.
- **Decision requested:** Accept the `ORQ-02` combined subtraction confirmation fix and ordinary admission of both combined arithmetic choices.

### `ORQ-13` — Complete House-Style Migration (`FF_HOUSE_STYLE_STRICT=1` Green), Plan 111 `1.44×` Separators & Enlarged-Text Equation Wrapping (Pin: `3f79790d`)

- **What changed:** Enabled accepted house-style layout, button hierarchy (`Need help?` / `Close help` before primary `Check` and primary blue `Next problem`), `"That's right."` confirmations, Plan 111's `1.44×` fraction-entry separator widths (`p100-structured`, `p101-fraction-entry`, `p106-fraction`, `p107-answer-stack`, `p108-fraction`), and ordinary `@media (max-width: 480px)` `.symbolic-expression` wrapping across all activities (clearing [phase-3-follow-up-obligations.md](../../docs/development/phase-3-follow-up-obligations.md#L193-L219)). Strict `FF_HOUSE_STYLE_STRICT=1` passes with zero migration debt (`equal-sharing` included via `?review-plan108=1&mode=share` ahead of Stage 3 admission).
- **How to review:** At desktop and narrow `360px` / `200%` text, verify **Multiply a fraction by a whole number**, **Write a decimal as a fraction**, **Find the missing fraction**, and accepted arithmetic equations wrap cleanly with zero horizontal overflow and consistent `Need help?` -> `Check` -> primary `Next problem` order (and inspect `?review-plan108=1&mode=share` in dev if desired).
- **Decision requested:** Accept the complete house-style migration and Plan 111 `1.44×` separator rollout across ordinary activities.

### `ORQ-14` — Plan 113 9 Expanded Banks Ordinary Admission & Packet Closure (Pin: `3f79790d`)

- **Artifact:** [stage2-admission-verification.md](../development/plan-113-expand-existing-recipe-banks/stage2-admission-verification.md)
- **What changed:** Promoted all 9 Plan 113 expanded banks (`like-denominator-addition` v2, `sum-under-one` v8, `like-denominator-subtraction` v2, `symbolic-fraction-comparison` v2, `number-line-collection` v2, `fraction-distance` v2, `directed-number-line-endpoint` v2, `mixed-number-addition-without-regrouping` v2, `plan113-missing-fraction` v1) into `PRACTICE_TYPES` (`23` total types, `623` items; `25` chooser buttons across `5` groups + magnitude session), extended [short-visit.js](../../src/app/short-visit.js) (`DECISION-056`) to all `19` expanded banks while keeping pre-Plan-113 historical revisions intact via `HISTORICAL_PRACTICE_TYPES`.
- **How to review:** Spot-check **Find the missing fraction** and representative expanded Plan 113 activities (6-item `DECISION-056` draws, Help/Check/Next/Back to start) in the ordinary chooser at `3f79790d`.
- **Decision requested:** Accept ordinary admission for all 9 Plan 113 expanded banks and authorize closing `plan-113-expand-existing-recipe-banks` from `in-progress` to `complete` before starting Stage 3 (`plan-114` division + Plan 106 house shell + fit-limited line/whole banks).

## Reconciled Pass (2026-12-06 to 2026-12-11)

| Item ID | Plan | Summary | Source Pin | Final Status | Reconciled To |
| --- | --- | --- | --- | --- | --- |
| `ORQ-01` | Plan 113 | Longer combined addition preview (12 problems) | `8bc78fcc` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-02` | Plan 113 | Longer combined subtraction preview (12 problems) — needs `"That's right."` success copy from `ORQ-03` migration | `8bc78fcc` | `changes-requested` | [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-03` | Plan 113 | First held house-style migration (5 families); next batch waits behind Plan 112 | `0bf6ea00` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-04` | Plan 112 | Ordinary selection policy: Option A (6-problem max) + at most one per normalized value per visit | `cd51582` | `decided` | [DECISION-056](../../docs/decision-log.md) · [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-05` | Plan 114 | Measuring bank bounds: 20-cell curation only (no separate 14-case interim tier) | `3ad13ed` | `decided` | [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-06` | Plan 114 | Sharing bounds (31 quotients + rotatable non-named starting-setup contexts) & 5 line/whole fit probes | `3ad13ed` | `decided` | [Integration gates](plans-112-114-integration-gates.md#reconciled-owner-review-decisions-2026-12-06-to-2026-12-11) |
| `ORQ-07` | Board Hygiene | Closed `plan-97`, `plan-104`, `plan-107`, `plan-108`, and `plan-111` as `complete` | `27893a62` | `decided` | [Packet board](../../docs/development/README.md) |
| `ORQ-08` | Plan 112 | Ordinary admission spot-check & closure (`plan-112` -> `complete`) | `59c4b3c6` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-1-decisions-2026-12-11) · [Packet board](../../docs/development/README.md) |
| `ORQ-09` | Plan 114 | Curated 31-item 20-cell measuring bank + stacked multi-row strips (`360px / 200%`) | `59c4b3c6` | `decided` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-1-decisions-2026-12-11) |
| `ORQ-10` | Plan 114 | Equal sharing 15-context non-named starting-setup pool | `59c4b3c6` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-1-decisions-2026-12-11) |
| `ORQ-11` | Plan 114 + Plan 106 | Approved bounds for 5 line/whole families + Plan 106 house-shell integration (`0–2` eighths/tenths cap) | `59c4b3c6` | `decided` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-1-decisions-2026-12-11) |
