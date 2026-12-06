---
id: plan-115
title: Fraction by Fraction Multiplication and Open-Area Bridge Design
status: draft
depends_on: [plan-100]
gate: "Requirement 0 scope approval before dossier. Owner adopts the Tier 1 model, Tier 1-to-Tier 2 open-area bridge, scaling notice beat, and first batch before Plan 116."
superseded_by: null
resolution: null
summary: >-
  Design proper-fraction multiplication, an optional scaling prediction beat, and the Tier 1-to-Tier 2 open-area rectangle bridge with small-number parallel analogies for larger denominators and mixed-fraction products.
---
# Plan 115 — Fraction by Fraction Multiplication and Open-Area Bridge Design

## Packet Metadata

- Packet id: `plan-115`
- Packet title: Fraction by Fraction Multiplication and Open-Area Bridge Design
- Status: (see frontmatter)
- Owner/model: investigator (single) / orchestration review / owner adoption
- Date: 2026-12-06
- Packet type: investigation
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval before dossier; owner design adoption before Plan 116
- Depends on: `plan-100`
- Expected artifacts: `scope-proposal.md`, `task-design.md`, `bridge-and-recipe-spec.md`, reproducible report-local exact check, and `progress.md` under `reports/development/plan-115-fraction-by-fraction-multiplication-design/`

## Goal

Design fraction-by-fraction multiplication (`a/b × c/d`, including mixed-number factors in Tier 2) under `DECISION-055`'s three-tier representation policy, settling the Tier 1 partitioned visual model, the Tier 1 → Tier 2 open-area Bridge episode, an explicit scaling-direction prediction option, vertically stacked small-number parallel analogies for Level-2 Help, and a compact first implementation slice for owner adoption.

## Non-goals

- Implementing `src/` code, CSS, or production/DEV chooser routes (owned by `plan-116` and `plan-117`).
- Modifying existing Plan 100 whole-number-by-fraction or fraction-of-a-set episodes.
- Enabling ordinary chooser admission or production deployment.
- Claiming empirical efficacy from literature alone without FractionFlow rendered review.

## Depends on

- `plan-100` (`complete`): establishes exact fraction product math (`src/math/plan100-products.js`), structured mixed/improper entry UX, and FractionFlow's house presentation baseline for multiplication.

## Why this packet exists

