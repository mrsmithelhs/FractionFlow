---
id: plan-98
title: Fraction Missing Quantities Design
status: complete
resolution: "The owner adopted the symbolic missing-fraction slice in FF Owner Review. Plan 107 carries the adopted design into gated implementation."
depends_on: [plan-40, plan-51, plan-59]
gate: "Approve Requirement 0 investigation scope. Owner reviews the proposed learner task and first slice before implementation."
summary: >-
  Design missing-part and missing-start problems across additive fraction relationships.
---
# Plan 98 — Fraction Missing Quantities Design

## Packet Metadata

- Packet id: `plan-98`
- Packet title: Fraction Missing Quantities Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-17
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). Read [Plan 40](plan-40-unlike-denominator-subtraction-batch.md), [Plan 51](plan-51-fraction-distance-comparison-task.md) and [Plan 59](plan-59-directed-number-line-endpoint.md). Identify what the current distance and endpoint activities already ask learners to infer.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` in `reports/development/plan-98-fraction-missing-quantities-design/`, identifying the existing behaviors to inspect, the cases and alternatives to compare, and the owner decisions the dossier will resolve. Stop for orchestration approval before drafting the dossier.

## Design work

1. Compare a symbolic blank with a one-sentence additive situation using the same quantities. Start with a missing part such as `□ + 1/4 = 5/6` and a missing start such as `□ − 1/4 = 1/3`. Include a result-unknown control and distinguish the roles of the quantities. Decide whether one constructed answer is enough or an optional equation-choice task gives distinct evidence. Preserve a valid counting-up or inverse-operation route.
2. Design one compact record with the relation, the unknown role, the supplied values, and an optional context with a stable referent whole. Derive the answer and forward check exactly. Cover same-unit and unlike-unit examples as appropriate, a zero boundary, unequal answers and equivalent response forms. An optional bar or line can show known relationships while leaving the unknown unmarked. Include a linear equivalent and a retry that preserves the learner’s draft.
3. Recommend a first slice and a transfer case with the unknown in a different role. Use brief wording, and check that a keyword or a picture endpoint cannot solve the task on its own. Keep new operators, general algebra, multi-step reading tasks, simplification strategy and estimation out of scope.
4. Sketch the learner’s journey from prompt through an incorrect Check, optional help, success and progression. Include exact copy, what changes on screen, the mathematical decision, and what must stay withheld until Check. Specify keyboard, non-drag touch, linear access, and later fit checks at 360×740 with normal and 200% root text. Identify likely implementation seams, versioning and replay checks, and the separate evidence needed for any later chooser, scheduler or record coverage. Use the [wave UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) for the review material.

## Research starting points

The Fuchs et al. intervention compared different kinds of explicit fraction word-problem instruction within a longer program. Use it to motivate separating additive relationships and modeling from calculation. It leaves the effect of this short format open. [Fuchs et al. trial](https://www.journals.uchicago.edu/doi/10.1086/686303) · [Grade 5 standards](https://www.thecorestandards.org/Math/Content/5/NF/)

## Delivery

- [ ] Deliver `task-design.md` with exact UI sequences and tradeoffs, `recipe-and-first-slice.md` with exact cases and acceptance rules, and reproducible report-local arithmetic evidence.
- [ ] Record the recommendation, evidence limits, consultation disposition and unresolved owner decisions in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition.

The investigator owns only the named report folder. Application source, shared documentation, the packet board and other reports belong to their existing owners. Orchestration schedules shared implementation and Git work separately. Report the dossier for review and stop before owner adoption.
