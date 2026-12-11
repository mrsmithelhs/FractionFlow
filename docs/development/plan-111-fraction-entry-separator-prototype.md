---
id: plan-111
title: Fraction Entry Separator Prototype
status: complete
resolution: "Wider 1.44x fraction-entry separator prototype and narrow fallback delivered and accepted in preview; wider CSS rollout remains separately gated."
depends_on: [plan-110]
gate: "Approve Requirement 0 before source work. Pinned comparison and wider adoption are separate from exposure and release."
summary: Prototype the owner-approved wider separator on representative editable stacked fraction controls.
---
# Plan 111 — Fraction Entry Separator Prototype

The owner approved the bounded [sizing audit proposal](../../reports/orchestration/fraction-entry-bar-sizing-audit.md) at `ad0a720`. Target a separator about 20% wider than the input where space permits and relax the ratio for narrow fit. Show this comparison on Plan 108 sharing, one stacked two-field response, one fixed denominator and the Plan 100 mixed-number product. Prefer stable Plan 101 and Plan 106 review routes for the two representatives. This packet delivers a local preview comparison and evidence for a subsequent adoption decision.

## Requirement 0 — Propose and stop

Run preflight. Name the exact sample surfaces and scoped selectors, ordinary and prototype comparison links, sizing/clamp rules, physical input minimum and focus-ring test. Prefer a narrowly gated DEV-only style opt-in with no behavior or production CSS change. Keep the editable and fixed roles intact. Identify shared file ownership with other plans. Stop before source changes for the mechanism review.

## Requirement 1 — Implement and verify

Keep labels, numeric type, long drafts, native stepper availability, parsing, Check and Enter semantics, focus, expected response and replay unchanged. Preserve the adjacent whole field at normal and enlarged widths. Exclude slash-style controls, symbolic display fractions and divided-whole graphics. Avoid new visible controls for the preview mechanism. Use the ordinary rendered examples as the baseline and expose the prototype only through the bounded reviewer opt-in.

Measure actual separator and input widths, input reachability and document overflow at representative desktop, 360px and enlarged root text. Exercise keyboard and long entered values, measure available field width and check the fixed value in accessible output. Check that the production build ignores the opt-in. Provide before/after links, matched screenshots and a pinned report explaining any reduced-ratio cases. Keep actual browser zoom, physical input and assistive-technology limitations explicit. Stop for rendered owner review. Do not enable wider rollout, default exposure or release.
