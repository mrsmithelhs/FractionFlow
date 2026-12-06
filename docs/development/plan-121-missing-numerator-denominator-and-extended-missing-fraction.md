---
id: plan-121
title: Missing Numerator/Denominator and Extended Missing Fraction
status: draft
depends_on: [plan-107, plan-112, plan-120]
gate: "Fill [GATE-120] and [GATE-112] markers before promotion. Requirement 0 mechanism approval before source. Pinned rendered review and explicit ordinary admission before enabling defaults; deployment separate."
superseded_by: null
resolution: null
summary: >-
  Implement Family 2 (missing numerator/denominator across equivalence, addition, subtraction, and mixed numbers) with O(1) tape and ratio-table visuals, extend Family 1 with missing minuends and mixed unknowns, and curate 30-item held banks under Plan 112 selection.
---
# Plan 121 — Missing Numerator/Denominator and Extended Missing Fraction

## Packet Metadata

- Packet id: `plan-121`
- Packet title: Missing Numerator/Denominator and Extended Missing Fraction
- Status: (see frontmatter)
- Owner/model: implementer (single) / orchestration verification / owner rendered review + ordinary admission
- Date: 2026-12-06
- Packet type: feature
- Mutation level: source-data and local integration
- Approval gate: Fill `[GATE-120]` and `[GATE-112]` markers; Requirement 0 mechanism gate; pinned rendered review + explicit ordinary admission; deployment separate
- Depends on: `plan-107`, `plan-112`, `plan-120`
- Expected artifacts: `mechanism.md`, shared `src/math/` algebraic solver & validator, inline missing-slot + O(1) tape/ratio-table renderer, ≥30-item held banks for Families 1 and 2 with diversity ledgers, replay tests, pinned DEV preview, and `progress.md` under `reports/development/plan-121-missing-numerator-denominator-and-extended-missing-fraction/`

## Goal

Deliver the additive/equivalence core of FractionFlow's algebraic expansion: implement **Family 2 (Find a missing numerator or denominator)** as designed in `plan-120` (`[GATE-120-FAMILY2]`) with exact integer-solvability validation and O(1) tape diagram + 2-column equivalence/ratio table Help (`DECISION-055`), and extend **Family 1 (Find a missing fraction)** from `plan-107` with missing minuends (`□ − a/b = c/d`) and mixed-number unknowns (`1 2/3 + □ = 3 1/6`, `□ − 1 3/4 = 1 1/2`), reaching ≥30 validated tasks per family in held DEV review under Plan 112's selection contract.

## Non-goals

- Implementing Family 3 (two-sided equation balance), Family 4 (open inequalities), or multiplicative missing-piece recipes (owned by `plan-122`).
- Modifying Plan 107's historical `v31`/`v33` missing-fraction definitions or breaking existing Plan 107 tests (including keeping render-layer purity intact).
- Enabling ordinary production defaults prior to explicit owner admission.
- Deploying or pushing.

## Depends on

- `plan-107` (`delivered` — must be verified/closed cleanly on the board before promotion): supplies baseline missing-fraction implementation (`src/math/plan107-missing-fraction.js`).
- `plan-112` (`in-progress`): supplies shared ordinary selection, per-bank fit, and visit-manifest replay contract (`[GATE-112-SELECTION]`).
- `plan-120` (`draft`): must reach owner adoption and fill `[GATE-120-*]` markers before promotion to `ready`.

## Why this packet exists

Operationalizes the adopted algebraic architecture for missing numerators, missing denominators, equivalence conversions, missing minuends, and mixed-number unknowns without chooser explosion or hairline visual grids.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-004`, `DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- Adopted `plan-120` dossier (`[GATE-120-CHOOSER]`, `[GATE-120-VISUALS]`, `[GATE-120-SOLVER]`, `[GATE-120-FAMILY2]`)
- Plan 112 selection & replay contract (`[GATE-112-SELECTION]`)
- `src/math/plan107-missing-fraction.js`

Contracts this packet must preserve:

- Strict separation: `src/render/` never imports `src/content/` and never computes mathematical solvability or equivalence.
- `[GATE-120-SOLVER]`: Exact `BigInt` integer-solvability validation rejecting unsolvable records at build/test time and accepting every valid exact answer (`DECISION-028`).
- `[GATE-120-VISUALS]`: O(1) unpartitioned schematic tape diagram, 2-column equivalence/ratio table, vertically stacked small-number parallel analogy Help, and full linear ARIA/text parity.
- `[GATE-112-SELECTION]`: Versioned ≥30-item banks, immutable replay, and per-viewport fit evidence.
- House presentation rules (`docs/design/episode-presentation-contract.md`), Enter-to-Check, `>= 44px` inline numeric slot targets, and preserved Plan 107 `v31`/`v33` replay.

