---
id: plan-122
title: Equation Balance, Open Inequalities and Multiplicative Algebra
status: draft
depends_on: [plan-116, plan-119, plan-121]
gate: "Fill [GATE-116], [GATE-119], and [GATE-121] markers before promotion. Separate owner design review of Family 3/4 and multiplicative recipes at Requirement 0 before source. Pinned rendered review and explicit ordinary admission separate from deployment."
superseded_by: null
resolution: null
summary: >-
  Extend the algebraic family set with two-sided equation balance (Family 3), multiplicative missing-piece recipes across Families 1 and 2, and open-ended constrained inequalities (Family 4) on O(1) schematic visuals.
---
# Plan 122 — Equation Balance, Open Inequalities and Multiplicative Algebra

## Packet Metadata

- Packet id: `plan-122`
- Packet title: Equation Balance, Open Inequalities and Multiplicative Algebra
- Status: (see frontmatter)
- Owner/model: implementer (single) / orchestration verification / owner design gate + rendered review + ordinary admission
- Date: 2026-12-06
- Packet type: feature
- Mutation level: source-data and local integration
- Approval gate: Fill `[GATE-116]`, `[GATE-119]`, `[GATE-121]` markers; owner design adoption at Requirement 0 before source; pinned rendered review + explicit ordinary admission; deployment separate
- Depends on: `plan-116`, `plan-119`, `plan-121`
- Expected artifacts: `design-and-mechanism.md` (with Hypothesis & Falsification table for Family 3/4), exact `src/math/` balance/inequality/multiplicative solvers, stacked balance-bar & inequality boundary visuals, curated held banks (≥30 per admitted family) with diversity ledgers, replay tests, pinned DEV preview, and `progress.md` under `reports/development/plan-122-equation-balance-open-inequalities-and-multiplicative-algebra/`

## Goal

Complete the upper tier of FractionFlow's algebraic expansion by integrating multiplication and comparison mechanics into the algebraic framework: (1) **Family 3 — Balance an equation** (`1/2 + 1/4 = ___ + 1/8`, `2/3 + 1/6 = 1 − ___`, `3/4 × ___ = 1/2 + 1/4`, `□ + □ = 3/4`) using two stacked equal-length O(1) schematic bars; (2) **Multiplicative missing-piece recipes** folded cleanly into Families 1 and 2 (`□ × 3/4 = 1/2`, `___ × 2/5 = 6/5`, `___/5 × 2/3 = 8/15`, `3/4 × ___/3 = 1/2`, `2/___ × 3/4 = 1/2`, and reverse fraction-of-a-set `2/3 of ___ = 14`, `___/5 of 20 = 12`); and (3) **Family 4 — Make an inequality true** (`1/2 + ___/8 < 1`, `3/4 × ___/5 > 3/4`) with exact open-ended integer grading (`DECISION-028`) and post-Check sparse benchmark-line boundary feedback.

## Non-goals

- Creating separate top-level chooser buttons for every individual recipe (must stay consolidated under the adopted chooser map `[GATE-120-CHOOSER]`).
- Breaking or altering Plan 121 Families 1/2 additive replay, Plan 116 multiplication, or Plan 119 comparison.
- Enabling production chooser defaults without explicit owner ordinary admission.
- Deploying or pushing.

## Depends on

- `plan-116` (`draft`): supplies exact `a/b × c/d` product math (`[GATE-116-BASELINE]`).
- `plan-119` (`draft`): supplies O(1) sparse benchmark-line renderer and generalized relation helpers (`[GATE-119-BENCHMARK-LINE]`).
- `plan-121` (`draft`): supplies shared algebraic solver/inline-slot/O(1) tape foundation (`[GATE-121-ALGEBRA-CORE]`) and confirms `[GATE-120-REVERSE-SET]` / `[GATE-120-FAMILY4]` owner dispositions.

## Why this packet exists

Elementary learners often treat `=` as "compute the answer next" rather than relational equality (`1/2 + 1/4 = ___ + 1/8`), and struggle to connect multiplication, fraction-of-a-set, and inequalities inversely. Unifying equation balance, multiplicative missing pieces, and constrained open inequalities on top of `plan-116`, `plan-119`, and `plan-121` leverages shared math and O(1) schematic components without duplicating infrastructure.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- `reports/orchestration/three-tier-representation-policy-research.md`
- Closed `plan-116`, `plan-119`, `plan-120`, and `plan-121` design/implementation artifacts (`[GATE-116-BASELINE]`, `[GATE-119-BENCHMARK-LINE]`, `[GATE-120-REVERSE-SET]`, `[GATE-120-FAMILY4]`, `[GATE-121-ALGEBRA-CORE]`)

Contracts this packet must preserve:

- `[GATE-120-CHOOSER]` & `DECISION-035`: multiplicative missing pieces fold into Families 1 & 2 (with reverse fraction-of-a-set placed per `[GATE-120-REVERSE-SET]`), keeping chooser goals bounded.
- `DECISION-028`: Open-ended inequalities accept **every** mathematically valid integer (and reject non-positive/zero-denominator/invalid entries cleanly) with a truthful post-Check explanation showing the exact boundary (e.g., `n < 4`, so `1`, `2`, or `3` all make `1/2 + n/8 < 1` true).
- `DECISION-055`: Stacked equal-length O(1) schematic bars for balance, open-area rectangle / ratio table for multiplicative unknowns, and sparse benchmark line for inequality bounds; linear ARIA/text parity throughout.
- Historical replay and Plan 112 selection-contract compliance (`[GATE-112-SELECTION]`).

