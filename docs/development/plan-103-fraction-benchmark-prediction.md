---
id: plan-103
title: Fraction Benchmark Prediction
status: complete
resolution: "Owner accepted the benchmark cue and explanation at 3bc4fcf. Shared catalog integration and release gates carry to Plan 104."
depends_on: [plan-96]
gate: "Approve Requirement 0 before source work. Owner reviews the rendered task before wider exposure and release."
summary: >-
  Implement a standalone symbolic prediction of whether a fraction sum
  is less than, equal to, or greater than one, with optional text Help.
---
# Plan 103 — Fraction Benchmark Prediction

## Packet Metadata

- Packet id: `plan-103`
- Packet title: Fraction Benchmark Prediction
- Status: (see frontmatter)
- Owner/model: Terra medium, orchestration review and owner rendered acceptance
- Date: 2026-11-17
- Packet type: episode implementation
- Mutation level: content, exact grading, interaction, presentation and isolated review reach
- Approval gate: Requirement 0, then rendered acceptance

Read [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), the [packet board](README.md), the [adopted Plan 96 sequence](../../reports/development/plan-96-fraction-estimation-and-reasonableness-design/task-design.md), its [recipe](../../reports/development/plan-96-fraction-estimation-and-reasonableness-design/recipe-and-first-slice.md) and the [wave review brief](../../reports/orchestration/plans-93-99-external-ui-review.md).

## Requirement 0 — Propose and stop

Run preflight and pin the committed baseline. Write `mechanism.md` in `reports/development/plan-103-fraction-benchmark-prediction/`. Propose exact record admission and relation grading, first cases and coverage, how Help selects and limits cues, accessible controls and feedback, replay evidence and named ownership of family and shared files. Stop for orchestration approval before source changes.

## Adopted behavior

1. Present a symbolic sum of two proper fractions and ask how it compares with 1. Give three labeled choices and one Check per attempt. Derive the relation from exact arithmetic and preserve the current choice and recovery after an incorrect Check. Keep the exact sum and correct choice out of the learner’s view and accessible content before acceptance. A correct selection establishes the relation and leaves the strategy unknown.
2. Start with optional text Help that points to a case-specific benchmark without revealing the relation. Preserve help and the response across view changes. After a correct Check, use “That's right.” and one concise mathematical explanation, then direct progression. A diagram is an optional implementation comparison only where it preserves the learner decision. Supplied-result judgment and replacement of an existing arithmetic step are deferred.
3. Use versioned records and derive expected answers. Start with varied below, equal and above examples from Plan 96, including a reversed anchor order, a non-unit gap, unlike-denominator equality and a half-benchmark case. Audit for operand swaps and equivalent-form duplicates and show feasible coverage toward 30 meaningful examples. Preserve historical replay and demonstrate both wrong-then-correct and help/retry reconstruction for the new task.
4. Verify the isolated ordinary interaction with keyboard, non-drag touch and linear access. Check 360×740 at normal and 200% text and a desktop layout. Verify prompt and controls, feedback announcement and focus, retry, withholding, and direct progression. Prepare a reproducible local preview and a matched Sonnet and Hydrogen rendered critique. Orchestration controls shared app, replay, route and catalog writes and later exposure, managed practice, history and production release.

Deliver `mechanism.md`, scoped implementation and test evidence, preview instructions and `progress.md` committed last. Record advisor disposition and evidence limits. Status and acceptance records belong to orchestration.
