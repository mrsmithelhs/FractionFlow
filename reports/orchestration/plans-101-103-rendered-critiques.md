# Plans 101–103 rendered critiques

Providers reviewed the same synthetic mounted views within each pair. These critiques evaluate the supplied screenshots. Replay, keyboard and touch behavior, actual browser fit and owner acceptance have separate evidence.

## Plan 101

Claude `claude-sonnet-5-5` and Gemini `gemini-4-hydrogen-medium` both completed at requested medium effort in 48.6 and 43.9 seconds respectively. Tool activity identified all 8 named images for each provider.

The first pair saw a blank initial decimal-to-fraction screenshot. The harness captured before the dev route finished importing. Hydrogen also reproduced dark-on-dark Check and found directional wrong-answer messages that misdiagnosed correct tenths entries with a wrong count. The re-capture waits for the prompt and Check. The repaired interaction uses neutral retry and unshaded unit Help in both directions. The repeated pair saw both initial states and recognized that the answer was withheld.

Both reviewers on the repeated pair found the feedback too far below the response when Help was open and recommended displaying the two fraction fields in the same top-and-bottom order the learner sees in the math. Adopt both. Keep the prompts concise and keep the denominator learner-entered. Keep the partition unshaded as an optional unit cue, including in fraction-to-decimal. Hydrogen wanted a stronger primary Check at initial entry. Retain the current shared Check treatment for these review routes and fix the verified focus/hover contrast. Equivalence is assessed by exact value, which needs interaction tests beyond these stills.

### Input fingerprints

- [101-df-1280-1-success.png](review-wave-evidence/critic-input/101-df-1280-1-success.png) · `d0095c73fdf6fc50fbfb79317370679d6bee993cc887a6599560a9c35b496f8d`
- [101-df-360-1-help-wrong.png](review-wave-evidence/critic-input/101-df-360-1-help-wrong.png) · `072e8d932ab9be34a94fc43093c4edacb33fab0640f6023226f1e785d4cfb6fe`
- [101-df-360-1-initial.png](review-wave-evidence/critic-input/101-df-360-1-initial.png) · `4315daad993dc8fa10785d5df639d6c05674cecaf8d7ff67fb22f6710444bcac`
- [101-df-360-1-success.png](review-wave-evidence/critic-input/101-df-360-1-success.png) · `c60662c0ef967c7162801f0db3bca7ca053005893d5d2a81f2aa91fbbb21443d`
- [101-fd-1280-1-success.png](review-wave-evidence/critic-input/101-fd-1280-1-success.png) · `3558008cff878511c271a238bbdd6b1f6c28c2245a001dba2656786d93fa7bf3`
- [101-fd-360-1-help-wrong.png](review-wave-evidence/critic-input/101-fd-360-1-help-wrong.png) · `684fb35f326370aa787e8095bd648d313962c01309b55c99baf3ca2cffdda04d`
- [101-fd-360-1-initial.png](review-wave-evidence/critic-input/101-fd-360-1-initial.png) · `f3132dce6f2d84fc1485dd705306c768656b43fdb0bcfbedda82568127ffbabe`
- [101-fd-360-1-success.png](review-wave-evidence/critic-input/101-fd-360-1-success.png) · `056042834d35ffeb48995979b0c51d954b8b408507b71749b7494040d368db40`

## Plan 102

Claude `claude-sonnet-5-5` and Gemini `gemini-4-hydrogen-medium` both completed at requested medium effort in 43.0 and 35.4 seconds respectively. Tool activity identified all 8 named images for each provider.

Both reviewers found the first decision clear and the two post-Check models mathematically honest. Both recommended moving retry feedback next to the response. Hydrogen found the visible “and” in the success equation inconsistent with the stacked source. Use the same symbolic mixed numeral in the equality and retain the spoken form. Sonnet found the grouping visual close to Next. Add room before progression. Sonnet also found the line’s unlabeled point and tight eighths harder to interpret at 360px, even though the equality states its value. Keep the line reachable as a comparison and recommend the grouped visual for an initial implementation. In the grouping view, full bars and any remaining pieces explicitly show how the numerator was constructed.

