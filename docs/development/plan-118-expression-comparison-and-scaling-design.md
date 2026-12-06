---
id: plan-118
title: Expression Comparison and Multiplication Scaling Design
status: draft
depends_on: [plan-103]
gate: "Requirement 0 scope approval before dossier. Owner adopts chooser mode split, sparse benchmark-line visual, Help policy, and first batches before Plan 119."
superseded_by: null
resolution: null
summary: >-
  Generalize Plan 103 benchmark prediction into two distinct inequality-comparison modes (Reason & Scale vs. Compute & Compare) covering flexible benchmarks, multiplication scaling, and exact expression-vs-fraction comparisons on an O(1) sparse benchmark line.
---
# Plan 118 — Expression Comparison and Multiplication Scaling Design

## Packet Metadata

- Packet id: `plan-118`
- Packet title: Expression Comparison and Multiplication Scaling Design
- Status: (see frontmatter)
- Owner/model: investigator (single) / orchestration review / owner adoption
- Date: 2026-12-06
- Packet type: investigation
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval before dossier; owner design adoption before Plan 119
- Depends on: `plan-103`
- Expected artifacts: `scope-proposal.md`, `task-design.md`, `recipe-and-first-slice.md`, reproducible report-local exact check, and `progress.md` under `reports/development/plan-118-expression-comparison-and-scaling-design/`

## Goal

Generalize `plan-103` (`a/b + c/d □ 1`) into a broader `< / = / >` expression-comparison family covering addition, subtraction, and multiplication against arbitrary target fractions, benchmarks (`1/2, 1, 1 1/2, 2`), and paired expressions—explicitly separating structural/scaling estimation (**Reason & Scale**) from exact calculation (**Compute & Compare**), backed by an O(1) sparse benchmark number line under `DECISION-055`.

## Non-goals

- Implementing `src/` code, UI components, or chooser routes (owned by `plan-119`).
- Altering historical `plan-103` records, semantics, or replay.
- Including open-ended fill-in-the-blank inequalities (`1/2 + ___/8 < 1`, owned by `plan-122`).
- Admitting banks or deploying.

## Depends on

- `plan-103` (`complete`): provides `src/math/plan103-benchmark.js` and the benchmark `< / = / >` prediction baseline.

## Why this packet exists

Right now `src/math/plan103-benchmark.js` hardcodes `operation === 'add'` and `benchmark === 1` with `gap`/`half` cues. Two major instructional opportunities sit just beyond that boundary: (1) **multiplication as scaling** and flexible benchmarks (`3/4 × 5/6 □ 5/6`, `5/4 × 2/3 □ 2/3`, `7/8 + 5/6 □ 2`), where structural reasoning avoids brute-force arithmetic, and (2) **compute-and-compare** inequalities (`1/3 + 1/4 □ 2/3`, `3/4 × 2/3 □ 5/8`), where learners evaluate an expression and compare to a specified fraction. Mixing both silently under one chooser button risks pushing learners to brute-force scaling problems or leaving them unsupported on tight exact comparisons.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-016`, `DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-053`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- `reports/orchestration/three-tier-representation-policy-research.md`
- `src/math/plan103-benchmark.js`
- `docs/development/plan-103-fraction-benchmark-prediction.md`

Contracts this packet must preserve:

- Reuses Plan 45/62's `< / = / >` relation-choice presentation grammar (outlined Help before relation choices, primary blue Check/Next, **That's right.** + concise rationale above outcome).
- Three-tier policy (`DECISION-055`): use an O(1) sparse benchmark number line (`0, 1/2, 1, 1 1/2, 2` or factor-anchored line for scaling) rather than dense `1/n` tick lattices.
- Chooser restraint (`DECISION-035`): clean learner-goal labels without specification jargon.
- Exact rational evaluation in `src/math/` with zero floating-point comparison ambiguity.

## Scope

### In scope

- Report-only investigation and design artifacts inside `reports/development/plan-118-expression-comparison-and-scaling-design/`.
- Reproducible report-local Node check script validating exact `< / = / >` truth, rationale generation, and uniqueness across proposed candidate batches.

### Out of scope

- Any edits to `src/`, `tests/`, `docs/decision-log.md`, or `docs/development/` packet statuses.
- Implementing or admitting live preview routes.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-118` and pin baseline HEAD.
- Write `reports/development/plan-118-expression-comparison-and-scaling-design/scope-proposal.md` with a **Hypothesis & Falsification Table** comparing rival designs (e.g., two separate chooser goals **Reason & Scale** vs. **Compute & Compare** vs. one combined chooser; sparse benchmark line vs. symbolic-only; optional scratch/equivalence Help on Compute & Compare vs. no-calculation Help only) and naming the observation that would falsify each.
- Stop for orchestration approval before writing the dossier.

