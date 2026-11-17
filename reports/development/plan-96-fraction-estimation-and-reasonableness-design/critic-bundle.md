# Plan 96 synthetic design review bundle

Identical input for both independent critics. Design sketch; no screenshot, implementation or learner evidence. Please return at most three ranked findings, each naming the exact step, observable issue, shortest useful edit, and the mathematical decision or necessary information retained. Zero findings is acceptable. Attend to repeated copy, answer leakage, misleading units, help and whether the learner's decision remains meaningful. Do not infer a learner outcome.

**Goal:** Decide whether an addition result lies less than, equal to or greater than 1 without requiring an exact sum. Both fractions use the same whole. A correct choice does not prove the strategy used. The exact tie is a boundary case, not the target for every task.

**Sketch A, proposed standalone:**

1. Show `7/8 + 2/9`. Ask **Is the sum less than, equal to, or greater than 1?** Radio choices **Less than 1**, **Equal to 1**, **Greater than 1**. Buttons **Check** and **Help**. Nothing shows the sum, correct choice or an aligned answer-bearing model.
2. Learner selects Less than 1 and presses Check. Show **Not quite. Try again.** Retain selection and every option. Focus feedback or a connected response control; feedback is associated with the group.
3. Learner opens optional Help: **How far is 7/8 from 1? Compare that gap with 2/9.** Help does not give the gap or the relation. Same information is available in the linear path.
4. Learner selects Greater than 1 and presses Check. Show **Yes. 7/8 is 1/8 short of 1. Since 2/9 is greater than 1/8, the sum is greater than 1.** No exact sum is required or shown. This is a benchmark inference.
5. Keep expression and explanation visible. **Next** starts a fresh item with no selected response; no automatic advance. Single group supports keyboard and non-drag touch; view switching preserves draft/help. No visual or screen-reader answer leak before Check.

**Alternative B, placement:** The existing `2/3 + 1/4` baseline is encounter → enter/check `8/12` → enter/check `3/12` → enter/check exact sum `11/12` → resolution and progression. Hypothetically replace the exact-sum Check with a relation-to-1 Check: it retains the same count but loses the explicit sum submission, and the already visible `8/12 + 3/12` makes exact calculation easy before prediction. Replacing a renaming instead requires the system to supply that value or change the later computation. Adding prediction preserves the original work but adds a Check. The frozen current schedule and replay do not implement this replacement; recommend standalone and defer the replacement. Assess this tradeoff, not a claim of an existing mechanism.

**Alternative C, supplied result:** `2/5 + 1/2 = 3/7`; judging an answer can use the fact that the sum must exceed 1/2. A binary "reasonable" decision does not prove exact correctness. The proposed first slice defers this distinct question.

Other examples: `5/6 + 1/8` is less than 1 because 1/8 is less than the 1/6 gap; `3/4 + 1/4` equals 1, a quick boundary control; `9/10 + 2/15` is greater than 1 because 2/15 exceeds the 1/10 gap, an unfamiliar transfer candidate. A fixed sequence needs care to avoid predictable relationships. An exact equality is a valid response, not a wrong estimate.

**Accepted FractionFlow reference:** In the owner-adopted Plan 44 comparison task, the learner sees two symbolic fractions and makes one <, = or > selection and Check before paired models appear. Optional help can show one learner-chosen source model; after correct acceptance both equal-whole models verify the relationship and direct progression follows. This is a concise accepted design reference, not a screenshot or proof of the proposed benchmark task. Source: `reports/development/plan-44-fraction-magnitude-comparison-design/adopted-task-contract.md`.
