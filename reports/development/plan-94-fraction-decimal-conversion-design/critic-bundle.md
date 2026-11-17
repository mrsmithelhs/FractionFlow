# Plan 94 synthetic design-review bundle

All examples and screens are sketches, not a mounted interface. Critique the sequence for a learner. Return at most three ranked findings, each with the exact step, observed evidence, shortest useful edit, and mathematical decision or necessary information preserved. Zero findings is valid. Look for repeated instructions, answer leakage, procedural cues and an unclear whole. The goal is one translation and one Check; help may reveal a unit but not the requested notation before an accepted Check.

## Fraction → decimal

1. **Write a decimal equal to 6/100.** Decimal [ ] · Check · Help.
2. Learner enters `0.6`, Check. **Not quite. Check the place value.** The entry stays editable.
3. Help: **One whole has 100 hundredths.** A square representing one whole has 100 equal cells, six shaded; no decimal label. Close help.
4. Learner changes to `0.06`, Check. **That's it.** `6/100 = 0.06` · Next problem.
5. Separate value-only problem: **Write a decimal equal to 5/10.** The learner enters `0.50`; Check accepts it and shows `5/10 = 0.50`. The learner chose the decimal spelling; a trailing zero does not change the value.

## Decimal → fraction

1. **Write a fraction equal to 0.06.** Numerator [ ] / Denominator [ ] · Check · Help.
2. Learner enters `6/10`, Check. **Not quite. Check the size of the parts.** Both fields stay editable.
3. Help: **The second place after the decimal counts hundredths.** The same one-whole grid has six of 100 cells shaded and no fraction label. Close help.
4. Learner changes denominator to `100`, Check. **That's it.** `0.06 = 6/100` · Next problem.
5. Separate value-only problem: **Write a fraction equal to 0.5.** The learner enters `50/100`; Check accepts it and shows `0.5 = 50/100`. `5/10` or `1/2` also satisfy the value request. Here the learner chooses both count and unit.

Alternative support task: **Write 0.06 in hundredths.** [ ]/100. This gives away the unit and asks for the count; it is not the same decision as choosing the denominator. If requested, `3/50` is right in value but wrong in form: **That amount is right. Use hundredths.**

A grid is optional help; its text equivalent conveys the same unit and given amount. A sparse number line is a possible post-success magnitude connection, not an extra required action. No answer is shown before accepted Check. For an accepted FractionFlow precedent, Plan 45 uses symbolic-first comparison, optional help with one chosen source model, and direct progression after acceptance; that precedent does not validate these sketches.
