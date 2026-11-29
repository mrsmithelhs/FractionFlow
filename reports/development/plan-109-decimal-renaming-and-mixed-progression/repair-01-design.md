# Plan 109 revision proposal

The owner reviewed `e9514068` and requested changes to both directions. Help should address the current denominator. Fractions given in other units should let the learner choose a power-of-ten denominator and then work through the conversion. The owner also asked to consider a multi-step reverse task and to use the ordinary FractionFlow shell when integrating the activity. The current build remains the reference for exact equivalence and its mixed order.

The owner subsequently said “I adopt both proposed Plan 109 sequences for implementation” in FF Owner Review. The mechanism still needs to identify the ordinary-shell integration and replay paths before source work. Mounted review, default exposure and release remain separate.

## Fraction to decimal

For a fraction already in tenths or hundredths, keep one response. Help names the given unit, such as “The denominator is 100. Each part is one hundredth. Use the hundredths place.” Include a worked value different from the active answer only if it adds a step the hint leaves unclear.

For other denominators, use three short decisions. Each earns its place by changing what the learner knows or has written.

| Step | Example for `7/20` | Help, on request |
| --- | --- | --- |
| Choose a new denominator | “Which denominator can you use?” Offer **10** and **100**. Select and Check to reveal the next response. | “Can you split each twentieth into the same number of smaller parts? Check whether 10 or 100 is a multiple of 20.” |
| Rename the fraction | Show `7/20 = □/100` with the fixed 100 below the numerator field. Check **35**. | “20 × 5 = 100. Multiply the top number by 5, too.” |
| Write the decimal | Keep `35/100` visible. Enter **0.35** and Check. | “100 means hundredths. The second place after the decimal point is the hundredths place.” |

For `2/5`, both 10 and 100 are valid choices under this prompt. Continue with the chosen path, accepting `4/10 → 0.4` or `40/100 → 0.40`, and accept equivalent decimal spellings. For `1/20`, the final hint can remind the learner to use a zero in the tenths place after they have found `5/100`. Keep the original partition visible where it fits. Reveal its matched tenths or hundredths representation after the rename succeeds. Keep source units legible in a compact strip or grouped grid, with an equivalent spoken description. Before the rename, avoid a model that already makes the new numerator countable.

## Decimal to fraction

Recommend two steps. For `0.75`, first ask “What unit does the last digit show?” Offer **tenths** and **hundredths**, and Check. On request, show that the last digit is two places to the right of the decimal point. This question is about the written place value. For `0.40` it still refers to hundredths, even though the amount can be written in tenths. Make that distinction explicit in the task and feedback.

Then ask “Write a fraction equal to 0.75.” Keep the decimal visible and offer stacked numerator and denominator fields. The learner may use the place-value route (`75/100`) or another equivalent fraction (`3/4`). Help for this step can ask how many hundredths the decimal names. After a correct Check, show the submitted fraction and the place-value form if they differ. If the entered fraction is already the place-value form, a useful different equivalent can appear with the result where the design has one. Use “That’s right” and direct Next.

This version adds one decision about the decimal unit and preserves the accepted equivalent-answer contract. An alternative is to give a fixed denominator in the second step and ask for a numerator. That narrows the decision and makes the relationship explicit, but would no longer accept `3/4` in the `0.75` prompt. Try the flexible answer first. Keep simplification as an optional comparison after success, since requiring it would add a different instructional objective.

## Mounted review contract

- Use the ordinary shell, house feedback, stacked fractions and navigation. Each active response gets one Check. Match the existing scoped Enter behavior where the region already supports it. Keep the project-wide Enter rule separate.
- Preserve the draft, prior correct decisions and Help state through the picture/text switch. Test announcements, focus at each new question, keyboard and touch paths, 360px and enlarged text. Check that a wrong answer neither replaces prior work nor exposes a later answer.
- Keep the existing amount mix unless identity-specific evidence warrants a change. Give the staged episode its own versioned intents and replay identity. Preserve Plan 101 and both earlier Plan 104/109 replay contracts. Use an isolated or explicitly gated normal-shell preview for review.
- Use `7/20`, both `2/5` paths, `1/20`, `0.75` with both equivalent responses, and `0.40` for the mounted examples. Proceed after the mechanism gate, then return the pinned review. Default exposure and release remain separate.
