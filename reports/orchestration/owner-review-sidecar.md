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

---

### `ORQ-08` — Plan 112: Ordinary Admission Spot-Check & Packet Closure

- **Date:** 2026-12-11
- **Reviewed pin:** `59c4b3c6ae9acbe9fe20b4aba84bcf63b4d5e460` (`59c4b3c6`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept, closure authorized."
- **Scope, constraints & follow-ups:** Rendered acceptance of ordinary admission for all 10 ready Plan 112 banks (`397` items across `22` chooser entries in `5` groups) under `DECISION-056` Option A (6-problem max seeded category-coverage short-visit draw with normalized-value uniqueness for decimals), and authorized closing `plan-112-integrate-ready-problem-banks` from `in-progress` to `complete`. Separate gates remain open: production deployment, physical touchscreen ergonomics, OS zoom reflow outside root `rem` scaling, and live screen-reader speech output.
- **Preview method & observations:** Recreated pinned preview from `git archive 59c4b3c6ae9acbe9fe20b4aba84bcf63b4d5e460` in `node_modules/.cache/ff-pin-59c4b3c6` and served via Vite on `http://127.0.0.1:5270/FractionFlow/` (HTTP 200); owner inspected the live preview.

---

### `ORQ-09` — Plan 114: Curated 20-Cell Measuring Bank (`division-measure-v4`)

- **Date:** 2026-12-11
- **Reviewed pin:** `59c4b3c6ae9acbe9fe20b4aba84bcf63b4d5e460` (Stage 1 report-local deliverable; `src/` untouched)
- **Status:** `decided`
- **Owner decision (exact wording):** "Approve 1." / "I accept your recommendations for 2 and 3."
- **Scope, constraints & follow-ups:** (1) Approved the 31-item curated 20-cell measuring bank (`division-measure-v4`) for Stage 2 integration. (2) Measuring and Equal Sharing share Stage 2 ordinary chooser admission target, with each gated independently on its own rendered and house-style verification. (3) Chosen narrow-viewport (`360px / 200%`) layout for `13..20`-cell strips: **stacked multi-row meter strips** (preserving zero horizontal overflow). Separate gates remain open: Stage 2 implementation, rendered acceptance, named ordinary admission, and production deployment.
- **Preview method & observations:** Scope/curation decision reviewed against `measuring-20cell-bank.md` and `measuring-20cell-output.json`; no `src/` edits or live preview required.

---

### `ORQ-10` — Plan 114: Equal Sharing 15-Context Starting-Setup Pool

- **Date:** 2026-12-11
- **Reviewed pin:** `59c4b3c6ae9acbe9fe20b4aba84bcf63b4d5e460` (Stage 1 report-local deliverable; `src/` untouched)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Approve"
- **Scope, constraints & follow-ups:** Approved the 15 non-named, grade-appropriate linear sharing contexts (`wall-space`, `big-poster`, `long-table`, `ribbon`, `chalkboard-tray`, `garden-bed`, `bulletin-board`, `craft-string`, `sidewalk-chalk`, `reading-bench`, `painted-mural`, `paper-banner`, `wood-plank`, `yarn`, `bookshelf-space`), the starting-setup-only boundary (worked steps, visual meter strips, help copy, and symbolic quotients remain in `meters`), and ordinary chooser admission placement alongside `ORQ-09` for Stage 2 implementation into `src/`. Separate gates remain open: Stage 2 implementation, house-style migration, rendered acceptance, named ordinary admission, and production deployment.
- **Preview method & observations:** Scope/copy decision reviewed against `sharing-contexts-proposal.md` and `sharing-contexts-validate.mjs` (`31/31` pass); no `src/` edits or live preview required.

---

### `ORQ-11` — Plan 114: 5 Line/Whole Fit-Probe Bounds & Plan 106 House Shell Scope

- **Date:** 2026-12-11
- **Reviewed pin:** `59c4b3c6ae9acbe9fe20b4aba84bcf63b4d5e460` (Stage 1 empirical probe synthesis; `src/` untouched)
- **Status:** `decided`
- **Owner decision (exact wording):** "I accept all your recommendations."
- **Scope, constraints & follow-ups:** Confirmed Stage 2 per-family bounds: (1) One-whole placement (`0–1`): expand to **11–13 distinct items**; (2) Two-whole placement (`0–2`): **Option A — cap at fourths/sixths on `0–2`** (Tier 1, avoids `7.4375px` steps; eighths deferred); (3) Whole plus remainder (`0–2`): expand to **~9+ distinct amounts** using halves/thirds/fourths; (4) Mixed-to-improper recognition (`0–2`): **cap at halves/thirds/fourths on `0–2`** (avoids `10.4375px` marker occlusion); (5) Plan 106 line-to-notation: **approve house-shell integration** (normal `Check`, `Help`, feedback, navigation, `v28` replay) **+ cap dense eighths/tenths to `0–2`** (`13.29px`/`10.63px`), restricting `0–3` to halves/thirds/fourths/fifths. Separate gates remain open: Stage 2 implementation, rendered acceptance, named ordinary admission, and production deployment.
- **Preview method & observations:** Scope/bounds decision reviewed against `line-whole-fit-probes.md` and `phase-3-follow-up-obligations.md`; no `src/` edits or live preview required.

---

### `ORQ-12` — Plan 113: Combined Subtraction (`ORQ-02` `"That's right."` Fix) & Combined Addition Ordinary Chooser Placement

- **Date:** 2026-12-11
- **Reviewed pin:** `3f79790d65f852f194616caef587a6d2ad4134c9` (`3f79790d`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept."
- **Scope, constraints & follow-ups:** Accepted the `ORQ-02` combined subtraction confirmation fix (`"That's right."` on exact takeaway subtraction) and ordinary admission of both 12-problem combined arithmetic choices (**Add fractions with same and different denominators** and **Subtract fractions with same and different denominators**) into `'Add and subtract'`. Separate gates remain open: production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Recreated pinned preview from `git archive 3f79790d65f852f194616caef587a6d2ad4134c9` in `node_modules/.cache/ff-pin-3f79790d` and served via Vite on `http://127.0.0.1:5271/FractionFlow/` (HTTP 200); owner inspected the live preview.

---

### `ORQ-13` — Complete House-Style Migration (`FF_HOUSE_STYLE_STRICT=1` Green), Plan 111 `1.44×` Separators & Enlarged-Text Equation Wrapping

- **Date:** 2026-12-11
- **Reviewed pin:** `3f79790d65f852f194616caef587a6d2ad4134c9` (`3f79790d`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept"
- **Scope, constraints & follow-ups:** Accepted complete house-style migration (`Need help?` / `Close help` before primary `Check` and primary blue `Next problem`, `"That's right."` confirmations), Plan 111 `1.44×` fraction-entry separator widths, and ordinary `@media (max-width: 480px)` `.symbolic-expression` wrapping across ordinary activities (including `equal-sharing` via `?review-plan108=1&mode=share` ahead of Stage 3 admission). Separate gates remain open: Stage 3 ordinary admission of `equal-sharing`, production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Same verified Vite dev server on `http://127.0.0.1:5271/FractionFlow/` serving `3f79790d65f852f194616caef587a6d2ad4134c9` (HTTP 200); owner inspected the live preview.

---

### `ORQ-14` — Plan 113: 9 Expanded Banks Ordinary Admission & Packet Closure

- **Date:** 2026-12-11
- **Reviewed pin:** `3f79790d65f852f194616caef587a6d2ad4134c9` (`3f79790d`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept"
- **Scope, constraints & follow-ups:** Accepted ordinary admission for all 9 Plan 113 expanded banks (`like-denominator-addition` v2, `sum-under-one` v8, `like-denominator-subtraction` v2, `symbolic-fraction-comparison` v2, `number-line-collection` v2, `fraction-distance` v2, `directed-number-line-endpoint` v2, `mixed-number-addition-without-regrouping` v2, `plan113-missing-fraction` v1; `23` total types, `623` items, `25` chooser buttons across `5` groups + magnitude session, `DECISION-056` 6-item draws across `19` expanded banks while preserving `HISTORICAL_PRACTICE_TYPES`) and authorized closing `plan-113-expand-existing-recipe-banks` from `in-progress` to `complete` before starting Stage 3 (`plan-114` division + Plan 106 house shell + fit-limited line/whole banks). Separate gates remain open: Stage 3 implementation/admission, production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Same verified Vite dev server on `http://127.0.0.1:5271/FractionFlow/` serving `3f79790d65f852f194616caef587a6d2ad4134c9` (HTTP 200); owner inspected the live preview.

---

### `ORQ-15` — Plan 114 Division Ordinary Admission: Curated 31-Item 20-Cell Measuring (`division-measure`) & 31-Quotient Equal Sharing (`division-share`)

- **Date:** 2026-12-11
- **Reviewed pin:** `f9000e388e2a28cb59d725983988e5efe5ac4325` (`f9000e38`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "By the way I accept the ORQ-15 items.  Though, one more thing with \"Share equally\": I think some harder problems should be mixed into that set that ask for sharing a mixed number equally, or an improper fraction equally."
- **Scope, constraints & follow-ups:** Accepted ordinary admission and rendered narrow/desktop behavior for both **Count equal lengths** (`division-measure`, `31` curated items up to `20` cells, stacked per-meter strips at `<= 480px` / `360px / 200%`) and **Share equally** (`division-share`, `31` quotients rotating `15` non-named starting-setup contexts) at `f9000e38`. **Follow-up request for orchestration:** consider mixing harder problems into "Share equally" that ask for sharing a **mixed number** or **improper fraction** equally (e.g., as a Release 2 / follow-on enhancement). Separate gates remain open: production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Recreated pinned preview from `git archive f9000e388e2a28cb59d725983988e5efe5ac4325` in `node_modules/.cache/ff-pin-f9000e38` and served via Vite on `http://127.0.0.1:5272/FractionFlow/` (HTTP 200); owner inspected the live preview.

---

### `ORQ-16` — Plan 106 House App Shell (`plan106-line-notation`) & 4 Expanded Line/Whole Fitted Banks

- **Date:** 2026-12-11
- **Reviewed pin:** `f9000e388e2a28cb59d725983988e5efe5ac4325` (`f9000e38`)
- **Status:** `accepted`
- **Owner decision (exact wording):** "Accept."
- **Scope, constraints & follow-ups:** Accepted Plan 106 house-shell integration (`plan106-line-notation`, `16` items, dense eighths/tenths capped to `0–2`, `0–3` restricted to halves/thirds/fourths/fifths, preserving `v28` replay) and ordinary admission of all 4 remaining expanded line/whole `v2` banks (`bar-to-line-same-amount`: `12` items / `11` distinct; `two-whole-location`: `14` items capped at fourths/sixths; `whole-plus-fraction-construction`: `12` items with thirds; `mixed-to-improper-bridge`: `6` items capped at halves/thirds/fourths) under `DECISION-056` (`PRACTICE_TYPES`: `26` types, `719` items; historical `v1` sets & Plan 90/92 managed Start preserved). Separate gates remain open: `ORQ-17` packet closure, production deployment, physical touch, and real assistive-technology speech.
- **Preview method & observations:** Same verified Vite dev server on `http://127.0.0.1:5272/FractionFlow/` serving `f9000e388e2a28cb59d725983988e5efe5ac4325` (HTTP 200); owner inspected the live preview.

---

### `ORQ-17` — Authorize Closing `plan-114-expand-fit-limited-problem-banks` & Proceeding to Stage 4 Clean-Board Audit

- **Date:** 2026-12-11
- **Reviewed pin:** `f9000e388e2a28cb59d725983988e5efe5ac4325` (`f9000e38`)
- **Status:** `decided`
- **Owner decision (exact wording):** "Authorize."
- **Scope, constraints & follow-ups:** Authorized flipping `plan-114-expand-fit-limited-problem-banks` from `in-progress` to `complete` (leaving `plan-115`–`plan-122` in `draft` for Release 2) so orchestration can reconcile Checkpoint 3 and run Stage 4 final clean-board audit before owner push to GitHub Pages. Production push/deployment remains a separate owner action.
- **Preview method & observations:** Closure and Stage 4 audit authorization reviewed against `stage3-admission-verification.md` (`f9000e388e2a28cb59d725983988e5efe5ac4325`).
