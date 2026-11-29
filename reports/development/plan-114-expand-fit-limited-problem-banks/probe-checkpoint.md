# Plan 114 isolated probe checkpoint

The approved probes are underway. This is partial evidence, not a fit or bounds recommendation. Working HEAD 9d00995 and accepted 95fd359 have identical tracked Plan 108 content, math, interaction and renderer files (git diff on those paths empty); the local tracked math file was imported directly, without modifying source or registration.

The existing projectMeasureR2 validator and grader accepted the five proposed additional tasks and rejected an answer one higher in each case:

| total ÷ length | cells | correct count |
| --- | ---: | ---: |
| 1 ÷ 1/3 | 3 | 3 |
| 1 ÷ 1/4 | 4 | 4 |
| 2 ÷ 1/2 | 4 | 4 |
| 2 ÷ 1/5 | 10 | 10 |
| 3 ÷ 1/3 | 9 | 9 |

The same unmodified validator rejected 3 ÷ 3/5 at 15 cells (12-cell ceiling), 4 ÷ 2/5 and 4 ÷ 4/5 (total ceiling), and 2 ÷ 2/8 (denominator ceiling). These failures are expected, not evidence of representation fit. The projection currently names only halves through fifths; extending the numeric validator alone would produce undefined denominator names in Help and the linear description. Existing unit-numerator resolved tasks use row models rather than the continuous strip, so conclusions about 15/20-cell continuous strips cannot be inferred from those rows. Renderer-faithful isolated widening, row tests, five line-family checks and visual/accessibility evidence remain outstanding; no owner bounds decision is supported yet.

## Mounted isolated follow-up

An archive of 95fd359 was modified only under this report's cache: measuring limits and candidate lists, sixth-through-eighth wording, and sample selection. Root-managed Vite on 5234 served it to Chrome. This is an experiment, not production membership. At 360px normal and 200% root text the harness mounted all five within-bound additions, four wider measuring cases, and four sharing cases; all supplied correct answers reached success. It did not test real zoom, physical touch, actual AT, resize, or all candidate combinations.

At 200%, 3 ÷ 3/5 produced a 15-cell continuous strip and its meter labels were separate in the screenshot. 4 ÷ 2/5 and 4 ÷ 4/5 produced 20 equal cells, but 0 m and 1 m and also 3 m and 4 m overlap by 2.5625 CSS px; screenshot measure-7-200.png shows merged labels. No horizontal page overflow is insufficient evidence of readability. A separate local variant uses numerals 0–4 at ticks and explains meters in the adjacent key; the same 249px strip and cells then have a nearest label gap of 41.03125px, with meter wording retained in the model accessible name. See variant-measure-7-200.png and variant-results.json. This is a candidate remedy, not accepted bounds. The 16-cell 2 ÷ 2/8 case has a 249px strip and distinct whole labels; further testing is necessary. Eight-person 7/8 and four-person 7/4 rows mounted; the 8-row screenshot is tall but horizontally fits. Row/width combinations and accessibility remain open.

A separate isolated Plan106 variant added eighth and tenth candidates and enabled sample selection; the existing SVG renderer was otherwise retained. At 360px/200%, 0–2 eighths and tenths give 13.29 and 10.63px tick spacing, while 0–3 gives 8.86 and 7.09px respectively; the point marker is 9.60px wide. Linear descriptions identify the seventh or ninth tick after 1 without supplying the numerator. Screenshots and line-results.json capture this marked-point reading experiment; it does not establish interactive target fit or acceptance. Other four representation families remain unprobed. Neither preliminary option—retain the 12-cell tier or pursue a modified 20-cell tier—is a completed owner bounds recommendation until the remaining checks and accessible equivalents are examined.
