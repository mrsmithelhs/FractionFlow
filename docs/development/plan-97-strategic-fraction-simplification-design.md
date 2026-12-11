---
id: plan-97
title: Strategic Fraction Simplification Design
status: complete
resolution: "Design dossier delivered and owner approved queued route-choice investigation at 877a179; implementation remains separately queued."
depends_on: [plan-35, plan-40, plan-49, plan-86]
gate: "Approve Requirement 0 investigation scope. Owner reviews the proposed learner task and first slice before implementation."
summary: >-
  Design a learner choice between simplifying a supplied operand and retaining a useful common unit.
---
# Plan 97 — Strategic Fraction Simplification Design

## Packet Metadata

- Packet id: `plan-97`
- Packet title: Strategic Fraction Simplification Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-17
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). Read the [unreduced-operand follow-up](phase-3-follow-up-obligations.md), [Plan 35](plan-35-reusable-task-recipes-and-authored-batch.md), [Plan 40](plan-40-unlike-denominator-subtraction-batch.md), and [Plan 49](plan-49-optional-common-denominator-comparison-help.md). Trace authored, learner-established and displayed forms and the exact simplification and renaming helpers.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` in `reports/development/plan-97-strategic-fraction-simplification-design/`, identifying the existing behaviors to inspect, the cases and alternatives to compare, and the owner decisions the dossier will resolve. Stop for orchestration approval before drafting the dossier.

## Design work

1. Compare a short equivalent-form task with a bounded branching variant inside a familiar addition or subtraction recipe. Contrast `6/8 + 1/4`, where `3/4` makes fourths available immediately, with `1/4 + 8/12`, where keeping twelfths avoids unnecessarily renaming the starting operand. Walk both valid routes through a concrete response, help or retry, and feedback. Show when comparing routes earns the space and whether it can be confined to feedback.
2. Design compact records that preserve supplied forms, distinguish exact value from a requested form, and derive all admissible transformations deterministically. Specify how operation and help use learner-established forms. Treat doing extra valid work as a strategy choice. If a task asks for a particular form, distinguish an equal amount in a different form from an unequal amount. Protect historical identities and replay implications in the design.
3. Recommend one first slice or an existing-task variation, with at least one case where reducing helps, one where it adds avoidable work and one control with an already reduced operand. Keep any generalized engine, universal lowest-terms rule, estimation, missing-quantity work and mixed/improper conversion outside this scope.
4. Sketch the learner’s journey from prompt through an incorrect Check, optional help, success and progression. Include exact copy, what changes on screen, the mathematical decision, and what must stay withheld until Check. Specify keyboard, non-drag touch, linear access, and later fit checks at 360×740 with normal and 200% root text. Identify likely implementation seams, versioning and replay checks, and the separate evidence needed for any later chooser, scheduler or record coverage. Use the [wave UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) for the review material.

## Research starting points

Use the existing research brief’s discussion of simplification as a purposeful equivalence move and 4.NF.A.1 on equivalent fractions. Standards and curriculum rationale inform the proposed task. Include an unfamiliar route-choice example and state what would still require learner evidence. [FractionFlow pedagogy brief](../../reports/orchestration/founding-docs-review/research/03-fraction-pedagogy.md) · [Grade 4 standards](https://www.thecorestandards.org/Math/Content/4/NF/)

## Delivery

- [ ] Deliver `task-design.md` with exact UI sequences and tradeoffs, `recipe-and-first-slice.md` with exact cases and acceptance rules, and reproducible report-local arithmetic evidence.
- [ ] Record the recommendation, evidence limits, consultation disposition and unresolved owner decisions in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition.

The investigator owns only the named report folder. Application source, shared documentation, the packet board and other reports belong to their existing owners. Orchestration schedules shared implementation and Git work separately. Report the dossier for review and stop before owner adoption.
