# Plan 114 Stage 1 Deliverable: Equal Sharing 15-Context Rotatable Starting-Setup Pool

- **Queue Item:** `ORQ-10` (follows `ORQ-06` non-named starting-setup context decision)
- **Status:** Report-local authoring & math/grammar validation complete (`src/` untouched pending `ORQ-10` owner approval in Stage 2).
- **Validator:** [sharing-contexts-validate.mjs](file:///C:/AI/FractionFlow/reports/development/plan-114-expand-fit-limited-problem-banks/sharing-contexts-validate.mjs)

## 1. Design Constraints

- **Starting setup only:** The real-world context appears solely in the initial prompt sentence so worked steps, visual meter strips, help copy, and symbolic quotients stay purely in `meters` (`a / b` meters per person) without inventing fragile physical story rules inside intermediate beats.
- **Zero named people / possessives:** Uses `"N people share T meter(s) <phrase> equally. How many meters does each person get?"` with grammatical singular/plural (`meter` when `total === 1`, `meters` otherwise).
- **Deterministic rotation:** `SHARING_CONTEXTS[index % 15]` distributes contexts across the 31 `SHARING_PROTOTYPE` problems so adjacent problems do not repeat a setting, while keeping prompt generation pure and deterministic.

## 2. The 15 Concrete Non-Named Linear Contexts

| Index mod 15 | `id` | `phrase` | Sample Rendered Prompt (Validator Output) |
|---:|---|---|---|
| 0 | `wall-space` | `of wall space` | `2 people share 1 meter of wall space equally. How many meters does each person get?` |
| 1 | `big-poster` | `of a big poster` | `2 people share 3 meters of a big poster equally. How many meters does each person get?` |
| 2 | `long-table` | `of a long table` | — |
| 3 | `ribbon` | `of ribbon` | `6 people share 7 meters of ribbon equally. How many meters does each person get?` |
| 4 | `chalkboard-tray` | `of chalkboard space` | — |
| 5 | `garden-bed` | `of a garden bed` | — |
| 6 | `bulletin-board` | `of a bulletin board` | — |
| 7 | `craft-string` | `of craft string` | — |
| 8 | `sidewalk-chalk` | `of sidewalk` | — |
| 9 | `reading-bench` | `of a reading bench` | — |
| 10 | `painted-mural` | `of a painted mural` | — |
| 11 | `paper-banner` | `of a paper banner` | — |
| 12 | `wood-plank` | `of a wood plank` | — |
| 13 | `yarn` | `of yarn` | — |
| 14 | `bookshelf-space` | `of shelf space` | — |

*(Note: At index 30 in `SHARING_PROTOTYPE`, `30 % 15 === 0` rotates cleanly back to `wall-space`: `"8 people share 7 meters of wall space equally. How many meters does each person get?"`.)*

## 3. Validation Output (`sharing-contexts-validate.mjs`)

- `contextCount`: `15` (unique IDs, unique phrases starting with `"of "`, zero personal names or possessives)
- `sharingTaskCount`: `31` (matching `SHARING_PROTOTYPE`)
- `distinctReducedQuotients`: `31`
- Exact, unreduced (`total/divisor`), and perturbed-wrong answers graded via `gradeDivision(task, answer)` across all 31 tasks: **31/31 pass**.

## 4. Owner Gate (`ORQ-10`)

Approve the 15-context starting-setup pool and ordinary admission placement for Equal Sharing (alongside `ORQ-09`) for Stage 2 implementation into `src/`.
