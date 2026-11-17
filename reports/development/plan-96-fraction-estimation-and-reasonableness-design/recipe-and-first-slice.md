# Plan 96 — proposed recipe and first slice

Each synthetic record has addition, two positive proper fractions of the same whole, benchmark 1, response `less / equal / greater`, and a case-specific benchmark rationale. Correct relation is derived by exact cross-products, never authored as trusted truth; reject zero/negative denominators, malformed/non-integer operands, improper or nonpositive operands, unsupported operations/benchmarks/responses and duplicates. This is a deliberately narrow design bound, not an existing validator. The script `node reports/development/plan-96-fraction-estimation-and-reasonableness-design/exact-cases.mjs` independently checks the displayed synthetic answers by integer arithmetic and audits all three options. It does not establish product admission or mounted behavior.

| ID | Expression | Relation | Benchmark route, prior to exact calculation |
|---|---|---|---|
| A | 7/8 + 2/9 | greater | 7/8 is 1/8 short; 2/9 > 1/8. |
| B | 5/6 + 1/8 | less | 5/6 is 1/6 short; 1/8 < 1/6. |
| C | 3/4 + 1/4 | equal | 1/4 exactly fills the gap. Boundary control; exact sum is easy. |
| D | 4/5 + 1/6 | less | 4/5 is 1/5 short; 1/6 < 1/5. |
| E | 9/10 + 2/15 | greater | 9/10 is 1/10 short; 2/15 > 1/10 (for example 2/15 > 1/15 and compare 2/15 to 1/10 by 4/30 > 3/30). Unfamiliar transfer candidate; this comparison itself may be demanding. |
| F | 2/3 + 2/6 | equal | The gap 1/3 equals 2/6. Boundary control; invites exact equivalence. |
| G | 7/10 + 1/4 | less | The gap is 3/10; 1/4 < 3/10 (5/20 < 6/20). |
| H | 5/6 + 2/9 | greater | The gap is 1/6; 2/9 > 1/6 (4/18 > 3/18). |

Illustrative order A, B, D, H, C, E, G, F avoids a simple alternating cycle; it does not promise unpredictability to a learner who repeats this fixed sequence. Keep ordering/selection a separate later policy; no answer sequence should be relied on as random or diagnostic. C and F are controls, not mandatory frequency in future practice. E, G and H show that a benchmark route can require comparison or equivalence, so the first slice needs owner judgment about whether those routes are worth the work; none requires finding the exact sum. A correct selection can also come from exact calculation or guessing.

Every incorrect option is false under the exact relation; an error must keep all options available. Valid acceptance is exactly one supported selected relation equal to derived truth. Empty or malformed selections do not advance. Give a case-appropriate, non-answer-bearing help cue and post-success rationale, validated for each record; this table is not yet a complete set of learner-facing copy. Distinguish exact relation, intended rationale and actual unobserved learner strategy. Rationales and copy require review before implementation. The script is synthetic evidence only; it does not exhaust future data or prove behavior, accessible presentation, distractor attractiveness, or learner understanding.

## Additional critique-driven candidates

| ID | Expression | Relation | Possible benchmark inference |
|---|---|---|---|
| I | 5/8 + 1/2 | greater | The 3/8 gap is less than 1/2. |
| J | 3/5 + 1/3 | less | The 2/5 gap exceeds 1/3 (6/15 > 5/15). |
| K | 2/9 + 7/8 | greater | Use the second addend: its 1/8 gap is less than 2/9. |
| L | 3/4 + 2/8 | equal | 2/8 equals the 1/4 gap. |
| M | 3/8 + 2/5 | less | Both addends are less than 1/2. |
| N | 5/8 + 3/5 | greater | Both addends are greater than 1/2. |

Do not infer that a varied pool alone defeats a shortcut. Audit proposed release batches for both operand orders, gap sizes, half-benchmark reasoning, unlike-denominator equality and outcome distribution, and test simple always-one-choice and positional rules. The script checks truth and candidate admission bounds only; these coverage requirements are proposed and not automated by that script. Case-specific help and post-success rationale still require authoring and review.
