---
id: plan-117
title: Open-Area Bridge, Mixed Multiplication and 30-Item Bank
status: draft
depends_on: [plan-112, plan-116]
gate: "Fill [GATE-116] and [GATE-112] markers before promotion. Requirement 0 mechanism approval before source. Pinned rendered review and explicit ordinary admission before enabling defaults; deployment separate."
superseded_by: null
resolution: null
summary: >-
  Implement the Tier 1-to-Tier 2 open-area bridge episode, O(1) schematic area models for larger proper and mixed-fraction products, small-number parallel analogy Help, and 30-item bank expansion wired to Plan 112 selection.
---
# Plan 117 — Open-Area Bridge, Mixed Multiplication and 30-Item Bank

## Packet Metadata

- Packet id: `plan-117`
- Packet title: Open-Area Bridge, Mixed Multiplication and 30-Item Bank
- Status: (see frontmatter)
- Owner/model: implementer (single) / orchestration verification / owner rendered review + ordinary admission
- Date: 2026-12-06
- Packet type: feature
- Mutation level: source-data and local integration
- Approval gate: Fill `[GATE-116]` and `[GATE-112]` markers; Requirement 0 mechanism gate; pinned rendered review + explicit ordinary admission; deployment separate
- Depends on: `plan-112`, `plan-116`
- Expected artifacts: `mechanism.md`, Tier 2 open-area & bridge renderer/interaction code, ≥30-item curated bank(s) with diversity ledger, Plan 112 selection/replay integration, pinned DEV preview, and `progress.md` under `reports/development/plan-117-open-area-bridge-and-mixed-multiplication-bank/`

## Goal

Scale fraction × fraction multiplication beyond Tier 1 unit-grid bounds by delivering the adopted Tier 1 → Tier 2 open-area Bridge episode, O(1) open-area rectangles for larger denominators (e.g., `5/6 × 3/8`) and partial-product boxes for mixed × fraction (`1 1/2 × 2/3`), vertically stacked Small-Number Parallel Worked Analogy Level-2 Help, and ≥30 meaningfully distinct validated tasks wired to Plan 112's ordinary selection contract.

## Non-goals

- Allowing mid-run flips between Tier 1 grids and Tier 2 open rectangles based on random denominator draws (`DECISION-055`).
- Enabling ordinary production defaults before explicit owner admission.
- Modifying Plan 116 historical Tier 1 replay semantics.
- Deploying or pushing to remote.

## Depends on

- `plan-112` (`in-progress`): provides the shared ordinary selection, per-bank fit, and immutable visit-manifest replay contract (`[GATE-112-SELECTION]`).
- `plan-116` (`draft`): provides the verified `a/b × c/d` exact core, Tier 1 renderer, and historical Tier 1 replay baseline (`[GATE-116-BASELINE]`).

## Why this packet exists

Tier 1 unit-accurate grids hit `360px / 200%` legibility limits above modest denominators and cannot cleanly express mixed-number × fraction partial products. Implementing the O(1) Tier 2 open-area schematic model, explicit correspondence bridge, and parallel small-number Help fulfills `DECISION-055` and enables a ≥30-problem bank with genuine denominator and mixed-number variety.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-028`, `DECISION-034`, `DECISION-035`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- `reports/orchestration/three-tier-representation-policy-research.md`
- Adopted `plan-115` bridge/Tier-2 specification (`[GATE-115-BRIDGE]`, `[GATE-115-OPEN-AREA]`)
- Plan 112 ordinary selection & replay contract (`[GATE-112-SELECTION]`)

Contracts this packet must preserve:

- `[GATE-115-BRIDGE]`: Bridge episode explicitly transitions from a partitioned grid to a labeled open rectangle with one learner correspondence decision.
- `[GATE-115-OPEN-AREA]`: O(1) visual layout regardless of denominator size; vertically stacked Small-Number Parallel Worked Analogy in Level-2 Help.
- `[GATE-112-SELECTION]`: Versioned ordered bank membership with ≥30 distinct mathematical keys, immutable replay manifests, and per-viewport fit certification.
- House presentation rules (`docs/design/episode-presentation-contract.md`) and `DECISION-028` exact equivalence grading.

## Scope

### In scope

- Bridge episode interaction and rendering (`Tier 1 → Tier 2` correspondence).
- O(1) open-area rectangle renderer (1-box proper × proper and 2-box / 4-box partial-product mixed × fraction) with linear ARIA/text parity.
- Vertically stacked Small-Number Parallel Worked Analogy Level-2 Help component.
- Curated ≥30-item validated bank(s), diversity ledger, replay tests, and Plan 112 selector/chooser wiring (held behind review flag until ordinary admission).

### Out of scope

- Removing or altering Plan 116 Tier 1 replay or Plan 100 episodes.
- Enabling production defaults without explicit owner admission.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-117`, confirm `[GATE-116]` and `[GATE-112]` markers are filled, and pin baseline HEAD.
- Write `reports/development/plan-117-open-area-bridge-and-mixed-multiplication-bank/mechanism.md` detailing exact math partial-product decomposition, frozen bridge/Tier-2 schedules, replay schema versions, chooser grouping under `DECISION-035`, and shared-file coordination.
- Stop for orchestration approval before editing `src/`.

