# Plan 109 Requirement 0: decimal renaming and mixed progression

Baseline: `8d8957981a108b8c9c451a30f27dbe36551de699`; `node scripts/dev/plan-status.js check plan-109` returned RUNNABLE. This is a proposal for the mechanism gate, not implemented behavior or rendered acceptance. Plan 101's accepted direct conversion remains the baseline; the owner adopted the separate extension and mixed ordering in the Plan 104 follow-up.

## Concrete membership and progression

Propose two **new**, isolated Plan 109 sets, one per direction, with the forward 36-position order below. The reverse sequence uses the same order with R5 omitted: it would repeat the identical 0.05 prompt at O14 without a visible contrast. Assign new immutable item identities `p109-fd-01` through `p109-fd-36` and `p109-df-01` through `p109-df-35`, item revision `1`, and separate new definition/set IDs and revision `1`. Each item copies the exact source specified below; it does not alias a mutable old set member. The reverse record uses the decimal shown; both directions retain a single final response and one Check per attempt.

`O<n>` means the exact Plan 104 decimal record `p104-decimal-<n>-fd/df`, revision 2, copied as a Plan 109 source, with the Plan 109 identity above. To remove ambiguity: O1–O9 correspond to hundredths counts 10,20,30,40,50,60,70,80,90; O10–O18 to 1,2,3,4,5,6,7,8,9; O19–O30 to 11,12,13,14,15,16,17,18,19,21,22,23. For O1,3,5,7,9 the forward source is count/10 and decimal has one digit; all other old sources are count/100 and decimal is two digits including leading zero. For example O2 is 20/100 and 0.20, O15 is 6/100 and 0.06. The new sources are:

| Code | Forward source | Decimal and natural bridge | Reduced amount | Relation to old values |
|---|---|---|---|---|
| R1 | 2/5 | 0.4; 4/10 | 2/5 | Same amount as O4 (40/100); intentional source-form contrast |
| R2 | 3/4 | 0.75; 75/100 | 3/4 | New amount |
| R3 | 7/20 | 0.35; 35/100 | 7/20 | New amount |
| R4 | 9/25 | 0.36; 36/100 | 9/25 | New amount |
| R5 | 1/20 | 0.05; 5/100 | 1/20 | Same amount as O14 (5/100); intentional source-form contrast, below one tenth |
| R6 | 1/4 | 0.25; 25/100 | 1/4 | New amount |

All are positive and below one; their reduced denominators divide 100. Direct old forms such as 20/100 reduce for admission but retain their given source form. Count unique reduced amounts once: 34 among 36 forward positions and 34 among 35 reverse positions. Directions and decimal spellings do not add unique amounts. The repeated values support a deliberate comparison of fraction representations; they should not be presented as new mathematical amounts.

Complete order and paired visible prompts: the forward identity suffix is the row number; reverse suffixes are the row number through 31, then one less from rows 33–36. Omit row 32 in reverse.

| # | Source | Forward prompt → decimal | Reverse prompt → example equivalent fraction |
|---:|---|---|---|
| 01 | O1 | 1/10 → 0.1 | 0.1 → 1/10 |
| 02 | O10 | 1/100 → 0.01 | 0.01 → 1/100 |
| 03 | O11 | 2/100 → 0.02 | 0.02 → 2/100 |
| 04 | O2 | 20/100 → 0.20 | 0.20 → 20/100 |
| 05 | R1 | 2/5 → 0.4 | 0.4 → 2/5 |
| 06 | O12 | 3/100 → 0.03 | 0.03 → 3/100 |
| 07 | O13 | 4/100 → 0.04 | 0.04 → 4/100 |
| 08 | O4 | 40/100 → 0.40 | 0.40 → 40/100 |
| 09 | O3 | 3/10 → 0.3 | 0.3 → 3/10 |
| 10 | O14 | 5/100 → 0.05 | 0.05 → 5/100 |
| 11 | O15 | 6/100 → 0.06 | 0.06 → 6/100 |
| 12 | O6 | 60/100 → 0.60 | 0.60 → 60/100 |
| 13 | R2 | 3/4 → 0.75 | 0.75 → 3/4 |
| 14 | O16 | 7/100 → 0.07 | 0.07 → 7/100 |
| 15 | O17 | 8/100 → 0.08 | 0.08 → 8/100 |
| 16 | O8 | 80/100 → 0.80 | 0.80 → 80/100 |
| 17 | O5 | 5/10 → 0.5 | 0.5 → 5/10 |
| 18 | O18 | 9/100 → 0.09 | 0.09 → 9/100 |
| 19 | O19 | 11/100 → 0.11 | 0.11 → 11/100 |
| 20 | R3 | 7/20 → 0.35 | 0.35 → 7/20 |
| 21 | O20 | 12/100 → 0.12 | 0.12 → 12/100 |
| 22 | O21 | 13/100 → 0.13 | 0.13 → 13/100 |
| 23 | O7 | 7/10 → 0.7 | 0.7 → 7/10 |
| 24 | O22 | 14/100 → 0.14 | 0.14 → 14/100 |
| 25 | O23 | 15/100 → 0.15 | 0.15 → 15/100 |
| 26 | R4 | 9/25 → 0.36 | 0.36 → 9/25 |
| 27 | O24 | 16/100 → 0.16 | 0.16 → 16/100 |
| 28 | O25 | 17/100 → 0.17 | 0.17 → 17/100 |
| 29 | O9 | 9/10 → 0.9 | 0.9 → 9/10 |
| 30 | O26 | 18/100 → 0.18 | 0.18 → 18/100 |
| 31 | O27 | 19/100 → 0.19 | 0.19 → 19/100 |
| 32 | R5 | 1/20 → 0.05 | omitted; same 0.05 prompt as O14 |
| 33 | O28 | 21/100 → 0.21 | 0.21 → 21/100 |
| 34 | O29 | 22/100 → 0.22 | 0.22 → 22/100 |
| 35 | R6 | 1/4 → 0.25 | 0.25 → 1/4 |
| 36 | O30 | 23/100 → 0.23 | 0.23 → 23/100 |