### Input fingerprints

- [102-group-1280-1-success.png](review-wave-evidence/critic-input/102-group-1280-1-success.png) · `26324b7dd2ba1a77a55c4e7fc9300953586637d00f1b8a574123b10dd59c79f1`
- [102-group-360-1-help-wrong.png](review-wave-evidence/critic-input/102-group-360-1-help-wrong.png) · `b32b4f714d09e607e28a9021fe3fe32737f9b5fd98e7e08189254bc8b711ada4`
- [102-group-360-1-initial.png](review-wave-evidence/critic-input/102-group-360-1-initial.png) · `7f65d8fe85be75a46915d4757022b0664adc56aa39030539fda89c90d0390eb0`
- [102-group-360-1-success.png](review-wave-evidence/critic-input/102-group-360-1-success.png) · `8bea84ab961903b9b8e35ddfc1abe0f0a28803d2b85a7bcbe059d448f68ce89e`
- [102-line-1280-1-success.png](review-wave-evidence/critic-input/102-line-1280-1-success.png) · `a6662a883eeff40ff4d10e5738a36cd857da803ebf16a7ab3e94633ca0807916`
- [102-line-360-1-help-wrong.png](review-wave-evidence/critic-input/102-line-360-1-help-wrong.png) · `b32b4f714d09e607e28a9021fe3fe32737f9b5fd98e7e08189254bc8b711ada4`
- [102-line-360-1-initial.png](review-wave-evidence/critic-input/102-line-360-1-initial.png) · `7f65d8fe85be75a46915d4757022b0664adc56aa39030539fda89c90d0390eb0`
- [102-line-360-1-success.png](review-wave-evidence/critic-input/102-line-360-1-success.png) · `9fb939b40194904275efdcf882d17fb3cc6581bd6e608ceceb5314d9170a8a8a`

## Plan 103

Claude `claude-sonnet-5-5` and Gemini `gemini-4-hydrogen-medium` both completed at requested medium effort in 29.6 and 21.6 seconds respectively. Tool activity identified all 4 named images for each provider.

Both reviewers found that opening Help moved Check and that the Help and the accepted explanation switched to slash notation. Keep the action row in place and render the fractions with the shared notation. Keep the short neutral retry language. Sonnet noted that comparing `2/9` and `1/8` is itself the hard move and suggested one additional worked step after success. Keep the single concise case-specific explanation for this prediction slice. The skill under review is selecting the relation; the result does not identify which strategy the learner used. The hint still leaves the benchmark computation and choice to the learner.

### Input fingerprints

- [103-benchmark-1280-1-success.png](review-wave-evidence/critic-input/103-benchmark-1280-1-success.png) · `c5fc0002240d42470c0a3ae8de9b6a210a6045ea6a4cdc037f15f63be9a17656`
- [103-benchmark-360-1-help-wrong.png](review-wave-evidence/critic-input/103-benchmark-360-1-help-wrong.png) · `84b1ab717d77c44f90c23eaff1e265663805354c5ef766af196c26d267db3a47`
- [103-benchmark-360-1-initial.png](review-wave-evidence/critic-input/103-benchmark-360-1-initial.png) · `6faa27044dfb1d6710f5d1eb6af10b21dfd3f1439a0e6660c8c523e5db22397c`
- [103-benchmark-360-1-success.png](review-wave-evidence/critic-input/103-benchmark-360-1-success.png) · `2a5f0e27c94e0363c05381f38d13a836e1335d59c26cf08b4e3f2297ae9845a3`

The [discarded capture](review-wave-evidence/critic-input/101-first-capture-blank.png) is kept as evidence of the initial harness race. It is excluded from the corrected Plan 101 pair above.
