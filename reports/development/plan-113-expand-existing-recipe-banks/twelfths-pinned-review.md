# Plan 113 same-denominator addition pinned review

Source pin `7b0dc90`. The held chooser now includes the ninth bank, 30 same-denominator problems in the eight owner-approved units. The original sevenths fixture and replay remain fixed. The new definition and set are revision 2 with replay v40. [Owner decision](fixture-driven-decisions.md#plan-20-same-denominator-addition--owner-visible-design-boundary)

Open the [twelfths sample](http://127.0.0.1:5250/FractionFlow/?review-plan113=1&sample=19), then choose **Add fractions with the same denominator**. It mounts `plan113-like-add-19`, 1/12 + 10/12. In the original expanded-bank pin `ba37110`, the equivalent-answer result overflowed at 360px and doubled root text. The scoped responsive repair preserves the visual order of the equation and lets it wrap, reduces nested padding and keeps controls usable.

In disposable Chrome the exact repaired pin passed four witness cases: 360px at normal text in picture view, 360px at doubled root text in both views, and 1280px at normal text in picture view. Each used the actual chooser, encounter, wrong notice, notice recovery, wrong denominator, equivalent 22/24, and Next to item 20. Observed document, equation and control bounds passed, sampled buttons retained at least 44 CSS px of height, and there were no page errors. Root text was enlarged by CSS. Physical touch, actual browser zoom and assistive-technology speech remain unverified. [Measured stage bounds](responsive-witness/pinned-observations.json) · [Enlarged picture result](responsive-witness/narrow-enlarged-pinned-accepted.png) · [Enlarged text result](responsive-witness/linear-enlarged-pinned-accepted.png)

The owner reported that the twelfths example fit in their browser and requested a correction to its success cue. This is scoped fit feedback. The new bank still awaits acceptance. Ordinary admission and deployment remain separate.

## Success feedback repair

Open the [repaired, pinned preview](http://127.0.0.1:5261/FractionFlow/?review-plan113=1&sample=19), then choose **Add fractions with the same denominator**. Submit `11/12` for `1/12 + 10/12` to see **That's right.** and the blue primary **Next problem** button. `22/24` still receives **That names the same amount.** Sample 30 exercises the final **Back to start** action. This is revision 2 only.

Orchestration reproduced the original exact-answer cue and gray button at `7b0dc90`, then mounted a Git archive of `96e4532` in disposable Chrome. Four exact-answer scenarios passed, including wrong-answer recovery and genuine Next at 360px normal text, 360px doubled root text in both views and 1280px normal text. Four supplemental checks exercised both cue paths and actual Next and Back to start at samples 19 and 30. The measured button bounds passed, with no document overflow or page errors in those checks. Targeted Plan 113 and Plan 43 tests passed 24/24. CSS root text enlargement was used for this pass. [Measured results](success-feedback-witness/observations.json) · [Twelfths exact answer](success-feedback-witness/visual-exact.png) · [Final action with enlarged text](success-feedback-witness/linear-exact-final.png)

The mixed addition chooser remains a [separate design decision](mixed-addition-investigation.md). The repair pin is available for rendered review.
