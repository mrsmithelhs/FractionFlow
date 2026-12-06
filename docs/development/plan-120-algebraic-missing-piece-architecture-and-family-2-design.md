---
id: plan-120
title: Algebraic Missing-Piece Architecture and Missing-Part Design
status: draft
depends_on: [plan-98]
gate: "Requirement 0 scope approval before dossier. Owner adopts the 4-family chooser map, O(1) tape/ratio-table grammar, exact integer-solvability contract, and Family 2 first batch before Plan 121."
superseded_by: null
resolution: null
summary: >-
  Design the shared algebraic missing-piece math and O(1) tape/ratio-table visual architecture under DECISION-055, consolidate expansive recipes into 4 chooser families, and design the missing-numerator/denominator family first slice.
---
# Plan 120 — Algebraic Missing-Piece Architecture and Missing-Part Design

## Packet Metadata

- Packet id: `plan-120`
- Packet title: Algebraic Missing-Piece Architecture and Missing-Part Design
- Status: (see frontmatter)
- Owner/model: investigator (single) / orchestration review / owner adoption
- Date: 2026-12-06
- Packet type: investigation
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval before dossier; owner design adoption before Plan 121
- Depends on: `plan-98`
- Expected artifacts: `scope-proposal.md`, `algebraic-architecture.md`, `family-2-missing-part-design.md`, reproducible report-local exact check, and `progress.md` under `reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/`

## Goal

Establish a unified, non-bloating algebraic reasoning architecture for FractionFlow: (1) consolidate expansive missing-piece recipes across equivalence, addition, subtraction, multiplication, mixed numbers, and balance into **4 learner-facing chooser families** (`DECISION-035`), (2) define the shared `src/math/` exact integer-solvability & multi-solution contract (`DECISION-028`), (3) design the Tier 2 O(1) **unpartitioned schematic tape/bar diagram**, **2-column equivalence/ratio table**, and **Small-Number Parallel Worked Analogy** Help grammar (`DECISION-055`), and (4) produce the concrete task design and initial slice for **Family 2 (Find a missing numerator or denominator)**.

## Non-goals

- Implementing `src/` code, UI components, or chooser routes (owned by `plan-121` and `plan-122`).
- Modifying Plan 107's historical `v31`/`v33` missing-fraction replay semantics.
- Admitting banks or deploying.

## Depends on

- `plan-98` (`complete`): establishes the initial missing-fraction design (`□ + a/b = c/d`, `a/b − □ = c/d`, standalone zero, equivalence grading). Also builds on the accepted Plan 107 staged implementation (`reports/development/plan-107-missing-fraction-implementation/repair-01-pinned-review.md`).

## Why this packet exists

Plan 98/107 currently supports only missing whole fractions in `□ + a/b = c/d` and `a/b − □ = c/d`. Expanding into missing numerators (`1/4 + ___/8 = 1/2`, `1/4 + ___/3 = 7/12`), missing denominators (`1/4 + 1/___ = 7/12`), missing parts in mixed numbers (`1 3/8 + 2 ___/8 = 4 1/8`), equivalence slots (`3/4 = 9/___`), multiplicative unknowns (`3/4 × ___/3 = 1/2`), two-sided balance (`1/2 + 1/4 = ___ + 1/8`), and open inequalities (`1/2 + ___/8 < 1`) opens a large space. Without upfront family consolidation and an O(1) schematic visual/solvability architecture, the chooser would explode and dense unit grids would fail on `360px` screens.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-004`, `DECISION-016`, `DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- `reports/orchestration/three-tier-representation-policy-research.md`
- `src/math/plan107-missing-fraction.js`
- `docs/development/plan-98-fraction-missing-quantities-design.md`
- `reports/development/plan-107-missing-fraction-implementation/repair-01-pinned-review.md`

Contracts this packet must preserve:

- Chooser restraint (`DECISION-035`): consolidate recipes under at most 4 learner-facing chooser goals (never 15–20 recipe buttons).
- Exact integer-solvability and truth (`DECISION-028`): every authored blank must have exact valid solution(s) within stated domain rules (positive integers for denominators/numerators, non-negative whole parts where applicable), and every mathematically valid response is accepted.
- Three-tier representation policy (`DECISION-055`): O(1) schematic tape diagrams, 2-column equivalence/ratio tables, and vertically stacked Small-Number Parallel Worked Analogies instead of dense unit grids.
- Grade 2–3 learner prose rules (`DECISION-004`) and house-style controls (`docs/design/episode-presentation-contract.md`).

## Scope

### In scope

- Report-only investigation and design artifacts in `reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/`.
- Reproducible report-local Node check script verifying exact solvability, multi-solution cases, rejected unsolvable/non-integer equations (e.g., `1/2 + 2/___ = 5/6` where `2/d = 1/3` has no positive integer `d`), and uniqueness across the proposed Family 2 slice.

### Out of scope