FractionFlow currently multiplies fractions only by whole numbers (`plan-100`), leaving fraction × fraction (`3/4 × 2/3`) unaddressed. Naively drawing unit-accurate area grids breaks down rapidly as denominators grow (`5/6 × 3/8` = 48 cells on a 360px / 200%-text screen), while jumping straight to bare symbols removes visual grounding when arithmetic load spikes (`DECISION-055`). Meanwhile, learners frequently compute `a/b × c/d` procedurally while holding scaling misconceptions (`3/4 × 2/3 > 2/3`). A bounded design dossier is needed to settle these visual, pedagogical, and fit contracts before coding.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (especially `DECISION-008`, `DECISION-011`, `DECISION-016`, `DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- `reports/orchestration/three-tier-representation-policy-research.md`
- `src/math/plan100-products.js`
- `docs/development/plan-100-fraction-products-and-fractions-of-sets.md`

Contracts this packet must preserve:

- Strict unidirectional pipeline: mathematical truth and visual-fit eligibility live in `src/math/` and `src/content/`, never in the renderer.
- Three-tier representation policy (`DECISION-055`): Tier 1 partitioned → Tier 2 O(1) schematic → Tier 3 symbolic; three-control separation (`visualFitTier`, `problemStructure`, `scaffoldLevel`); frozen schedule per episode (`DECISION-034`); no mid-run visual flips.
- Any mathematically equivalent product response (e.g., `6/12` and `1/2`, or improper/mixed equivalents where allowed) is accepted (`DECISION-028`).
- Full `360px` / `200%` root text legibility, keyboard navigation, non-drag touch parity, and first-class accessible linear descriptions that never leak answers before Check.

## Scope

### In scope

- Report-only investigation and design artifacts inside `reports/development/plan-115-fraction-by-fraction-multiplication-design/`.
- Small reproducible report-local Node check verifying proposed exact product/equivalence cases and rejected invalid records.

### Out of scope

- Any edits to `src/`, `tests/`, `docs/development/` packet statuses, or `docs/decision-log.md`.
- Any live preview server, admission to `practice-types.js`, or deployment.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run preflight (`node scripts/dev/plan-status.js check plan-115`) and pin the committed source baseline.
- Write `reports/development/plan-115-fraction-by-fraction-multiplication-design/scope-proposal.md` naming:
  1. A **Hypothesis & Falsification Table** listing every rival design hypothesis (e.g., 2D unit-square grid vs. subdivided strip; direct product vs. scaling-direction Notice beat; open-area rectangle vs. bare symbolic; Tier 1 cell ceiling `b × d ≤ 24` and max side `≤ 6`) alongside the specific observation in rendered/fit/diagnostic testing that would falsify each.
  2. Exact files/modules to inspect and the owner decision forks to resolve.
- Stop for orchestration approval before writing `task-design.md` or `bridge-and-recipe-spec.md`.

### Requirement 1 — Tier 1 visual model and scaling-prediction comparison

Required behavior:

- Compare **2D unit-square area grid** (overlapping horizontal `a/b` and vertical `c/d` partitions) vs. **subdivided linear bar/strip** ("take `a/b` of a `c/d` strip") for Tier 1 (`b × d ≤ 24`, max side `≤ 6`, or justified tighter bound). Evaluate clarity of numerator × numerator overlap vs. denominator × denominator total parts, and linear ARIA/text parity.
- Evaluate adding a brief **scaling-direction prediction beat** before or alongside computation (*"Will `3/4 × 2/3` be less than, equal to, or greater than `2/3`?"*), weighing conceptual gain against episode length and comparing it to placing scaling intuition in post-Check feedback or Plan 118.
- Specify exact acceptance rules for unreduced vs. reduced products (`6/12` vs `1/2`) and post-Check equivalence/simplification explanation (`DECISION-054` house style).

### Requirement 2 — Tier 1 → Tier 2 Bridge, O(1) open-area models, and parallel analogy Help

Required behavior:

- Design the dedicated **Bridge episode** that transitions a small-number problem (e.g., `2/3 × 3/4`) from a partitioned grid to an unpartitioned labeled open rectangle with one active learner correspondence decision (`DECISION-055`).
- Specify **O(1) Tier 2 open-area layouts** for:
  1. Larger proper-fraction multiplication (e.g., `5/6 × 3/8`: single labeled rectangle without 48 interior grid lines).
  2. Mixed-number × fraction (e.g., `1 1/2 × 2/3`: 2-box partial-product rectangle splitting `1 × 2/3` and `1/2 × 2/3`, plus 4-box option if mixed × mixed is considered or explicitly deferred).
- Specify the **Small-Number Parallel Worked Analogy** for Level-2 Help (vertically stacked 4–6 cell partitioned model above the target with one alignment cue) and verify its `360px / 200%` text stacking geometry hypothesis.

### Requirement 3 — First slice, mathematical schema, and fit matrix

Required behavior:

- Recommend a compact **6–8 item first slice** for `plan-116` (covering unit × unit, unit × non-unit, non-unit × non-unit, reducible and irreducible products, and `× 1` or near-whole boundary) plus a `6–8` item Tier 2/bridge sample for `plan-117`.
- Specify the deterministic `src/math/` record schema, `visualFitTier` rules, and a reproducible report-local Node check script validating exact products, equivalent forms, and rejected invalid cases.
- Explicitly enumerate what remains untested until mounted browser/owner review (`plan-116`/`117`).

## Validation Checklist

- [ ] `scope-proposal.md` (with Hypothesis & Falsification Table) approved at Requirement 0 before drafting the dossier.
- [ ] `task-design.md` and `bridge-and-recipe-spec.md` exist and address all three requirements without skipping rival hypotheses.
- [ ] Reproducible report-local exact check runs and passes for all proposed records and negative cases.
- [ ] Progress report exists at `reports/development/plan-115-fraction-by-fraction-multiplication-design/progress.md`.
- [ ] No source files or unrelated files were changed.
- [ ] Approval gate is honored (stops before owner adoption; does not start `plan-116`).

## Stop Conditions

Stop and report to the orchestrator if:

- `node scripts/dev/plan-status.js check plan-115` fails.
- Resolving a model or domain boundary requires overriding `DECISION-055` or another settled decision.
- The investigator cannot determine a valid Tier 1 / Tier 2 legibility boundary without live CSS measurement (flag as a testable hypothesis for `plan-116`/`117` rather than guessing).

Implementer authority boundaries:

- Do not set packet completion status (`status: complete`) or edit orchestrator/owner disposition records.
- Do not declare the design "accepted," "complete," or "ready to ship."
- Report against the actual design questions and falsification criteria, not a proxy metric.
- Follow the repository's advisor-consultation declaration convention (`AGENTS.md` / implementer prompt).
- Commit scoped deliverables inside `reports/development/plan-115-fraction-by-fraction-multiplication-design/` with `progress.md` last; never push.

## Progress Report

`reports/development/plan-115-fraction-by-fraction-multiplication-design/progress.md`

Minimum contents: baseline commit pin, Requirement 0 disposition, files created, Hypothesis & Falsification summary, exact check commands and outputs, unresolved owner decisions to place in the owner review queue, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
