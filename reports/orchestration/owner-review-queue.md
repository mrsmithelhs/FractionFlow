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

Checkpoint 1 items from Stage 1 execution are ready for owner review (walk one item at a time into [owner-review-sidecar.md](owner-review-sidecar.md)):

### `ORQ-08` — Plan 112 Ordinary Admission Spot-Check & Packet Closure (Pin: `59c4b3c6`)

- **What changed:** All 10 ready Plan 112 banks (`397` total items across `22` chooser entries) are now admitted into production `PRACTICE_TYPES`, wrapped in `DECISION-056` Option A (6-problem max seeded category-coverage short-visit draw with normalized-value uniqueness for decimals). Historical `v1`/`v2`/`v4` definitions remain intact for Plan 90/92 Start & replay.
- **How to review:** Build or preview from commit `59c4b3c6` in an ordinary URL (no `?review-*` flags) using a fresh disposable browser profile. Spot-check the 22-item chooser across all 5 groups, open any admitted Plan 112 banks (`unlike-denominator-subtraction`, `mixed-*`, `plan104-product`, `plan104-set`, `plan104-decimal-forward`, `plan104-decimal-reverse`, `plan104-improper`, `plan104-benchmark`), exercise `Help`, `Check`, `Retry`, `Next problem`, and `Back to start` after 6 items, and verify [ordinary-admission-verification.md](../development/plan-112-integrate-ready-problem-banks/ordinary-admission-verification.md).
- **Decision requested:** Accept the rendered ordinary admission behavior and authorize closing `plan-112-integrate-ready-problem-banks` from `in-progress` to `complete`.

### `ORQ-09` — Plan 114 Curated 20-Cell Measuring Bank (`division-measure-v4`)

- **Artifact:** [measuring-20cell-bank.md](../development/plan-114-expand-fit-limited-problem-banks/measuring-20cell-bank.md) · [measuring-20cell-output.json](../development/plan-114-expand-fit-limited-problem-banks/measuring-20cell-output.json)
- **Summary:** 31 distinct reduced `(total, divisor)` problems validated across `<= 20` cells (`9` preserved `v34-accepted`, `10` additional `narrow-14` (`<= 12` cells), `12` `wide-20` (`13..20` cells); `18` unit and `13` non-unit divisors; `8` with meter crossings). No `src/` edits yet.
- **Decision requested:** Approve the 31-item measuring bank for Stage 2 integration, confirm whether Measuring and Equal Sharing share ordinary chooser admission in Stage 2, and choose narrow-viewport `360px / 200%` layout for `13..20`-cell strips (stacked multi-row meter strips vs scrollable single row).

### `ORQ-10` — Plan 114 Equal Sharing 15-Context Starting-Setup Pool

- **Artifact:** [sharing-contexts-proposal.md](../development/plan-114-expand-fit-limited-problem-banks/sharing-contexts-proposal.md) · [sharing-contexts-validate.mjs](../development/plan-114-expand-fit-limited-problem-banks/sharing-contexts-validate.mjs)
- **Summary:** 15 concrete, non-named, grade-appropriate linear sharing contexts (`wall-space`, `big-poster`, `long-table`, `ribbon`, `chalkboard-tray`, `garden-bed`, `bulletin-board`, `craft-string`, `sidewalk-chalk`, `reading-bench`, `painted-mural`, `paper-banner`, `wood-plank`, `yarn`, `bookshelf-space`) rotating deterministically across all 31 `SHARING_PROTOTYPE` quotients, restricted strictly to the starting prompt setup (`meters`). No `src/` edits yet.
- **Decision requested:** Approve the 15 contexts, starting-setup-only boundary, and ordinary chooser admission placement alongside `ORQ-09` for Stage 2.

### `ORQ-11` — Plan 114 5 Line/Whole Fit-Probe Bounds & Plan 106 House Shell Scope

- **Artifact:** [line-whole-fit-probes.md](../development/plan-114-expand-fit-limited-problem-banks/line-whole-fit-probes.md)
- **Summary:** Synthesizes `360px / 200%` measurements and `DECISION-055` Tier 1/Tier 2 bounds for all 5 line/whole families plus the [phase-3-follow-up-obligations.md](../../docs/development/phase-3-follow-up-obligations.md#L190-L222) checklist for Plan 106 ordinary house-shell integration (normal `Check`, feedback, navigation, `Help`, `v28` replay preservation, eighth-scale narrow/200% check).
- **Decision requested:** Confirm per-family Stage 2 bounds: (1) one-whole placement (`11–13` items on `0–1`), (2) two-whole placement (cap `0–2` at fourths/sixths vs zoom/keep eighths), (3) whole plus remainder (`~9+` amounts in `0–2` halves/thirds/fourths), (4) mixed-to-improper recognition (cap at fourths on `0–2` vs marker refinement for fifths/sixths), and (5) Plan 106 house-shell migration + cap dense eighths/tenths to `0–2` (`13.29px`/`10.63px`) rather than `0–3` (`8.86px`/`7.09px` vs `9.60px` marker).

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
