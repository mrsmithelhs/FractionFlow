# Stage 3 Plan 114 & Plan 106 Admission Verification Report

- **Date:** 2026-12-11
- **Scope:** Stage 3 Shared Window 3 for `plan-114-expand-fit-limited-problem-banks` (reconciling `ORQ-09`, `ORQ-10`, `ORQ-11` after closing `plan-113` via `ORQ-12`–`ORQ-14`):
  1. Admitted curated 31-item 20-cell measuring bank (`division-measure`, `MEASURE_CURATED_V4`, stacked multi-row narrow strips at `<= 480px` & alternating fills) and 31-quotient equal sharing bank (`division-share`, `SHARING_PROTOTYPE` with 15 non-named starting-setup contexts).
  2. Mounted **Plan 106 line-to-notation** (`plan106-line-notation`) inside the house app shell (top-bar `Read steps`/`Show picture`, `Need help?`/`Close help` before `Check`, house feedback classes, progression navigation, preserving `v28` replay) with dense eighths/tenths capped to `0–2` and `0–3` restricted to halves/thirds/fourths/fifths (`16` items).
  3. Admitted expanded `v2` banks for all 4 remaining line/whole families (`bar-to-line-same-amount`: `12` items / `11` distinct; `two-whole-location`: `14` items capped at fourths/sixths, zero eighths; `whole-plus-fraction-construction`: `12` items with thirds; `mixed-to-improper-bridge`: `6` items capped at halves/thirds/fourths, zero eighths) while preserving historical `v1` sets in `HISTORICAL_PRACTICE_TYPES` (including `bar-to-line-same-amount` `v1` for Plan 90/92 managed Start).
  4. Extended `DECISION-056` 6-item seeded short-visit draw in [short-visit.js](../../../src/app/short-visit.js) to all `25` banks with `> 6` items (`PRACTICE_TYPES`: `26` practice types, `719` items; `29` browse chooser entries across `5` groups).

## 1. Automated Verification Run Log

1. **Vitest unit & replay suite (post-final-edit):**
   - Command: `cmd.exe /d /s /c "npx vitest run --exclude tests/dev-console.test.js"`
   - Result: **147 / 147 test files passed (954 / 954 tests)** in 15.12s.
   - Scope note: `tests/dev-console.test.js` was excluded per pre-existing Windows-sandbox 20s timeout on isolated helper server spawning; all math, content, interaction, replay (`v1`–`v40`), app-shell, `DECISION-056` short-visit, renderer-purity, Plan 90/92, and Stage 3 admission tests executed and passed.
   - New coverage: [stage3-plan114-admission.test.js](../../../tests/stage3-plan114-admission.test.js) (31 `MEASURE_CURATED_V4` items & `v37`, 31 `SHARING_PROTOTYPE` items & 15 contexts & `v38`, 16 `PLAN106_RECORDS_V2` items & house-shell lifecycle incl. `Back to start`, 4 expanded line/whole `v2` banks & `v1`/`v2` replay) plus updated expectations across [short-visit.test.js](../../../tests/short-visit.test.js) (`25` banks), [app-plan39-number-line.test.js](../../../tests/app-plan39-number-line.test.js), [plan43-shared-progression.test.js](../../../tests/plan43-shared-progression.test.js), and [plan112-integration.test.js](../../../tests/plan112-integration.test.js).

2. **Production build:**
   - Command: `cmd.exe /d /s /c "npm run build"`
   - Result: Exited `0`; built `dist/` (`197` modules transformed, `dist/assets/index-N0guv5EE.css` `61.15 kB`, `dist/assets/index-CSpoiySv.js` `998.60 kB`).

3. **Strict House-Style & Migration Regression Suite:**
   - Command: `FF_HOUSE_STYLE_STRICT=1 node scripts/dev/test-house-style.mjs http://127.0.0.1:5289/FractionFlow/ --migration` (Vite server warmed once prior to suite).
   - Result: Exited `0` with **zero `MIGRATION DEBT`** across `860x790 1x visual`, `360x790 1x visual`, `360x790 2x visual`, and `360x790 2x linear` (including both computed-color and resolved-`Next` canaries).

