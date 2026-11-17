# Plan 99 — recipe and proposed first slice

Proposed only. One meter is the common referent whole; people are recipients and “lengths” are counted groups, not another length measure. Recommend two forms with one decision per item. Operands and units must be explicit; division is deterministic exact arithmetic, not rendering logic.

| ID | Known division | Exact quotient | Unknown unit |
|---|---|---|---|
| S1 | 3 m / 4 people | 3/4 m/person | share size |
| S2 | 1 m / 2 people | 1/2 m/person | share size |
| S3 | 2 m / 5 people | 2/5 m/person | share size |
| S4 | 3 m / 2 people | 3/2 m/person | share size, >1 |
| S5 | 4 m / 3 people | 4/3 m/person | share size, >1 |
| S6 | 2 m / 4 people | 1/2 m/person | equivalent form |
| M1 | 3 m / (1/4 m/length) | 12 lengths | group count |
| M2 | 1 m / (1/2 m/length) | 2 lengths | group count |
| M3 | 2 m / (1/3 m/length) | 6 lengths | group count |
| M4 | 2 m / (1/4 m/length) | 8 lengths | group count |
| M5 | 3 m / (1/2 m/length) | 6 lengths | group count |
| M6 | 1 m / (1/5 m/length) | 5 lengths | group count |

Twelve proposed records, not a published set or a coverage target. They vary totals, divisors, size/count, result above one, and equivalent forms; S2/S6 share a value but demand different sharing, M3/M5 share a count with different group sizes. Six records per interpretation are not proof of sustained variety. Candidate eligibility: positive integer whole meters 1–4 and recipient counts 2–5; measurement totals 1–3 and unit denominators 2–5, maximum 15 groups. This yields 16 sharing and 12 measurement operand pairs, 28 in all, before presentation or pedagogical filtering; not 28 verified accessible items or 28 different values. Explicit grouping after success avoids making 15 tiny controls. S4/S5 make an improper quotient intentional; include only if the owner approves greater-than-one shares and presentation fit.

For sharing, accept positive integer numerator and denominator with denominator nonzero when cross-products match; equivalent improper fractions such as 6/4 are mathematically correct. A single fraction response can express >1 without adding a mixed-number field; do not require reduced form. Integers can be entered as n/1. If a later prompt specifically requests simplified or mixed form, distinguish a correct value in another form from an incorrect value; that is a separate form decision and is excluded from this task. For measurement accept a nonnegative integer count exactly equal to the quotient; reject fractional, decimal, negative, malformed or blank input with appropriate neutral completion/format feedback. Define safe input-size bounds and exact integer parsing before implementation. Reject zero or negative divisors and invalid record inputs; do not compute by floating-point comparison. Keep raw response and versioned item identity for replay.

`1/2 m ÷ 3 people = 1/6 m/person` is a contrast candidate, not initial membership. It introduces sharing less than a whole and requires a separate eligibility and model decision; compare its conceptual value against the burden of another visual boundary. General fraction ÷ fraction and reciprocal-rule instruction remain out of scope. The unfamiliar `2 ÷ 3` and `2 ÷ 1/3` contrast is reserved for investigation, although the latter mathematical operands coincide with M3: use a fresh context and an unexposed item if claiming unfamiliarity. A stronger genuinely out-of-batch pair is `4 ÷ 5 = 4/5 m/person` and `4 ÷ 1/5 = 20 lengths`; the second exceeds the proposed display bound and is a paper/linear probe only, not a proposed admitted record.

Run `node reports/development/plan-99-introductory-fraction-division-design/exact-checks.mjs` for finite eligibility counts, batch results, zero-divisor rejection and response equivalence checks. These checks establish only arithmetic in this report, not production validation or accessibility. Owner chooses variants, sequencing, >1 shares, optional extension, bounds, model timing and answer format; no owner adoption is implied.

## Wider catalog feasibility, separately gated

A possible later widening keeps the 12-record first slice unchanged: integer whole meters 1–6 and people 2–8 for sharing; integer whole meters 1–6 and unit denominators 2–8 for measuring, with `whole × denominator ≤ 24`. This count cap is a **proposed guard**, not evidence that 24 marks or six meter intervals fit. The accepted display would need grouped, equal-scale sections or a linear fallback; validate geometry, 360×740 normal/200% root text and AT before admitting it. Bounded enumeration in the exact script gives **42 ordered operand pairs / 29 distinct reduced share values** and **32 ordered operand pairs / 17 distinct quotient counts**. Pair identity is `(whole, divisor)` within each interpretation with fixed units, not IDs, order permutations or cosmetic contexts; distinct output values are reported separately. The 30-per-type floor is feasible by pair identity only after owner approval of expanded operands and display guard, and curation/validation of at least 30 actual records for each adopted type. It is not 30 distinct answers per type, nor proven meaningful, accessible, published or scheduled variety. If the owner requires 30 distinct quotient values, these bounds fail and a further separately evaluated expansion is needed. If the owner adopts one episode type containing both interpretations, its coverage accounting still needs both separately rather than hiding one in an aggregate.

Initial S2 and S6 both equal 1/2, while their totals and recipient counts differ; M3 and M5 both produce 6 lengths with different total and group sizes. Each batch has six distinct operand pairs but five distinct exact outputs. These overlaps exercise different unit coordination yet should not be counted as distinct answer values. A fresh in-bound pair absent from both first-slice lists is `1 m ÷ 3 people = 1/3 m/person` and `1 m ÷ (1/3 m/length) = 3 lengths`. Reserve both from any intervening exposure when using them as a transfer probe; freshness is a condition to verify, not an intrinsic property of operands. The 4-meter fifths probe remains an optional out-of-bound paper/linear stress case.

## Critic stress tests and limits

The initial repeated results support different unit coordination but can also permit answer reuse. Do not count repeated values as independent evidence merely because operand pairs differ; consider spacing them or intentionally comparing their differing units. A target of 30 operand pairs is not a target of 30 meaningful decisions. Under the wider sharing bounds, 8 of 42 pairs yield whole shares, leaving 34 non-whole pairs and 26 distinct non-whole values; the measuring set has 17 distinct counts. Excluding whole results is an owner choice, not an established eligibility rule. Even distinct outputs do not establish conceptual variety.

The fresh `1 ÷ 3` / `1 ÷ 1/3` probe is weak evidence for transfer because the unit total makes copying especially easy. The `2 ÷ 3` / `2 ÷ 1/3` alternative has a non-unit total but the latter is M3; reserve an unexposed record or use a genuinely fresh candidate and explicitly check exposure. The 20-group paper/linear case and the 24-group wider bound require separate validation; do not infer mounted legibility from arithmetic. A 1/2-meter sharing total remains a separately gated candidate for testing beyond the whole-total pattern.
