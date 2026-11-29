---
id: plan-101
title: Finite Decimal Conversion
status: complete
resolution: "Owner accepted both worked-example conversion directions and revised layout at 3bc4fcf. Shared catalog integration and release gates carry to Plan 104."
depends_on: [plan-94]
gate: "Approve Requirement 0 before source work. Owner reviews the rendered sequence before exposure and release."
summary: >-
  Implement one translation and one Check in both directions between
  direct tenths or hundredths and finite decimals.
---
# Plan 101 — Finite Decimal Conversion

## Packet Metadata

- Packet id: `plan-101`
- Packet title: Finite Decimal Conversion
- Status: (see frontmatter)
- Owner/model: Terra medium, orchestration review and owner rendered acceptance
- Date: 2026-11-17
- Packet type: episode implementation
- Mutation level: exact validation, content, interaction, presentation and isolated review reach
- Approval gate: Requirement 0, then rendered acceptance

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), the [packet board](README.md), the [adopted Plan 94 sequence](../../reports/development/plan-94-fraction-decimal-conversion-design/task-design.md), its [recipe](../../reports/development/plan-94-fraction-decimal-conversion-design/recipe-and-first-slice.md) and the [wave review brief](../../reports/orchestration/plans-93-99-external-ui-review.md).

## Requirement 0 — Propose and stop

Run preflight and pin the committed baseline. Write `mechanism.md` under `reports/development/plan-101-finite-decimal-conversion/`. Propose exact input bounds and error classes, versioned content and replay, response and progression controls, what help reveals, first-batch records, and source ownership. Stop for orchestration approval before source changes.

## Adopted behavior

1. Give a single source and ask for its equivalent in the other notation. Use direct positive tenths and hundredths below one. Give the learner one editable response and one Check per attempt. For a decimal source, let the learner choose both numerator and denominator. Defer supplied-denominator tasks and conversion through a third form such as `3/4 → 75/100 → 0.75`.
2. Parse bounded decimal strings exactly as integers over powers of ten. Compare values with exact fraction math. Accept equivalent spellings such as `0.5` and `0.50` and equivalent responses such as `3/50` for `0.06`. Preserve submitted form for display and replay. Distinguish incomplete, malformed and unequal values. Verify that precision and source-spelling constraints are separate from value acceptance.
3. Follow the revised help sequence. For a given fraction, a diagram can depict the given amount. In the reverse task, pre-Check help may identify the unit using an unshaded grid and leaves the count to the learner. Carry the same information into the linear view. After a correct Check, show the equality with the house success message and direct progression. Verify keyboard and non-drag touch, retry, draft continuity, withholding, focus and fit at 360×740 with normal and 200% text and at desktop width.
4. Provide a versioned first batch spanning both directions, zero in the tenths place, trailing zeros, and different exact amounts. Show how the recipe can reach the wave’s distinct-problem target without counting spelling or flipped direction as a new amount. Verify exact grading and historical replay. Provide a reproducible local rendered review and paired critique evidence. Orchestration assigns shared app, replay and route writes. Broad catalog publication, default exposure, managed and history integration and production release continue through the shared wave work.

Deliver `mechanism.md`, scoped implementation and test evidence, preview instructions, and `progress.md` committed last. Record advisor disposition and evidence limits. Orchestration owns status and acceptance records.
