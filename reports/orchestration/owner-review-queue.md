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

No open owner review items right now. Checkpoint 2 (`ORQ-12`–`ORQ-14`) has been reconciled into [plans-112-114-integration-gates.md](plans-112-114-integration-gates.md#reconciled-checkpoint-2-decisions-2026-12-11), and Stage 3 (`plan-114` division, Plan 106 house shell, and fitted line/whole banks) is underway.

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
