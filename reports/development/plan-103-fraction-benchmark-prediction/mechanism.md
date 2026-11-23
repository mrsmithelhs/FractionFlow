# Plan 103 — Requirement 0 mechanism proposal

Status: **proposed; stop before source work pending orchestration approval**. Preflight `node scripts/dev/plan-status.js check 103` returned RUNNABLE. Committed baseline: `9fc09b3e3c083a072f5f8e92795030f3f256c600`. Other plans have untracked work in this shared tree; no claim that the entire working tree equals the baseline. Plan 96's adopted standalone symbolic task and the paired critique disposition govern this proposal. No learner, browser, provider or implementation evidence is claimed here.

## Record admission and mathematical authority

Propose immutable `{schemaVersion: 1, id, operation: 'add', benchmark: 1, operands: [{numerator, denominator}, ...], cueKind, cueAnchor}` records. IDs are stable and never recycled; changing operands or instructional meaning requires a new ID/version, not a silent edit. Bound both integers to 1–100 (safe products, and realistic first-slice numbers); require two operands, each `0 < numerator < denominator`, safe integers, exact supported literals, known cue kind and valid anchor. Reject unknown fields, unsupported versions, malformed data and duplicate IDs. Audit mathematical duplicates using each operand reduced by gcd, sorted as an unordered pair: reject operand swaps and equivalent-form duplicates within a batch, even if the displayed order differs. A reversed anchor in a *different* case is fine. Anchor is an operand index, not an assumption that it is leftmost.

Math core derives the only expected relation: for a/b + c/d, compare `a*d + c*b` with `b*d` using integer arithmetic; less/equal/greater map to the corresponding signs. Validate operands before arithmetic and use bounded safe-integer products. Never trust authored answer, rendered text or floating-point results. Family interaction validates one supported selection; empty/unknown input cannot grade or advance. Correct means selection equals derived relation. Wrong retains selection, all options and recovery; repeated Check is permitted. Correct is evidence of the relation selection, not evidence of a benchmark strategy or mastery.

## Initial cases and 30-case feasibility

First batch candidates, subject to copy validation and owner judgment: `7/8 + 2/9` greater, `5/6 + 1/8` less, `3/4 + 1/4` equal, `7/10 + 1/4` less (non-unit gap), `2/3 + 2/6` equal (unlike denominators), `3/8 + 2/5` less (both below half), `5/8 + 3/5` greater (both above half), and `1/6 + 4/5` less (second operand is the anchor). This last case replaces a direct reversal of `4/5 + 1/6`; do not include both. Grade and duplicate-audit the actual admitted batch independently; these are proposals, not validated source records.

Feasibility construction: for each anchor below, pair it with each of the three entries in its row, reading each entry as a separate case. The middle entry fills the gap; left and right respectively fall below and exceed it. This gives 30 distinct unordered reduced operand pairs, ten of each relation. It is a mathematical candidate pool, **not proof of 30 pedagogically meaningful or release-ready examples**: the systematic pattern, easy boundary cases, and repeated anchors need a separate meaningfulness and batch-order review. It demonstrates that 30 distinct exact records are available without operand-swap or equivalent-form duplication. It does not include all first-batch cases above; audit the union before admission.

| Anchor | Below gap | Equal gap | Above gap |
|---|---|---|---|
| 2/3 | 1/6 | 1/3 | 2/3 |
| 3/4 | 1/8 | 1/4 | 5/8 |
| 4/5 | 1/10 | 1/5 | 3/5 |
| 5/6 | 1/12 | 1/6 | 7/12 |
| 7/8 | 1/16 | 1/8 | 9/16 |
| 3/5 | 1/5 | 2/5 | 7/10 |
| 5/8 | 3/16 | 3/8 | 11/16 |
| 7/10 | 3/20 | 3/10 | 13/20 |
| 4/7 | 3/14 | 3/7 | 5/7 |
| 5/9 | 2/9 | 4/9 | 13/18 |

This table is deliberately a feasibility witness, not a proposed fixed sequence. Before claiming 30 meaningful examples, replace repetitive rows with independently authored varied gap, half-benchmark and unlike-denominator cases, inspect difficulty and explanation quality, verify exact results and deduplication, balance anchor positions and outcomes, and inspect whether any simple positional or order rule predicts answers. Equality cases should be controls, not a dominant teaching pattern. A shuffled or balanced sequence alone cannot establish unpredictability or transfer.

## Help, feedback and accessible flow

