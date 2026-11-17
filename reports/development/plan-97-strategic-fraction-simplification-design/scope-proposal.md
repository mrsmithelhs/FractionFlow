# Plan 97 — Requirement 0 scope proposal

## Preflight and boundary

- Preflight on 2026-11-17: `node scripts/dev/plan-status.js check 97` returned `RUNNABLE` (exit 0).
- Current committed HEAD: `ad4830833076944824b827b1e532afe7619519d7`. Wave base: `56ac560c5183d19e9687dae020cfed58bb962269` (`Define FractionFlow design wave delivery scope`).
- The working tree includes uncommitted changes to the Plan 97 packet and packet board, and work in other plan report folders. This proposal follows the current working-tree Plan 97 instructions; those changes are not represented by the HEAD pin. They are outside this investigator's ownership.
- This is a proposal for investigation, not an adopted task or permission to change application behavior. Owner/orchestration approval is required before the dossier. No external review is requested or performed at this gate.

## Investigation proposed

Trace the current authored operand, learner-established operand and displayed operand through task construction, response checking, operation, help, feedback, history and replay. Inspect the unreduced-operand follow-up; Plans 35, 40, 49 and 86; the relevant actual recipe, episode, renderer and exact-arithmetic contracts; and existing tests and fixtures. Verify which transformations the current helpers support and where a requested representation is checked separately from exact value. Identify existing behavior and gaps from artifacts, without assuming a new branch fits the current schedule or data model.

Compare two task shapes: (A) a short equivalent-form decision preceding a familiar operation, and (B) a bounded choice within a familiar addition/subtraction recipe. Also examine an existing-task variation with route comparison confined to post-success feedback. For each, walk prompt, one incorrect check, optional help, recovery, successful operation and progression with exact proposed copy. Help and feedback must honor the learner's established form; neither route may be labeled wrong merely for extra valid work. Before Check, withhold the intended answer and route preference. If a particular form is requested, distinguish equivalent-but-different-form from unequal value.

## Discriminating cases and alternatives

| Case | Keep the useful supplied unit | Simplify with a purpose | Question for the dossier |
|---|---|---|---|
| `6/8 + 1/4` | Rename `1/4` as `2/8`, yielding `8/8`. | Rename `6/8` as `3/4`, yielding `4/4`. | Does choosing between eighths and fourths make equivalence and a useful unit visible without turning the choice into a lowest-terms rule? |
| `1/4 + 8/12` | Rename `1/4` as `3/12`, yielding `11/12`. | Reduce `8/12` to `2/3`, then rename both as `3/12` and `8/12`, yielding `11/12`. | Can feedback acknowledge extra valid work without penalizing it, and does route comparison add understanding here? |
| `1/4 + 2/3` | Use twelfths: `3/12 + 8/12 = 11/12`. | `2/3` is already reduced; no simplification move is available for it. | Does a control prevent the learner from predicting that every supplied operand needs reduction? |

The dossier will include a further unfamiliar route-choice example and explore task admission bounds, equivalence, available common units, and when alternative forms remain valid. These hand-calculated illustrations are candidates for exact reproducible checks, not evidence of existing application support. Compare the learner's additional decision and instructional payoff against extra screens, branch state, help and replay cost. Recommend the smallest shape that earns its complexity; if comparison in feedback suffices, say so, and if no variant earns its space, recommend deferral.

## Proposed outputs and decisions

Prepare `task-design.md`, `recipe-and-first-slice.md`, report-local reproducible exact arithmetic evidence, and `progress.md`. Specify compact records retaining supplied forms and exact values; deterministic admissible transformations and response rules; learner-established forms for subsequent operation and help; historical identity, versioning and replay checks; and separate future evidence for chooser, scheduler and history coverage. Sketch keyboard, non-drag touch and linear paths, plus later 360×740 normal and 200% root-text fit checks. Distinguish sketches, arithmetic checks, mounted verification and learner evidence. Exclude generalized engines, universal lowest-terms policy, estimation, missing quantities and mixed/improper conversion.

Bring these decisions to the owner: whether the task and comparison merit a first slice; which task shape and cases to adopt; how explicitly to request a particular form; when and how to compare valid routes; and whether identified replay or accessibility costs justify the branch. The dossier will identify any load-bearing unresolved mechanism before implementation. Use the wave external UI review brief for later matched design critique, with its separately assigned coordinator and provider preflight; do not treat external critique as learner evidence or owner acceptance.

**Gate:** Stop here for orchestration approval of this investigation scope. Dossier writing, external calls, implementation and adoption remain pending.
