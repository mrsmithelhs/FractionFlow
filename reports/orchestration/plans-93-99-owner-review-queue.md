# FractionFlow owner review queue

The wave started from `56ac560c5183d19e9687dae020cfed58bb962269`. Use this queue for design adoption and rendered review. Record production release as a separate decision.

| Plan | Current checkpoint |
| --- | --- |
| 93 · Fraction by whole number multiplication | Owner adopted separate direct-product and fraction-of-a-set episodes. Plan 100 carries both into implementation. |
| 94 · Fraction and finite decimal conversion | Owner adopted the recommended first slice. Plan 101 carries it into implementation. |
| 95 · Mixed and improper form construction | Owner adopted construction with multi-whole and exact-whole cases. Plan 102 carries it into implementation. |
| 96 · Fraction estimation and reasonableness | Owner adopted standalone symbolic prediction and optional text Help. Plan 103 carries it into implementation. |
| 97 · Strategic fraction simplification | Owner approved a bounded route-choice investigation. Keep it queued behind the current rendered review goal. |
| 98 · Fraction missing quantities | Owner adopted the symbolic first slice. Implementation remains queued. |
| 99 · Introductory fraction division | Owner adopted both variants in one family, introduced separately. Implementation remains queued. |

For each review item, record the packet and exact commit, the preview or design artifact, a short learner journey, the mathematical decision, the evidence limits, and the decision the owner is being asked to make. Add the reviewer's disposition and the owner's decision when available. If a revision replaces an item, link the replacement and identify the previous item as superseded.

The owner review chat should relay requested changes and decisions that trigger packet closure promptly to orchestration. It can batch routine acceptances that need no immediate action. Orchestration owns packet status and release coordination.

**FF Owner Review** is the owner’s guided review chat for this queue (Terra medium, chat `01a1ebb9-f204-7aa2-9bd1-7842be141329`). The owner authorized two-way coordination with orchestration. Present one undecided item at a time, starting with Plan 93. Use linked sketches for design adoption and verified, pinned FractionFlow previews for rendered review. Relay adoption and revision decisions promptly.

## Launch checks

Plans 93, 94 and 96 passed preflight and started in parallel with Terra-medium investigators. Orchestration approved their report-only scope proposals. Owner adoption follows the design review.

Claude Code 2.1.316 returned the requested smoke response with `claude-sonnet-5-5` at medium effort after allowing access to the existing provider sign-in. Antigravity CLI 1.5.10 listed `gemini-4-hydrogen-medium` with the same local access. Both checks used zero learner or design material. Matched critique results will be recorded per design.

## Ready for rendered review

Use the live local FractionFlow app on port 5199. Each link starts at the first fixed review problem, and **Next problem** opens the next example for that review route. The current review build is pinned at `1f4477a94e6d0a7a4f65632aebb30adc085bcdad`, which includes the Plan 100 grouping aid. Review routes are available only on the dev server. Admission to the live chooser, scheduler and practice record remains gated.

