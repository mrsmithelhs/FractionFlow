---
id: plan-116
title: Fraction by Fraction Tier 1 Implementation
status: draft
depends_on: [plan-115]
gate: "Fill [GATE-115] markers from accepted Plan 115 before promotion. Requirement 0 mechanism approval before source. Pinned rendered review required; ordinary admission and deployment stay separate."
superseded_by: null
resolution: null
summary: >-
  Implement exact fraction-by-fraction arithmetic in src/math/, the adopted Tier 1 partitioned visual and linear equivalent, optional scaling prompt, versioned replay, and an isolated DEV review slice.
---
# Plan 116 — Fraction by Fraction Tier 1 Implementation

## Packet Metadata

- Packet id: `plan-116`
- Packet title: Fraction by Fraction Tier 1 Implementation
- Status: (see frontmatter)
- Owner/model: implementer (single) / orchestration verification / owner rendered review
- Date: 2026-12-06
- Packet type: feature
- Mutation level: source-data and local integration
- Approval gate: Fill `[GATE-115]` markers on Plan 115 adoption; Requirement 0 mechanism gate before source; pinned rendered review before admission
- Depends on: `plan-115`
- Expected artifacts: `mechanism.md`, exact `src/math/` module, Tier 1 renderer/interaction/content modules, versioned replay tests, pinned DEV preview evidence, and `progress.md` under `reports/development/plan-116-fraction-by-fraction-tier-1-implementation/`

## Goal

Implement the Tier 1 (partitioned unit-accurate) slice of proper fraction × proper fraction multiplication (`a/b × c/d`) as designed and adopted in `plan-115`, with deterministic `src/math/` arithmetic and `visualFitTier` eligibility, house-style presentation, Enter-to-Check, versioned replay, and an isolated DEV review build.

## Non-goals

- Implementing Tier 2 open-area bridges, mixed × fraction, or scaling to a 30-item ordinary bank (owned by `plan-117`).
- Admitting the new activity to the ordinary `PRACTICE_TYPES` chooser or managed Start.
- Modifying existing Plan 100 episodes or historical replay versions.
- Deploying or pushing to remote.

## Depends on

- `plan-115` (`draft`): must reach owner design adoption and fill the `[GATE-115-*]` placeholders below before this packet promotes to `ready`.

## Why this packet exists

Landing the exact `src/math/` core, Tier 1 partitioned renderer, and frozen episode schedule in a small vetted slice isolates multiplication mechanics and `360px / 200%` grid legibility before introducing the Tier 2 open-area bridge and 30-item bank expansion in `plan-117`.

## Authority and contracts

Required reading:

- `AGENTS.md`
- `docs/decision-log.md` (`DECISION-008`, `DECISION-011`, `DECISION-028`, `DECISION-034`, `DECISION-054`, `DECISION-055`)
- `docs/development/README.md`
- `docs/design/episode-presentation-contract.md`
- Adopted `plan-115` dossier and owner decision record (once closed)
- `src/math/plan100-products.js`

Contracts this packet must preserve:

- Unidirectional pipeline: `src/math/` computes exact `BigInt` products, equivalence grading, and `visualFitTier` eligibility with zero DOM/UI dependencies; `src/render/` renders validated state only.
- Frozen beat schedule per episode (`DECISION-034`).
- Adopted Tier 1 visual model: `[GATE-115-TIER1-MODEL]` within grid ceiling `[GATE-115-CEILING]`.
- Adopted scaling-direction beat rule: `[GATE-115-SCALING-BEAT]`.
- Adopted first-slice vetted batch: `[GATE-115-FIRST-BATCH]`.
- House presentation contract: **That's right.** + accepted equation/model above outcome panel, outlined Help before primary blue Check/Next, `>= 44px` targets, Enter-to-Check, and `0`-whole or compact stacked fraction input rules.

## Scope

### In scope

