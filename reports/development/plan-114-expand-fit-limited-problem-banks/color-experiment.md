# Plan 114 — alternating grouping color experiment

Owner liked numbered ticks on the 20-cell stress example and requested a trial of alternating group fills. This is an isolated experiment from commit 3ad13ed, under ignored node_modules/.cache/fractionflow-plan114-color-3ad13ed. Only the local renderer was modified: its SHA-256 is 6de101e2ad889563a16427a3350fb8dc83d97900f57036093e27d6e3d8419b2b. The experimental Vite server is port 5243 while its root-managed process runs; no deadline has been supplied. Compare stress sample 2 with canonical 3ad13ed on port 5242:

- Existing: http://127.0.0.1:5242/FractionFlow/?review-plan114=stress&sample=2
- Alternating: http://127.0.0.1:5243/FractionFlow/?review-plan114=stress&sample=2

For both, enter 10 for 4 ÷ 2/5, then Check. The new fill alternates by complete group, not by meter, while existing heavy group dividers and numbered meter ticks remain. Both fills are pale teal with differing lightness (#8bc8d0 and #c2e3e6); the heavy boundary #172f3b has calculated contrast ratios 7.48:1 and 10.24:1 against them, respectively. Fill-to-fill contrast is only 1.37:1, so color is supplementary and cannot carry the distinction by itself. These calculations do not establish all forms of color vision or actual display/AT usability. No colorblind-user or simulation testing is claimed.

For all four stress cases (15, 20, 20, 16 cells), browser inspection at 360×740/200% root text and 1280×800/normal found alternating runs matching the exact group sizes, heavy boundaries at the original mathematical group marks, unchanged meter key and accessible picture name, matching linear text, and no horizontal page overflow. Samples are color-results.json. The 20-cell 2/5 case's pattern is AA BB repeated; dividers occur at cells 2,4,6,8,10,12,14,16,18. Paired plain/color captures use the same build and geometry; the plain image is obtained by overriding the alternate fill to the original color, with no other change. See plain-2-360-200.png and color-2-360-200.png; group boundaries remain available when the fill difference is not perceived.

This evidence supports owner comparison, not a tracked implementation or whole-bank admission. Grouping remains post-Check; no answer is revealed earlier. Physical touch, actual screen-reader use, real zoom, wider fit and loss-of-color rendering remain separate checks. Root reports that the owner accepted the larger sharing example sample 19 in the isolated shell; this is scoped to that example, not whole-bank acceptance, canonical replay or ordinary admission. Source, publication and deployment remain separate.

## Owner rendered acceptance

In FF Owner Review on November 29, 2026, the owner said “Alternating fills accepted” for the isolated 20-cell comparison based on `3ad13ed`, port 5243, stress sample 2. The accepted presentation retains heavy group boundaries, numbered meter ticks and their key, and the equivalent linear explanation. Alternate fills supplement the boundaries. Actual color-vision and assistive-technology checks, whole-bank admission and release remain separate.