Use a native radio group labeled **How does the sum compare with 1?** with **Less than 1**, **Equal to 1**, **Greater than 1**, **Check**, and optional **Help**. The symbolic expression is accessible as the same two fractions and plus sign; no hidden exact sum, expected relation, correct-option markers, answer-bearing aria text, or computed diagram reaches the DOM or accessibility tree before acceptance. No diagram is proposed. Draft selection and Help open/closed state survive visual/linear view changes. The same cue and expression are available in both paths.

For gap cases, a cue template is “How far is [anchor] from 1? Compare that gap with [other operand].” For half cases, “Compare each fraction with one half.” The templates must be populated by the admitted operand index and checked against the actual case. They ask a question and do not state the gap, its comparison, the result, or the correct option. Do not interpolate a precomputed truth, success rationale, CSS class or accessible label into pre-acceptance output. Test all admitted cases and both views, including wrong and reopened Help; manual copy review complements assertions against known leaks. The cue identifies a route, not the relation, even when a learner can reason from it.

On an incorrect Check announce **Not quite. Try again.** in a polite associated live region; retain focus on Check, selection and options. Avoid diagnosing a misconception. If nothing selected, announce **Choose an answer first.** After a correct Check show **That's right.** plus one verified case-specific inference, then **Next**, without automatic progression. Example: for `7/8 + 2/9`, “7/8 is 1/8 short of 1. Since 2/9 is greater than 1/8, the sum is greater than 1.” Validate each authored explanation's gap and comparison with exact integer arithmetic before admission; reject a mismatch, missing explanation or unsupported cue. For `3/8 + 2/5`, “Both fractions are less than 1/2, so their sum is less than 1.” Do not show the exact sum. The comparison in an explanation may need a concise supporting equivalence where useful, e.g. `2/9 > 2/16 = 1/8` for the first example. Success explanation belongs only to accepted state.

## State, replay and ownership

Propose family-owned `src/math/plan103-benchmark.js`, `src/content/plan103-benchmark.js`, `src/interaction/plan103-benchmark-episode.js`, `src/render/plan103-benchmark.js` and focused tests, with exact final paths confirmed at approval. These modules own admission/math, immutable cases, state transitions and projected controls respectively; renderer consumes validated scene and never computes truth. The family writer owns these files and isolated report-local preview. **Orchestration alone owns shared** `src/app/app.js`, route and entry integration, shared replay/record infrastructure, catalogs, shared `src/render/strings.js` and shared styles; coordinate exact interfaces before writes and serialize integration. No managed practice, history, default exposure or release is authorized by this proposal.

Record stable family/schema and case versions plus ordered learner actions: select, Check, Help open/close, and any view switch necessary to reconstruct visible state. A deterministic reducer recreates draft, assistance, wrong attempts and acceptance; persist only authorized replay evidence, not an inferred strategy. Freeze old case definitions and action meanings or provide explicit versioned adapters; unknown versions must fail clearly rather than silently reinterpret. Verify historical replay fixtures unchanged and new replay from a wrong selection through correction, and Help open, switch, retry and reconstruction at intermediate and accepted states. Test projections for withholding as well as reducer state. Exact existing replay integration and migration contract require orchestration inspection before approval; this is a proposed seam, not a claim it currently exists.

## Required evidence after approval

Use a reproducible isolated local preview with fixed case IDs and launch command; document exact source commit and cleanly distinguish family preview from shared app integration. Automated tests cover boundary/admission, exact grading, duplicate normalization, cue/rationale validation, all choices, empty selection, non-leakage, transition and versioned replay. Independently inspect representative rendered output and independently recompute first cases and batch audit; do not equate test counts with learner outcomes.

Mounted walkthrough: keyboard-only radio navigation and Check, visible focus and polite feedback, wrong then corrected answer, Help and view persistence, direct Next, non-drag touch, and linear reading order and withholding. Inspect 360×740 at normal and 200% text plus desktop, scrolling and overflow. Record actual focus/announcement method and limitations; DOM inspection is not a screen-reader test. Provide reproducible problem identity, exact commit, numbered matching narrow and desktop stills of initial, wrong, Help and success states, plus keyboard/focus and linear observations. Prepare identical synthetic-only bundles for independent Sonnet-medium and Hydrogen-medium rendered critiques, including the accepted house example; follow the wave brief for provider preflight, model/effort, file-read evidence, findings and disposition. No provider calls made at this gate. Orchestration verifies findings, owner reviews rendered task, and separate owner gates govern broader exposure and release.
