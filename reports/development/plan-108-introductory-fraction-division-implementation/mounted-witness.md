# Plan 108 mounted witness at eb71826

Pinned elevated preview: `http://127.0.0.1:5208/FractionFlow/`, source pin `eb71826` supplied by orchestration. Disposable headless Chrome, 360×740 viewport. Script `mounted-witness.cjs` and screenshots are report-local; no real learner history used. The witness ran against the live server, not a production build.

- Sharing sample 5, `4 meters ÷ 3 people`: a wrong `3/4` produced retry feedback; Help and changing to text view preserved the draft; `8/6` was accepted and displayed as equivalent to `4/3`. The visual accessible name says each of 3 people gets 4/3 meters with equal meter width. Next reached the distinct `2 meters / 4 people` sample; Back returned to entry.
- At 200% root text and 360 pixels, no document horizontal overflow was measured (scroll width 345, client width 360), but the SVG person and meter labels remain very small relative to enlarged text and are not suitably legible. See `witness-share-360-200.png`. **This is a visual blocker**, not a successful accessibility check.
- Measuring sample 1: wrong count 3 showed retry; Enter on 12 accepted it. The visual accessible name states each meter holds 4 quarter-meter lengths and 3 meters hold 12 lengths; switching to text supplied the same explanation. See `witness-measure-360.png`. The result visually renders its divisor inline as `1/4`, despite the requested stacked fraction treatment; share result fractions did stack. The shell also displays a separate “Try this problem again” below Next; whether that is desired is for orchestration to assess.
- Synthetic composition-start plus composing Enter did not prevent the event and did not submit. A standalone synthetic repeated Enter did not submit; ordinary Enter submitted once. This does not establish behavior of an actual IME, hardware-held key, assistive technology or physical touch.

The results above are observations at this pin only. Desktop, physical devices, actual screen readers, production-build query exclusion and a whole-session learner experience remain unverified. Rendered owner acceptance and release remain separate. No source or Git change was made during this witness.

## Repaired retest at 63ef023

The corrected pinned preview on port 5209 was exercised in disposable headless Chrome at 360×740 with 200% root text. New evidence is `repaired-witness.cjs`, `repaired-share-360-200.png` and `repaired-measure-360-200.png`; the earlier defect captures are unchanged.

- S5: visual inspection shows readable labels and no horizontal overflow. Computed person labels are 32 px and meter labels 28 px; each of the three rows has two equal 123.5 px wholes, each divided into thirds, with three parts filled in the first whole and one in the second. The diagram accessible name describes 4/3 meters per person. The submitted 8/6 and canonical 4/3 expose math labels “8 over 6” and “4 over 3”. Wrong retry, equivalent-answer acceptance, text view, Next to the 2/4 sharing item, and Back to entry worked.
- M1: visual inspection shows readable 32 px meter labels and no horizontal overflow. The three equal 247 px meter rows each contain four filled parts, corresponding to 12 quarter-meter lengths. The visual accessible name and text view convey that interpretation; the result now displays a stacked 1/4 with accessible math label “1 over 4”. A wrong count then correct Enter worked.

This retest resolves the observed small-label and inline-result defects at this pin. It does not establish actual screen-reader speech, physical touch, real IME or learner outcomes, or production-build query exclusion. The ordinary shell retry remains present as directed. Rendered owner acceptance, exposure and release remain separate.