## Scope

### In scope

- Design-gate proposal at Requirement 0 (including falsification table for Family 3/4 UX and boundary explanations) + owner adoption gate prior to source work.
- Exact `src/math/` balance, repeated-unknown (`□ + □ = 3/4`), multiplicative missing-piece (including simplification/cancellation cases), reverse fraction-of-a-set, and open-inequality grading & validation helpers.
- Stacked balance-bar visual, multiplicative open-area/ratio-table Help wiring, and post-Check benchmark-line boundary display for Family 4.
- Curated ≥30-item held banks (Family 3, Family 4 if `[GATE-120-FAMILY4]` stays in scope, and multiplicative additions to Families 1/2), diversity ledgers, replay tests, held DEV review (`?review-plan122=1`), and mounted browser verification.

### Out of scope

- Multi-variable systems or negative/irrational solutions.
- Enabling production chooser defaults without explicit owner admission.

## Implementation Requirements

### Requirement 0 — Design & mechanism gate (propose and stop)

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-122`, verify `[GATE-116]`, `[GATE-119]`, and `[GATE-121]` markers are filled, and pin baseline HEAD.
- Write `reports/development/plan-122-equation-balance-open-inequalities-and-multiplicative-algebra/design-and-mechanism.md` covering:
  1. **Hypothesis & Falsification Table** for Family 3 (stacked balance bars vs. symbolic balance; repeated-unknown `□ + □ = 3/4` interaction), Family 4 (open integer grading + post-Check boundary cue vs. pre-Check leakage risk), and multiplicative cancellation cases (`3/4 × ___/3 = 1/2`).
  2. Exact `src/math/` APIs, replay schema versions, chooser placement per `[GATE-120-REVERSE-SET]` / `[GATE-120-FAMILY4]`, initial sample slices, and shared-file ownership.
- **Stop for explicit owner design adoption and orchestration mechanism approval before editing `src/`** (if Family 3/4 design forks prove substantial, orchestration may split design into its own report-only packet here).

### Requirement 1 — Exact balance, multiplicative, and open-inequality engine + O(1) visuals

Required behavior:

- Implement exact `BigInt` grading and authoring validation for two-sided balance, repeated-unknown splitting (`□ + □ = 3/4`), multiplicative missing factor/numerator/denominator (including cancellation cases), reverse fraction-of-a-set, and open-ended constrained inequalities (verifying both accepted boundary integers and rejected boundary/off-by-one values).
- Implement the two-row stacked equal-length O(1) schematic bar visual for Family 3 and post-Check benchmark-line boundary reveal for Family 4, preserving linear text parity and `360px / 200%` text fit.

### Requirement 2 — Held 30-item banks, replay, and mounted verification

Required behavior:

- Curate ≥30 distinct tasks for each new bank (and add balanced multiplicative tiers to Families 1/2 without breaking existing Family 1/2 replay), verified by automated uniqueness and solvability ledgers.
- Wire into Plan 112's selection/replay contract in held DEV review, run mounted browser verification across desktop, Chromebook, `360px` normal, and `360px / 200%` text in picture and text views, and preserve all prior packet replay suites.
- Enable ordinary defaults only after explicit owner ordinary-admission approval; verify clean production build afterward.

## Validation Checklist

- [ ] `[GATE-116]`, `[GATE-119]`, and `[GATE-121]` markers filled before promotion; Requirement 0 owner design & mechanism approval obtained before `src/` edits.
- [ ] Exact solvability, multi-solution inequality boundary tests, renderer-purity, and replay tests pass (including Plans 116, 119, and 121 replay).
- [ ] Diversity ledgers prove ≥30 meaningfully distinct tasks per bank.
- [ ] Mounted browser verification passes across desktop, `360px` normal, and `360px / 200%` text in picture and text views.
- [ ] `npm run build` (excluding DEV route) and `node scripts/dev/plan-status.js lint` pass.
- [ ] Progress report exists at `reports/development/plan-122-equation-balance-open-inequalities-and-multiplicative-algebra/progress.md`.
- [ ] Approval gates honored (no unapproved ordinary admission or deployment).

## Stop Conditions

Stop and report to the orchestrator if:

- Any upstream `[GATE-*]` marker is unfilled or `[GATE-120-FAMILY4]` defers Family 4 out of this packet.
- Family 3/4 design questions require splitting into a dedicated report-only design packet at Requirement 0.
- Stacked two-sided equation bars or inequality boundary visuals fail `360px / 200%` text fit.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner notes.
- Never declare the packet "complete" or "ready to ship."
- Report against actual diversity, boundary-grading, replay, and mounted evidence, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables by explicit path with `progress.md` last; never push.

## Progress Report

`reports/development/plan-122-equation-balance-open-inequalities-and-multiplicative-algebra/progress.md`

Minimum contents: baseline commit, Requirement 0 owner/orchestration disposition, files changed, diversity & fit ledger summary, replay/browser verification results and limits, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