Audit rule: classify forward source form as direct tenths (T: O1,3,5,7,9), direct hundredths (H: other O), or rename opportunity (R). All 36 positions above contain each source exactly once. The longest H run is three; no T or R cases are adjacent to another of the same class. This achieves the minimum possible maximum H run: 25 H cases distributed among 12 gaps around 11 non-H cases require at least ceil(25/12) = 3. Reverse R cases are optional comparison opportunities, not mandatory renaming decisions; excluding R5 leaves no H run longer than three. The reverse 0.4 and 0.40 prompts intentionally contrast decimal spelling, not different amounts.
In reverse, a learner can enter any equivalent fraction; R labels indicate a useful *optional post-success comparison*, not a required rename decision. Forward O15 moves from old sample 15 to new position 11. Preserve old `p104-decimal-15-fd/df`, revision 2, as the exact-identity 6/100/0.06 review anchors; provide a direct isolated identity route, not a silently reinterpreted old sample link.

## Learner-facing sketch

Forward, source 7/20: heading “Write a decimal equal to 7/20.” Show one whole divided into 20 visibly equal groups with seven shaded; use a 10×10 grid with five cells per source group only if boundaries remain clear at tested widths. Its accessible description is “One whole is divided into 20 equal groups. Seven groups are shaded.” It must not announce 35 shaded hundredths or the decimal. Under it put Decimal field, Check, status, then Help in the existing house placement. Help opens a different-value example: “For example, 3/5 = 6/10 = 0.6. Each fifth is two tenths.” For a source equal to 3/5 choose another validated different-value example. Error keeps editable draft: “Not quite. Try again.” On correct `0.35`: “That's right. 7/20 = 35/100 = 0.35.” Next follows. Render equations with house fraction styling rather than slash-only visual notation.

Reverse, source 0.75: heading “Write a fraction equal to 0.75.” Numerator over denominator with a fraction bar, Check beneath, status, Help. No pre-check target shading. Optional Help uses a different amount: “For example, 0.4 = 4/10 = 2/5. Both fractions name the same amount.” It must not calculate the target. Accept 75/100, 3/4, and any other bounded exact equivalent. After correct 3/4: “That's right. 0.75 = 3/4 = 75/100.” If the learner entered 75/100, show 3/4 as the useful different form; avoid redundant duplicate equality if the submitted form already matches the only comparison. Post-success grid and accessible description represent the same amount and explanation. For direct cases use accepted Plan 101 worked unit-place help unless a different example is appropriate; validate every example differs in reduced value from the target.

Keep Plan 101 parsing, incomplete/malformed/unequal distinctions, editable retries and exact equality; reject zero denominator. No forced reverse denominator. Compute bridges with integer fraction math upstream, never from display or binary floating point. Explicitly validate finite positive proper sources and reduced denominator dividing 100; reject thousandths-only and recurring cases. An empty or malformed answer is not an unequal answer. Help and feedback do not leak active answers before success.

## Identity, files and review boundary

Do not reorder or replace `PLAN104_DECIMALS`, `PLAN104_TYPES`, Plan 101 revision 1/2 resolution, or v27 behavior. A separate Plan 109 content bank, definition/set and episode adapter must resolve copied old-form items and six new records independently. Given current committed v28 for Plan 106, reserve **`fractionflow.episode-replay/v29`** for Plan 109 subject to a fresh source check before implementation; never change v22/Plan 101 historical replay or v27 Plan 104 membership/grades. Test old exact identities and representative recorded intents before and after; compare reconstructed source, grade, and result, not just acceptance. New v29 rejects foreign identities and mismatched versions. Shared write coordination is required for `src/interaction/replay.js`, definition registration, app mounting and preview route (`src/app/app.js`, `src/app/main.js`), `src/render/plan101-decimal.js`/styles if reused, and associated tests. Prefer new modules where practical to avoid mutating old episode semantics. Review the existing example generator: its current display counts assume denominators 10/100, so it cannot simply render 20 or 25 as an existing hundredths grid.

Use a DEV-only isolated Plan 109 preview on a bounded local server and disposable browser profile; pin source commit and announce URL and lifetime. Provide direct forward positions R3 and R5, reverse R3, O15 in both directions, and both 0.75 equivalent responses. No catalog, chooser, managed practice, history eligibility or release inclusion. Verify source partitions, announced labels and withholding, checks and retries, both directions, sample links and representative Next transitions. Capture desktop, 360×740 normal and 200% text, and a Chromebook-sized sample. Verify keyboard and linear equivalence; distinguish accessibility-tree inspection from actual screen-reader and touch use. If 20/25 source grouping is illegible, prefer a clear source-only strip or text alternative and return it for review; don't imply an untested grid works. Owner witness and acceptance are separate from mechanism approval.


Investigation only; no source or packet status changes were made. Mechanism approval is required before implementation.
