# Plan 111 Requirement 0 — proposed preview mechanism

2026-11-29. Preflight: `node scripts/dev/plan-status.js check plan-111` returned `RUNNABLE`; checkout HEAD `ad0a720aa0d65a20ad8c01d876d2cd43e555b3fa`. The owner approved the bounded prototype and narrow fallback, not this mechanism or a rollout. This document proposes implementation; none of the CSS or gate below exists yet. Stop for mechanism approval before source, status or Git changes. No consultation was warranted for this documentation-only requirement; any later behavioral implementation remains subject to the applicable review disposition.

## Exact scope and opt-in

In `src/app/main.js`, within an `import.meta.env.DEV` branch, recognize exactly `fraction-entry-preview=wide` **and** one of these exact existing review route values. Set a single `data-fraction-entry-preview` attribute on `#app` to a route-specific value, then dynamically import a new `src/app/plan111-preview.css`. Do not create a visible control, change route selection, persist a preference, or add the attribute for any other route. Vite’s production build must remove the DEV branch; verify both resulting production bundle and actual production preview with the query. Attribute values and selectors:

| Sample | Route check | Value | CSS selector under `#app[data-fraction-entry-preview="…"]` |
| --- | --- | --- | --- |
| Plan 108 sharing | `review-plan108=1` and `mode=share`; valid sample according to existing routing | `p108-share` | `.p108-fraction` and its direct labels/inputs |
| Plan 101 reverse | `review-wave=101-df` | `p101-reverse` | `.p101-fraction-entry` and its direct labels/inputs |
| Plan 106 fixed denominator | `review-wave=106-line` | `p106-fixed` | `.p106-fraction`, its input and `.p106-denominator` |
| Plan 100 mixed product | `review-wave=100-product` | `p100-product` | `.p100-structured`, `.p100-numerator`, `.p100-denominator` and their inputs |

Use the same `URLSearchParams` and exact route precedence as `main.js`: if `review-wave` is recognized, it wins; do not activate the Plan 108 gate when a recognized review wave also wins. Do not match a broad `.p101-fraction-entry` outside the route-specific opt-in: Plan 107 and Plan 109 reuse that class. Do not style Plan 108 counting, Plan 100 set, Plan 102, slash controls, symbolic display or graphics. Route-specific attribute and descendant selectors are required even inside the DEV-only stylesheet.

## Sizing proposal

Keep each existing fraction-column width and border owner; center the fields under the separator. For each selected input set `box-sizing: border-box; inline-size: max(44px, 83.333333%); max-inline-size: 100%; min-inline-size: 0; align-self: center`. With an available line of at least 52.8 CSS px, this targets line/input ≈ 1.2; below that, the 44px floor takes priority until the parent itself is narrower. If the parent is narrower than 44px, cap at 100%, explicitly record that the physical minimum cannot be achieved and treat the layout as failing rather than claim success. Existing input minimum height and native behavior remain unchanged. The 44 CSS px floor is a proposed practical minimum, not evidence of physical-device usability; verify long draft visibility and usable editing, and do not silently truncate or reduce the underlying draft.

For `.p101-fraction-entry`, keep label width 100%, center the input through `align-self`; its first label keeps the existing bottom border. For `.p106-fraction`, center the input and retain the fixed denominator element and its full-column top border. For `.p100-structured`, keep its existing two-column grid and whole input untouched; center only numerator and denominator inputs within their respective full-width labels, and keep the numerator label’s border. Verify that the whole column and fraction remain distinct at 200% root text. For `.p108-fraction`, remove only the selected labels’ right margin in the prototype, keep each label spanning the fraction column, use column alignment and center the inputs; keep the first label’s border and labels visible. Confirm the actual cascade does not make the line span label text and an unrelated adjacent unit. These declarations are the proposed mechanism; adapt only locally if measured cascade differs, report any deviations, and return to the mechanism gate if scope or semantics must change.

No markup, accessible names, fixed denominator, field type, entered value, input mode, state, validation, Check/Enter, focus, replay, or ordinary CSS declarations change. The new CSS overrides only while the explicit preview gate is present. Never introduce a new universal shared component or alter existing label structure for this prototype.

## Comparison links and evidence after approval

Start a single managed DEV server for the exact committed candidate and note source pin, base URL and lifetime. For every pair, use the same server, sample, browser profile reset and viewport; append `&fraction-entry-preview=wide` only for the candidate. Concrete paths relative to the server’s configured `/FractionFlow/` base:

| Sample | Baseline query | Prototype query |
| --- | --- | --- |
| 108 | `?review-plan108=1&mode=share&sample=1` | baseline plus `&fraction-entry-preview=wide` |
| 101 | `?review-wave=101-df` | baseline plus `&fraction-entry-preview=wide` |
| 106 | `?review-wave=106-line` | baseline plus `&fraction-entry-preview=wide` |
| 100 | `?review-wave=100-product` | baseline plus `&fraction-entry-preview=wide` |

For each pair record actual separator border and each input outer width, ratio, visible/scroll widths, parent available width and document `scrollWidth` versus viewport; capture matched screenshots at 1280, 360 and 360 with 200% root text. Check the 44px input width and height, visible focus outline with its offset and no clipping/overlap against neighboring labels, whole field, or viewport; keyboard Tab reaches each field and Check, and both click and Enter preserve current validation and draft. Enter a representative long allowed draft, move focus and inspect visible editing and preserved value; do not imply all 128 characters fit onscreen. Verify fixed denominator remains visually present and accessible through the existing accessibility tree/name or description, reporting exact observed output rather than asserting actual screen-reader operation. Include a correctly answered example and a wrong/partial response for representative controls to check unchanged behavior. Check ordinary routes and an unrelated review route with the opt-in have no attribute/style, and test a production build with the same query for unchanged baseline.

Report ratio reductions and reason, any clipping, and exact candidate pin; do not claim acceptance if a target or input floor fails. Root-text enlargement is not actual browser zoom; actual zoom, physical touch/mobile keyboards and real assistive technology remain separate verification. The prior audit’s Plan 100 360/200% line/input was 107.5/107.5 px, Plan 106 160/160, and Plan 108 192/192; those live server identities were unverified, so remeasure the pinned baseline and do not present those values as candidate evidence. Plan 101 requires a new baseline measurement.

## Ownership and stop

The only proposed source ownership is `src/app/main.js` for the DEV gate and new `src/app/plan111-preview.css` for scoped overrides. `main.js` is shared routing infrastructure used by Plans 107–110 and future review routes; coordinate a single-writer window and recheck current changes before editing. Existing `src/app/styles.css`, Plan 108’s renderer-owned CSS, and all episode renderers remain read-only; avoid collisions with active Plan 107/108/109 work. The preview and evidence report would be owned by Plan 111. Requirement 0 is now ready for orchestrator mechanism review. Do not edit source, change packet status, stage or commit until that gate is approved; rendered owner acceptance, wider adoption and release remain separate.
