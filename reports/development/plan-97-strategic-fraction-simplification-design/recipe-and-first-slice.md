# Plan 97 — recipe and first slice (proposal)

## Compact contract

Candidate authored record: immutable `itemId`, `itemRevision`, operation `add`, supplied numerator/denominator pairs as integers, a bounded allowed denominator set, and an optional verified comparison route. The exact values derive from supplied forms; store forms without automatic reduction. Validate positive denominators, proper nonnegative operands for this slice, sum at most one, bounded representation sizes, unique identity and reproducible admissible routes. Derive equivalent transformations by cross multiplication using exact integers; bound numerator/denominator and require positive denominator. The example route may reduce or expand, but need not be lowest terms. At most one operand may be changed at the opening decision. Keep is valid for every admitted record.

The learner-established current forms are the originals until a successful change. A common denominator is admissible when each current denominator divides it and it is within the authored allowed set. A transformation request requires equality of value AND the chosen denominator; equivalence with a different denominator is distinct from an unequal value. At operation, absent a form request, accept any equal valid fraction within response bounds. Keep exact mathematical equality separate from response representation and never normalize away the authored or entered forms. Recompute derived data from versioned content and checked events; persist source identity, current forms, chosen unit, provenance, drafts, assistance and event order under a new version if approved. Reject inconsistent or out-of-bound records deterministically. A complete implementation contract must specify exact event schema, migration/refusal behavior and bounds before coding; these are proposed constraints, not a claim of existing support.

## Candidate first slice

| Supplied expression | Keep route | Reduce route | Decision / role |
|---|---|---|---|
| `6/8 + 1/4` | `6/8 + 2/8 = 8/8` | `3/4 + 1/4 = 4/4` | One form change either way; do not claim a saved rename. |
| `1/4 + 8/12` | `3/12 + 8/12 = 11/12` | `1/4 + 2/3 → 3/12 + 8/12 = 11/12` | Keeping saves a change. |
| `6/12 + 1/4` | `6/12 + 3/12 = 9/12` | `1/2 + 1/4 → 2/4 + 1/4 = 3/4` | Smaller unit counts versus one extra form change. |
| `6/12 + 3/12` | `6/12 + 3/12 = 9/12` | `1/2 + 1/4 → 2/4 + 1/4 = 3/4` | Zero versus three changes if both are reduced; this two-change opening exceeds proposed first-slice one-change bound, so use as comparison-only or defer, not as a playable branch. |
| `1/4 + 2/3` | `3/12 + 8/12 = 11/12` | Both already reduced. | Control: do not cue mandatory simplification; expansions remain valid within bounds. |
| `9/12 + 1/8` | `18/24 + 3/24 = 21/24` | `3/4 + 1/8 → 6/8 + 1/8 = 7/8` | Unfamiliar transfer candidate: two versus two changes, smaller counts. |

Each count describes the displayed transformations on that particular route, not a general claim of cognitive effort. Design cases are not a validated bank. Vary operand position and problem relationships; check whether the task selection itself makes reduction predictable. Specify alternate denominator and visual partition limits before implementing; if they exclude a valid mathematical form, explain that as an interface bound, not mathematical invalidity. Decide whether to admit an unchanged choice via both controls without making either a cue.

`node reports/development/plan-97-strategic-fraction-simplification-design/exact-cases.mjs` checks route results and exact equivalence using repository math functions, including unequal and equal sample judgments. It does not test UI, schedule, replay, feedback, enumeration completeness or visual fit. Independent tests must cover denominator boundaries, equal-but-wrong-form, arbitrary valid expansion within bounds, zero denominator, incorrect value, both routes, chosen-unit changes, help/retry, source/current form separation, and replay of prior versions and all new transitions. Prove admission and transformation enumeration complete within chosen bounds; protect older identities and stored events, and version a changed contract rather than reinterpret historical data.

Future deployment requires separately verified standalone access, practice selection/chooser and rotation, managed practice capability, optional local history semantics, catalog coverage and deterministic batch identity. None follows from this design or a small case check. Owner decisions: approve task shape, choose whether optional comparison earns space, set representation and input bounds, and adopt or defer the first slice. Implementation, rendered acceptance and production release remain separate gates.