### Requirement 1 — Two-mode cognitive architecture and O(1) visual design

Required behavior:

- Specify **Mode A — Reason & Scale** (no full computation required):
  1. *Multiplication as scaling:* `a/b × c/d □ c/d` (`< 1`, `= 1`, `> 1` multipliers, including `4/4`, `5/4`, improper/mixed multipliers, and zero-product boundary if warranted).
  2. *Flexible benchmarks:* addition/subtraction expressions anchored to `1/2`, `1`, `1 1/2`, or `2`.
  3. *Structural / compensation expression-vs-expression:* `2/5 + 3/8 □ 2/5 + 1/2`, `4/7 × 2/3 □ 4/7 × 3/4`, `5/6 − 1/4 □ 5/6 − 1/3`.
- Specify **Mode B — Compute & Compare**:
  - `a/b op c/d □ target` across `+`, `−`, `×` (plus optional mixed-number operands), including tight inequalities and exact `=` ties (e.g., `1/3 + 1/4 □ 2/3`, `3/4 × 2/3 □ 5/8`, `2/5 + 3/10 □ 7/10`).
- Design the **O(1) sparse benchmark line / relative-scaling visual** (when shown—e.g., post-Check reveal vs. optional Help, never leaking `< / = / >` before Check!) and exact linear text equivalent, plus Help copy/scaffolding differences between Mode A and Mode B.

### Requirement 2 — Generalized exact schema, chooser taxonomy, and initial batches

Required behavior:

- Propose a generalized immutable `src/math/` record schema (compatible with preserving `plan-103` v1 records separately) with deterministic relation and rationale derivation, exact tie handling, and task-aware duplicate rejection.
- Recommend exact learner-facing chooser placement (`DECISION-035`: e.g., extending or pairing beside `Estimate against 1`, rather than exploding the chooser).
- Deliver a vetted **8–10 item first batch per mode** plus a reproducible report-local Node check script verifying all exact relations, rationales, and no duplicates.

## Validation Checklist

- [ ] `scope-proposal.md` (with Hypothesis & Falsification Table) approved at Requirement 0 before drafting the dossier.
- [ ] `task-design.md` and `recipe-and-first-slice.md` exist and clearly separate structural scaling/estimation from exact calculation.
- [ ] Reproducible report-local exact check runs and verifies all proposed records, exact ties, and rejected malformed cases.
- [ ] Progress report exists at `reports/development/plan-118-expression-comparison-and-scaling-design/progress.md`.
- [ ] No source files or unrelated files were changed.
- [ ] Approval gate is honored (stops before owner adoption; does not start `plan-119`).

## Stop Conditions

Stop and report to the orchestrator if:

- `node scripts/dev/plan-status.js check plan-118` fails.
- Generalizing `plan-103` appears to require breaking existing Plan 103 replay or bank membership.
- Settled `DECISION-053` / `DECISION-055` rules conflict with a proposed Help or reveal timing.

Implementer authority boundaries:

- Do not set packet completion status or edit orchestrator/owner notes.
- Do not declare the design "accepted," "complete," or "ready to ship."
- Report against actual exact checks and falsification criteria, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables inside `reports/development/plan-118-expression-comparison-and-scaling-design/` with `progress.md` last; never push.

## Progress Report

`reports/development/plan-118-expression-comparison-and-scaling-design/progress.md`

Minimum contents: baseline commit, Requirement 0 disposition, files created, Hypothesis & Falsification summary, exact check outputs, unresolved owner decisions for the review queue, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
