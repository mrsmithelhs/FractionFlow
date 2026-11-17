---
id: plan-93
title: Fraction by Whole Number Multiplication Design
status: complete
resolution: "Owner adopted direct products and fractions of sets as separate episode types and skipped a required unit-count step. Plan 100 carries both into implementation."
depends_on: [plan-58, plan-84]
gate: "Approve the investigation scope at Requirement 0. Owner adopts the multiplication task, representation and first slice before separate implementation."
summary: >-
  Design one reusable product recipe with proper-fraction, whole-number and
  mixed-number results. Compare equal groups of a fractional amount with finding
  a fraction of a quantity, including examples with larger whole-number factors.
---
# Plan 93 — Fraction by Whole Number Multiplication Design

## Packet Metadata

- Packet id: `plan-93`
- Packet title: Fraction by Whole Number Multiplication Design
- Status: (see frontmatter)
- Owner/model: one investigator, orchestration review, owner adoption
- Date: 2026-11-16
- Packet type: episode and reusable problem recipe design
- Mutation level: report-only
- Approval gate: Requirement 0 scope approval, then owner adoption

Follow [AGENTS.md](../../AGENTS.md), the [decision log](../decision-log.md), and the [packet board](README.md). [Roadmap §75](../founding/06-roadmap.md#75-stretch-goal-category--broader-fraction-operations) treats multiplication and fractions of sets as later instructional expansions. Use [Plan 58](plan-58-whole-plus-fraction-construction.md) and [Plan 84](plan-84-mixed-to-improper-number-line-bridge.md) for regrouping and equivalent-form precedents, along with the exact fraction and mixed-number helpers.

## Requirement 0 — Propose and stop

Run preflight when dispatched and pin a committed source baseline. Write `scope-proposal.md` under `reports/development/plan-93-fraction-by-whole-number-multiplication-design/`. Identify the cases and models to compare, how to distinguish arithmetic from interpretation, representation bounds, sources to investigate, and the owner decisions the dossier will resolve. Stop for orchestration approval before writing the dossier.

## Design work

1. **Compare a direct answer and one brief unit decision.** For the equal-groups interpretation, start with an expression or concise context, such as eight lengths of `3/5` of a meter. Compare entering a product directly with first determining how many fifths the groups contain, then naming the product. Carry the same unit through both. Recommend a default and say when the additional decision earns its place. If the product is established by the first answer, assess whether naming another form belongs in explanatory feedback or measures a distinct objective. Sketch the prompt, response, retry, optional help, and accepted state.
2. **Separate the two interpretations in authored tasks.** Contrast eight copies of `3/5` of a unit with a task asking for `3/5` of a given quantity. In a discrete example, split 15 objects into five equal groups and take three groups. The whole is the set of 15, and the answer counts selected objects. A continuous quantity can be partitioned even when the analogous discrete set cannot be divided into equal groups of whole objects. Compare a compact equal-groups diagram, a bar or equation, and a set diagram where appropriate. Recommend whether an operator task belongs in the first slice or a distinct follow-up within the family. Specify what factor order means in context and what can vary in symbolic prompts.
3. **Recommend one product recipe and a first slice.** Cover unit and non-unit fractions, the referent whole, and proper, whole and mixed products. Walk through `3/8 × 2 = 6/8 = 3/4`, `3/5 × 8 = 24/5 = 4 4/5`, and `3/5 × 15 = 45/5 = 9`. Include the boundary at one whole and at least one equivalent response in a different form. Propose compact versioned records, deterministic exact derivation of the raw piece count and result form, and a separate value and notation rubric. Give a small reproducible report-local check for the proposed records and rejected cases. Keep fraction-by-fraction, mixed-number operands and division as a practice family outside this design.
4. **Design for larger factors and varied participation.** Compare showing a short run of equal groups with grouping or summarizing larger runs. Keep the unit and arithmetic trace visible. Avoid a product-length line or fifteen separate jumps as the only route for larger examples. Show equivalent linear information, keyboard and non-drag touch paths, and withheld answer information before Check. Specify later fit checks at 360×740 and 200% root text, including a compact large-factor result. Propose an unfamiliar case that checks whether learners can explain the unchanged unit or transfer between grouped and symbolic forms. State what the app actually observes. Identify replay, launch, admission and optional history implications for later work.

## Research starting points

- Grade 4 standard 4.NF.B.4 builds from multiples of one unit fraction to equal groups of a non-unit fraction. Illustrative Mathematics provides concrete examples and a task comparing length, area and set models. [Grade 4 fraction standards](https://www.thecorestandards.org/Math/Content/4/NF/) · [Equal Groups of Non-Unit Fractions](https://im.kendallhunt.com/k5/teachers/grade-4/unit-3/lesson-4/lesson.html) · [Extending Multiplication From Whole Numbers to Fractions](https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4/tasks/2076)
- New Zealand's Ministry of Education gives a counter task for the operator interpretation. Examine which quantity counts as the whole and how the learner determines the size and number of selected groups. [Fractions as operators](https://newzealandcurriculum.tahurangi.education.govt.nz/5637198586.p)
- Hackenberg and Tillema offer a small teaching experiment on coordination of units in fraction composition. Jayanthi et al. report benefits of a broader randomized intervention that included whole-number-by-fraction multiplication. These inform the design and leave the effects of this particular task and sequence open. [Units coordination study](https://www.sciencedirect.com/science/article/pii/S0732312309000236) · [Randomized fraction intervention](https://journals.sagepub.com/doi/10.1177/00144029211008851)

## Delivery

For the planned goal wave, include the proposed learner sequence in the [external UI review brief](../../reports/orchestration/plans-93-99-external-ui-review.md) workflow.

- [ ] Deliver `task-design.md` with both interpretations and recommended steps, `recipe-and-first-slice.md` with the exact cases and response rubric, and reproducible report-local arithmetic evidence.
- [ ] Record the recommended first implementation slice, evidence limits, and any unresolved owner choices in `progress.md`. Commit it last.
- [ ] Verify links, packet lint, scoped diff and Requirement 0 disposition. Follow the repository consultation declaration and record the disposition.

The investigator owns only the named report folder. Source, public practice membership, scheduler, learner records and deployment require separate scope. Report the dossier for review and stop before owner adoption. Packet status and orchestration records belong to orchestration.
