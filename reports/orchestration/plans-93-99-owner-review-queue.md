# FractionFlow Plans 93–99 owner review queue

The wave started from `56ac560c5183d19e9687dae020cfed58bb962269`. Use this queue for design adoption and rendered review. Record production release as a separate decision.

| Plan | Current checkpoint |
| --- | --- |
| 93 · Fraction by whole number multiplication | Delivered. Owner design adoption pending. |
| 94 · Fraction and finite decimal conversion | Delivered. Owner design adoption pending. |
| 95 · Mixed and improper form construction | Delivered. Owner design adoption pending. |
| 96 · Fraction estimation and reasonableness | Paired critiques assigned to the Terra reviewer. |
| 97 · Strategic fraction simplification | Paired critiques assigned to the Terra reviewer. |
| 98 · Fraction missing quantities | Paired critiques assigned to the Terra reviewer. |
| 99 · Introductory fraction division | Draft and catalog widening ready for paired critique. |

For each review item, record the packet and exact commit, the preview or design artifact, a short learner journey, the mathematical decision, the evidence limits, and the decision the owner is being asked to make. Add the reviewer's disposition and the owner's decision when available. If a revision replaces an item, link the replacement and identify the previous item as superseded.

The owner review chat should relay requested changes and decisions that trigger packet closure promptly to orchestration. It can batch routine acceptances that need no immediate action. Orchestration owns packet status and release coordination.

## Launch checks

Plans 93, 94 and 96 passed preflight and started in parallel with Terra-medium investigators. Orchestration approved their report-only scope proposals. Owner adoption follows the design review.

Claude Code 2.1.316 returned the requested smoke response with `claude-sonnet-5-5` at medium effort after allowing access to the existing provider sign-in. Antigravity CLI 1.5.10 listed `gemini-4-hydrogen-medium` with the same local access. Both checks used zero learner or design material. Matched critique results will be recorded per design.

## Ready for design adoption

### Plan 93 — Fraction by whole number multiplication

- **Owner decision.** Adopt direct product entry for equal groups, allowing equivalent whole, fraction and mixed forms. The proposed form selector needs a mounted comparison for control density. Defer a separate fraction-of-a-set task and a required unit-count step.
- **Learner journey.** Find the total of eight lengths of `3/5` meter. The diagram labels one length against a one-meter whole. Optional Help suggests counting fifths across the lengths. A correct Check shows the product and equivalent forms, then offers Next.
- **Evidence and limits.** At `a1a7632`, both critiques favored the direct route. The revised sketch clarifies the single group, offers a concrete help move and distinguishes feedback for proper, whole and mixed results. Orchestration reran exact checks and shortened the learner wording. The reviewer bundle hash matches the recorded input. The Hydrogen capture was partial, so the available event output cannot establish absence of tool calls across the entire run. Mounted input, accessibility, fit and learner transfer remain open. [Revised sequence](../development/plan-93-fraction-by-whole-number-multiplication-design/task-design.md) · [Critiques and disposition](../development/plan-93-fraction-by-whole-number-multiplication-design/critic-disposition.md)

### Plan 94 — Fraction and finite decimal conversion

- **Owner decision.** Adopt one translation and one Check in both directions, starting with direct tenths and hundredths. The core reverse task lets the learner choose the denominator. Defer the supplied-denominator support variant and conversion through a third form such as `3/4 → 75/100 → 0.75`.
- **Learner journey.** Write a decimal equal to `6/100`, or enter a numerator and denominator for `0.06`. After a wrong Check the response stays editable. Optional reverse help shows the unit as an unshaded hundredths grid. A correct Check shows the equality and offers Next.
- **Evidence and limits.** At `db75b93`, paired Sonnet and Hydrogen design reviews are recorded and exact examples pass. Both critics spotted unreachable feedback for an alternative input. The revised reverse help leaves the count for the learner. This is a design sketch. The ordinary app, access, fit, catalog size and learner transfer still need their applicable evidence. Hydrogen previewed in a temporary folder with a deny policy and emitted no tool-call events. Its CLI listed tools and warned that plan mode was ineffective, so those controls do not prove isolation. [Revised sequence](../development/plan-94-fraction-decimal-conversion-design/task-design.md) · [Critiques and disposition](../development/plan-94-fraction-decimal-conversion-design/critic-disposition.md)

### Plan 95 — Mixed and improper form construction

- **Owner decision.** Adopt construction of the numerator as a variation of mixed-to-improper practice, or keep the existing recognition activity alone. Retain the reverse direction as a proposed comparison with Plan 58. Decide whether the later prototype should include a multi-whole case and keep whole-only results outside the first slice.
- **Learner journey.** Given `1 2/8`, write the numerator of an equivalent fraction in eighths and Check. Optional help states the unit. A correct response reveals the connection between the forms and offers Next. The reverse comparison asks for the whole count and remaining numerator.
- **Evidence and limits.** At `259fae4`, both critics identified the repeated one-whole shortcut and overlap between reverse entry and Plan 58. The study proposal now includes a multi-whole probe. Exact enumeration gives seven distinct amounts in the narrow slice and 31 through tenths before fit or curation. Hydrogen attempted one directory listing in its temporary working directory, which the provider denied. The recorded stream shows no successful tool calls. Mounted presentation, access, admission and learner transfer remain to verify. [Revised design](../development/plan-95-mixed-and-improper-form-construction-design/task-design.md) · [Critiques](../development/plan-95-mixed-and-improper-form-construction-design/external-critiques.md)
