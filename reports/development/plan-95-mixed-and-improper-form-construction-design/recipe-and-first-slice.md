# Plan 95 — proposed recipe and first slice

This is a design, not a runtime registration. Use one compact record shape: `{id, direction, supplied: {whole?, numerator, denominator}, requestedForm}`; direction is `mixed-to-improper` or `improper-to-mixed`. Preserve authored integers and denominator independently from exact value. For mixed input derive the target via `createMixedNumber` and `mixedToImproper`; for fraction input use `improperToMixed`. Existing `createFraction` preserves the authored denominator; no simplification is required. Validate identity and bounded integer data separately from later versioned membership. Derive answers rather than store them as grading truth.

## Proposed initial comparison slice

| Direction | Supplied | Requested | Purpose |
| --- | --- | --- | --- |
| mixed → improper | 1 3/4 | 7/4 | three remainder pieces |
| mixed → improper | 1 1/4 | 5/4 | one remainder piece |
| mixed → improper | 1 2/8 | 10/8 | preserve eighths, no reduction |
| improper → mixed | 7/4 | 1 3/4 | paired comparison |
| improper → mixed | 5/4 | 1 1/4 | compare Plan 58 grouping |
| improper → mixed | 10/8 | 1 2/8 | preserve eighths |

Pairs are useful for design comparison, not a suggested consecutive sequence: presenting both back-to-back can cue the answer. This six-record proposal is not a sufficient healthy production bank. Start with nonnegative values strictly between one and two and denominators 2, 4 or 8; keep one whole and a nonzero proper remainder for the main task. Wider numeric bounds, larger sets, ordering, and actual membership need separate validation and adoption.

Reserve `8/4 = 2` for validation, not the initial learner slice: a bare whole is a different requested form. If introduced later, explicit instructions and an accessible whole-only answer path are required. Use `3/4 → 0 3/4` as a below-one validation control, not a claim that this display is an appropriate learner-facing mixed number; whether to ask for a proper fraction instead is a design choice. Compare `1 4/4` against `8/4`: equal amount, ungrouped requested form. A whole-only policy must decide how to represent zero remainder before using this as a live task.

## Form and feedback contract

Raw fields begin blank; blank means unknown, never zero. Explicit ASCII `0` is a value. Reject missing, malformed, negative, decimal and unreasonably long input with neutral, actionable feedback without coercion. For valid integer input compare exact value before requested-form classification. Wrong amount gets retry without answer disclosure. Equal value with an improper fractional remainder gets distinct grouping guidance. A correct grouped answer has `0 ≤ remainder < denominator`; in the initial reverse slice the expected whole and remainder are both positive. Preserve denominator and accept unreduced authored form such as `1 2/8`; do not accept a differently denominated input because the denominator is fixed, not editable. The numerator-only direction has no separately enterable alternative form. Retain raw drafts and clear feedback when edited.

Report-local executable witness: `node reports/development/plan-95-mixed-and-improper-form-construction-design/exact-checks.mjs`. It checks the listed conversions in both directions, retained denominators, exact unequal and equal-ungrouped examples, below-one and whole-only controls, plus a small proposed classification boundary. It is an illustrative design witness, not production validation or a browser test.

A feasibility count under the same strict one-to-two semantics (one whole plus a nonzero proper fraction) and all integer denominators 2 through 10 gives **31 distinct exact values**: enumerate every `1 + n/d` with `2 ≤ d ≤ 10` and `1 ≤ n < d`, reduce `n/d`, and deduplicate. This is a mathematical count, not an admitted catalog or a claim that all 31 are instructionally distinct. Plan 85's isolated mock offers a limited rendering warning, not proof of runtime fit. Widening still needs owner approval, exact eligibility and membership checks, and mounted accessibility and layout evidence.
