# Plan 112 Ordinary Admission & `DECISION-056` Verification Report

- **Packet:** [plan-112-integrate-ready-problem-banks.md](file:///C:/AI/FractionFlow/docs/development/plan-112-integrate-ready-problem-banks.md) (`status: in-progress`, awaiting `ORQ-08` owner sign-off before marking `complete`)
- **Decision Implemented:** `DECISION-056` (Option A — 6-problem max seeded category-coverage short-visit draw with normalized-value deduplication for decimal tasks, implemented via [src/app/short-visit.js](file:///C:/AI/FractionFlow/src/app/short-visit.js) and wired into [src/app/app.js](file:///C:/AI/FractionFlow/src/app/app.js) and [src/app/practice-types.js](file:///C:/AI/FractionFlow/src/app/practice-types.js))
- **Playwright Verification Script & Output:**
  - [ordinary-admission-verify.mjs](file:///C:/AI/FractionFlow/reports/development/plan-112-integrate-ready-problem-banks/ordinary-admission-verify.mjs)
  - [ordinary-admission-verify.json](file:///C:/AI/FractionFlow/reports/development/plan-112-integrate-ready-problem-banks/ordinary-admission-verify.json)

## 1. Automated Unit, Integration & Bundle Checks

| Check | Exact Command | Outcome & Scope |
|---|---|---|
| Short-visit unit + shell tests | `cmd.exe /d /s /c "npx vitest run tests/short-visit.test.js"` | **3 passed (3)** across 50 seeds × 10 admitted banks, 500 seeds decimal uniqueness, `< 6` held-item safety, fail-closed `restoreShortVisit`, and full 6-item `unlike-denominator-subtraction` direct-mode app shell visit with Retry (`.app-restart-button`), Next, Back to start, and fresh re-entry seed. |
| Non-console test suite | `cmd.exe /d /s /c "npx vitest run --exclude tests/dev-console.test.js"` | **146 passed (146)** test files, **950 passed (950)** tests. Excluded `tests/dev-console.test.js` due to a pre-existing Windows-sandbox 20s subprocess timeout in its prototype-server helper test. |
| Production bundle build | `cmd.exe /d /s /c "npm run build"` | Exited `0`; built production bundle into `dist/` (`197` modules transformed + `prototypes/subtraction`). |
| Packet lint | `node scripts/dev/plan-status.js lint` | Exited `0`: `lint: OK (no violations)`. |

## 2. Playwright Verification Against Built `dist/` (`/FractionFlow/`)

Executed via `node reports/development/plan-112-integrate-ready-problem-banks/ordinary-admission-verify.mjs` against an HTTP server serving the production `dist/` directory in fresh disposable Chromium contexts (no `?review-*` flags):

- **Entry Chooser & Catalog Admission:**
  - `chooserCount`: **22** buttons across **`chooserGroupCount`: 5** groups, **`uniqueChooserIds`: 22** (all 10 Plan 112 banks admitted alongside the existing 12 chooser entries; zero duplicate IDs; `PLAN112_TYPES === PRACTICE_TYPES`; historical `LEGACY_PRACTICE_TYPES_V4`, Plan 40 v2, Plan 74/78/82 v1 exports preserved for managed Start / replay).
- **Responsive Overflow & Runtime Error Sweep (10 Admitted Plan 112 Banks × 4 Viewport/Text Configs = 40 Launches):**
  - `desktop-1280x800`: **10/10** banks launched cleanly (`maxOverflowDelta`: `-15`)
  - `chromebook-1093x614`: **10/10** banks launched cleanly (`maxOverflowDelta`: `-15`)
  - `mobile-360x740`: **10/10** banks launched cleanly (`maxOverflowDelta`: `-15`)
  - `mobile-360x740-200pct` (`document.documentElement.style.fontSize = '32px'`): **10/10** banks launched cleanly (`maxOverflowDelta`: `-15`)
  - Zero `pageerror` or `console.error` events across all runs.
- **Full 6-Item Benchmark Visit (`plan104-benchmark`):**
  - Completed all **6** drawn unique problems (`completedItems: 6`, `uniqueItems: 6`; sample first run: `"1 over 5 plus 9 over 10"`, `"5 over 7 plus 3 over 6"`).
  - Verified Help toggle (`Help` -> `.p103-help` -> `Hide help`), wrong-answer recovery (`"Not quite. Try again."`), accepted Check (`"That's right."`), `Next problem` on items 1–5, `Back to start` (with `Next problem` absent) on item 6, return to `.app-entry-page`, and a fresh re-entry draw (`"2 over 3 plus 3 over 4"`, `"3 over 4 plus 1 over 4"`).
- **Representative Interactive Journeys & Managed Start (`1280x800`):**
  - `plan104-product`: Toggled `'Read the steps'` / `'Show the picture'`, solved `"One length is 3 of 7 equal parts of one meter. There are 14 equal lengths."` (`6 0/7`) -> `Next problem`.
  - `plan104-set`: Clicked `'Group counters'`, solved `5/6` of `12` (`10`) -> `Next problem`.
  - `plan104-decimal-forward`: Toggled `.app-view-toggle` (`"Read the steps"`), solved `"9/100"` (`hasChoiceStage: false`) via `Enter` (`"0.09"`) -> `Next problem` (3-stage denominator/rename flow covered in [tests/plan112-integration.test.js](file:///C:/AI/FractionFlow/tests/plan112-integration.test.js)).
  - `plan104-decimal-reverse`: Solved `"0.02"` (`hundredths`, `2/100`) -> `Next problem`.
  - `plan104-improper`: Solved `"1 and 2/7"` (`9`), toggled `'Show text only'` / `'Show picture'` -> `Next problem`.
  - **Managed Start (`[data-session-entry="comparison"]`):** Launched `"Start a practice session"` (`managedStartOk: true`).
- **Storage Isolation:** `localStorageKeysAfterAll: []` in the disposable Chromium verification profile.

## 3. Scope Limitations & Advisor Consultation Disposition

- **Scope note:** Automated headless Chromium verification confirms DOM structure, arithmetic progression, `Enter` keyboard submission, CSS overflow at `360px` width with `200%` root CSS font scaling, and isolated storage behavior; it does not measure physical touchscreen ergonomics, OS zoom reflow quirks outside root `rem` scaling, or live screen-reader speech output.
- **Advisor consultation disposition:** Degraded / orchestrator-gate-only review in this Stage 1 Antigravity orchestrator execution pass (no external advisor consultation run); changes are gated by automated Vitest + Chromium `dist/` verification above and queued for owner spot-check in `ORQ-08` before setting `plan-112` to `complete`.
