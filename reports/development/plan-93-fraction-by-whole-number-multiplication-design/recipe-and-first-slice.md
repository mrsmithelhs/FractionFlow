# Plan 93 — proposed recipe and first slice

This is a design proposal at source baseline `56ac560c5183d19e9687dae020cfed58bb962269`, not registered content. Recommend one equal-groups recipe, initial positive proper fractions with denominator 2–8 and whole factors 1–15. Record `itemId`, `itemRevision`, `numerator`, `denominator`, `factor`, and an explicit `context` (`length` for this slice); set and definition identities/revisions live in a separately versioned membership manifest. Records preserve source forms; materialization derives rather than stores answers. Proposed exemplar slice, not a claimed balanced bank:

| ID | Expression | Raw source pieces | Value / useful explanation | Role |
|---|---|---:|---|---|
| unit | 3 × 1/4 | 3 fourths | 3/4 | unit fraction, proper |
| proper | 2 × 3/8 | 6 eighths | 6/8 = 3/4 | reducible proper |
| one | 2 × 1/2 | 2 halves | 2/2 = 1 | exactly one |
| mixed | 8 × 3/5 | 24 fifths | 24/5 = 4 4/5 | large factor, mixed |
| whole | 15 × 3/5 | 45 fifths | 45/5 = 9 | larger factor, whole |
| transfer | 7 × 2/5 | 14 fifths | 14/5 = 2 4/5 | unfamiliar probe, not a learner result |

For integers `a`, `b`, `n`, validate `2 ≤ b ≤ 8`, `1 ≤ a < b`, `1 ≤ n ≤ 15`; raw product is `n*a / b` without simplifying. Derive `q = floor(n*a/b)` and `r = (n*a) mod b` exactly; display `q` if `r=0`, `r/b` if `q=0`, otherwise `q r/b`. Optionally provide reduced equivalent form as an explanation, not a required answer. The same math may serve later operator tasks, but their context and units require separate validation and admission, not a context toggle that silently reuses length copy.

## Response contract

Recommend bounded nonnegative integer fields with explicit Whole, Fraction, Mixed form selector offered on every example. Fraction requires numerator ≥0 and denominator >0; mixed requires whole ≥1 and `0 < numerator < denominator`; whole accepts a nonnegative integer. Proposed field maximum 9999 and decimal digits only; leading zeroes are valid and normalized. Empty/incomplete and malformed (including zero denominator, signed or decimal numbers, improper fractional component in mixed form) get neutral repair guidance, not wrong-value feedback. An equivalent but structurally invalid mixed response is not rejected as mathematically wrong: explain the notation requirement and leave it editable. Distinct value and notation checks are required. Compare exact cross-products against raw `n*a/b`; accept `6/8`, `3/4`, and `12/16` for the proper example; `24/5` and `4 4/5` for the mixed example; `9`, `45/5`, and `18/2` for the whole example. No simplification requirement. A value exceeding input bounds receives a clear bound message, not an incorrect judgment. This deliberately makes source denominator fixed only for the unit-count comparison, not the unconstrained product response.

An operator-on-discrete-set follow-up should admit an integer set size divisible by the denominator and count whole selected objects; continuous contexts need separate representation and accessibility checks. `3/5 of 15` is nine objects; `3/5 of 14 objects` is excluded from this whole-object slice, while `3/5 of 14 meters` is valid continuously. No mixed operands, fraction-by-fraction or division family in this design.

## Reproducible local evidence and later integration

Run `node reports/development/plan-93-fraction-by-whole-number-multiplication-design/check-recipe.mjs` from the repo root. This independent report-local prototype checks examples, exact equivalent values and different forms, bounds and invalid cases, plus deterministic repeat derivation. It uses current math helpers for fraction equality and quotient/remainder; it is not production admission, a mounted task, or proof of usability. The script prints checked witnesses and fails on an assertion. A later implementation needs explicit immutable set/definition/item revisions, stable context validation and historical replay through the recorded revision; standalone launch and public membership are distinct from registering a recipe. Scheduler selection and optional local-history event schema need separate admission, consent and coverage evidence, with no inferred learner mastery. Avoid changing app code under this packet.

Owner decisions: direct or unit-count sequence; representation including large-factor summary; form-neutral input and its constraints; operator follow-up; first-slice domain and exemplar membership. Exact layout, physical accessibility, learner transfer, and curriculum efficacy remain unverified.

Review follow-up: test 12/8, 3/2, 1 4/8 and 1 1/2 for 4 × 3/8; accept 4/1 as a fraction for a whole value of 4. For mixed inputs 4 0/5 and 3 5/5, provide notation guidance, not an incorrect-value judgment; zero denominator is invalid. The first slice includes proper, exact-one, whole and mixed results, though form-selector utility and narrow layout remain unproven until mounted and learner review.
