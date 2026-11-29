# Plan 105: reading a point as a fraction — proposal for owner review

## What is new

Plan 53 supplies fraction notation and asks for a point; Plan 84 asks for a choice from supplied notation before showing a line; Plan 58 starts with a fraction and asks learners to organize divided wholes. Plan 102 constructs an improper numerator from supplied notation and explains it with owner-accepted grouped bars. Here the point and its scale are the starting evidence: the learner must count units from zero to name that location. It is a distinct direction, not proof of transfer or a replacement for those activities.

## Two response designs

**A — recommended: specified improper fraction in the displayed unit.** For a 0–2 line divided into fourths, with a point at the third small tick after 1: “Write the fraction that names the point in fourths.” Display a blank numerator over a fraction bar with fixed, visible 4 below. The learner decides how many fourths from 0 to the point; the scale supplies the unit and the denominator. This focuses on cumulative units but does not test choosing a denominator or arbitrary equivalent forms. Help, optional: “Each whole has 4 equal parts. Count the parts from 0 to the point.” It does not supply the total. Enter 6, Check: “Check how many fourths reach the point. Try again.” Draft remains editable; change to 7 and Check: “That's right.” Show `7/4` at the point and “One whole is 4 fourths; 3 more fourths make 7 fourths.” Then direct Next. Empty and invalid inputs get a short entry cue; editing clears obsolete feedback. No extra decomposition question.

**B — either form.** Prompt: “Name the point with a fraction or a mixed number.” Use the Plan 100 accepted single three-field layout: a whole field initialized to 0 alongside stacked numerator and denominator fields, followed by Check; no form selector. The owner rejected requiring a form choice in that reviewed activity. For the same line, enter 0, 6, 4 and Check: 6/4 is unequal, so retry; edit to 0, 7, 4, or enter 1, 3, 4, then Check. Success: “That's right”; both `7/4` and `1 3/4` can be shown at the point, then Next. Help is the same. A learner must count or decompose, organize a response into the three fields and choose a denominator. If arbitrary equivalent answers are intended, exact rational equality accepts 14/8 as well as 7/4; canonical mixed answers require nonnegative integer whole, positive denominator and 0 ≤ remainder < denominator, including 1 6/8. Exact whole may be entered as an improper fraction or a whole with zero remainder. This is materially more input, validation and explanation, and can obscure whether the learner can count the line’s given units. Restricting answers to fourths would be a different, explicitly stated contract; do not call that arbitrary equivalence. Recommend A for a first slice; B is a later comparison, not an adopted design.

For A, only an integer numerator over the displayed denominator is accepted: 7/4 succeeds; 14/8 is mathematically equivalent but is outside the requested fourths response and is not an available input. Explicit zero is a valid entered integer but unequal for every proposed point. No automatic simplification or inferred blank zero. This is an intentional unit-specific task, not a general equivalent-answer test.

## Line and equivalent access

Unmeasured sketch, 7/4 (point is not numbered before Check):

```text
Write the fraction that names the point in fourths.
0   |   |   |   1   |   |   ●   2
       equal fourth-sized spaces
             [ numerator ]
             ─────────────
                    4
Help     Check
```

The actual line has equal 0–1 and 1–2 spans, four equal intervals per whole, markers 0, 1, 2, and one point at index 7 from zero. The point is not labeled with its answer before success. Exact 2 is index 8, a whole benchmark; 9/4 uses 0–3, index 9, and equal spans throughout. After successful Check label the point with the entered unit-specific fraction; textual explanation may show whole plus remainder, omitting a zero remainder. Keep point and benchmark legible when coincident. At exact 2, the visible whole label gives the mixed/whole response directly, whereas expressing that location in fourths still asks how many fourths make two wholes. A line showing 0–2 cannot correctly depict 9/4: extend to 3, never squeeze its last interval.

