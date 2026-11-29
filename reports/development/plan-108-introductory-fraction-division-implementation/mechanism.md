# Plan 108 Requirement 0 — proposed division mechanism

**Gate proposal, not implemented or approved.** Preflight on the shared checkout returned `RUNNABLE`; observed HEAD `bb656434576b5eb7c8532b0e7d0b868d20866881`. The working tree was already dirty, including the packet and other agents' artifacts; this pin is a baseline, not a claim that every working file equals HEAD. Plan 99 adoption in the owner queue is the authority for two separately introduced interpretations in one family, fraction fields for sharing, whole-number counts for measuring, and shares above one. Unit-fraction divided by a whole remains deferred. No source, registration, packet status, or Git changes are authorized by this proposal. Orchestration must clear Requirement 0 before implementation; mounted acceptance, exposure and release are later gates.

## Immutable first slice and sequence

Propose a frozen revision 1 catalog of exactly these stable IDs and values, in the shown order. S and M are two modes of one family, each introduced separately; preview each mode independently and do not mix them before both have been encountered. Repeated results are deliberately separated. No claim is made that six cases demonstrate mastery.

| ID | Given | Expected exact answer |
|---|---|---|
| `division-share-01` | 3 meters, 4 people | 3/4 meter per person |
| `division-share-02` | 1 meter, 2 people | 1/2 meter per person |
| `division-share-03` | 3 meters, 2 people | 3/2 meters per person |
| `division-share-04` | 2 meters, 5 people | 2/5 meter per person |
| `division-share-05` | 4 meters, 3 people | 4/3 meters per person |
| `division-share-06` | 2 meters, 4 people | 1/2 meter per person |
| `division-measure-01` | 3 meters, 1/4 meter per length | 12 lengths |
| `division-measure-02` | 1 meter, 1/2 meter per length | 2 lengths |
| `division-measure-03` | 2 meters, 1/3 meter per length | 6 lengths |
| `division-measure-04` | 2 meters, 1/4 meter per length | 8 lengths |
| `division-measure-05` | 3 meters, 1/2 meter per length | 6 lengths |
| `division-measure-06` | 1 meter, 1/5 meter per length | 5 lengths |

Strict resolver checks family, revision, mode and exact ID against frozen records; no arbitrary operands or reorder under an existing identity. A future revised batch gets a new revision and preserves this resolver/order. IDs above are proposed, not existing production identities. The Plan 99 exact-check script passed its 12 cases, contrast and invalid-divisor checks; that validates the design arithmetic only, not this proposed catalog or its presentation.

## Learner flow, validation and support

Sharing: “4 people share 3 meters equally. How many meters does each person get?” Show stacked labeled numerator and denominator fields and the unit **meters per person**. No pre-Check division equation or countable partition. One Check evaluates both fields together; unmodified Enter from either field invokes that same visible Check once, with composition/repeat protection. Require bounded ASCII integer digits (propose at most 6 per field), positive numerator and denominator; reject blank, malformed, negative and zero denominator with associated concise format feedback. Compare exact fractions with the existing BigInt math core, not floating point; accept `6/4` for `3/2`, unreduced equivalents and `n/1` for whole values. Preserve raw digits and error drafts. Optional Help for the 3/4 case: “Would one meter per person use more than 3 meters?” Adapt the benchmark to the given quantities; never disclose an unanswered share. On success “That's right.” show submitted equivalent and canonical share when different, e.g. `6/4 = 3/2`, then `3 ÷ 2 = 3/2` with the unit. Next uses ordinary shell progression.

Measuring: “How many 1/4-meter lengths fit in 3 meters?” Show `3 ÷ 1/4 = [number] lengths`. One whole-number field and local Check; parse bounded nonnegative ASCII integer digits, reject blanks, signs, decimals, fractions and malformed text, and grade against exact `total × denominator`. A valid wrong count receives “That number does not fit yet. Try again.” Example Help: “How many quarter-meter lengths fit in one meter?” It does not give the total count. For sharing use “That share does not fit yet. Try again.” Editing clears stale feedback; missing/format feedback remains associated with the relevant fields. Help is optional before or after an error, retains draft across view switches, and never supplies an active answer through visible text, accessible name, or hidden DOM. Check does not auto-advance; preserve visible success, then Next. Exact math/state computes all values; renderer only presents validated projection.

## Geometry and accessible equivalence