- Any edits to `src/`, `tests/`, `docs/decision-log.md`, or `docs/development/` packet statuses.
- Live preview routes or production admission.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-120` and pin baseline HEAD.
- Write `reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/scope-proposal.md` with a **Hypothesis & Falsification Table** covering rival design choices (e.g., 4 consolidated chooser families vs. 3 without open inequalities; unpartitioned tape diagram + ratio table vs. staged rename-then-solve vs. symbolic-only Help; single missing-integer input inside the fraction slot vs. full-fraction entry; placement of reverse fraction-of-a-set `2/3 of ___ = 14`), stating the exact observation that would falsify each.
- Stop for orchestration approval before writing the dossier.

### Requirement 1 — 4-family chooser architecture, O(1) schematic grammar, and solvability contract

Required behavior:

- Define the **4 consolidated algebraic chooser families**:
  1. **Find a missing fraction** (Family 1 — extends Plan 107 with missing minuend `□ − a/b = c/d`, mixed-number unknowns `1 2/3 + □ = 3 1/6`, and later multiplicative whole factors `□ × 3/4 = 1/2`).
  2. **Find a missing numerator or denominator** (Family 2 — equivalence/form conversion, additive missing numerator in finer/coarser units, additive missing denominator, mixed-number missing whole/numerator, and later multiplicative missing numerator/denominator).
  3. **Balance an equation** (Family 3 — two-sided balance `1/2 + 1/4 = ___ + 1/8`, cross-operation balance, repeated-unknown equal splitting `□ + □ = 3/4`).
  4. **Make an inequality true** (Family 4 — open-ended constrained inequalities `1/2 + ___/8 < 1`, `3/4 × ___/5 > 3/4`).
  Explicitly surface owner forks on: (a) whether **reverse fraction-of-a-set** (`___/5 of 20 = 12`, `2/3 of ___ = 14`) belongs inside Families 1/2 or a separate multiplicative slot, and (b) whether Family 4 ships in `plan-122` or defers behind Families 1–3.
- Specify the **O(1) Tier 2 schematic grammar**:
  - Unpartitioned labeled tape/bar diagram (showing part + `?` = total, or difference bar) with exact linear ARIA/text equivalent and zero pre-Check answer leakage.
  - Compact 2-column equivalence/ratio table (`4/12 → 1/?`) for missing-denominator and equivalence steps.
  - Vertically stacked Small-Number Parallel Worked Analogy for Level-2 Help.
- Specify the shared `src/math/` exact solver & authoring-validator contract (positive-integer solvability proofs, zero-value rules, rejection of impossible integer-slot equations, and multi-answer handling).

### Requirement 2 — Family 2 concrete task design and first slice

Required behavior:

- Detail learner journey, inline slot input UX (single editable numerator or denominator slot inside the stacked fraction, Enter-to-Check, focus, retry, and `360px / 200%` layout expectations), Help, and post-Check explanation (`DECISION-054`) for Family 2's core sub-recipes:
  - Equivalence & mixed-improper missing piece (`2/3 = ___/12`, `3/4 = 9/___`, `2 ___/4 = 11/4`, `1 2/___ = 7/5`)
  - Additive missing numerator in finer/coarser units (`1/4 + ___/8 = 1/2`, `1/4 + ___/3 = 7/12`, `5/6 − ___/3 = 1/6`, `___/4 − 1/8 = 5/8`)
  - Additive missing denominator with unit and non-unit fixed numerators (`1/4 + 1/___ = 7/12`, `1/6 + 2/___ = 5/6`, `5/6 − 1/___ = 1/2`)
  - Mixed-number missing whole or numerator (`___ 1/4 + 1 3/4 = 4`, `1 3/8 + 2 ___/8 = 4 1/8`, `3 1/4 − 1 ___/4 = 1 3/4`)
- Provide a vetted **10–12 item first slice** across these sub-recipes plus the reproducible report-local exact-solvability check script (including negative tests for unsolvable/non-integer equations).

## Validation Checklist

- [ ] `scope-proposal.md` (with Hypothesis & Falsification Table) approved at Requirement 0 before drafting the dossier.
- [ ] `algebraic-architecture.md` and `family-2-missing-part-design.md` cover all 4 families, O(1) schematics, solvability contract, and owner forks.
- [ ] Reproducible report-local exact check runs and verifies all Family 2 records and negative unsolvable cases.
- [ ] Progress report exists at `reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/progress.md`.
- [ ] No source files or unrelated files were changed.
- [ ] Approval gate is honored (stops before owner adoption; does not start `plan-121`).

## Stop Conditions

Stop and report to the orchestrator if:

- `node scripts/dev/plan-status.js check plan-120` fails.
- An equivalence or missing-denominator recipe reveals ambiguity in `DECISION-028` (e.g., whether `___/6` should accept `0` or non-reduced whole-number answers) that requires an explicit owner policy call—surface it cleanly as a fork.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner notes.
- Never declare the design "accepted," "complete," or "ready to ship."
- Report against actual exact checks and falsification criteria, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables inside `reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/` with `progress.md` last; never push.

## Progress Report

`reports/development/plan-120-algebraic-missing-piece-architecture-and-family-2-design/progress.md`

Minimum contents: baseline commit, Requirement 0 disposition, files created, Hypothesis & Falsification summary, exact check outputs, unresolved owner decisions for the review queue, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