Linear alternative, same example: “The line starts at 0 and ends at 2. Each whole is split into 4 equal spaces. Starting at 1 and moving right, the point is on the third small tick to the right of 1.” This gives the interval and tick position, not `7/4` or `1 3/4`. For exact 2: “The point is at the whole-number mark 2”; for 9/4: “The line starts at 0 and ends at 3; each whole has 4 equal spaces. The point is on the first small tick after 2.” Both paths supply whole benchmarks and the location relative to them; ordinal words make local position explicit whereas a visual learner counts ticks, so equal underlying calculation is intended but identical cue difficulty is unproven. Do not say “7 quarter steps from zero”: that supplies the requested numerator. An alternative to compare in mounted review is an ordered, keyboard-traversable sequence of unlabeled ticks, with 0, 1 and 2 announced as landmarks and the target announced only as “marked” on reaching it. It preserves counting but adds navigation and working-memory burden; touch and screen-reader operation, orientation and efficient traversal must be tested. The static relative description is the proposed first path, subject to owner and accessibility review; neither alternative has been tested with learners. Avoid a list of fraction-labeled choices that would supply the response. Expose the description and a single accessible name for the point; hide duplicate decorative SVG from accessibility APIs. The fraction field should be named “Numerator, fraction in fourths”; announce the fixed denominator in context. Order: prompt and line description, input, Help, Check, feedback, Next. On Check use one clear focus/announcement strategy; preserve draft across view changes and resize, and test focus rather than assuming it. Numeric entry, Help, Check and Next must work by keyboard and by tap without drag. Verify touch target dimensions, contrast and screen-reader speech in the mounted product.

## First review batch and fit gate

Proposed immutable version 1 records describe scale endpoint, denominator and point index; expectations below are derived using exact arithmetic, not authored grading truth. Every unit is one whole; all cases are positive and at or above one. No addition/subtraction operation is being tested, although counting across a benchmark combines unit counts.

| ID | Endpoint | Unit denominator | Point index from 0 | Expected numerator | Purpose |
|---|---:|---:|---:|---:|---|
| line-v1-a | 2 | 4 | 5 | 5 | first tick above one |
| line-v1-b | 2 | 4 | 7 | 7 | 0–2 main example |
| line-v1-c | 2 | 4 | 8 | 8 | exact whole boundary |
| line-v1-d | 3 | 4 | 9 | 9 | above two |
| line-v1-e | 2 | 2 | 3 | 3 | different unit |
| line-v1-f | 2 | 8 | 10 | 10 | eighths, unreduced equivalent of 5/4 |

Six records cover five distinct amounts; a and f deliberately repeat an amount in different units, not extra distinct variety. Admission should reject altered IDs/revisions, invalid integer bounds, denominators other than 2, 4, 8, endpoints other than 2 or 3, and points ≤1 or beyond the endpoint; require actual listed membership, no extrapolated catalog. Verify full endpoint is at least the point and computed point index ≤ endpoint × denominator. At mounted review, compare f at 360×740 and 200% root text and the 0–3 case at 360 and Chromebook width. Measure actual inner line width, equal interval widths, tick/point distinguishability, text/control clipping and overflow, and scroll/focus. If eighths fail legibility, stop and bring evidence to owner for an explicit batch amendment; do not silently remove it or claim prior Plan 53 fit proves this task fits. Plan 53's accepted eighths had 8.375px spacing at 360/200% and simulated touch only; its placement controls and cue structure differ. Root scaling is not browser zoom; simulated touch is not physical use.

## Later implementation seams and verification

Use `src/content/plan53-two-whole-location-task.js` and its data as identity/geometry precedents, `src/interaction/plan53-two-whole-location-episode.js` and scene for contextual state and withholding, `src/render/plan53-two-whole-location.js` for equal intervals rather than wholesale placement gestures, `src/render/symbolic.js` for fraction presentation, and Plan 102’s content/math/interaction/render modules for fixed-denominator entry. Exact mathematical derivation belongs in `src/math/`, validated instructional state precedes presentation. Shared app, episode definition/dispatch, replay, styles and practice registration require separate assignment and gates; no existing identity or replay should be repurposed.

Later tests must cover all batch expectations, changed/invalid registration, exact benchmark and above-two geometry, initial answer withholding in visual and accessible projections, incomplete/malformed/zero/wrong/retry/correct, stale checks, draft and Help preservation, view switch, reset, direct Next and replay, and old task/replay regressions. Mounted witnesses should include the fit matrix above, keyboard, non-drag touch, focus and linear equivalence. Source tracing and sketches here do not establish mounted behavior or student learning. Owner decision needed: adopt or revise specified improper form, fixed unit and literal batch, including exact 2 and conditional eighths. Only then may a separate implementation be proposed; rendered acceptance, catalog/ordinary practice admission and release each remain separate.



