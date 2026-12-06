---
id: plan-119
title: Expression Comparison and Scaling Implementation
status: draft
depends_on: [plan-112, plan-118]
gate: "Fill [GATE-118] and [GATE-112] markers before promotion. Requirement 0 mechanism approval before source. Pinned rendered review and explicit ordinary admission before enabling defaults; deployment separate."
superseded_by: null
resolution: null
summary: >-
  Implement the generalized exact relation and rationale engine, O(1) sparse benchmark number line, house-style relation controls, and held 30-item banks for expression comparison and multiplication scaling wired to Plan 112 selection.
---
# Plan 119 — Expression Comparison and Scaling Implementation

## Packet Metadata

- Packet id: `plan-119`
- Packet title: Expression Comparison and Scaling Implementation
- Status: (see frontmatter)
- Owner/model: implementer (single) / orchestration verification / owner rendered review + ordinary admission
- Date: 2026-12-06
- Packet type: feature
- Mutation level: source-data and local integration
- Approval gate: Fill `[GATE-118]` and `[GATE-112]` markers; Requirement 0 mechanism gate; pinned rendered review + explicit ordinary admission; deployment separate
- Depends on: `plan-112`, `plan-118`
- Expected artifacts: `mechanism.md`, generalized exact `src/math/` comparison/rationale module, O(1) sparse benchmark-line renderer, ≥30-item bank(s) with diversity ledger, replay tests, pinned DEV preview, and `progress.md` under `reports/development/plan-119-expression-comparison-and-scaling-implementation/`

## Goal

Implement the adopted `plan-118` design for generalized expression comparison (`< / = / >`) and multiplication scaling: pure exact `src/math/` comparison and rationale derivation, an O(1) sparse benchmark number line (`DECISION-055`) with linear text parity, house-style relation controls (`docs/design/episode-presentation-contract.md`), held ≥30-item bank(s) per adopted mode wired to Plan 112's selection contract, and pinned DEV review.

## Non-goals

- Modifying or breaking historical Plan 103 (`plan103-benchmark.js` v1) memberships or replay.
- Implementing open-ended fill-in-the-blank inequalities (`___` inside `<` / `>`, owned by `plan-122`).
- Enabling production chooser defaults without explicit owner ordinary admission.
- Deploying or pushing.

## Depends on

- `plan-112` (`in-progress`): provides the shared ordinary selection, per-bank fit, and visit-manifest replay contract (`[GATE-112-SELECTION]`).
- `plan-118` (`draft`): must reach owner adoption and fill `[GATE-118-*]` placeholders before this packet promotes to `ready`.

## Why this packet exists

Turns the generalized inequality and multiplication-scaling design into exact, replay-safe, accessible FractionFlow activities backed by O(1) sparse benchmark visuals and ≥30 curated problems per mode.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-053`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- Adopted `plan-118` dossier (`[GATE-118-MODES]`, `[GATE-118-VISUAL]`, `[GATE-118-HELP]`)
- Plan 112 selection & replay contract (`[GATE-112-SELECTION]`)
- `src/math/plan103-benchmark.js`

Contracts this packet must preserve:

- `[GATE-118-MODES]`: Adopted chooser separation/grouping for **Reason & Scale** and **Compute & Compare**.
- `[GATE-118-VISUAL]`: O(1) sparse benchmark number line / relative-scaling visual, reveal timing (never leaking `< / = / >` before Check), and exact linear ARIA/text equivalent.
- `[GATE-118-HELP]`: Adopted mode-specific Help policy.
- `[GATE-112-SELECTION]`: Versioned bank membership (≥30 distinct mathematical tasks per bank), immutable visit replay, and per-viewport fit certification.
- House presentation contract: `< / = / >` radio group, outlined Help ahead of primary blue Check/Next, **That's right.** + rationale above outcome, keyboard & `>= 44px` target compliance.

## Scope

### In scope

- `src/math/` generalized exact expression evaluation (`+`, `−`, `×`, proper & mixed where adopted) and rationale derivation, keeping `plan-103` v1 untouched/compatible.
- `src/content/`, `src/interaction/`, and `src/render/` modules for the generalized comparison/scaling activity and O(1) sparse benchmark visual.
- ≥30-item curated banks per adopted mode, diversity ledger, replay round-trip tests, and Plan 112 held-review wiring (`?review-plan119=1`).
- Mounted verification at desktop, Chromebook, `360px` normal, and `360px / 200%` text in picture and text views.

### Out of scope

- Enabling ordinary production defaults prior to owner admission.
- Open-ended algebraic inequality blanks (`plan-122`).

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-119`, confirm all `[GATE-118-*]` and `[GATE-112-*]` markers are filled, and pin baseline HEAD.
- Write `reports/development/plan-119-expression-comparison-and-scaling-implementation/mechanism.md` documenting exact math APIs, record schemas, replay version numbers, chooser wiring, shared-file ownership, and DEV review isolation.
- Stop for orchestration mechanism approval before editing `src/`.

