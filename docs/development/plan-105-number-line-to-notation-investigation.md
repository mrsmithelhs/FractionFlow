---
id: plan-105
title: Construct Fraction Notation from a Number Line
status: complete
resolution: "The owner adopted the fixed-denominator line-to-notation design and conditional first batch in FF Owner Review; Plan 106 carries the mounted work behind its own gates."
depends_on: [plan-53, plan-58, plan-84]
gate: "Report-only investigation. Owner reviews the recommended learner decision and first slice before implementation."
summary: >-
  Investigate a task where learners use a marked point above one to construct
  improper-fraction or mixed-number notation.
---
# Plan 105 — Construct Fraction Notation from a Number Line

## Packet Metadata

- Packet id: `plan-105`
- Packet title: Construct Fraction Notation from a Number Line
- Status: (see frontmatter)
- Owner/model: Terra-medium investigator
- Date: 2026-11-29
- Packet type: investigation
- Mutation level: docs-only
- Approval gate: owner reviews the proposed learner decision and first slice
- Depends on: Plans 53, 58 and 84 as completed comparison activities
- Expected artifacts: investigation proposal, task comparison, compact first-batch proposal and progress report

## Goal and authority

Investigate one short task that starts from a marked point above one on a number line and asks the learner to write its amount. The [owner queue](../../reports/orchestration/plans-93-99-owner-review-queue.md#plan-105--construct-a-number-from-a-line-above-one) records the request and decision. Read [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), the [packet board](README.md), and the frozen Plan 53 placement, Plan 58 construction, Plan 84 recognition and Plan 102 grouped-bars evidence. Plan 53 starts with notation and asks for location. Plan 84 reveals the line after a recognition response. Plan 58 constructs an amount with divided wholes. The proposed learner decision starts from a location and constructs notation.

## Requirement 0 — Pin the comparison and scope

Run packet preflight. Record the source and review pins and proposed comparison cases in `scope-proposal.md`. Use the accepted Plan 102 evidence as a fixed reference. Plan 104 can run in parallel because this investigation writes only in `reports/development/plan-105-number-line-to-notation-investigation/`. Use read-only source tracing and report-local sketches. Reserve a separate Git window for commits. Shared renderer, catalog, app, replay, route and test writes belong to other packets. Production changes, new record admission, and runnable implementation are outside this investigation.

## Requirement 1 — Compare short task sequences

Compare one specified response form per problem with allowing either an improper fraction or mixed number. Show the exact learner prompt, mathematical inputs, optional Help, an incorrect response and recovery, a correct response with feedback, and direct Next. For example, investigate whether an unlabeled marked point on a line split into fourths offers enough information to write seven fourths or one and three fourths. Name the decisions that each control still leaves to the learner. Explain when a fixed denominator helps and how it changes what the task measures. Keep the episode focused on one main mathematical decision and specify exact equivalence rules for any allowed alternatives.

Specify whole markers, equal span, partition and position, and which labels belong before and after Check. Sketch an equivalent linear description that gives the whole, units and position with the same mathematical demand. Evaluate focus order and non-drag keyboard and touch access. Compare a 0–2 example, an exact-whole boundary and an amount above two. Include a narrow/eighths or enlarged-text witness to identify what must be measured when mounted. Label sketches and source evidence as such and state any unverified browser or learner behavior.

## Requirement 2 — Recommend a first slice and hand back

Recommend one task and a small versionable proposed record batch with exact expectations, representative unit and operation boundaries, and a fit policy to verify. Explain what it adds to the existing learner experiences and why its extra actions earn their place. Name the source reuse seams and the tests that a later implementation would need. Preserve the accepted Plan 102 grouped-bars work and the shared catalog effort’s independent review and release gates. Bring the decision to owner review before source work. Record the scope, evidence limits and any unresolved owner choices in `reports/development/plan-105-number-line-to-notation-investigation/progress.md` and commit it last.
