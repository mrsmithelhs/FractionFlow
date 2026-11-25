# Plan 101 rendered revision proposal

The owner requested a revision in FF Owner Review on November 25, 2026. The Plan 101 source at the reviewed pin `250ff921c51a418015d34ea2cc554ed88615356f` matched the checkout for the renderer, styles, task, reducer and review route. I reproduced both issues on the local Vite route in Chrome at 911×678. In each direction, **Show text only** removed the grid and left the same sentence. In decimal to fraction, the top of **Check** was about 113px above the top of the denominator field.

## Recommended learner sequence

Keep the final response and its single Check. Add one optional instructional step through **Help**. Show a short, worked example that connects the size of one part to a decimal place, then return the learner to the original problem with their draft intact. The example uses a different exact value from the problem. Help can identify the unit. The learner still has to use the count in the problem and construct the final response.

| Direction | On entry | Optional worked example | After Check |
| --- | --- | --- | --- |
| Fraction to decimal | For `3/10`, show one whole split into ten equal parts with three shaded, plus equivalent accessible text. Keep the given-fraction model visible as the learner works. | “One tenth is 0.1. The first place after the decimal counts tenths.” For hundredths, use `1/100 = 0.01` and the second place. | Keep the picture and show the checked equation. |
| Decimal to fraction | For `0.06`, keep both fraction fields available and put **Check** beneath the complete stack. | “One hundredth is 1/100. The second place after the decimal counts hundredths.” Label the `0.01 = 1/100` example clearly. The worked example can show its own unit model. | Show the checked equation and a shaded model of the given decimal. Accept all equivalent fractions under the existing exact grading. |

Use the smallest amount of copy that makes the connection readable. A labeled equation can carry the example; one short line can name the place if needed. Expose the equivalent visual information as text for assistive technology. Remove the separate grid-visibility toggle in both directions. For the reverse direction, keep the initial unit choice with the learner and reveal the problem's shaded model after success.

## Decision for owner review

Approve the optional worked-example step in both directions, with the always-visible given-fraction model in the forward direction. A second option is a required “Which place counts these parts?” choice followed by the final conversion. It would provide explicit practice identifying the place and lengthen every episode. The optional example is the smaller first trial and provides the missing explanation on demand. Revisit the required choice if rendered review shows learners need to act on the place-value idea before they can convert.

Before returning a revision, verify tenths and hundredths in both directions, including `0.06` and a trailing-zero form. Test for equality between the worked-example value and the active target before showing the example, including equivalent spellings. Ensure the forward visual represents the source, the reverse Help visual represents the separate example, and the requested answer stays withheld until a correct Check. Verify equivalent answers, draft and retry behavior, keyboard focus, screen-reader-facing text, Check positioning and no overflow at 360px with normal and enlarged text and at desktop width. Preserve historical replay semantics for the removed toggle. Source repair and rendered acceptance follow the owner decision.
