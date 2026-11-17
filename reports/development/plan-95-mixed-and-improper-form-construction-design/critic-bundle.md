# Plan 95 — synthetic design review bundle

**For two independent critics on identical input.** This is an unimplemented sketch, not a screenshot or learner observation. All examples below are synthetic. Do not infer mounted behavior. The design question is whether each variation earns its place and preserves a learner-owned mathematical decision. Please report at most three ranked findings: exact step, observed evidence, shortest actionable change, and the decision or necessary information preserved. A clean review may have zero findings. Consider narrow/enlarged layout, accessible naming and answer leakage as design risks requiring later mounted checks.

## Existing accepted comparison

Plan 84 presents `1 2/8`, asks the learner to choose an equivalent improper fraction from four choices, then Checks. Only success reveals one shared number-line point and equality. The learner chooses; the app supplies the explanation. Plan 58 presents an improper fraction and asks for counts of whole bars and remaining pieces. It distinguishes wrong amount from equal but ungrouped, then supplies the mixed notation on success. Learner enters the counts, not the mixed numeral. In both, use short prompts, direct progression and success feedback “That's right.”

## Sketch A: construct one fraction

1. Prompt: **Write as one fraction.** Supplied form `1 2/8 = [numerator] / 8`. The fixed `8` appears in stacked fraction position directly under the input; the control's accessible name identifies numerator and denominator. One **Check** button; initial field blank.
2. Optional help: **One whole is 8 eighths.** No target count, completed equality or point is shown.
3. Learner enters `8`, Checks: **That amount is not the same. Try again.** The input remains `8`, feedback receives focus and the learner can edit it. Editing clears feedback.
4. Learner enters `10`, Checks: **That's right.** Display `1 2/8 = 10/8` and a brief explanation that one whole is eight eighths and two more eighths make ten eighths. Direct **Next** and **Back**. A shared-point line is optional after success; if used it has equal whole intervals and a linear equivalent. No new learner placement.

The learner produces the numerator without seeing candidate answers; the supplied denominator makes eighths the fixed unit. Does this add a meaningful decision over Plan 84, and is the help too revealing or too procedural?

## Sketch B: construct wholes and fraction

1. Prompt: **Write as wholes and a fraction.** Supplied form `7/4 = [wholes] [numerator] / 4`. Fixed `4` appears below the numerator input; both inputs have distinct accessible names. One **Check** button; fields start blank.
2. Optional help: **One whole is 4 fourths.** No completed grouping or target point is shown.
3. Learner enters `1` and `2`, Checks: **That amount is not the same. Try again.** Values remain editable; feedback receives focus and clears on edit.
4. Learner enters `0` and `7`, Checks: **The amount is the same. Group the fourths into wholes.** This distinguishes equal but ungrouped form from an unequal amount without giving the answer.
5. Learner enters `1` and `3`, Checks: **That's right.** Display `7/4 = 1 3/4`; direct **Next** and **Back**.

The learner maps grouping into conventional notation; Plan 58 already asks for the underlying counts. Is the notation demand substantial enough to justify another variation, or should the existing activity suffice? Does its form, feedback or help add unnecessary cognitive or visual load?

## Boundaries and evidence to challenge

The candidate comparison also includes `1 3/4 ↔ 7/4`, `1 1/4 ↔ 5/4` and `1 2/8 ↔ 10/8`, retaining the supplied denominator without requiring reduction. Do not show reverse pairs consecutively as an answer cue. `8/4 = 2` and below-one `3/4` are validation controls, not initial learner tasks; `1 4/4` equals `8/4` but is ungrouped. A future whole-only task needs explicit form and input policy. Different denominators can exercise different units, but repeated IDs or cosmetic answer positions do not create different amounts. Under one whole and denominator 2/4/8, eleven written forms represent seven distinct amounts. A larger catalog requires separately tested bounds and coherent progression.

Proposed transfer probes, with target model withheld: `1 1/6 → □/6` and `11/6 → □ □/6`, followed by “How do the wholes and sixths name the same amount?” These are study probes, not approved runtime records. Assess production, explanation and transfer separately. What finding would distinguish genuine added symbolic responsibility from mere duplication or a practiced procedure?
