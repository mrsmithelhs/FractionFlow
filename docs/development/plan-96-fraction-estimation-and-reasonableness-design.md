---
id: plan-96
title: Fraction Estimation and Reasonableness Design
status: complete
resolution: "Owner adopted standalone prediction against one with symbolic questions and optional text Help. Plan 103 carries it into implementation."
depends_on: [plan-29, plan-45, plan-86]
gate: "Approve Requirement 0 investigation scope. Owner reviews the proposed learner task and first slice before implementation."
summary: >-
  Design a short benchmark or reasonableness decision for existing fraction operations.
---
# Plan 96 — Fraction Estimation and Reasonableness Design

## Packet Metadata

- Packet id: `plan-96`
- Packet title: Fraction Estimation and Reasonableness Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-17
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). Read [Plan 29](plan-29-purposeful-episode-task-variation-design.md), [Plan 45](plan-45-symbolic-fraction-comparison.md), and [Plan 86](plan-86-purposeful-variation-across-episode-types.md). Check which prediction and comparison tasks are already reachable before proposing a distinct practice responsibility.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` in `reports/development/plan-96-fraction-estimation-and-reasonableness-design/`, identifying the existing behaviors to inspect, the cases and alternatives to compare, and the owner decisions the dossier will resolve. Stop for orchestration approval before drafting the dossier.

## Design work

1. Compare a standalone benchmark decision with a version that replaces an existing arithmetic step. Start with one decision and one Check. Try `7/8 + 2/9` against 1, `5/6 + 1/8` against 1, and an exact tie as a boundary control. Make the route for finding each answer through benchmarks concrete. Include subtraction and a wrong proposed result only if they add distinct reasoning. Avoid an exact computation requirement disguised as estimation.
2. Recommend a compact recipe with an operation, operands, benchmark or interval, response kind and mathematical rationale. Derive the valid response with exact arithmetic and audit distractors. Separate a correct choice from evidence about the learner’s strategy. Compare a pre-computation prediction with judging a supplied result, including how to withhold the answer in visual and linear views and how feedback explains a bound.
3. Propose a first batch that covers below, equal and above without a predictable order. Include an unfamiliar transfer example. Use the existing operations and keep common-unit strategy, missing quantities and new operators with their respective packets.
4. Sketch the learner’s journey from prompt through an incorrect Check, optional help, success and progression. Include exact copy, what changes on screen, the mathematical decision, and what must stay withheld until Check. Specify keyboard, non-drag touch, linear access, and later fit checks at 360×740 with normal and 200% root text. Identify likely implementation seams, versioning and replay checks, and the separate evidence needed for any later chooser, scheduler or record coverage. Use the [wave UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) for the review material.

## Research starting points

Use the IES recommendation on benchmark estimation and judging reasonableness and the curriculum example in 5.NF.A.2. The practice guide cautions that estimation adds little when exact computation is already quick. [IES fractions guide](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/fractions_pg_093010.pdf) · [Grade 5 standards](https://www.thecorestandards.org/Math/Content/5/NF/)

## Delivery

- [ ] Deliver `task-design.md` with exact UI sequences and tradeoffs, `recipe-and-first-slice.md` with exact cases and acceptance rules, and reproducible report-local arithmetic evidence.
- [ ] Record the recommendation, evidence limits, consultation disposition and unresolved owner decisions in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition.

The investigator owns only the named report folder. Application source, shared documentation, the packet board and other reports belong to their existing owners. Orchestration schedules shared implementation and Git work separately. Report the dossier for review and stop before owner adoption.
