# Recipe and first slice — proposed

A compact authored record has an ID/revision, relation (`add` or `subtract`), unknown role (`left`, `right`, or `result`), two supplied rational forms, and optional context identifying a stable whole. The first slice uses `left` only but changes its semantic role: part in addition, start in subtraction. The result-unknown control is included to test the contrast, not presented as a new claim of coverage. Do not store an answer key as authority; derive an exact rational and verify by substituting it in the original relation. Preserve authored forms for display and compare responses by exact value, accepting equivalent forms subject to explicitly defined safe input bounds. Invalid denominator zero is rejected as incomplete/invalid, never evaluated as a fraction.

| ID | Relation | Unknown and role | Exact answer | Purpose |
|---|---|---|---|---|
| part-unlike | `□ + 1/4 = 5/6` | left; missing part | `7/12` | proposed first |
| start-unlike | `□ − 1/4 = 1/2` | left; missing start | `3/4` | transfer; distinct answer |
| part-same | `□ + 2/8 = 5/8` | left; missing part | `3/8` | same units |
| start-same | `□ − 2/6 = 1/6` | left; missing start | `3/6 = 1/2` | equivalent forms |
| zero | `□ + 2/6 = 2/6` | left; missing part | `0` | boundary, admit `0/1` and `0/6` |
| result-control | `1/4 + 1/2 = □` | result | `3/4` | result unknown control |
| removed-transfer | `3/4 − □ = 1/2` | right; missing amount | `1/4` | sign-flip counterexample |
| right-transfer | `1/3 + □ = 3/4` | right; missing part | `5/12` | different blank position |

First and transfer differ in semantic role but both place the blank left; `right-transfer` separately tests position. Proposed examples are a design slice, not a representative or learner-validated curriculum. Avoid teaching an invariant “blank on left means subtract”: the transfer reverses that shortcut, and later batches must vary position and order. `node reports/development/plan-98-fraction-missing-quantities-design/exact-cases.mjs` checks each original relation, expected equivalent response, false response, zero denominator rejection, and distinct first/transfer answers using exact integer rational arithmetic. It does not prove UI behavior or curriculum effectiveness.