Pre-Check, if a scale cue is helpful, use an unpartitioned equal-scale total bar or line; do not reveal countable answer partitions. After correct sharing, show one equal-length meter scale across all recipient rows, each with exactly its canonical share, including S3/S5 crossing a whole; explain each person receives the same amount and acknowledge equivalent submitted form. After measuring, show equal-width meter sections subdivided consistently into denominator-sized lengths, grouped by meter, with total count and concise linear text (3 meters hold 12 quarter-meter lengths). Never stretch a meter or conflate a length count with meters. Avoid tiny interactive segments: the picture is explanatory, not a required manipulation. Corresponding linear view communicates the same total, unit, equal shares or per-meter group count and final result, without requiring vision or drag. Preserve drafts, Help and feedback between shell views; use labels, associated status, deliberate focus after Check, keyboard and touch-capable controls. Verify actual speech and physical touch separately from automated inspection. Fit is a gate, not a promise: inspect the largest S5 and M1 cases and hold any case whose scale, labels or 200% layout fails rather than distort it.

## State, ownership and preview

After gate approval, proposed single-writer family files: `src/content/plan108-division-task.js` (frozen records, strict resolver); `src/math/plan108-division.js` (bounded parsing and exact projections, reusing fraction core); `src/interaction/plan108-division-episode.js` (validated identity, raw drafts, Help, view, feedback, ordered intents and local Check); `src/render/plan108-division.js` plus scoped styles; focused `tests/plan108-division.test.js` and browser evidence. Final names can change at implementation if integration demands it, with documented scope. No simultaneous overlapping writer.

Shared-file edit window is serialized with Plan 107 and orchestration: `src/interaction/replay.js`, `src/app/app.js`, `src/app/main.js`, any shared style/test or registration files, and all Git operations. Current Plan 109 staged replay already owns **v30**, and shell uses its special lifecycle, view handling and record-controller exclusions; reserve a new schema (provisionally v31 only after checking latest source and coordinating) for strict Plan 108 revision-1 identity and legal intents. Preserve all v30 and older envelopes and membership unchanged; reject cross-version identities, unknown IDs, invalid actions and forged post-success states. Replay reconstructs drafts, checks, Help, view, success and exact submitted form, with round-trip verification. Recheck both the actual schema head and shell seams immediately before integration; do not assume this proposal reserves v31 against concurrent work.

Propose DEV-only `review-plan108=1` with validated mode and sample in `main.js`, invoking a narrowly scoped private review configuration and the **ordinary app shell** installation path. Each mode advances through its own immutable sequence; Back returns to normal entry. Reuse shell view, navigation, generation fences and disposal; retire comparison recording and exclude these preview episodes from history. Keep review-only types outside public chooser, rotation, managed practice, history eligibility, and ordinary catalog. Production build with the query must show ordinary entry and cannot open this route. No general arbitrary-state injection API. Confirm existing shell implementation at integration time rather than assuming Plan 109's branch is reusable unchanged.

## Verification and stopping point

Focused tests must enumerate all 12 exact identities/results and ordering, both interpretations and units, S3/S5 greater-than-one, S6 `2/4` and `1/2`, S3 `6/4`, reversal and operand-copy errors, wrong/blank/malformed/oversized/zero inputs, Help withholding, edit/retry and Enter-once behavior. Test strict identity and all replay round trips including error/draft/view/Help, illegal intents and preserved historical replay oracles. Check unexposed fresh contrast `1 ÷ 3` versus `1 ÷ 1/3` separately, without claiming it proves transfer; it is not catalog membership.

In a disposable browser profile, exercise real gated shell entry for both modes, wrong then corrected Check, Help and switching views with draft, equivalent share, >1 share, measuring 12 lengths, keyboard focus/Enter, Next, Back, re-entry and largest post-success geometry. Inspect desktop, 360×740 and 200% text for actual readable controls, equal scales, touch targets and overflow; report exact outcomes and any held cases. Test production query exclusion, absence from normal entry/rotation/history, learner build and packet lint. Preserve existing local data; do not clear or migrate owner history. Return a source-pinned bounded preview and evidence for separate owner rendered review. Real learners, physical touch and actual assistive technology remain unverified until directly tested.

Consultation disposition: not warranted for this docs-only Requirement 0 proposal; implementation review and its disposition remain separate. Stop here for orchestration mechanism approval; no implementation or Git operation was performed.
