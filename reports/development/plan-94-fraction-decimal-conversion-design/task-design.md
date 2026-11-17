# Task design — proposed, not implemented

## A single learner decision

Each problem gives one value and asks for its other notation. The learner enters once and checks. A wrong entry stays editable; feedback identifies what needs attention without displaying the answer. Help is optional. Only an accepted Check reveals an equation. Next goes directly to another problem. Examples below are synthetic copy sketches, not rendered screens.

### Fraction to decimal: value response

| State | What the learner sees and does |
|---|---|
| Entry | **Write a decimal equal to 6/100.** Decimal [empty] · Check · Help |
| Wrong | Enter `0.6`, Check → **Not quite. Check the place value.** Entry remains `0.6` and editable. |
| Help | **One whole has 100 hundredths.** Optional grid: one square is one whole, divided into 100 equal cells, six shaded; no decimal label. Close help and edit the response. |
| Success | Change to `0.06`, Check → **That's right.** `6/100 = 0.06` · Next problem. |
| Equivalent form | On **Write a decimal equal to 5/10**, `0.50` is accepted as well as `0.5`; the equation uses the submitted spelling. |

### Decimal to fraction: choice response

| State | What the learner sees and does |
|---|---|
| Entry | **Write a fraction equal to 0.06.** Numerator [empty] / Denominator [empty] · Check · Help |
| Wrong | Enter `6/10`, Check → **Not quite. Check the size of the parts.** Both fields remain editable. |
| Help | **The second place after the decimal counts hundredths.** Optional grid depicts one whole in 100 equal unshaded cells; it does not provide the count. Close help and edit. |
| Success | Change denominator to `100`, Check → **That's right.** `0.06 = 6/100` · Next problem. |
| Equivalent form | On **Write a fraction equal to 0.5**, `50/100`, `5/10`, and `1/2` are accepted; post-Check equation uses the submitted fraction. |

For fraction-to-decimal, the grid and its accessible description communicate the given fraction as a shaded amount. For decimal-to-fraction, the pre-Check grid shows only the unit, leaving the learner to determine the count; the shaded amount may appear after success. The linear help conveys equivalent source information: “One whole has 100 equal hundredths; this amount has six of them” for the first example, and “The second place after the decimal counts hundredths” for the reverse. The latter cue identifies the unit, leaving the learner to determine the count and record a fraction. Screen reader descriptions must not include the requested notation before Check.

**Given denominator alternative:** “Write 0.06 in hundredths. [numerator]/100.” The denominator supplies the place-value unit, so the learner chooses the count only; it does mathematical work for the learner. It is a distinct, supported unit-count task, not equivalent evidence to choosing a denominator. Recommend the free denominator as the initial core decision, with the given-unit variant only if owner explicitly adopts it as a separate support task. The fixed-denominator control cannot accept `3/50`; do not attach that feedback to it. A separately specified two-field form task could allow that entry and give form feedback, but is not the recommended initial task.

**Representations:** Recommend an optional hundredths grid for initial place-value and regrouping support; a sparse 0-to-1 line can show shared magnitude after success or in a later comparison, but lacks sufficiently legible hundredths partitions on a narrow screen. Neither should be mandatory for every task. Never present a pre-answer line labeled with both target notations. Grid is static, never 100 focusable cells. Provide textual equivalent and preserve whole/unit; usability at narrow scale is unverified.

Keyboard order: prompt, response fields, Check, Help, revealed help/close, feedback and Next when available. Announce feedback once; preserve entry and provide focus to relevant error or status without unexpected jumps. Touch needs no dragging, with adequately sized targets. At 360×740 with 100% and 200% root text, verify prompt, units, response, feedback, focus visibility and help without clipping or forced two-dimensional scrolling; permit vertical scrolling and an equally informative linear alternative if the grid cannot be read. These are proposed checks, not observed results.
