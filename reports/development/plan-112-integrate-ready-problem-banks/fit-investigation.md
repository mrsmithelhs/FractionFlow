# Plan 112 narrow enlarged fit investigation and set-result repair

Source under investigation: immutable `10742c4bb3e7de7f5e7d267ed388c49036ba5965`. The independent active-screen sweep launched each of 311 exact catalog members through the diagnostic chooser at 360×740 with CSS root text at 200%, verifying selected item identity. [Raw observations](fit-active-sweep.json) contain each identity, visible control dimensions and horizontal bounds; [witness](fit-active-sweep.mjs) runs sequentially in a disposable browser profile. No page errors, identity mismatches or initial-screen horizontal overflows were observed. This is not actual browser zoom, screen-reader speech, physical touch or a fit certification for later screens.

| Bank | Active screens sampled | Initial horizontal overflow |
| --- | ---: | ---: |
| Unlike subtraction | 30 | 0 |
| Mixed addition with regrouping | 30 | 0 |
| Mixed subtraction without decomposition | 30 | 0 |
| Mixed subtraction with decomposition | 30 | 0 |
| Fraction × whole | 30 | 0 |
| Fraction of a set | 30 | 0 |
| Fraction to decimal | 36 | 0 |
| Decimal to fraction | 35 | 0 |
| Improper construction | 30 | 0 |
| Sum against one | 30 | 0 |

The sweep measured native radio circles under 44px in forward, reverse and benchmark episodes. In representative samples their clickable enclosing labels were respectively 88×96px or larger for decimals and 223×88px for benchmark. These geometric observations do not establish actual physical touch or assistive-technology behavior.

[Deep samples](fit-deep-samples.json) inspect the largest 30-counter set through grouping, Help, wrong answer, correct visual result and text; a 15-length product through Help, wrong and correct; a multi-whole improper result in grouped and text forms; and a 7/20 staged conversion through wrong renaming, Help and the 100-part result. Only the set visual result overflowed: at 360/200%, `p104-set-4` expanded the page to 514px. Its text equivalent fit.

The [complete set-result scan](fit-set-results.json) checked all 30 correct visual results at that condition. Exactly three exceeded the viewport: `p104-set-4` (30 counters, 15 per group, 514px), `p104-set-28` (20, 10 per group, 370px), and `p104-set-29` (30, 10 per group, 370px). The other 27 showed no document-level horizontal overflow; this is not a full clipping, accessibility or all-conditions audit.

Orchestration authorized a narrowly scoped layout repair in `src/render/plan100-products.js` and `src/app/styles.css`: wrap counters inside each existing bordered group and allow that group to fit its container. Mathematical state, selected group count, explanation, pre-check grouping and motion code remain unchanged; the result graphic remains aria-hidden while its existing equivalent text is retained. [Candidate mounted checks](fit-set-repair-candidate.json) use the working-tree DEV app and exercise all three affected cases on desktop, 360px and 360px/200%: correct grouping count, selected groups and dots, wrong feedback, visual fit and text toggle. All measured body widths fit. The [prototype screenshot](set-wrap-prototype.png) shows the enlarged narrow grouped layout using equivalent DOM/CSS injected into the prior pinned app; it is not a screenshot of the final source pin. Focused Plan 100 and Plan 104 tests passed 11/11; learner build passed with existing chunk warnings. The candidate run is not an immutable archive and concurrent independent work was present; repeat actual source checks on the resulting pinned archive before declaring the holdouts resolved.

The remaining nine banks have only initial-screen exhaustive coverage and the named deep samples above. Per-item Help, wrong, correct, linear, resizing, fallback, other viewports and actual devices/AT remain unknown unless separately evidenced. No default admission or deployment is authorized. The changed source awaits a coordinated Git window and pinned rendered verification. Advisor disposition: orchestrator-gate-only, no independent advisor consultation; orchestration verifies artifacts and preserves the owner review gate.

A separate reduced-motion browser attempt timed out twice while loading the working-tree Vite helper; no reduced-motion result is claimed. The pre-check animation implementation is unchanged, and the reduced-motion check must be repeated on the final pinned archive.
