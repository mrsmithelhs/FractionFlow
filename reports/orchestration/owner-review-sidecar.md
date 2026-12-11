# FractionFlow Owner Review Sidecar

Initialized 2026-12-06. **Owned by the Owner Review thread.**

## Ownership & Format Contract

- **Writer:** Owner Review thread only. The orchestrator reads this file after the owner finishes or pauses a review pass and integrates decisions back into durable docs and packets.
- **Boundary:** Do not edit `reports/orchestration/owner-review-queue.md`, packet YAML frontmatter, or application source files from the Owner Review thread, and never push.
- **For each processed item, fill in:**
  - **Date:** current system clock date (`YYYY-MM-DD`).
  - **Reviewed pin:** exact Git commit hash verified/served during review.
  - **Status:** `pending | accepted | changes-requested | decided | deferred`.
  - **Owner decision (exact wording):** verbatim quote or confirmed owner decision statement.
  - **Scope, constraints & follow-ups:** exact scope accepted/decided, any requested revisions, and any gates that remain open (ordinary admission, deployment, physical touch, assistive technology, etc.).
  - **Preview method & observations:** whether the pre-existing port responded or was recreated from the Git pin, plus any key checks observed.

---

### `ORQ-01` — Plan 113: Longer combined addition preview (12 problems)

