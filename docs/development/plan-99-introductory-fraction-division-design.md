---
id: plan-99
title: Introductory Fraction Division Design
status: complete
resolution: "The owner adopted equal sharing and counting groups as separately introduced variants in one family. Plan 108 carries the adopted design into gated implementation."
depends_on: [plan-39, plan-53]
gate: "Approve Requirement 0 investigation scope. Owner reviews the proposed learner task and first slice before implementation."
summary: >-
  Design a first division slice that distinguishes equal sharing from counting how many groups fit.
---
# Plan 99 — Introductory Fraction Division Design

## Packet Metadata

- Packet id: `plan-99`
- Packet title: Introductory Fraction Division Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-17
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). Read [Plan 39](plan-39-number-line-locate-and-bar-bridge-batch.md), [Plan 53](plan-53-two-whole-number-line-location.md), and [Roadmap §75](../founding/06-roadmap.md#75-stretch-goal-category--broader-fraction-operations). Coordinate vocabulary with [Plan 93](plan-93-fraction-by-whole-number-multiplication-design.md) during later integration. Its completion is independent of this investigation.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` in `reports/development/plan-99-introductory-fraction-division-design/`, identifying the existing behaviors to inspect, the cases and alternatives to compare, and the owner decisions the dossier will resolve. Stop for orchestration approval before drafting the dossier.

## Design work

1. Compare whole-number sharing with a fractional quotient, such as sharing 3 meters among 4 people (`3 ÷ 4 = 3/4` meter per person), and measuring how many unit-fraction lengths fit, such as quarter-meter lengths in 3 meters (`3 ÷ 1/4 = 12` lengths). Include `1/2 ÷ 3 = 1/6` meter per person as a contrast case for deciding initial scope. Name what is known, the unit counted or measured, and one learner decision for each interpretation.
2. Sketch segmenting or iterating a length on a sparse number line, a bar for equal sharing, and a concise symbolic and linear response. Compare model availability before Check with a model used as help or feedback. Include a compact representation for larger group counts and preserve the same unit scale. Give one unfamiliar case that can show whether learners distinguish share size from number of groups.
3. Recommend a first slice and compact records with exact quotient and units derived deterministically. Show one improper or mixed quotient as a whole-number sharing case and specify whether the first slice admits it. Include positive-divisor validation, reciprocal or operand-reversal errors, and correct-value form distinctions. Bound the design to whole-number quotients from whole ÷ unit fraction, fractional quotients from whole ÷ whole, and any explicitly recommended unit fraction ÷ whole case. Keep general fraction ÷ fraction and reciprocal rules for later design.
4. Sketch the learner’s journey from prompt through an incorrect Check, optional help, success and progression. Include exact copy, what changes on screen, the mathematical decision, and what must stay withheld until Check. Specify keyboard, non-drag touch, linear access, and later fit checks at 360×740 with normal and 200% root text. Identify likely implementation seams, versioning and replay checks, and the separate evidence needed for any later chooser, scheduler or record coverage. Use the [wave UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) for the review material.

## Research starting points

Use 5.NF.B.3 and 5.NF.B.7 for curriculum bounds. Sidney et al. observed better solution accuracy and division models with a number line during the task. The study gives a representation to investigate and leaves transfer and the ideal instructional sequence open. [Grade 5 standards](https://www.thecorestandards.org/Math/Content/5/NF/) · [Sidney et al. division study](https://scholars.uky.edu/en/publications/number-lines-but-not-area-models-support-childrens-accuracy-and-c/)

## Delivery

- [ ] Deliver `task-design.md` with exact UI sequences and tradeoffs, `recipe-and-first-slice.md` with exact cases and acceptance rules, and reproducible report-local arithmetic evidence.
- [ ] Record the recommendation, evidence limits, consultation disposition and unresolved owner decisions in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition.

The investigator owns only the named report folder. Application source, shared documentation, the packet board and other reports belong to their existing owners. Orchestration schedules shared implementation and Git work separately. Report the dossier for review and stop before owner adoption.
