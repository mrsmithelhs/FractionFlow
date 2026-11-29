# Plan 108 implementation checkpoint

Requirement 0 was approved in `mechanism-approval.md`. Implemented the 12 immutable records in separate share and measure review sequences, exact BigInt fraction and whole-count validation, Help, draft/retry and view intents, post-success equal-scale representations, scoped keyboard Check, v32 replay and DEV-only ordinary-shell launch. Review modes are not added to chooser, rotation, managed practice or history. Rendering and release acceptance remain open.

Verification: `npx vitest run tests/plan108-division.test.js tests/plan107-missing-fraction.test.js tests/plan109-staged.test.js tests/review-wave-replay.test.js` passed 22 tests across four files. The Plan 108 tests cover all 12 exact outputs, malformed and equivalent responses, retry/help/view preservation, geometry projections, replay round-trip, strict schema and v31 cross-version rejection. `node scripts/dev/plan-status.js lint` passed. `npx vite build --outDir .tmp-plan108-build` passed; Vite reported existing large-chunk and mixed dynamic/static import warnings.

Mounted verification is **not complete**. A local Vite server reported ready at port 5208, but the installed Chrome process timed out connecting to the loopback URL. Therefore no visual, keyboard/IME/repeat, narrow/200%, Next/Back, real-browser production-query exclusion or shell behavior is claimed. Orchestration will start a pinned elevated preview and perform those checks. The build establishes compilation, not exclusion or mounted correctness. Actual assistive technology, physical touch and learners are also unverified. No owner rendered acceptance, default exposure or release is implied.

Consultation disposition: orchestrator-gate-only; the bounded implementation has not received a separate advisor consultation. Orchestration will independently inspect and verify the mounted result.

## Pinned rendered handback

The repaired pin `63ef023` resizes the person and meter labels with root text and shows the measuring divisor as a stacked fraction. At 360×740 and 200% root text, Chromium measured 32px person labels and 28px meter labels with equal-width units and no horizontal document overflow. The retest exercised incorrect and equivalent shares above one, measuring 12 quarter-meter lengths, Help and draft persistence between views, Check, Next and Back. See [mounted witness](mounted-witness.md) and [independent checks](owner-preview-check.cjs). Real screen-reader speech, physical touch and real IME use remain unverified.

The archived production build ignored both separate DEV mode queries and ordinary Start still opened a practice. The final focused run passed 35 tests covering Plans 107–110 and established replay and integration paths. The owner preview runs on port 5209. Rendered acceptance, default exposure and release remain separate.
