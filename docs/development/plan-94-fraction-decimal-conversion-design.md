---
id: plan-94
title: Fraction and Finite Decimal Conversion Design
status: complete
resolution: "Owner adopted direct tenths and hundredths in both directions with one Check and learner-selected denominator. Plan 101 carries the design into implementation."
depends_on: [plan-39, plan-45]
gate: "Approve the investigation scope at Requirement 0. Owner adopts the conversion recipe, response contract, and first slice before separate implementation."
summary: >-
  Design bidirectional conversion between fractions and exact finite decimals,
  starting with tenths and hundredths, using place value and shared magnitude.
---
# Plan 94 — Fraction and Finite Decimal Conversion Design

## Packet Metadata

- Packet id: `plan-94`
- Packet title: Fraction and Finite Decimal Conversion Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-16
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). [Roadmap §76](../founding/06-roadmap.md#76-stretch-goal-category--decimals-and-percentages) identifies this representation bridge as a later expansion. [Plan 39](plan-39-number-line-locate-and-bar-bridge-batch.md) and [Plan 45](plan-45-symbolic-fraction-comparison.md) supply number-line and fraction reasoning precedents. Inspect the exact fraction engine and distinguish existing reusable logic from new place-value parsing and presentation.

## Requirement 0 — Propose and stop

Run packet preflight when dispatched and pin the committed baseline. Write `scope-proposal.md` under `reports/development/plan-94-fraction-decimal-conversion-design/`. Identify the source and evidence to inspect, the proposed comparison of representations, the initial place-value bounds, and the decisions the dossier will resolve. Stop for orchestration approval before writing the dossier.

## Design work

1. **Begin with one translation and one Check.** Give a single value and ask for its other written form. Compare a decimal text field with a structured fraction response for the reverse direction. Decide when a denominator is a given unit and when choosing it is the skill, using two concrete prompts. Show what the learner sees at entry, retry, optional help, correct Check and Next. Investigate a hundredths grid for partition and regrouping, and a sparse number line for shared magnitude. Recommend where one representation earns its space. A help state can reveal the base-ten unit without supplying the requested notation. Show the completed equivalence only after a correct Check.
2. **Recommend a first slice and reusable records.** Start with positive values below one whose exact decimal fits tenths or hundredths. Exercise both directions on direct tenths and hundredths, a zero in the tenths place (`6/100 ↔ 0.06`), and the same amount in different precision (`5/10`, `50/100`, `0.5`, `0.50`). Compare a small transfer case (`3/4 ↔ 0.75` through `75/100`) against the direct cases. Include it only if the design has a coherent path for the extra equivalence decision. Keep reverse cases distinct at the task level and use an exact value key to identify numeric duplicates. Recommend bounds and one compact record shape with derived expected value, independently specified response form, and fit checks for visual and linear views.
3. **Specify exact parsing and feedback.** Propose parsing a bounded decimal string as an integer over a power of ten. Use exact rational equality and retain the submitted spelling for form feedback. Walk through leading and trailing zeros, missing digits, malformed text, wrong value and correct value in a different requested form. Allow equivalent spelling when the prompt asks for value, and treat a stated tenths or hundredths requirement separately. Give a deterministic admission rule for the initial hundredths limit. Include `1/3` and `1/8` as distinct boundary cases. One repeats and the other terminates beyond hundredths. The proposed slice covers neither. Keep percentages, rounding, repeating notation, decimal operations and long division outside this design.
4. **Propose evidence for implementation and later learning checks.** Show equivalent information, decisions and recovery for keyboard, touch without dragging, and the linear route. Specify which concepts remain readable at 360×740 with normal and 200% root text, especially a hundredths grid and focus order. Use a fresh fraction-to-decimal and decimal-to-fraction example without the teaching display as proposed transfer checks. Keep these separate from exact-value and browser checks. Identify replay, launch, candidate admission and optional history consequences for any later implementation.

## Research starting points

- Common Core 4.NF.C.5–6 gives direct tenths and hundredths examples. Use the standard to inform scope. [Grade 4 fraction standards](https://www.thecorestandards.org/Math/Content/4/NF/)
- Illustrative Mathematics introduces the decimal notation with a unit square, connects equivalent tenths and hundredths with diagrams, then applies the relationship on number lines. Compare the compact episode proposal with these classroom models. [Decimal Numbers](https://im.kendallhunt.com/k5/teachers/grade-4/unit-4/lesson-1/lesson.html) · [Equivalent Decimals](https://im.kendallhunt.com/k5/teachers/grade-4/unit-4/lesson-2/lesson.html) · [Decimals on Number Lines](https://im.kendallhunt.com/k5/teachers/grade-4/unit-4/lesson-3/lesson.html)
- Malone et al. found transfer from fraction-magnitude tutoring to decimal number-line performance. The added decimal component improved closely aligned tasks, with limited evidence of broader added benefit. Use the result to motivate measuring the two conversion directions separately. [Integrated fraction and decimal intervention](https://files.eric.ed.gov/fulltext/ED595127.pdf)

## Delivery

For the planned goal wave, include the proposed learner sequence in the [external UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) workflow.

- [ ] Deliver `task-design.md` with prompt and feedback sketches for both directions, `recipe-and-first-slice.md` with exact cases and a form rubric, and reproducible report-local arithmetic evidence.
- [ ] Record the recommended response, first slice, limits of the instructional evidence, and any unresolved owner choices in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition. Follow the repository consultation declaration and record the disposition.

The investigator owns only the named report folder. Source, public practice membership, scheduler, learner records and deployment require separate scope. Report the dossier for review and stop before owner adoption. Packet status and orchestration records belong to orchestration.