### Requirement 1 — Bridge episode, O(1) open-area models, and parallel analogy Help

Required behavior:

- Implement the Bridge episode (`[GATE-115-BRIDGE]`), verifying that learners complete the correspondence check before advancing.
- Implement O(1) open-area rendering for larger proper products and partial-product mixed × fraction (`[GATE-115-OPEN-AREA]`), including exact partial-product + combined-sum grading and full linear text equivalence.
- Implement Level-2 Help stacking a tiny 4–6 cell partitioned analogy above the active problem without causing horizontal overflow at `360px / 200%` text.

### Requirement 2 — 30-item bank curation, Plan 112 integration, and fit certification

Required behavior:

- Curate ≥30 distinct normalized tasks spanning small Tier 1, bridge, larger proper Tier 2, and mixed × fraction cases (`[GATE-116-BASELINE]`, `[GATE-112-SELECTION]`), preserving stable run tiers (`DECISION-055`).
- Wire into Plan 112's selection/replay contract in held DEV review (`?review-plan117=1` or Plan 112 review chooser), verify historical replay, and produce a full per-bank fit & diversity ledger across desktop, Chromebook, `360px` normal, and `360px / 200%` text.
- Enable ordinary defaults only after explicit owner ordinary-admission approval; verify clean production build afterward.

## Validation Checklist

- [ ] `[GATE-116]` and `[GATE-112]` markers filled before promotion; Requirement 0 `mechanism.md` approved before `src/` edits.
- [ ] Diversity ledger proves ≥30 meaningfully distinct tasks with exact validator + replay round-trip checks passing.
- [ ] Mounted browser verification covers bridge, large-denominator open area, mixed × fraction partial products, stacked parallel-analogy Help, linear view, keyboard/Enter-to-Check, and worst-case `360px / 200%` text fit.
- [ ] Historical `plan-116` and `plan-100` replay tests stay green.
- [ ] `npm run build` and `node scripts/dev/plan-status.js lint` pass.
- [ ] Progress report exists at `reports/development/plan-117-open-area-bridge-and-mixed-multiplication-bank/progress.md`.
- [ ] Approval gates honored (no unapproved ordinary admission or deployment).

## Stop Conditions

Stop and report to the orchestrator if:

- Plan 112's selection contract or Plan 116's Tier 1 baseline changes in a way that invalidates `[GATE-112]`/`[GATE-116]`.
- Partial-product open boxes or stacked Help fail `360px / 200%` text fit.
- Any shared-file write conflicts with another active packet.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner notes.
- Never declare the packet "complete" or "ready to ship."
- Report against actual diversity, replay, and mounted fit evidence, not proxy counts.
- Follow repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables by explicit path with `progress.md` last; never push.

## Progress Report

`reports/development/plan-117-open-area-bridge-and-mixed-multiplication-bank/progress.md`

Minimum contents: baseline commit, Requirement 0 disposition, files changed, diversity & fit ledger summary, replay/browser verification evidence and limits, advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