- **Date:** 2026-12-06
- **Reviewed pin:** `8bc78fccb950c4509c9134055131657d3ec3f664` (`8bc78fcc`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept."
- **Scope, constraints & follow-ups:** Rendered acceptance of the 12-problem combined addition preview (**Add fractions with same and different denominators**) at `8bc78fcc`. Separate gates remain open: `ORQ-02` (combined subtraction), named ordinary admission, production deployment, opted-in recording, physical touch, and assistive-technology speech.
- **Preview method & observations:** Pre-existing Vite dev server on `http://127.0.0.1:5268/FractionFlow/?review-plan113=1&review-long-arithmetic=1` responded HTTP 200 (served from `node_modules/.cache/ff-pin-8bc78fc`).

---

### `ORQ-02` — Plan 113: Longer combined subtraction preview (12 problems)

- **Date:** 2026-12-08
- **Reviewed pin:** `8bc78fccb950c4509c9134055131657d3ec3f664` (`8bc78fcc`)
- **Status:** `changes-requested`
- **Owner decision (exact wording):** "House style not followed (should be \"That's right.\" on success) - record that in the sidecar. Otherwise it's fine."
- **Scope, constraints & follow-ups:** Revisions requested for the 12-problem combined subtraction preview at `8bc78fcc`: success outcome copy showed `"3/8 is left."` (per owner screenshot) instead of leading with `"That's right."` per house style; otherwise acceptable. Note: `ORQ-03` (`0bf6ea00`) covers the `"That's right."` house-style migration for same-denominator subtraction. Separate gates remain open: ordinary admission (coupled with Plan 112 for 4 unlike-subtraction records), production deployment, opted-in recording, physical touch, and assistive-technology speech.
- **Preview method & observations:** Pre-existing Vite dev server on `http://127.0.0.1:5268/FractionFlow/?review-plan113=1&review-long-arithmetic=1` (serving `node_modules/.cache/ff-pin-8bc78fc`); owner inspected live preview and attached screenshot showing `"3/8 is left."` without `"That's right."`.

---

### `ORQ-03` — Plan 113: First held house-style migration (5 families)

- **Date:** 2026-12-08
- **Reviewed pin:** `0bf6ea00e37cb01ed401d9e041fc6aed505965f6` (`0bf6ea00`; regression runner fix `a270f1bf`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "1. Accept" / "Wait behind Plan 112."
- **Scope, constraints & follow-ups:** Rendered acceptance of the first 5-family held house-style migration (`?review-plan113=1&review-house-migration=1`: same-denominator addition, same-denominator subtraction, different-denominator subtraction, comparison-to-distance, and number-line collection) at `0bf6ea00`. Owner directed that the next house-style migration batch (remaining families including equal sharing) wait behind Plan 112's ordinary selection gate rather than proceeding in parallel. Separate gates remain open: ordinary rollout, production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Pre-existing Vite dev server on `http://127.0.0.1:5269/FractionFlow/?review-plan113=1&review-house-migration=1` responded HTTP 200 (served from `node_modules/.cache/ff-pin-0bf6ea0`).

---

### `ORQ-04` — Plan 112: Ordinary selection policy and paired-contrast rule

- **Date:** 2026-12-08
- **Reviewed pin:** `cd51582c8aa56d66f15b822a83a3e0abec65b3d4` (`cd51582`)
- **Status:** `decided`
- **Owner decision (exact wording):** "Great, then I choose Option A with 6 problem maximum." / "At most one per normalized value per visit"
- **Scope, constraints & follow-ups:** Adopted **Option A** (seeded category-coverage short-visit draw with immutable visit manifests for replay, graceful shorter visit when fewer fit, and no cross-visit memory when history is off) with a **6-problem maximum** per visit (parameterized from the 4-item `drawPracticeItems` prototype cap) and **at most one per normalized value per visit** for paired equivalent-value contrasts (`2/5` vs `40/100`, `1/20` vs `5/100`, `0.4` vs `0.40`). Separate gates remain open: full per-bank fit certification, general historical visit-replay schema, named ordinary admission, and production deployment.
- **Preview method & observations:** Policy decision reviewed against `short-visit-investigation.md` and `short-visit-prototype.md` (pinned at `cd51582c8aa56d66f15b822a83a3e0abec65b3d4`); no separate live preview required.

---

### `ORQ-05` — Plan 114: Measuring bank bounds (20-cell curation vs. 14-case tier)

- **Date:** 2026-12-11
- **Reviewed pin:** `3ad13ed9ec0a3043badceba956f132891c3b22f1` (`3ad13ed`)
- **Status:** `decided`
- **Owner decision (exact wording):** "20-cell curation only"
- **Scope, constraints & follow-ups:** Authorized curating and validating the full **20-cell measuring envelope (up to 31 pairs)** using alternating fills + heavy boundaries + meter key; declined staging the separate 14-case within-bound interim/fallback tier. Separate gates remain open: full envelope validation, rendered acceptance of the curated bank, named ordinary admission, and production deployment.
- **Preview method & observations:** Scope decision reviewed against `owner-fit-options.md`, `canonical-review-checkpoint.md`, and `color-experiment.md` (pinned at `3ad13ed9ec0a3043badceba956f132891c3b22f1`); no separate live preview required.

---

### `ORQ-06` — Plan 114: Sharing candidate bounds (31 quotients) and 5 line/whole fit probes

- **Date:** 2026-12-11
- **Reviewed pin:** `3ad13ed9ec0a3043badceba956f132891c3b22f1` (`3ad13ed`)
- **Status:** `decided`
- **Owner decision (exact wording):** "One bit of review for this type of problem: every time I read it I think, \"meter of what?\"  There are plenty of things and concepts and shareable items that can be split by linear distance, but I think \"2 people share 1 meter equally\" isn't enough context.  Without having to add names, how about \"2 people share 1 meter of wall space equally,\" or \"2 people share 1 meter of a big poster equally,\" or \"2 people share 1 meter of a long table equally.\"  I think orchestration should develop a bunch of options suitable for 4th and 5th graders that can be rotated in at will for each problem of this type.  And I don't think the reveal or other parts of the problem (which is otherwise fine) need the extra context, just the starting setup." / "Both authorized."
- **Scope, constraints & follow-ups:** (1) Authorized `1–7` total / `2–8` people / `≤ 2`-width sharing bounds (31 quotients) for full validation and pinned rendered review, with a revision/addition requested for sharing starting-setup copy: develop a pool of rotatable, 4th/5th-grade-appropriate concrete contexts without names (e.g., *"of wall space"*, *"of a big poster"*, *"of a long table"*) for the starting setup only (reveal and rest of problem remain unchanged). (2) Authorized per-family production-faithful fit probes for the 5 line/whole families (`0–2` before `0–3`, preserving Plan 106 house-shell integration). Separate gates remain open: full validation, rendered acceptance of the updated range/copy, named ordinary admission, and production deployment.
- **Preview method & observations:** Port `5242` was down; started pinned Vite dev server on `http://127.0.0.1:5242/FractionFlow/?review-plan114=share` from `node_modules/.cache/fractionflow-review-3ad13ed` (HTTP 200). Owner inspected the live preview and provided the starting-setup context feedback.

---

### `ORQ-07` — Board Hygiene: Adjudicate five `delivered` packets

- **Date:** 2026-12-11
- **Reviewed pin:** `27893a620cda27ce5b3e470810fb80e2c9b17644` (`27893a62`)
- **Status:** `decided`
- **Owner decision (exact wording):** "Authorized complete"
- **Scope, constraints & follow-ups:** Authorized orchestration to inspect each progress report for `plan-97`, `plan-104`, `plan-107`, `plan-108`, and `plan-111` and close (`complete`) or park (`parked`) them on `docs/development/README.md` with written resolutions. Strictly board bookkeeping — authorizes no ordinary admission or production deployment changes.
- **Preview method & observations:** Housekeeping decision reviewed against `owner-review-queue.md` (`27893a620cda27ce5b3e470810fb80e2c9b17644`); no live preview required.