## Scope

### In scope

- Shared `src/math/` algebraic missing-piece solver/grader and authoring validator.
- Family 2 inline missing-slot stacked-fraction/mixed-number input UI, O(1) schematic tape + ratio-table renderer, and linear text equivalent.
- Family 1 extension (`□ − a/b = c/d` and mixed-number whole-operand unknowns) cleanly versioned beside historical Plan 107 memberships.
- Curated ≥30-item held banks for Families 1 and 2, diversity ledgers, replay tests, Plan 112 selector wiring in held DEV review (`?review-plan121=1`), and mounted browser verification.

### Out of scope

- Family 3, Family 4, and multiplicative missing pieces (`plan-122`).
- Enabling production chooser defaults without explicit owner admission.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-121`, verify `[GATE-120-*]` and `[GATE-112-*]` markers are filled, and pin baseline HEAD.
- Write `reports/development/plan-121-missing-numerator-denominator-and-extended-missing-fraction/mechanism.md` specifying exact `src/math/` solver/grader APIs, inline slot DOM/focus contract, replay version numbers, Plan 107 preservation boundary, shared-file ownership, and DEV review isolation.
- Stop for orchestration approval before editing `src/`.

### Requirement 1 — Exact algebraic solver, inline slot UI, and O(1) schematic visuals

Required behavior:

- Implement the shared `src/math/` solver and authoring validator (`[GATE-120-SOLVER]`), with negative tests proving non-integer/impossible records fail validation.
- Implement inline editable numerator/denominator/whole slots for Family 2 (`[GATE-120-FAMILY2]`) and mixed/minuend extensions for Family 1, verifying `>= 44px` target geometry, clear field labels for screen readers, Enter-to-Check, and draft retention across view toggles.
- Implement the O(1) unpartitioned tape diagram, 2-column ratio/equivalence table, and vertically stacked small-number analogy Help (`[GATE-120-VISUALS]`) with zero horizontal overflow at `360px / 200%` text.

### Requirement 2 — 30-item held banks, replay, and mounted verification

Required behavior:

- Curate ≥30 distinct tasks each for Family 1 (extended) and Family 2 covering all adopted sub-recipes without padding, verified by uniqueness and solvability audits.
- Wire both held banks to Plan 112's selection/replay contract (`[GATE-112-SELECTION]`), verify historical `plan-107` replay stays green, and run mounted browser checks across desktop, Chromebook, `360px` normal, and `360px / 200%` text in picture and text views (wrong/incomplete/zero-denominator recovery, Help, draft/view switch, keyboard Check, Next, and Back to start).
- Enable ordinary defaults only after explicit owner ordinary-admission approval; verify clean production build afterward.

## Validation Checklist

- [ ] `[GATE-120-*]` and `[GATE-112-*]` markers filled before promotion; Requirement 0 `mechanism.md` approved before `src/` edits.
- [ ] Exact solvability, negative unsolvable-record rejection, renderer-purity, and replay tests pass (including `plan-107` historical replay).
- [ ] Diversity ledgers prove ≥30 meaningfully distinct tasks for each family.
- [ ] Mounted browser verification passes across desktop, `360px` normal, and `360px / 200%` text in picture and text views.
- [ ] `npm run build` (excluding DEV route) and `node scripts/dev/plan-status.js lint` pass.
- [ ] Progress report exists at `reports/development/plan-121-missing-numerator-denominator-and-extended-missing-fraction/progress.md`.
- [ ] Approval gates honored (no unapproved ordinary admission or deployment).

## Stop Conditions

Stop and report to the orchestrator if:

- Any `[GATE-120-*]` or `[GATE-112-*]` marker is unfilled or `plan-107` is not yet closed/dispositioned.
- Inline editable stacked-fraction slots fail `>= 44px` target sizing or cause horizontal overflow at `360px / 200%` text.
- Historical `plan-107` tests or replay fail.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner notes.
- Never declare the packet "complete" or "ready to ship."
- Report against actual diversity, replay, and mounted evidence, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables by explicit path with `progress.md` last; never push.

## Progress Report

`reports/development/plan-121-missing-numerator-denominator-and-extended-missing-fraction/progress.md`

Minimum contents: baseline commit, Requirement 0 disposition, files changed, diversity & fit ledger summary, replay/browser verification results and limits, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
