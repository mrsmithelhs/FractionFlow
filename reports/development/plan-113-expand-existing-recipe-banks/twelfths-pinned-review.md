# Plan 113 same-denominator addition pinned review

Source pin `7b0dc90`. The held chooser now includes the ninth bank, 30 same-denominator problems in the eight owner-approved units. The original sevenths fixture and replay remain fixed. The new definition and set are revision 2 with replay v40. [Owner decision](fixture-driven-decisions.md#plan-20-same-denominator-addition--owner-visible-design-boundary)

Open the [twelfths sample](http://127.0.0.1:5250/FractionFlow/?review-plan113=1&sample=19), then choose **Add fractions with the same denominator**. It mounts `plan113-like-add-19`, 1/12 + 10/12. In the original expanded-bank pin `ba37110`, the equivalent-answer result overflowed at 360px and doubled root text. The scoped responsive repair preserves the visual order of the equation and lets it wrap, reduces nested padding and keeps controls usable.

In disposable Chrome the exact repaired pin passed four witness cases: 360px at normal text in picture view, 360px at doubled root text in both views, and 1280px at normal text in picture view. Each used the actual chooser, encounter, wrong notice, notice recovery, wrong denominator, equivalent 22/24, and Next to item 20. Observed document, equation and control bounds passed, sampled buttons retained at least 44 CSS px of height, and there were no page errors. Root text was enlarged by CSS. Physical touch, actual browser zoom and assistive-technology speech remain unverified. [Measured stage bounds](responsive-witness/pinned-observations.json) · [Enlarged picture result](responsive-witness/narrow-enlarged-pinned-accepted.png) · [Enlarged text result](responsive-witness/linear-enlarged-pinned-accepted.png)

The new bank awaits rendered owner review. Ordinary admission and deployment remain separate.
