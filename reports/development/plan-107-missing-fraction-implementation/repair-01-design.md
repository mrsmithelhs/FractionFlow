# Plan 107 revision proposal

The owner requested more steps when the given fractions have unlike denominators and flagged the numeric fields and house styling at `eb71826`. The symbolic blank, exact equivalence, missing-role contrast and standalone zero remain part of the task.

The owner subsequently said “I adopt the staged Plan 107 approach and house-style repair for implementation” at design pin `574b057`. Requirement 0 will verify the mechanism and fit limits before source work. Rendered acceptance, default exposure and release remain separate.

## What the pinned browser shows

At 360×740, the numerator and denominator are stacked inside a large, default-bordered fieldset. The fields use browser-default borders and the review-wave sizing, with neither field carrying the shared `fraction-control` class. Check and Help also use generic review-wave button styling inside the ordinary app shell. See [baseline screenshot](repair-01-baseline-360.png). This explains the obvious presentation mismatch. The report did not specify which numeric action failed.

In disposable Chromium, Enter from either field evaluated the entire wrong `1/2` response. Replacing it with `14/24` and sending repeated Enter events showed success and left Next available without advancing. This pin already calls the Plan 110 helper. The mounted result rules out a general missing Enter binding on that path. It cannot establish actual mobile keyboard, IME, or device behavior. Keep exact digit-string validation and optional zero; native steppers are a separate decision.

## Proposed learner sequence

Keep same-denominator problems and standalone zero to one response. For unlike denominators, give the learner three decisions without an extra introduction screen. Keep the equation visible so the unknown retains its role.

| Step | Example for `□ + 1/4 = 5/6` | Optional Help |
| --- | --- | --- |
| Choose common units | “Choose a common denominator.” Enter a supported common multiple such as 12 and Check. Accept other supported common multiples, such as 24. | “Find a number that is a multiple of both 4 and 6.” |
| Rename the given fractions | “Rename the given fractions in twelfths.” Show `1/4 = □/12` and `5/6 = □/12`. The learner supplies 3 and 10, with one Check over the active response. If a given fraction is already in the chosen unit, display it as complete. | For a focused fraction, show how its original denominator scales to the chosen denominator and ask the learner to scale the numerator the same way. |
| Fill the missing fraction | Show `□ + 3/12 = 10/12`. The learner enters `7/12` or any supported equivalent, including `14/24`. Check by exact substitution into the original equation. | “Try your fraction in the blank. Does it make both sides equal?” Keep the prior renames visible. |

For `□ − 1/4 = 1/2`, choosing fourths only requires renaming `1/2`. For `3/4 − □ = 1/2`, the same conversion produces `3/4 − □ = 2/4`. In the first case the blank is the starting amount. In the second it is the amount removed. The conversion stage prepares common units and leaves that distinction for the learner. Do not ask the learner to select an operation or teach a rule tied to the blank’s position. After success, render the original equation with the learner’s exact submitted form and make the checked common-unit work available without another required action.

Reuse the product’s existing typed-denominator eligibility and out-of-range distinction if it serves these source values safely. At Requirement 0, specify and test the exact bound and accepted multiples, including the least common unit and a larger valid multiple. Keep the final fraction’s existing exact equivalence and existing zero contract. The proposed number of decisions is a design choice for owner adoption before source work.

## Numeric control and mounted review

- Use the ordinary shell with established control classes and compact stacked fraction fields. Remove the presentational fieldset border while preserving an accessible group and distinct labels. Give a fixed denominator the same visible fraction bar and accessible unit association. Use house Check, Help, feedback and Next placements.
- Preserve the Plan 110 scope at each new stage. Enter on either field runs one Check for its own visible response. In the rename stage one Check validates the active renames together. Held Enter, composing and modified keys must not trigger submission or advancement. A new deliberate activation on Next can proceed. Keep contextual feedback associated with the current fields, preserve incorrect drafts, and focus the new question when a stage succeeds.
- Verify the two missing-role cases, one valid nonleast common denominator, zero alone and zero over a positive denominator, `0/0`, blank and malformed inputs, both fields with Enter, and simulated repeat/composition at desktop, 360px and enlarged text. Check visual and accessible equation order and the exact submitted answer after success. Report physical keyboard, touch and actual speech evidence separately.
- Add a staged replay identity and preserve the one-step v31 replay. Verify practice progression and ordinary production query exclusion at the pinned preview. Rendered acceptance, default exposure and release remain separate.
