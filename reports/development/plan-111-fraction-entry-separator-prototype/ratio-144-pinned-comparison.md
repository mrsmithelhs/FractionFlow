# Plan 111 second separator comparison

The owner requested 20% more over the 1.20 prototype. The updated preview targets 1.44 times input width. It changes four widths in the existing DEV-only stylesheet. Compare the 1.20 archive at `5f4c699` on port 5212 with the new archive at `a19c2d6` on port 5216. The latter also provides the default baseline. Both review servers are local to this session.

| Sample | Prior 1.20 | New 1.44 |
| --- | --- | --- |
| Sharing | [Prior](http://127.0.0.1:5212/FractionFlow/?review-plan108=1&mode=share&sample=1&fraction-entry-preview=wide) | [New](http://127.0.0.1:5216/FractionFlow/?review-plan108=1&mode=share&sample=1&fraction-entry-preview=wide) |
| Decimal to fraction | [Prior](http://127.0.0.1:5212/FractionFlow/?review-wave=101-df&fraction-entry-preview=wide) | [New](http://127.0.0.1:5216/FractionFlow/?review-wave=101-df&fraction-entry-preview=wide) |
| Fixed denominator | [Prior](http://127.0.0.1:5212/FractionFlow/?review-wave=106-line&fraction-entry-preview=wide) | [New](http://127.0.0.1:5216/FractionFlow/?review-wave=106-line&fraction-entry-preview=wide) |
| Mixed number | [Prior](http://127.0.0.1:5212/FractionFlow/?review-wave=100-product&fraction-entry-preview=wide) | [New](http://127.0.0.1:5216/FractionFlow/?review-wave=100-product&fraction-entry-preview=wide) |

Remove the opt-in parameter from a new link to see its same-pin default baseline. The earlier archive predates the Plan 107 repair, which changes a different review route. The same-pin baseline was measured independently for all four examples.

In disposable Chrome, all four examples reached 1.44 at desktop and 360px with normal text. At 360px with 200% root text, sharing went from 1.20 to 1.29, the fixed denominator from 1.20 to 1.44, and both the decimal and mixed-number fields stayed at 1.00. Across all samples and scales, measured fields retained baseline and prior widths, including the adjacent whole field. There was no document horizontal overflow. Each field accepted a four-digit draft, and the final field retained the edited digits after keyboard caret movement and replacement. This checks editing and fit. The earlier comparison records the unchanged input validation and Enter behavior. [Raw measurements](ratio-144-pinned-measurements.json)

The pinned production build succeeded. All four opt-in URLs opened ordinary entry in a disposable browser against that build and had no prototype attribute. Actual browser zoom, physical touch and assistive-technology speech remain separate checks. This is a local appearance decision. Wider adoption, default exposure and release remain separate.

## Owner decision

On November 29, 2026, after comparing `a19c2d6` with `5f4c699` in FF Owner Review, the owner said, “I prefer the new 1.44× fraction bar.” The previously approved fallback preserves the editable fields and adjacent whole-number field when space is tight. Reduce the separator overhang as needed.

The appearance preference applies to the prototype. A separate rollout proposal should identify the editable stacked controls in scope, including fixed-denominator and mixed-number layouts, and verify their actual fit, focus, and editing before ordinary exposure. The prototype remains opt-in. Deployment requires its own approval.