| Item | What to try | Owner decision |
| --- | --- | --- |
| 100 · Multiply a fraction by a whole number | [Try the single structured answer](http://127.0.0.1:5199/FractionFlow/?review-wave=100-product). Check `0` wholes with `3/4`, then try later whole and mixed results. | Owner accepted the revised multiplication activity at `94bd8f7`. |
| 100 · Find a fraction of a set | [Try Group counters](http://127.0.0.1:5199/FractionFlow/?review-wave=100-set). Compare `3/5` of 15 with `2/3` of 18 two problems later. | Owner accepted the revised set activity at `1f4477a`. Both Plan 100 activities have passed rendered owner review. |
| 101 · Convert decimals and fractions | [Fraction to decimal](http://127.0.0.1:5199/FractionFlow/?review-wave=101-fd) and [decimal to fraction](http://127.0.0.1:5199/FractionFlow/?review-wave=101-df), both with optional worked examples. | Owner accepted both revised directions at `3bc4fcf`. |
| 102 · Write an improper fraction | [Grouped-bar explanation](http://127.0.0.1:5199/FractionFlow/?review-wave=102-group) after a correct Check. | Owner accepted the activity with grouped bars at `3bc4fcf`. |
| 103 · Compare a sum with 1 | [Predict a fraction sum](http://127.0.0.1:5199/FractionFlow/?review-wave=103-benchmark). | Owner accepted the cue and explanation at `3bc4fcf`. |

[Live Chrome captures](review-wave-evidence/live/) · [Independent verification](plans-100-103-rendered-review-goal.md#independent-rendered-verification) · [Integration report](review-wave-integration-progress.md) · [Plan 100 paired critique](plan-100-rendered-critique.md) · [Plans 101–103 paired critiques](plans-101-103-rendered-critiques.md)

Independent browser checks exercise the first-slice problems at representative sizes. Screen-reader behavior and learner experience would require their own observations. Catalog expansion, public exposure, practice scheduling, history and release require later decisions.

### Plan 100 product re-review

**Rendered decision.** In FF Owner Review, the owner accepted the revised multiplication layout and answer behavior at `94bd8f7a1bf5229152135df10fb6f4f37e0f60e9`, saying “Yes, that works now.” The fraction-of-a-set episode remains in rendered review. Chooser exposure, practice integration, and release remain separate decisions.

The owner chose one mixed-number layout and reported that the earlier form selector rejected `0` wholes and `3/4`. The revised product has the whole field at left starting at `0` and the two fraction fields stacked at right. It accepts equivalent mixed and improper entries. For a whole-number answer, enter the whole and leave both fraction fields blank. The inputs open a numeric keypad when supported and validate integer digits directly, so malformed characters can be rejected without a browser converting them to blank fields. The earlier answer-control comparison is superseded.

All six current product items passed an independent live Chrome run at 360px at normal and 200% text. The focused tests passed, including historical v21 and new v25 replay. [Initial screen](../development/plan-100-fraction-products-and-fractions-of-sets/structured-evidence/360-1-initial.png) · [Enlarged text](../development/plan-100-fraction-products-and-fractions-of-sets/structured-evidence/360-2-initial.png) · [Correct Check](../development/plan-100-fraction-products-and-fractions-of-sets/structured-evidence/360-1-success.png) · [Progress report](../development/plan-100-fraction-products-and-fractions-of-sets/progress.md)

### Plan 100 set re-review

On November 25 in FF Owner Review, the owner requested a repair because the steps repeated the task and **Show the picture** returned to a screen without a picture. At `250ff92`, the picture shows the full set without marking groups. The steps explain making equal groups and finding the total in the requested number of groups. A correct Check reveals the grouped model and equivalent text. Independent live Chrome checks covered both toggle directions, retry and Next across all ten items at 360px, 360px with 200% root text, and 1280px. The repaired set activity awaits owner re-review. [Picture](../development/plan-100-fraction-products-and-fractions-of-sets/set-repair-narrow-picture.png) · [Steps](../development/plan-100-fraction-products-and-fractions-of-sets/set-repair-narrow-steps.png) · [Correct Check](../development/plan-100-fraction-products-and-fractions-of-sets/set-repair-narrow-success.png) · [Repair report](../development/plan-100-fraction-products-and-fractions-of-sets/set-repair-progress.md)

### Plan 100 grouping re-review

**Rendered decision.** On November 29 in FF Owner Review, the owner said, “The Group counters aid looks good. I accept the revised fraction-of-a-set activity.” This accepts the set activity at `1f4477a94e6d0a7a4f65632aebb30adc085bcdad` and completes the rendered review of both Plan 100 activities. Catalog and chooser admission, practice integration, and production release remain separate decisions.

On November 29 in FF Owner Review, the owner approved trying **Group counters**. At `1f4477a` the optional button animates the same counters into equal clusters and leaves each cluster looking the same. Reduced motion places the counters immediately. A learner using the steps view gets the equivalent description after grouping, and a correct Check shows the selected groups. Orchestration verified all ten set problems at normal, enlarged and desktop sizes, including group toggling, keyboard operation, reduced motion, draft retention, retry and Next. [15-counter picture](../development/plan-100-fraction-products-and-fractions-of-sets/group-narrow-15.png) · [18-counter picture](../development/plan-100-fraction-products-and-fractions-of-sets/group-narrow-18.png) · [Verification](../development/plan-100-fraction-products-and-fractions-of-sets/grouping-progress.md)

### Plan 101 re-review

**Rendered decision.** On November 29 in FF Owner Review, the owner said, “The revised Plan 101 worked examples and layout look good. I accept them.” This accepts both rendered directions at `3bc4fcf4a0e90cacd52e58268107345207980c64`. Exposure, practice integration, and production release remain separate decisions.

On November 29 in FF Owner Review, the owner approved the optional worked example in both directions. At `3bc4fcf`, Help models a different value from the active problem, the forward grid shows the given fraction throughout, and the reverse grid appears for the given decimal after correct Check. The reverse Check sits below both fields. Orchestration verified all five values in both directions at 360px, 360px with 200% root text, and 1280px in live Chrome, including equivalent responses, Help focus and draft retention, corrected retry, the source shading, and direct Next. The revised activity awaits rendered acceptance. [Forward Help](../development/plan-101-finite-decimal-conversion/revision-fd-360-2-2.png) · [Reverse Help](../development/plan-101-finite-decimal-conversion/revision-df-360-2-2.png) · [Progress and verification](../development/plan-101-finite-decimal-conversion/progress.md)

### Plan 102 rendered acceptance

**Rendered decision.** On November 29 in FF Owner Review, the owner said, “I accept Plan 102’s improper-fraction activity with the grouped-bars explanation.” Rendered acceptance is recorded at `3bc4fcf4a0e90cacd52e58268107345207980c64`.

On November 29 in FF Owner Review, the owner said, “I prefer the grouped bars for Plan 102.” This records the presentation preference at `3bc4fcf4a0e90cacd52e58268107345207980c64`. The owner also asked whether FractionFlow already lets learners construct improper or mixed notation from a number line above one. Plan 53 gives the notation and asks for placement. Plan 84 asks learners to recognize an equivalent notation and reveals the line after Check. Plan 58 asks for whole-plus-fraction construction with divided wholes. Those activities leave line-to-notation construction as a distinct task. [Plan 53](../../docs/development/plan-53-two-whole-number-line-location.md) · [Plan 58](../../docs/development/plan-58-whole-plus-fraction-construction.md) · [Plan 84](../../docs/development/plan-84-mixed-to-improper-number-line-bridge.md)

### Plan 105 · Construct a number from a line above one

**Design decision.** On November 29 in FF Owner Review, the owner said, “I approve the plan 105 proposal.” The adopted pin is `1193fe15942dabac555cf0a0e4356beb389c9774`. The first slice uses a fixed denominator and asks for the improper numerator. The static linear description gives the tick’s position relative to a whole. The six-case batch includes an exact whole and a point above two, with eighths conditional on mounted fit. Independent accessible tick counting remains a comparison. Implementation, mounted and accessibility acceptance, catalog admission, and release remain separate checkpoints.

The [Plan 105 investigation](../../docs/development/plan-105-number-line-to-notation-investigation.md) was delivered with revisions from a separate Sol-medium review. The linear description leaves the learner to combine a partial count with the preceding whole units. If independently counting ticks becomes the objective, compare keyboard-traversable ticks first. The six records represent five distinct amounts. [Adopted design and batch](../development/plan-105-number-line-to-notation-investigation/task-comparison.md)

On November 29 in FF Owner Review, the owner requested a bounded design investigation. Start with a marked point on a partitioned number line, then ask the learner to write the amount as an improper fraction or mixed number. Compare one requested form with allowing a choice of forms. Specify how the line communicates the whole, the unit and the marked position, including what labels appear before and after Check. Compare an accessible linear equivalent that gives the same relationships and leaves the conversion to the learner. Include a nonzero remainder, an exact whole as a boundary case, and a beyond-two case for narrow and enlarged-text fit. Return a recommendation and a small first-batch proposal for owner review. Source work and exposure require later decisions.

### Plan 103 rendered acceptance

On November 29 in FF Owner Review, the owner said, “The Plan 103 cue and explanation look good. I accept them.” Rendered acceptance is recorded at `3bc4fcf4a0e90cacd52e58268107345207980c64`. Chooser exposure, integration, and production release remain separate decisions.

### Rendered review checkpoint

As of November 29, the owner has accepted all rendered activities in Plans 100–103. Plan 102 uses the grouped-bars explanation for further integration planning. Catalog admission, ordinary practice integration, and production release each require their own decision. The line-to-notation investigation remains queued separately.

### Plan 104 integrated local review

**Follow-up preview at `b75e594d5bbab3c874a8af010ac59a6ec8a88d97`.** [Open practice history and the revised set sequence](http://127.0.0.1:5202/FractionFlow/?review-plan104=1&sample=4). On the home page, open the gear and **Practice history**. For the sequence, choose **Choose what to practice** and **Find a fraction of a set**. Sample 4 remains the 30-counter example. Subsequent set samples mix group sizes. Use a disposable profile to try Clear. [History storage witness](../development/plan-104-shared-catalog-and-practice-integration/history-populated-browser-witness.md) · [Set progression evidence](../development/plan-104-shared-catalog-and-practice-integration/set-order-repair-progress.md)

The owner accepted the revised gear menu at `b75e594`: “The revised history menu looks clear and concise. I accept it.” Remaining integration and release decisions stay open.

The owner accepted the revised set sequence at `b75e594`: “The revised set progression provides a better mix for learners. I accept it.” Remaining integration and release decisions stay open.

The owner accepted the integrated benchmark activity at `b75e594`: “The integrated benchmark activity and its sequence look good. I accept them.” This is the benchmark checkpoint.

At the integrated hundredths review, the owner liked the worked examples and grid and requested mixed-denominator progression beyond powers of ten. The owner later said “I adopt the mixed-denominator extension with optional renaming support and a mixed progression” at `f447a70`. [Plan 109](../../docs/development/plan-109-decimal-renaming-and-mixed-progression.md) carries the adopted [decimal extension](../development/plan-104-shared-catalog-and-practice-integration/decimal-progression-follow-up.md). Mounted acceptance, default exposure and release remain separate.

The owner said the integrated improper-fraction practice looked good at `8b1d5d5`. This applies to that rendered item. Overall Plan 104 acceptance, default exposure and production release remain separate.

**Plan 106 rendered review at the same preview pin.** [Open line-to-notation](http://127.0.0.1:5202/FractionFlow/?review-wave=106-line). Name the point in fourths by entering the numerator, then Check. Use Next to reach an exact whole, a point above two, and eighths. Try **Show text only** on a case with an in-progress response. The preview includes conditional eighths for review. Mounted acceptance, ordinary exposure and release are still open. [Implementation evidence](../development/plan-106-number-line-notation-implementation/progress.md)

The owner accepted the isolated Plan 106 activity, including the text alternative and eighths, at `b75e594`. The owner requires FractionFlow house styling and surrounding UI for ordinary integration. Actual assistive technology, physical touch, default admission and release remain separate. [Integration obligation](../../docs/development/phase-3-follow-up-obligations.md#line-to-notation-ordinary-integration)

**Plan 92 rendered review at `8d89579`.** [Open ordinary practice](http://127.0.0.1:5203/FractionFlow/). Set the browser content viewport to 1366×768 or 1280×768 at ordinary text, then select **Start a practice session**. Try one comparison, use Help after a wrong Check if desired, and continue into a subtraction problem. Use Enter on its introduction’s Next; the new question takes focus before Tab reaches the choices. The independent matched and fresh-seed checks passed at this pin. A larger viewport such as 1280×800 uses fallback on the current policy. A temporary exception completed one generated visit there, with access limits that keep the extension separate. [Goal evidence and repair queue](start-recover-continue.md)

The owner accepted ordinary Start, retry, and continuation at `8d89579`: “The Start, retry, and continuation experience feels coherent. I accept it.” Fit expansion, default exposure and release remain separate. At `e9514068` the owner said “I adopt the Enter-to-Check rule and authorize the first repair.” [Plan 110](../../docs/development/plan-110-numeric-enter-to-check.md) carries the [numeric-entry recommendation](start-recover-continue/numeric-entry-inventory.md) into the bounded click-only set. Arrow design remains separate.

**Plan 110 rendered review at `29d060b`.** [Open fraction multiplication](http://127.0.0.1:5205/FractionFlow/?review-wave=100-product). For three lengths of `1/4`, enter **0** wholes and **3** over **4**, then press Enter from a number field. Holding Enter should leave the success result in place. A fresh Enter on **Next problem** should advance. [Open subtraction with renaming](http://127.0.0.1:5205/FractionFlow/#mixed-number-subtraction-with-decomposition), choose **Rename one whole**, and press Enter in its field. That field checks the rename and leaves the final response active. Mounted tests covered all six affected families, and orchestration independently verified product, set and renaming on the pinned preview. Physical-device and screen-reader speech evidence remains open.

The owner accepted at `29d060b`: “The Enter-to-Check behavior works as expected. I accept the first repair.” This closes the bounded Plan 110 repair. Physical-device and assistive-technology evidence, default exposure and release remain separate.

**Plan 109 rendered review at `e9514068`.** [Forward `7/20`](http://127.0.0.1:5204/FractionFlow/?review-wave=109-fd&sample=20) shows the source partition. Try Help, enter `0.36` to check recovery, then `0.35` and Next. [Reverse `0.75`](http://127.0.0.1:5204/FractionFlow/?review-wave=109-df&sample=13) accepts `3/4` and `75/100`. [Start the mixed forward progression](http://127.0.0.1:5204/FractionFlow/?review-wave=109-fd) to see the type of variation across Next. Source-only strips are used when original non-decimal partitions need to stay clear. Verify whether the short help example earns its place and whether the sequence mixes the intended forms. [Implementation evidence](../development/plan-109-decimal-renaming-and-mixed-progression/implementation-progress.md). Default exposure and production release remain separate.

**Revision adopted.** The owner said “I adopt both proposed Plan 109 sequences for implementation.” The [staged revision](../development/plan-109-decimal-renaming-and-mixed-progression/repair-01-design.md) uses current-denominator Help and the ordinary shell. Requirement 0 comes next, followed by a fresh rendered review. The original pin remains available as the baseline.

**Plan 109 Repair 01 rendered review at `c624feb`.** [Try `2/5`](http://127.0.0.1:5206/FractionFlow/?review-plan109=1&direction=fd&sample=5) using 10 or 100, then rename and enter the decimal. [Try `7/20`](http://127.0.0.1:5206/FractionFlow/?review-plan109=1&direction=fd&sample=20) for a wrong denominator, context-specific Help and draft continuity through **Read the steps**. [Try `0.75`](http://127.0.0.1:5206/FractionFlow/?review-plan109=1&direction=df&sample=13) by choosing hundredths and entering `3/4` or `75/100`. [Try `0.40`](http://127.0.0.1:5206/FractionFlow/?review-plan109=1&direction=df&sample=8) to review the written trailing-zero decision. Check whether each step earns its place. [Implementation evidence](../development/plan-109-decimal-renaming-and-mixed-progression/repair-01-progress.md). This is the ordinary shell behind a local review gate. Default exposure and release remain separate.

The owner accepted the staged forward path at `c624feb`: “The staged fraction-to-decimal path works well. I accept it.” The owner then accepted the reverse path at the same pin: “The place-value step and flexible fraction response work well. I accept the decimal-to-fraction path.” Both rendered decisions are recorded. Ordinary exposure and release remain separate.

[Open the ordinary app in review mode](http://127.0.0.1:5199/FractionFlow/?review-plan104=1). Choose **Choose what to practice**, then look under **More fraction practice**. The source pin is `8b1d5d5d438e13797a28204329188ef2d10afda6`. There are 30 versioned records in each of six practice choices, including 30 distinct values used in both conversion directions. Add `&sample=4` for a 30-counter set in two groups, `&sample=29` for three groups, or `&sample=15` for the hundredths worked examples in decimal conversion. The query starts the chosen bank at that item and preserves ordinary Next and exhaustion.

The separate Sol-medium review identified fixes for definition registration, restart and return, and replay validation. Orchestration verified all 180 exact responses and solved-state replay, representative first and final journeys at four display settings, and the high-count and hundredths witnesses. The final build, 861 tests and 11 protected progression routes passed. A local run of the built production app verified review-query and hash exclusion. The review activity also added zero observations with expanded history enabled in a disposable browser. The next owner decision is local integrated acceptance and which default surfaces to authorize. Production release remains a separate gate. [Plan 104 disposition and playable sampling](../development/plan-104-shared-catalog-and-practice-integration/disposition.md) · [Plan 104 progress](../development/plan-104-shared-catalog-and-practice-integration/progress.md)

## Design review and decision record

### Plan 93 — Fraction by whole number multiplication

- **Owner decision.** In FF Owner Review on 2026-11-17, the owner said, “Let's adopt the direct-product design and the fraction-of-a-set tasks as separate episode types. Skip the required unit-count step.” The proposed form selector needs a mounted comparison for control density. [Plan 100](../../docs/development/plan-100-fraction-products-and-fractions-of-sets.md)
- **Learner journey.** Find the total of eight lengths of `3/5` meter. The diagram labels one length against a one-meter whole. Optional Help suggests counting fifths across the lengths. A correct Check shows the product and equivalent forms, then offers Next.
- **Evidence and limits.** At `a1a7632`, both critiques favored the direct route. The revised sketch clarifies the single group, offers a concrete help move and distinguishes feedback for proper, whole and mixed results. Orchestration reran exact checks and shortened the learner wording. The reviewer bundle hash matches the recorded input. The Hydrogen capture was partial, so the available event output cannot establish absence of tool calls across the entire run. Mounted input, accessibility, fit and learner transfer remain open. [Revised sequence](../development/plan-93-fraction-by-whole-number-multiplication-design/task-design.md) · [Critiques and disposition](../development/plan-93-fraction-by-whole-number-multiplication-design/critic-disposition.md)

### Plan 94 — Fraction and finite decimal conversion

- **Owner decision.** On 2026-11-17 in FF Owner Review, the owner adopted the design as recommended. Use one translation and one Check in both directions, starting with direct tenths and hundredths. The reverse task lets the learner choose the denominator. Defer supplied-denominator support and conversion through a third form such as `3/4 → 75/100 → 0.75`. [Plan 101](../../docs/development/plan-101-finite-decimal-conversion.md)
- **Learner journey.** Write a decimal equal to `6/100`, or enter a numerator and denominator for `0.06`. After a wrong Check the response stays editable. Optional reverse help shows the unit as an unshaded hundredths grid. A correct Check shows the equality and offers Next.
- **Evidence and limits.** At `db75b93`, paired Sonnet and Hydrogen design reviews are recorded and exact examples pass. Both critics spotted unreachable feedback for an alternative input. The revised reverse help leaves the count for the learner. This is a design sketch. The ordinary app, access, fit, catalog size and learner transfer still need their applicable evidence. Hydrogen previewed in a temporary folder with a deny policy and emitted no tool-call events. Its CLI listed tools and warned that plan mode was ineffective, so those controls do not prove isolation. [Revised sequence](../development/plan-94-fraction-decimal-conversion-design/task-design.md) · [Critiques and disposition](../development/plan-94-fraction-decimal-conversion-design/critic-disposition.md)

### Plan 95 — Mixed and improper form construction

- **Owner decision.** In FF Owner Review on 2026-11-17, the owner adopted mixed-to-improper construction and confirmed inclusion of both multi-whole and whole-number-result cases in the first slice. Retain the reverse direction as a proposed comparison with Plan 58. The suggested exact-whole prompt gives a whole numeral such as `2` and asks for its equivalent in the stated unit, such as `8/4`. [Plan 102](../../docs/development/plan-102-construct-improper-fractions.md)
- **Learner journey.** Given `1 2/8`, write the numerator of an equivalent fraction in eighths and Check. Optional help states the unit. A correct response reveals the connection between the forms and offers Next. The reverse comparison asks for the whole count and remaining numerator.
- **Evidence and limits.** At `259fae4`, both critics identified the repeated one-whole shortcut and overlap between reverse entry and Plan 58. The study proposal now includes a multi-whole probe. Exact enumeration gives seven distinct amounts in the narrow slice and 31 through tenths before fit or curation. Hydrogen attempted one directory listing in its temporary working directory, which the provider denied. The recorded stream shows no successful tool calls. Mounted presentation, access, admission and learner transfer remain to verify. [Revised design](../development/plan-95-mixed-and-improper-form-construction-design/task-design.md) · [Critiques](../development/plan-95-mixed-and-improper-form-construction-design/external-critiques.md)

### Plan 96 — Fraction estimation and reasonableness

- **Owner decision.** On 2026-11-17 in FF Owner Review, the owner adopted standalone prediction with symbolic questions and optional text Help. Compare a sum with 1. A diagram can be compared in implementation if it leaves the learner to determine the relation. Defer supplied-result judgment and replacing the exact-sum step of an existing episode. [Plan 103](../../docs/development/plan-103-fraction-benchmark-prediction.md)
- **Learner journey.** Choose whether `7/8 + 2/9` is below, equal to, or above 1. Help asks the learner to compare the gap to 1 with the other addend. A correct Check explains the benchmark comparison, then offers Next. Keep the options and draft after a wrong Check.
- **Evidence and limits.** At `877a179`, both critics had identified predictable examples. The revised cases vary operand order, gaps, and routes to a tie. Fourteen exact checks passed. These checks establish the relations and leave batch variety, accessibility and learner strategy to later evidence. [Revised sequence](../development/plan-96-fraction-estimation-and-reasonableness-design/task-design.md) · [Critiques](../development/plan-96-fraction-estimation-and-reasonableness-design/critic-disposition.md)

### Plan 97 — Strategic fraction simplification

- **Design question.** Does choosing to keep or change a starting form earn an extra action in a bounded addition variant? Preserve both valid routes and use a short post-answer comparison only where the routes are meaningfully different.
- **Learner journey.** For `1/4 + 8/12`, keep the given forms or change one to an equivalent fraction, then choose common units and add. The app asks only for the renames the chosen route needs. Compare the case with `6/8 + 1/4`, which takes one change either way.
- **Evidence and limits.** At `877a179`, exact checks passed for six cases. Both critics found that help favored reduction and that prompts needed to reflect the current forms. The revised design preserves expansion and reduction and describes zero, one or two renames. The additional action, replay mechanism and actual layout need validation before broader adoption or release. [Revised sequence](../development/plan-97-strategic-fraction-simplification-design/task-design.md) · [Critiques and disposition](../development/plan-97-strategic-fraction-simplification-design/progress.md)
- **Owner decision.** On November 22 in FF Owner Review, the owner approved investigating the route-choice activity. Test whether offering learners a choice between keeping and changing the fractions earns the extra step. Both routes remain valid, and comparison after success remains optional. Queue the investigation for later dispatch.

### Plan 98 — Fraction missing quantities

- **Owner decision.** On November 23 in FF Owner Review, the owner adopted the symbolic missing-fraction activity as recommended at `877a1793dcf07a75b61ce148b6579e5d6c12e6bb`. The first slice includes missing-part and missing-start problems, a missing-subtrahend contrast, and standalone zero entry. Keep the matched story and equation-choice alternatives for a later comparison. Implementation, rendered acceptance, and production authorization remain separate checkpoints.
- **Learner journey.** Fill the blank in `□ + 1/4 = 5/6` and Check. Help can suggest a common unit without giving it. A correct response fills the equation with the learner’s equivalent fraction and offers Next. The proposed zero boundary accepts a standalone zero and distinguishes it from incomplete or invalid fraction syntax.
- **Evidence and limits.** At `877a179`, eight exact checks passed with forward substitution, equivalence, wrong values, and boundary cases. The critics found repeated help and unclear zero entry. The revised help and added diagnostic can be checked in the required rendered critique. Fit, typing, and the value of the contextual alternative remain open. [Revised sequence](../development/plan-98-fraction-missing-quantities-design/task-design.md) · [Critiques](../development/plan-98-fraction-missing-quantities-design/critic-disposition.md)

### Plan 99 — Introductory fraction division

- **Owner decision.** On November 23 in FF Owner Review, the owner adopted both variants at `6a6339436a9bf7fc150f23283211bf3c35df0a0a3`. Introduce equal sharing and counting groups separately within one division family and include shares above one in the first batch. Use fraction fields for share size and a whole-number count for counting groups. Keep unit fraction divided by a whole for a later comparison. Implementation, rendered acceptance, and production authorization remain separate checkpoints.
- **Learner journey.** Share 3 meters among 4 people and enter a share in meters per person, or count how many quarter-meter lengths fit in 3 meters. The revised sharing task reveals the equation after a correct Check. Optional Help uses a whole-meter benchmark or asks about one meter first. The accepted visual shows equal shares or counts groups at a consistent scale, then offers Next.
- **Evidence and limits.** At `6a63394`, both design critics flagged operand and pattern shortcuts. Twelve exact cases passed. The proposed wider domain gives 42 sharing and 32 measuring operand pairs before fit and curation. Hydrogen attempted a directory listing in its temporary folder and the policy denied it. The captured Sonnet critique and success result are available, with an incomplete event count due to output truncation. Browser fit, accessibility, and learner interpretation remain open. [Revised sequence](../development/plan-99-introductory-fraction-division-design/task-design.md) · [Critiques](../development/plan-99-introductory-fraction-division-design/critic-disposition.md)