4. **Served `dist/` Playwright Verification (`stage3-admission-verify.mjs`):**
   - Command: `node reports/development/plan-114-expand-fit-limited-problem-banks/stage3-admission-verify.mjs`
   - Output artifact: [stage3-admission-verify.json](stage3-admission-verify.json)
   - Result: Exited `0`, `errors: []` (`0` pageerrors, `0` console errors; local static server returned `204` on `/favicon.ico` and `404` on any unexpected route).
   - **Chooser counts & storage:** `26` practice buttons + `2` combined arithmetic buttons (`Add`/`Subtract fractions with same and different denominators`) + `1` browse magnitude session across `5` groups (`Number lines`: `5`; `More fraction practice`: `9`), with `localStorage.length === 0` across all 4 viewports (`1280x800`, `1093x614`, `360x740`, `360x740-200pct`).
   - **Count equal lengths (`division-measure`):** Verified `Need help?` precedes `Check`, help toggle, wrong-to-correct recovery, text-view toggle, primary blue `Next problem`, zero horizontal overflow, and `> 12`-cell non-unit layout swap across all 4 viewports:
     - `1280x800` (`division-measure-v4-24`, `16` cells) & `1093x614` (`division-measure-v4-28`, `20` cells): `.p108-strip-continuous` displayed (`flex`), `.p108-strip-stacked` hidden (`none`), `alt-group` + `group-end` marks present.
     - `360x740` (`division-measure-v4-24`, `16` cells) & `360x740-200pct` (`division-measure-v4-28`, `20` cells): `.p108-strip-continuous` hidden (`none`), `.p108-strip-stacked` displayed (`block`) with `4` per-meter rows (`0 to 1 m`..`3 to 4 m`), zero overflow (`scrollWidth: 345 <= clientWidth: 360`).
   - **Share equally (`division-share`):** Verified non-named starting-setup contexts (`chalkboard-tray`, `wood-plank`, `reading-bench`, `sidewalk-chalk` across the 4 viewports), help/reveal strictly in `meters`, wrong-to-correct recovery, `Need help?` before `Check`, primary `Next problem`, zero overflow.
   - **Plan 106 line-to-notation (`plan106-line-notation`):** Verified house app shell (`0` internal duplicate `[data-focus="view"]` buttons, top-bar `Read steps`/`Show picture` toggle, `Need help?`/`Close help` before `Check`, wrong-to-correct `"That's right."`, primary `Next problem`, `Back to start` return-to-entry fix verified across `dist/` and unit tests), plus dense `0–2` eighths/tenths (`line-v2-09`, `line-v2-10`, `line-v2-11`) fitting inside `360px / 200%` (`svgWidth: 279`, zero overflow).
   - **Expanded line/whole banks & sessions:** Exercised `bar-to-line-same-amount` (`bridge-04-two-thirds-3`, `bridge-02-fourth-4`), `two-whole-location` (`four-fourths`, `eleven-sixths`), `whole-plus-fraction-construction` (`five-fourths`, `five-thirds`), and `mixed-to-improper-bridge` (`plan84-01`) with `"That's right."` / `"That’s right."` and zero overflow on both `1280x800` and `360x740 / 200%`, plus Plan 92 managed Start (`comparison-managed`) and Plan 60 magnitude session (`magnitude`) on `1280x800` and `1093x614`.

## 2. Honest Evidence Boundaries & Advisor Disposition

- **Evidence boundaries:** Automated Chromium verification checks DOM structure, computed styles, keyboard/click interactions, SVG bounding boxes, `scrollWidth <= clientWidth` reflow at `360px / 200%` root `font-size`, console/page errors, and empty `localStorage`. It does **not** verify physical finger touch ergonomics on hardware phones, browser OS/viewport pinch zoom outside root `rem` scaling, color-deficiency perception beyond luminance/border/text redundancy, or live assistive-technology speech output.
- **Advisor consultation disposition:** `orchestrator-gate-only` — no external advisor provider was configured for consultation in this thread; changes were checked inline via Vitest, strict house-style suite (`FF_HOUSE_STYLE_STRICT=1`), and Playwright `dist/` verification.
