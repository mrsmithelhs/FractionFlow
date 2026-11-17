# FractionFlow Plans 93–99 owner review queue

The wave started from `56ac560c5183d19e9687dae020cfed58bb962269`. Use this queue for design adoption and rendered review. Record production release as a separate decision.

| Plan | Current checkpoint |
| --- | --- |
| 93 · Fraction by whole number multiplication | Paired critiques assigned to the Terra reviewer. |
| 94 · Fraction and finite decimal conversion | Delivered. Owner design adoption pending. |
| 95 · Mixed and improper form construction | Scope approved and draft ready for paired critique. |
| 96 · Fraction estimation and reasonableness | Placement comparison revised. Draft ready for paired critique. |
| 97 · Strategic fraction simplification | Scope approved. Drafting design for paired critique. |
| 98 · Fraction missing quantities | Requirement 0 investigation started. |
| 99 · Introductory fraction division | Queued |

For each review item, record the packet and exact commit, the preview or design artifact, a short learner journey, the mathematical decision, the evidence limits, and the decision the owner is being asked to make. Add the reviewer's disposition and the owner's decision when available. If a revision replaces an item, link the replacement and identify the previous item as superseded.

The owner review chat should relay requested changes and decisions that trigger packet closure promptly to orchestration. It can batch routine acceptances that need no immediate action. Orchestration owns packet status and release coordination.

## Launch checks

Plans 93, 94 and 96 passed preflight and started in parallel with Terra-medium investigators. Orchestration approved their report-only scope proposals. Owner adoption follows the design review.

Claude Code 2.1.316 returned the requested smoke response with `claude-sonnet-5-5` at medium effort after allowing access to the existing provider sign-in. Antigravity CLI 1.5.10 listed `gemini-4-hydrogen-medium` with the same local access. Both checks used zero learner or design material. Matched critique results will be recorded per design.

## Ready for design adoption

### Plan 94 — Fraction and finite decimal conversion

- **Owner decision.** Adopt one translation and one Check in both directions, starting with direct tenths and hundredths. The core reverse task lets the learner choose the denominator. Defer the supplied-denominator support variant and conversion through a third form such as `3/4 → 75/100 → 0.75`.
- **Learner journey.** Write a decimal equal to `6/100`, or enter a numerator and denominator for `0.06`. After a wrong Check the response stays editable. Optional reverse help shows the unit as an unshaded hundredths grid. A correct Check shows the equality and offers Next.
- **Evidence and limits.** At `db75b93`, paired Sonnet and Hydrogen design reviews are recorded and exact examples pass. Both critics spotted unreachable feedback for an alternative input. The revised reverse help leaves the count for the learner. This is a design sketch. The ordinary app, access, fit, catalog size and learner transfer still need their applicable evidence. Hydrogen previewed in a temporary folder with a deny policy and emitted no tool-call events. Its CLI listed tools and warned that plan mode was ineffective, so those controls do not prove isolation. [Revised sequence](../development/plan-94-fraction-decimal-conversion-design/task-design.md) · [Critiques and disposition](../development/plan-94-fraction-decimal-conversion-design/critic-disposition.md)