### Requirement 1 — Exact generalized comparison engine and O(1) sparse benchmark visual

Required behavior:

- Implement exact `BigInt` evaluation and `< / = / >` classification across all adopted expression shapes (`[GATE-118-MODES]`), preserving Plan 103's existing v1 validator and replay untouched.
- Implement the O(1) sparse benchmark number line / relative-scaling visual and linear text alternative (`[GATE-118-VISUAL]`), ensuring zero `< / = / >` leakage prior to Check and clean layout at `360px / 200%` text.
- Implement mode-appropriate Help (`[GATE-118-HELP]`) and house-style controls (`docs/design/episode-presentation-contract.md`).

### Requirement 2 — Curated 30-item bank(s), replay, and Plan 112 integration

Required behavior:

- Curate ≥30 distinct normalized tasks per adopted mode, covering scaling `< 1 / = 1 / > 1`, flexible benchmarks, compensation comparisons, tight inequalities, and exact ties (`=`), verified by automated uniqueness and exactness audits.
- Wire into Plan 112's selection/replay contract in held DEV review, run mounted browser verification across all 4 viewport/view configs (wrong attempt, Help, draft/view switch, keyboard Check, Next, Back to start), and produce a per-bank fit & diversity ledger.
- Enable production defaults only after explicit owner ordinary-admission approval; verify clean production build afterward.

## Validation Checklist

- [ ] `[GATE-118-*]` and `[GATE-112-*]` markers filled before promotion; Requirement 0 `mechanism.md` approved before `src/` edits.
- [ ] Exact math, uniqueness, replay round-trip, and historical `plan-103` regression tests pass.
- [ ] Diversity ledger proves ≥30 meaningfully distinct tasks per adopted bank.
- [ ] Mounted browser verification passes across desktop, `360px` normal, and `360px / 200%` text in picture and text views, with zero pre-Check answer leakage.
- [ ] `npm run build` (excluding DEV route) and `node scripts/dev/plan-status.js lint` pass.
- [ ] Progress report exists at `reports/development/plan-119-expression-comparison-and-scaling-implementation/progress.md`.
- [ ] Approval gates honored (no unapproved ordinary admission or deployment).

## Stop Conditions

Stop and report to the orchestrator if:

- Any `[GATE-118-*]` or `[GATE-112-*]` marker is unfilled.
- Any adopted rationale or Help prompt leaks the relation or fails `360px / 200%` fit.
- Historical `plan-103` tests or replay break.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner notes.
- Never declare the packet "complete" or "ready to ship."
- Report against actual mounted/math verification and diversity evidence, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables by explicit path with `progress.md` last; never push.

## Progress Report

`reports/development/plan-119-expression-comparison-and-scaling-implementation/progress.md`

Minimum contents: baseline commit, Requirement 0 disposition, files changed, diversity & fit ledger summary, replay/browser verification results and limits, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
