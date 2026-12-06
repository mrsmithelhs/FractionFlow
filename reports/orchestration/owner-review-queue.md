# FractionFlow Owner Review Queue

Updated 2026-12-06. Maintained by the orchestrator. Earlier wave history lives in [plans-93-99-owner-review-queue.md](plans-93-99-owner-review-queue.md) and [plans-112-114-integration-gates.md](plans-112-114-integration-gates.md).

## Review & Sidecar Protocol

1. **Disjoint file ownership:**
   - **Orchestrator** owns `reports/orchestration/owner-review-queue.md` (adds, updates, and clears items).
   - **Owner Review thread** owns [owner-review-sidecar.md](owner-review-sidecar.md) (records the owner's decisions as each item is processed). The Owner Review thread must never edit `owner-review-queue.md`, packet frontmatter, or application source, and must never push.
2. **Preview discipline:**
   - Walk **one open item at a time** in queue order (`ORQ-01` → `ORQ-07`), unless the owner explicitly steers elsewhere.
   - Before presenting any live preview URL, verify that the local port responds and serves the expected commit pin. If a port is down, recreate the pinned preview from its exact Git commit in an isolated worktree or `git archive` and run Vite on an available local port. Never present an unpinned working tree as a pinned review.
   - Keep the learner's browser-local history intact; use a fresh disposable profile for any storage or replay check.
3. **Gate separation:**
   - **Rendered acceptance**, **policy/bounds approval**, **named ordinary admission**, and **production deployment** are separate decisions. Never treat one as authorizing another.

## Queue Index

| Item ID | Plan | Kind | Source Pin | Status |
| --- | --- | --- | --- | --- |
| `ORQ-01` | Plan 113 | Rendered Review — Longer combined addition (12 problems) | `8bc78fcc` | `open` |
| `ORQ-02` | Plan 113 | Rendered Review — Longer combined subtraction (12 problems) | `8bc78fcc` | `open` |
| `ORQ-03` | Plan 113 | Rendered Review — First held house-style migration (5 families) | `0bf6ea00` (runner `a270f1bf`) | `open` |
| `ORQ-04` | Plan 112 | Policy Decision — Ordinary selection policy & paired-contrast rule | `cd51582` | `open` |
| `ORQ-05` | Plan 114 | Scope Decision — Measuring bank bounds (20-cell vs. 14-case tier) | `3ad13ed` | `open` |
| `ORQ-06` | Plan 114 | Scope / Preview Decision — Sharing bounds (31 quotients) & 5 line/whole probes | `3ad13ed` | `open` |
| `ORQ-07` | Board Hygiene | Housekeeping Decision — Adjudicate five `delivered` packets | `27893a62` | `open` |

---

## Queue Items

### `ORQ-01` — Plan 113: Longer combined addition preview (12 problems)

- **Kind:** Rendered Review
- **Source Pin:** `8bc78fcc`
- **Live / Recreated URL:** `http://127.0.0.1:5268/FractionFlow/?review-plan113=1&review-long-arithmetic=1` (recreate from `8bc78fcc` in an isolated worktree or `git archive` if port `5268` is down).
- **How to reach it:** Open the URL above, click **Choose what to practice**, then select **Add fractions with same and different denominators**.
- **What to focus on:**
  - The fixed 12-problem sequence (6 same-denominator + 6 different-denominator covering `identify`, `construct`, and `inspect`), preserving the 4 previously accepted opening problems (`2/7 + 3/7`, `1/2 + 3/8`, `2/3 + 1/4`, `1/12 + 10/12`).
  - Narrow and enlarged-text chooser label wrapping alongside the four focused arithmetic choices (which remain available).
  - Same-item **Retry**, ordered **Next problem**, and **Back to start** after item 12 (plus restarting at item 1 on re-entry).
- **Artifacts:**
  - [Long arithmetic checkpoint](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-preview-checkpoint.md)
  - [Longer mixed arithmetic proposal](../development/plan-113-expand-existing-recipe-banks/longer-mixed-arithmetic-proposal.md)
  - [Chooser screenshot](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-chooser.png)
  - [Mounted observations](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-mounted.json)
- **Evidence limits:** 96 mounted Chrome executions across 4 configurations (1000px, 360px normal, 360px doubled root text in picture and text views) across both runs, focused choices verified, and fresh disposable profile `localStorage` unchanged. Opted-in recording, physical touch, assistive-technology speech, ordinary admission, and deployment remain outside this checkpoint.
- **Decision requested:** Accept or request revisions for the rendered 12-problem combined addition preview at `8bc78fcc`.

---

### `ORQ-02` — Plan 113: Longer combined subtraction preview (12 problems)

- **Kind:** Rendered Review (separate decision from `ORQ-01`)
- **Source Pin:** `8bc78fcc`
- **Live / Recreated URL:** `http://127.0.0.1:5268/FractionFlow/?review-plan113=1&review-long-arithmetic=1` (recreate from `8bc78fcc` if port `5268` is down).
- **How to reach it:** Open the URL above, click **Choose what to practice**, then select **Subtract fractions with same and different denominators**.
- **What to focus on:**
  - The fixed 12-problem sequence (6 same-denominator including zero difference `3/4 − 3/4` at item 3 and dense twelfths/elevenths; 6 different-denominator across `identify`, `construct`, and `inspect`).
  - Removed-part hatch retention in picture view, clear labels, same-item **Retry**, ordered **Next problem**, and **Back to start** after item 12.
  - Note: 4 of the unlike-subtraction records come from Plan 112's held v3 bank, so ordinary admission of this combined choice stays coupled with Plan 112.
- **Artifacts:**
  - [Long arithmetic checkpoint](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-preview-checkpoint.md)
  - [Longer mixed arithmetic proposal](../development/plan-113-expand-existing-recipe-banks/longer-mixed-arithmetic-proposal.md)
  - [Chooser screenshot](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-chooser.png)
  - [Mounted observations](../development/plan-113-expand-existing-recipe-banks/long-arithmetic-mounted.json)
- **Evidence limits:** Same as `ORQ-01`.
- **Decision requested:** Accept or request revisions for the rendered 12-problem combined subtraction preview at `8bc78fcc`.

---

### `ORQ-03` — Plan 113: First held house-style migration (5 families)

- **Kind:** Rendered Review
- **Source Pin:** `0bf6ea00` (regression runner fix `a270f1bf`)
- **Live / Recreated URLs:**
  - Main chooser: `http://127.0.0.1:5269/FractionFlow/?review-plan113=1&review-house-migration=1` (recreate from `0bf6ea00` if port `5269` is down)
  - Collection sample 5: `http://127.0.0.1:5269/FractionFlow/?review-plan113=1&review-house-migration=1&sample=5`
  - Distance sample 4: `http://127.0.0.1:5269/FractionFlow/?review-plan113=1&review-house-migration=1&sample=4`
- **How to reach it:** Open **Choose what to practice** and review the 5 families in this batch:
  1. Same-denominator addition
  2. Same-denominator subtraction (plain held link starts with `5/8 − 2/8`)
  3. Different-denominator subtraction
  4. Comparison-to-distance (`sample=4`: `3/6` vs `4/6`)
  5. Number-line collection (`sample=5`: `1/4` and `2/8` share a point; `2/2` lands at `1`)
- **What to focus on:**
  - Alignment with [House roles for migration](../../docs/design/episode-presentation-contract.md#house-roles-for-migration): accepted equation/model first, then one full-column left-aligned green outcome panel.
  - **That's right.** for simple exact same-unit subtraction and collection (preserving placement/equivalence text and focus in collection, and alternate-form amount wording in subtraction).
  - Outlined **Need help?** / **Close help** disclosure placed ahead of primary blue **Check** / **Next problem**.
  - Shared bar palette in distance with equal-whole scale and between-parts outline; subtraction hatch preserved.
- **Artifacts:**
  - [First migration checkpoint](../development/plan-113-expand-existing-recipe-banks/house-migration-first-checkpoint.md)
  - [Collection result screenshot](../development/plan-113-expand-existing-recipe-banks/house-migration-evidence/ff-migration-collection.png)
  - [Same-denominator subtraction screenshot](../development/plan-113-expand-existing-recipe-banks/house-migration-evidence/ff-migration-same-subtraction.png)
  - [Distance result screenshot](../development/plan-113-expand-existing-recipe-banks/house-migration-evidence/ff-migration-distance.png)
  - [Episode presentation contract](../../docs/design/episode-presentation-contract.md#house-roles-for-migration)
- **Evidence limits:** 15 mounted journeys and repeatable `npm run test:house-style -- http://127.0.0.1:5269/FractionFlow/ --migration` passed across 4 configurations. Remaining families and equal sharing (`FF_HOUSE_STYLE_STRICT=1` still flags legacy collection copy and equal sharing Help order/pale Next), physical touch, real assistive-technology speech, ordinary rollout, and deployment remain separate.
- **Decision requested:**
  1. Accept or request revisions for the first 5-family held house-style migration at `0bf6ea00`.
  2. Confirm whether the next house-style migration batch should wait behind Plan 112's ordinary selection gate or proceed in parallel.

---

### `ORQ-04` — Plan 112: Ordinary selection policy and paired-contrast rule

- **Kind:** Policy Decision
- **Source Pin:** `cd51582` (accepted responsive short-visit prototype)
- **Context:** The responsive short-visit prototype (`cd51582`) is accepted, whereas existing fixed ordered **Next problem** always restarts at item 1 (burying newly added items at #18 in Plan 40, #3 in Plan 74, and #5 in Plans 78/82). Plan 112's shared contract governs ordinary admission across Plans 112, 113, and 114.
- **Artifacts:**
  - [Short-visit investigation](../development/plan-112-integrate-ready-problem-banks/short-visit-investigation.md)
  - [Short-visit prototype checkpoint](../development/plan-112-integrate-ready-problem-banks/short-visit-prototype.md)
- **Decision requested:**
  1. **Wave 1 ordinary selection approach:**
     - **Option A (Recommended):** Build and adopt the **4-problem max, seeded category-coverage short-visit draw** (immutable visit manifests for replay, graceful shorter visit when fewer than 4 fit, no cross-visit memory when history is off) before enabling Wave 1 defaults.
     - **Option B:** Admit the 10 ready banks under existing **fixed ordered Next** first, and add short-visit selection in a later pass.
  2. **If Option A:** Confirm **4 problems max** as the visit length, and choose how **paired equivalent-value contrasts** (`2/5` vs `40/100` for `0.4`, `1/20` vs `5/100` for `0.05`, `0.4` vs `0.40`) should behave:
     - **At most one per normalized value per visit** (recommended — keeps the counterpart available for optional future post-success comparison), OR
     - **Reserve two slots** to show both forms in the same visit.
- **Evidence limits:** Prototype covers only 3 mixed-number pools (11 records) using DEV-only runtime geometry checks and frozen-v1 pool regeneration. Production rollout still requires full per-bank fit certification, a general historical visit-replay schema, and named ordinary admission.

---

### `ORQ-05` — Plan 114: Measuring bank bounds (20-cell curation vs. 14-case tier)

- **Kind:** Scope Decision
- **Source Pin:** `3ad13ed`
- **Context:** Canonical DEV review (`3ad13ed`, `?review-plan114=narrow` and `?review-plan114=stress`) separates 14 within-bound measuring records (12-cell validator) from 4 wider 20-cell stress cases (where alternating fills were accepted alongside heavy boundaries, meter key, and linear equivalent). Four stress cases do not make a 30-record bank; arithmetically, the 20-cell envelope (`total ≤ 4`, `denominator ≤ 8`) yields 31 distinct pairs (17 with non-unit forms).
- **Artifacts:**
  - [Owner fit options](../development/plan-114-expand-fit-limited-problem-banks/owner-fit-options.md)
  - [Canonical review checkpoint](../development/plan-114-expand-fit-limited-problem-banks/canonical-review-checkpoint.md)
  - [Alternating fill experiment](../development/plan-114-expand-fit-limited-problem-banks/color-experiment.md)
- **Decision requested:** Confirm whether to:
  1. Authorize curating and validating the full **20-cell measuring envelope (up to 31 pairs)** using alternating fills + heavy boundaries + meter key, and/or
  2. Also stage the **14-case within-bound tier** as a narrower interim/fallback tier.

---

### `ORQ-06` — Plan 114: Sharing candidate bounds (31 quotients) and 5 line/whole fit probes

- **Kind:** Scope / Preview Decision
- **Source Pin:** `3ad13ed`
- **Live / Recreated URL (optional inspection):** `http://127.0.0.1:5242/FractionFlow/?review-plan114=share` (recreate from `3ad13ed` if port `5242` is down; dense 8-row samples include `sample=30` and `sample=31`).
- **Context:**
  - **Sharing:** Canonical DEV review (`3ad13ed`) holds 31 sharing candidates (`totals 1–7`, `people 2–8`, `≤ 2` meter widths per person; sample 19 accepted). Report-local probes mounted all 31 horizontally at `360px` / `200%` root text (tallest 8-row page ~2872px vertical scroll), while production validator/replay checks and full rendered range review remain open.
  - **5 line/whole families:** One-whole placement, two-whole placement, whole+remainder, mixed-to-improper recognition, and Plan 106 line-to-notation still sit at baseline probes with no widened fit proven; Plan 106 also requires house-shell integration.
- **Artifacts:**
  - [Sharing and line follow-up](../development/plan-114-expand-fit-limited-problem-banks/sharing-line-followup.md)
  - [Owner fit options](../development/plan-114-expand-fit-limited-problem-banks/owner-fit-options.md)
  - [Canonical review checkpoint](../development/plan-114-expand-fit-limited-problem-banks/canonical-review-checkpoint.md)
- **Decision requested:**
  1. Confirm the `1–7` total / `2–8` people / `≤ 2`-width sharing bounds (31 quotients) for full validation and pinned rendered review (or inspect 8-row samples at `3ad13ed` first).
  2. Authorize per-family production-faithful fit probes for the **5 line/whole families** (`0–2` before `0–3`, preserving Plan 106 house-shell integration).

---

### `ORQ-07` — Board Hygiene: Adjudicate five `delivered` packets

- **Kind:** Housekeeping Decision
- **Source Pin:** `27893a62`
- **Context:** Five older packets remain marked `delivered` on [the packet board](../../docs/development/README.md) despite scoped acceptances and follow-on work carried in Plans 112–114 (or queued investigation for Plan 97): `plan-97`, `plan-104`, `plan-107`, `plan-108`, and `plan-111`.
- **Artifacts:**
  - [Packet board](../../docs/development/README.md)
  - [Earlier owner review queue](plans-93-99-owner-review-queue.md)
- **Decision requested:** Authorize orchestration to inspect each packet's progress report and close (`complete`) or park (`parked`) these five packets on the board. Strictly bookkeeping — no ordinary admission or deployment changes.
