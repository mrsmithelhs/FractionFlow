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

Checkpoint 3 items from Stage 3 execution (`f9000e38`) are ready for owner review (walk one item at a time into [owner-review-sidecar.md](owner-review-sidecar.md)):

### `ORQ-15` — Plan 114 Division Ordinary Admission: Curated 31-Item 20-Cell Measuring (`division-measure`) & 31-Quotient Equal Sharing (`division-share`) (Pin: `f9000e38`)

- **Artifact:** [stage3-admission-verification.md](../development/plan-114-expand-fit-limited-problem-banks/stage3-admission-verification.md)
- **What changed:** Admitted **Count equal lengths** (`division-measure`, `31` curated items up to `20` cells with alternating length shades, heavy length boundaries, numbered meter ticks on wide screens, and stacked per-meter strips at `<= 480px` / `360px / 200%`) and **Share equally** (`division-share`, `31` quotients rotating the `15` approved concrete non-named contexts in starting setup only while keeping Help, inputs, equations, and reveals in `meters`) into **More fraction practice** (`DECISION-056` 6-item short-visit draws, historical `v32`/`v34`/`v37`/`v38` replay preserved).
- **How to review:** Build or preview from commit `f9000e38` in an ordinary URL (no `?review-*` flags) using a fresh disposable profile. Open **Count equal lengths** at desktop and narrow (`360px` / `200%` text), solve until a `13..20`-cell non-unit strip reveals, and verify continuous vs stacked per-meter strips (`0 to 1 m`..`3 to 4 m`), alternating shades, heavy boundaries, and `Need help?` -> `Check` -> primary `Next problem`. Open **Share equally**, confirm the concrete starting-setup phrase (`of ...`), verify Help and reveal stay in `meters`, and check narrow reflow.
- **Decision requested:** Accept ordinary admission and rendered narrow/desktop behavior for both **Count equal lengths** (`division-measure`) and **Share equally** (`division-share`).

### `ORQ-16` — Plan 106 House App Shell (`plan106-line-notation`) & 4 Expanded Line/Whole Fitted Banks (Pin: `f9000e38`)

- **Artifact:** [stage3-admission-verification.md](../development/plan-114-expand-fit-limited-problem-banks/stage3-admission-verification.md)
- **What changed:** Mounted **Name a point on a number line** (`plan106-line-notation`, `16` items; dense eighths/tenths capped to `0–2`, `0–3` restricted to halves/thirds/fourths/fifths) inside the house app shell (top-bar `Read steps`/`Show picture`, `Need help?`/`Close help` before `Check`, house feedback classes, progression navigation, preserving `v28` replay) and admitted expanded `v2` banks for all 4 remaining line/whole families per `ORQ-11` (`bar-to-line-same-amount`: `12` items / `11` distinct; `two-whole-location`: `14` items capped at fourths/sixths, zero eighths; `whole-plus-fraction-construction`: `12` items with thirds; `mixed-to-improper-bridge`: `6` items capped at halves/thirds/fourths, zero eighths) under `DECISION-056` (`PRACTICE_TYPES`: `26` types, `719` items) while preserving historical `v1` sets and Plan 90/92 managed Start.
- **How to review:** In the ordinary chooser from `f9000e38`, open **Name a point on a number line** (`0–2` eighths/tenths readability at `360px` / `200%`, top-bar view toggle, Help, Check, Next, Back to start), and spot-check **Place fractions on a two-whole number line** (fourths/sixths), **Make wholes and remaining pieces** (thirds), and **Name mixed numbers as fractions** (halves/thirds/fourths).
- **Decision requested:** Accept Plan 106 house-shell integration and ordinary admission of all 5 fitted line/whole banks.

### `ORQ-17` — Authorize Closing `plan-114-expand-fit-limited-problem-banks` & Proceeding to Stage 4 Clean-Board Audit (Pin: `f9000e38`)

- **Artifact:** [stage3-admission-verification.md](../development/plan-114-expand-fit-limited-problem-banks/stage3-admission-verification.md)
- **What changed:** All Stage 3 deliverables passed `npx vitest run --exclude tests/dev-console.test.js` (`147/147` files, `954/954` tests), `npm run build`, strict `FF_HOUSE_STYLE_STRICT=1 --migration` (`0` migration debt), and `dist/` Playwright checks across `1280x800`, `1093x614`, `360x740`, and `360x740 / 200%` (`errors: []`, `localStorage` untouched).
- **Decision requested:** Authorize flipping `plan-114-expand-fit-limited-problem-banks` from `in-progress` to `complete` (leaving `plan-115`–`plan-122` in `draft` for Release 2), so orchestration can reconcile Checkpoint 3 and run Stage 4 final clean-board audit before owner push to GitHub Pages.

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
| `ORQ-12` | Plan 113 | Combined subtraction `ORQ-02` `"That's right."` fix & combined addition admission | `3f79790d` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-2-decisions-2026-12-11) |
| `ORQ-13` | Plan 113 + Plan 111 | Full house-style migration (`FF_HOUSE_STYLE_STRICT=1`), `1.44×` separators & text wrapping | `3f79790d` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-2-decisions-2026-12-11) |
| `ORQ-14` | Plan 113 | All 9 expanded banks ordinary admission & packet closure (`plan-113` -> `complete`) | `3f79790d` | `accepted` | [Integration gates](plans-112-114-integration-gates.md#reconciled-checkpoint-2-decisions-2026-12-11) · [Packet board](../../docs/development/README.md) |