- `src/math/` exact `a/b × c/d` computation, equivalence checking, and deterministic Tier 1 fit eligibility.
- `src/content/`, `src/interaction/`, and `src/render/` modules for the new episode type, plus isolated DEV-only `?review-plan116=1` entry and versioned replay.
- Targeted unit tests, house-style/mounted browser checks (`1280px`, `360px`, `360px / 200%` text, visual + linear views), and local production build verification showing DEV review exclusion.

### Out of scope

- Ordinary chooser exposure (`PRACTICE_TYPES`), Plan 112 selection wiring, Tier 2 open-area models, or mixed × fraction.
- Editing unrelated episodes or relaxing existing tests.

## Implementation Requirements

### Requirement 0 — Propose and stop

Required behavior:

- Run `node scripts/dev/plan-status.js check plan-116`, verify all `[GATE-115-*]` markers are resolved, and pin baseline HEAD.
- Write `reports/development/plan-116-fraction-by-fraction-tier-1-implementation/mechanism.md` specifying exact math APIs, frozen schedule states, versioned definition/set/replay schema IDs (verifying no collision with existing versions), shared file write plan, and DEV review flag isolation.
- Stop for orchestration mechanism approval before editing `src/`.

### Requirement 1 — Exact arithmetic core and frozen episode schedule

Required behavior:

- Implement pure `BigInt` fraction × fraction multiplication, exact equivalence grading (accepting any equivalent form such as `6/12` and `1/2`, rejecting zero/malformed denominator cleanly), and deterministic `visualFitTier` check against `[GATE-115-CEILING]`.
- Freeze the episode schedule at construction (`DECISION-034`), honoring `[GATE-115-SCALING-BEAT]`.
- Register a new versioned replay schema and verify round-trip + invalid-schema fail-closed tests.

### Requirement 2 — House-style Tier 1 visual, linear parity, and DEV isolation

Required behavior:

- Render `[GATE-115-TIER1-MODEL]` cleanly without horizontal overflow or `< 44px` interactive target violations at `360px` with `200%` root text and desktop widths.
- Provide an accessible linear text alternative describing both partitions and the overlap without leaking the product before Check.
- Place `[GATE-115-FIRST-BATCH]` behind an explicit DEV-only review route (`?review-plan116=1`), leaving the production build and ordinary entry unchanged.

## Validation Checklist

- [ ] All `[GATE-115-*]` markers filled before promotion; Requirement 0 `mechanism.md` approved before `src/` edits.
- [ ] Exact math, equivalence, replay round-trip, and renderer-purity unit tests pass.
- [ ] Mounted browser verification covers every item in `[GATE-115-FIRST-BATCH]` across desktop, `360px` normal, and `360px / 200%` text in both picture and text views (wrong answer, Help, draft retention on view toggle, Enter-to-Check, Next, and Back to start).
- [ ] Production `npm run build` succeeds and excludes the DEV review route.
- [ ] `node scripts/dev/plan-status.js lint` passes.
- [ ] Progress report exists at `reports/development/plan-116-fraction-by-fraction-tier-1-implementation/progress.md`.
- [ ] Approval gate is honored (stops at pinned rendered review; no ordinary admission or push).

## Stop Conditions

Stop and report to the orchestrator if:

- Any `[GATE-115-*]` marker is still unfilled.
- Any item in `[GATE-115-FIRST-BATCH]` overflows or fails legibility at `360px / 200%` text (report exact geometry rather than silently shrinking bounds).
- Existing replay schemas or tests fail unexpectedly.

Implementer authority boundaries:

- Never set packet completion status or edit orchestrator/owner review notes.
- Never declare the feature "ready to ship" or "complete."
- Report against actual mounted/math verification, not proxy test counts.
- Follow the repository advisor-consultation declaration rules (`AGENTS.md`).
- Commit scoped deliverables by explicit path with `progress.md` last; never push.

## Progress Report

`reports/development/plan-116-fraction-by-fraction-tier-1-implementation/progress.md`

Minimum contents: baseline commit, Requirement 0 approval reference, files changed, math/replay/browser verification results (including exact viewports and evidence limits), advisor-consultation declaration, and `ready for orchestrator review: yes/no`.
