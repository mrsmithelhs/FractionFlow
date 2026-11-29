# Start, Recover, Continue

Launched November 29, 2026. Ordinary learner baseline built from `fa49977e89f6af15bde2a87725c9e53d928c7e31`. Keep live choice, managed-practice membership, history eligibility and release gated. The two-hour first iteration window includes closeout; baseline and the approved standing Plan 104 repair do not count toward the two evidence-driven repair cycles.

| Lane | First wave | Evidence and next gate |
| --- | --- | --- |
| Ordinary cold play | Fresh profiles at 1366×768 and 1280×800, ordinary Start | Record actual visits and learner-visible evidence separately from seeded checks. |
| Practice history and set order | Repair commits `bb82799` and `b75e594` | Both synthetic stores cleared together with mixed consent preserved. Set sequence audit and mounted Next passed. Pinned preview sent to FF Owner Review. |
| Number-line notation | Plan 105 adopted and closed; Plan 106 implemented at `53144bb` | Mechanism approved, isolated preview checked independently and returned for rendered review, including conditional eighths. |
| Further family packets | Drafted Plan 107 for Plan 98 and Plan 108 for Plan 99 | Wait for dispatch; parent design closure still needed for runnable status. |

## Owner decisions

- Plan 104 entry and progression looked right at the integrated pin. The owner approved the compact Practice history flow in Settings and explicitly placed it in the first wave. Full rendered acceptance, default exposure and production release are still open.
- Plan 104 fraction-of-a-set review at `8b1d5d5`: the 30-counter grouped model was clear and Next worked well. The owner requested a mix of group sizes in the fixed sequence after seeing consecutive one-counter groups. The current slots 5–8 all have one counter per group. A scoped progression repair is assigned, preserving record and replay identities, with a whole-bank audit and mounted Next witness due.
- Plan 104 decimal review at `8b1d5d5`: hundredths examples, support and the two-dimensional model worked well. The owner requested mixed-denominator progression and cases outside the powers of ten. The [follow-up design](../development/plan-104-shared-catalog-and-practice-integration/decimal-progression-follow-up.md) documents the current sequence and proposes exact tenths/hundredths-renaming cases with optional support. This extends the adopted task and returns for design review before source changes.
- Plan 105 fixed-denominator construction and conditional eighths were adopted. Plan 106 carries the mounted review separately.
- Record later decisions relayed from FF Owner Review here with their exact scope and related gate. Treat new work outside this goal as follow-up until sequenced.

## Evidence-driven work orders

Record observed action and build, seed or case, input mode and viewport, intended math, smallest approved outcome, matched retest and fresh case. Keep cold visits separate from targeted checks. Confirm the external harness and use only a bounded question if independent judgment adds value. Stop patching after two cycles and report any recurring blocker with its next decision.

## Walkthrough harness

The first desktop walkthrough reached a numeric field but the original driver could not type a response. This is a harness limit. The browser-only driver now accepts bounded numeric text at the focused field, with no DOM access. A disposable Chromium check submitted `3/8` and rejected nonnumeric input. Preserve the genuine first-encounter evidence and label any repeat after the driver change separately.

At 1280×800, the cold player started directly. On the first item the linear view hid the bars and retained the generic “Look at these two fractions” prompt. The repeat completed `1/2 − 1/8` and entered the next item. The driver could append digits but could not yet clear the supplied numerator. The latest driver adds a bounded replacement action. Keep these observations separate from app error recovery and full-visit evidence.

The full Vitest run during Plan 104 review passed 859 of 861 tests. The two failures were both in `dev-console.test.js`, an isolated-server timeout and an unsuccessful startup-cancellation cleanup assertion. The modified practice-history tests passed. The result does not establish a clean full-suite run; keep the dev-console failures separate from rendered practice evidence.

## Seeded recovery baseline

The targeted [browser check](start-recover-continue/seeded-recovery.cjs) against the original learner build passed five rows in disposable Chromium contexts. In all rows a wrong comparison got retry feedback; opening Help retained the selected sign; a correction reached “That’s right” and Next. Next had no horizontal overflow in the tested state. With the same seed and 1280px width, the 768px-high screen continued to subtraction while the 800px-high screen continued to the fallback comparison. The phone-sized check also continued to the fallback comparison. A different seed at 1366×768 led to a distinct subtraction setup. The linear view retained the actual equation in both subtraction cases even when the prompt only said “Look at these two fractions.” See [seeded observations](start-recover-continue/seeded-recovery-baseline.jsonl). These are controlled interaction and first-transition witnesses. They do not establish whole-visit fit or that learners use strategies across episodes.

The 1366×768 first encounter moved from comparison into an inspect/repair subtraction. An assisted repeat corrected a comparison sign and completed `7/8 − 1/4`; the original 24-action driver cap stopped it during the following problem. The CLI now allows an explicit 60-action review while preserving its default. A fresh browser-only reviewer completed a full generated visit in 28 actions: compare `5/8` with `3/8`, inspect and repair the two rewritten fractions for `2/3 − 1/4`, then construct common units and answer `1/2 − 1/5`. The [completion screen](start-recover-continue/full-cold-chromebook/screen-28.png) shows `5/10 − 2/10 = 3/10` and Practice complete. The reviewer did not use Help or make a wrong attempt in this visit. A separate fresh desktop fallback visit is in progress.

At 1280×800, the separate standalone fit harness completed 15 of 16 candidate journeys across four role examples, two support levels and both views. The remaining case was a navigation timeout before measurement. A focused retry completed all four comparison journeys, including that case. None of the observed stages in the first run had document-level horizontal overflow. This supports trying the taller desktop in a disposable generated-visit candidate while retaining the existing policy in ordinary builds. See [raw standalone observations](start-recover-continue/fit1280-800-raw.json) and [comparison retry](start-recover-continue/fit1280-800-comparison-retry.json).
