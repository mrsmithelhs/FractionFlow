---
id: plan-95
title: Mixed and Improper Form Construction Design
status: complete
resolution: "Owner adopted mixed-to-improper construction with multi-whole and exact-whole cases. Plan 102 carries the scoped variation into implementation."
depends_on: [plan-58, plan-84]
gate: "Approve the investigation scope at Requirement 0. Owner decides whether to adopt a constructed-response extension and its first slice."
summary: >-
  Compare existing grouping and recognition tasks with independent symbolic
  construction in both directions between mixed numbers and improper fractions.
---
# Plan 95 — Mixed and Improper Form Construction Design

## Packet Metadata

- Packet id: `plan-95`
- Packet title: Mixed and Improper Form Construction Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-16
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). [Plan 58](plan-58-whole-plus-fraction-construction.md) elicits whole and remaining-piece counts and supplies the mixed notation. [Plan 84](plan-84-mixed-to-improper-number-line-bridge.md) elicits a choice among improper fractions and reveals the common point after Check. Read [Plan 83](plan-83-phase-5-exit-and-mixed-improper-bridge-design.md) for the accepted distinction between the learner's decision and the app's explanation. Inspect the grouping and mixed-number response patterns and the exact conversion helpers before recommending a new interaction.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` under `reports/development/plan-95-mixed-and-improper-form-construction-design/`. Identify the existing learner journeys to compare, the added response demand in each direction, candidate bounds, and what would justify a new task or an extension of an existing one. Stop for orchestration approval before writing the dossier.

## Design work

1. **Show the added learner decision in each direction.** Compare the existing tasks with one supplied form, a constructed response and one Check. For mixed to improper, prototype in sketches a stacked fraction with a supplied denominator and learner-entered numerator. For improper to mixed, sketch whole and numerator fields with the same noneditable denominator. Compare this directly with Plan 58's existing count entry. Explain whether the changed notation measures a meaningful new responsibility and whether a bounded variation in an existing family is preferable to a separate activity. The recommendation may be to add only the direction that has a material gap.
2. **Specify a compact recipe and exact form contract.** Propose one record shape with conversion direction, supplied form and requested form. Derive equivalent values with the existing exact helpers. Start with `7/4 ↔ 1 3/4`, `5/4 ↔ 1 1/4`, and `10/8 ↔ 1 2/8`. Preserve the authored denominator in same-unit tasks and do not require reduction. Test `8/4 = 2` as a whole-only boundary. Decide whether to include that case with explicit wording or reserve it for validation, since a whole-only answer is a different form. Include a below-one control and at least one equivalent ungrouped response, such as `1 4/4` for `8/4`. Specify separate feedback for malformed input, unequal value, equal value in an unrequested form, and a valid grouped answer. Address blank versus explicit zero and the rule that a nonzero remainder is smaller than a whole. Provide reproducible report-local checks.
3. **Explain the exchange at the point of need.** Compare a short same-denominator unit cue, such as one whole divided into fourths, with the existing shared-point explanation after Check. Keep any pre-answer help free of completed counts or the target point. Use the completed two-form equality, and a line or partition explanation only where it clarifies how whole groups and remaining pieces name the same amount. Provide a linear equivalent, keyboard and non-drag touch access, and proposed fit checks at 360×740 with normal and 200% root text. Consider wider bounds in light of Plan 85's isolated bridge probe. Any wider runtime admission needs its own evidence.
4. **Make the recommendation testable.** Identify one unfamiliar example per direction, with the target model withheld, and one probe that checks whether learners can explain the unit grouping. Distinguish producing the form, explaining the equality, and transfer to a new example. Recommend a bounded first slice or explain why existing practice covers the objective. State what any later implementation needs for versioning, replay, entry, scheduler admission and record coverage.

## Research starting points

- Illustrative Mathematics asks learners to partition whole units into thirds to write a mixed number as one fraction, and suggests reversing the task. Its companion lesson uses a number line to show multiple decompositions of one amount. [Writing a Mixed Number as an Equivalent Fraction](https://tasks.illustrativemathematics.org/content-standards/tasks/835) · [Grade 4 decomposing fractions lesson](https://im.kendallhunt.com/k5/teachers/grade-4/unit-3/lesson-8/lesson.html)
- Hackenberg's small teaching experiment provides a rationale for attending to the coordination of whole units and unit-fraction pieces. A randomized improper-fraction representation study found limited transfer and gives reason to verify the effect of any proposed line or area explanation separately. [Units coordination and improper fractions](https://cepa.info/fulltexts/764.pdf) · [Learning Improper Fractions with the Number Line and the Area Model](https://par.nsf.gov/servlets/purl/10319579)

## Delivery

For the planned goal wave, include the proposed learner sequence in the [external UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) workflow.

- [ ] Deliver `task-design.md` with the comparison against Plans 58 and 84, `recipe-and-first-slice.md` with exact cases and form feedback, and reproducible report-local arithmetic evidence.
- [ ] Record the recommendation, evidence limits and any unresolved owner choices in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition. Follow the repository consultation declaration and record the disposition.

The investigator owns only the named report folder. Source, public practice membership, scheduler, learner records and deployment require separate scope. Report the dossier for review and stop before owner adoption. Packet status and orchestration records belong to orchestration.
