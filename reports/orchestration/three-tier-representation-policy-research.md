# Three-Tier Representation Policy & Scaling Beyond Unit-Accurate Visual Grids

Date: 2026-12-06. Adopted by the owner as `DECISION-055` (`docs/decision-log.md`). Synthesized from codebase review and mathematics-education research by the Pedagogy & Representation Researcher subagent.

---

## 1. Executive Summary

- **Do not use a binary "partitioned grid below threshold → bare symbolic above threshold" switch.** No empirical study validates removing visual support merely because denominators or grid cell counts grow (extending `reports/orchestration/representation-capacity-and-scaffold-fading-research.md`). Dropping visuals on larger numbers spikes extraneous and intrinsic load simultaneously for our primary learner—the conceptually-repairing grade 4–6 student (`DECISION-016`)—producing the "cognitive whiplash" concreteness-fading research warns against.
- **Insert an intermediate *schematic* (unpartitioned, labeled) representation tier rather than jumping straight to bare symbols.** Converging evidence across concreteness fading (Fyfe et al., 2014; Fyfe & Nathan, 2019), schematic vs. pictorial imagery (Hegarty & Kozhevnikov, 1999), schema-based bar/tape models (Jitendra et al.; Ng & Lee, 2009), and the 2021 IES Mathematics Intervention Guide (Fuchs et al., 2021) supports a **3-tier representational ladder**: (1) unit-accurate partitioned visuals (small numbers), (2) **schematic / benchmarked visuals** (unpartitioned open area rectangles, labeled tape/bar schemas, sparse benchmark number lines, ratio/equivalence tables), and (3) symbolic with faded step scaffolds.
- **Keep threshold-driven recipe selection strictly a *visual-capacity & representation-selection* rule—never a *conceptual-difficulty* or *mastery-fading* rule.** Consistent with `DECISION-008/011` and `DECISION-034`, `src/math/` or `src/content/` deterministically selects a frozen episode recipe based on whether a problem fits within reviewed unit-partition ceilings. Above that ceiling, the recipe transitions from unit-accurate counting to an O(1) schematic model or authorized continuation—not bare symbols.
- **Use a *Small-Number Parallel Worked Analogy* as Level-2 Help when learners encounter large numbers.** Grounded in Gentner's structure-mapping theory and Rittle-Johnson & Star's worked-example comparison studies, stacking a tiny, fully partitioned example (e.g., `1/2 × 1/3` = 6 cells) above a larger target (`5/6 × 3/8`) lets learners see *why* the structure holds without rendering 48 hairline cells—provided the Help includes an explicit correspondence cue.
- **Decouple three controls explicitly:** (a) `visualFitTier` (`partitioned | schematic | symbolic`), (b) `problemStructure` (operation, missing slot, denominator relation), and (c) `scaffoldLevel` (worked/faded steps vs. independent). A hard-to-draw problem can still be high-support.
- **Change *what* is drawn rather than squeezing denser grids:** scaling inequalities and expression comparisons belong on *sparse benchmark number lines* (`0, 1/2, 1, 2`); missing-piece equations belong on *unpartitioned tape/bar schemas*; large `a/b × c/d` and mixed × fraction belong in *open/generic area rectangles* or *ratio tables*; large measuring/sharing contexts (`owner-fit-options.md`) transition naturally to *grouped meter-key strips / ratio tables / single-person tape + multiplier badges*.

---

## 2. What the Research Supports (By Evidence Strength)

### Tier A — Strong Empirical Support (Meta-analyses, RCTs, WWC/IES Practice Guides)
1. **Visual representations + number lines improve fraction magnitude and transfer for struggling elementary learners.**
   - *IES Practice Guide: Assisting Students Struggling with Mathematics* (Fuchs et al., 2021): Rates **Recommendation 3** (concrete/semi-concrete representations connected explicitly to symbols) and **Recommendation 4** (number lines for magnitude, comparison, and operations) as **Strong Evidence** across grades 1–6.
   - *IES Fractions Practice Guide* (Siegler et al., 2010): Recommends number lines (Rec 2) and visual models for computation rationale (Rec 3). (As noted in `representation-capacity-and-scaffold-fading-research.md`, Rec 3 partly extrapolates from whole-number/decimal work and does *not* establish denominator ceilings.)
   - *Fuchs et al. RCTs* (*Fraction Face-Off!* / *Super Solvers*, 2013, 2017, 2021): Randomized trials with at-risk 4th–5th graders show explicit number-line magnitude and benchmark (`0, 1/2, 1, 2`) instruction produces large gains mediating conceptual transfer.
2. **CRA / Manipulatives work best when explicitly connected to symbols and faded—not left static.**
   - *Carbonneau et al. (2013)* meta-analysis; *Peltier et al. (2020)* meta-analysis (struggling/LD learners); *Bouck et al. (2018)* syntheses: Strong evidence for CRA and virtual/semi-concrete sequences paired with explicit guidance.
3. **Schema-Based Instruction (SBI) with schematic diagrams outperforms keyword/rote instruction.**
   - *Jitendra et al.* RCTs and meta-analyses: Mapping problem structures onto standardized **schematic diagrams** (part-whole, change, compare, multiplicative/ratio schemas) yields strong effects for learners with math difficulties.
4. **Faded worked examples reduce cognitive load and improve transfer over pure problem-solving for novices.**
   - *Sweller (Cognitive Load Theory)*; *Atkinson, Renkl, & Merrill (2003)*; *Kalyuga & Sweller (2005)*: Backward fading with principle-focused prompts improves transfer for novices while avoiding expertise reversal for fluent learners. (Caveat: much of the original fading evidence comes from algebra/probability with older learners, so fraction mastery cutoffs are not empirically fixed.)
5. **Side-by-side comparison of worked examples strengthens conceptual understanding and procedural flexibility.**
   - *Rittle-Johnson & Star* classroom RCTs (grounded in *Gentner's* structure-mapping theory): Spatially aligned comparison with explicit correspondence prompts outperforms sequential presentation.

### Tier B — Moderate / Classroom-Practice & Quasi-Experimental Evidence
1. **Concreteness Fading (Partitioned → Schematic → Symbolic) aids transfer, with boundary conditions.**
   - *Goldstone & Son (2005)*; *McNeil & Fyfe (2012)*; *Fyfe, McNeil, Son, & Goldstone (2014)*; *Fyfe & Nathan (2019)*; *Kokkonen & Schalk (2021)*; *Kokkonen et al. (2022)*: Progressive stripping of perceptual/unit-counting detail promotes transfer *unless* the intermediate schematic stage is skipped, explicit cross-representation mapping is omitted, or learners already possess fluent abstract schemas.
2. **Schematic vs. Pictorial representations.**
   - *Hegarty & Kozhevnikov (1999)*: Schematic imagery (spatial/structural relations) predicts math problem-solving success, whereas perceptually dense pictorial detail negatively correlates with success by consuming working memory.
   - *Ng & Lee (2009)* (*JRME*): Singapore's unpartitioned/proportional **bar/model method** acts as an effective pre-algebraic bridge for upper-elementary missing-value equations.
3. **Multiple representations require managed transitions.**
   - *Ainsworth (2006) DeFT framework*; *Rau, Aleven, & Rummel (2017)*: Unbridged or split-attention shifts between representations increase extraneous load.
4. **Fraction multiplication scaling misconceptions & multiplicative models.**
   - *Siegler & Lortie-Forgues (2015)*; *Prediger (2008)*: Even 8th graders and pre-service teachers who can compute `a/b × c/d` frequently perform at or below chance on scaling direction (`<` or `>` than a factor). Explicit scaling/operator models, open/generic rectangles, ratio tables, and double number lines (*Cramer / Rational Number Project; Lamon; Gravemeijer*) target this gap, though head-to-head open-area vs. partitioned-grid RCTs for fractions remain limited.

### Tier C — Untested Design Hypotheses Specific to FractionFlow (Do Not Claim as Proven)
- **Specific numeric grid thresholds** (e.g., 12–15 strip cells, 24 area cells, 0–3 tick spacing) are **engineering, accessibility, and legibility bounds** (`DECISION-008/011`, `owner-fit-options.md`), **not** empirically validated cognitive thresholds.
- **Threshold-based recipe selection** has *no direct RCT validation*. Its safety depends on transitioning to a schematic bridge (never bare symbols) and keeping runs stable.
- **Small-number parallel worked analogy + larger-denominator target** stacked inside a 360px static web episode is theoretically well-motivated by structure-mapping theory, but remains an **untested FractionFlow design hypothesis** requiring rendered review and observation.

---

## 3. Evaluation of Threshold-Driven Recipe Switching

### Arguments For
1. **Eliminates illegible hairline clutter and split-attention load** at `360px / 200%` root text (`DECISION-009/010`).
2. **Breaks mechanical unit-counting dependence** (`01-instructional-model.md §36: Avoid False Conceptualism`), pushing learners toward multiplicative/structural reasoning.
3. **Fits FractionFlow's strict unidirectional architecture** (`DECISION-008/011`, `DECISION-034`): exact eligibility in `src/math/` produces a deterministic, frozen beat schedule before mount.

### Cognitive-Load & Pedagogical Failure Modes Against Naive Binary Switching
1. **Inverse Scaffolding ("Harder Numbers Lose Support"):** Jumping from partitioned visuals straight to bare symbols strips support precisely when arithmetic load spikes.
2. **Conflating Visual Fit with Conceptual Readiness:** Denominator size is not a monotonic conceptual difficulty scale (`01-instructional-model.md §§20, 28`).
3. **Abrupt Format Whiplash:** Swapping representations without an explicit structural correspondence step breaks transfer (Fyfe & Nathan, 2019; Rau et al., 2017).
4. **Mid-Run Recipe Churn:** Flipping randomly between grids and non-grids within a single practice run violates `02-interaction-grammar.md §§16, 34, 35`.

### Safe 3-Tier Deterministic Policy Under DECISION-008 / 011 / 034 / 035 / 036
1. **Tier 1 — Partitioned Unit-Accurate (`fit: partitioned-eligible`):** Small-number anchors where every cell/tick stays legible and accessible at `360px / 200%` text.
2. **Tier 2 — O(1) Schematic Visual (`fit: schematic-eligible`):** Open/generic area rectangles, partial-product boxes, unpartitioned labeled tape/bar diagrams, sparse benchmark number lines, zoomed local-interval lines, and compact 2×2/2×3 ratio/equivalence tables—plus an optional vertically stacked **Small-Number Parallel Worked Analogy** in Help.
3. **Tier 3 — Faded-Step Symbolic (`fit: symbolic-only` or fluency goal):** Structured symbolic steps with backward fading and honest recoverable boundaries (`DECISION-036`) for valid out-of-bounds learner entries.

---

## 4. Strategy Matrix Across Problem Types

| Strategy | Best Problem Families | When It Kicks In (Deterministic Rule) | Learner Decision Preserved | 360px / 200% Text / AT Friendliness |
|---|---|---|---|---|
| **1. Partitioned Unit-Accurate Grid / Bar / Strip** | Early `a/b × c/d` (`b×d ≤ 24`, max side `≤ 6`); small `+`/`−`; early measuring (`≤ 12–15` cells); early sharing (`≤ 4–5` rows); coarse lines | Passes strict `src/math/` unit-density ceiling AND goal is conceptual grounding | Choosing partitions, predicting piece/overlap count, placing exact step | **Low at scale.** Fails above ~12–15 strip cells, ~24 area cells, or 0–3 eighths/tenths. |
| **2. Open / Unpartitioned Schematic Area Model** *(Generic Rectangle / Partial Products)* | Large `a/b × c/d` (`5/6 × 3/8`); **mixed × fraction** (`1 2/3 × 3/4` split into `1 × 3/4` + `2/3 × 3/4`) | Exceeds Tier 1 cell ceiling, or factor is mixed, or schematic transfer goal | Predicting scaling direction (`<` or `>` factor), decomposing wholes + fractions, computing labeled partial areas | **High.** Fixed 1-box or 2-box layout regardless of denominator; clean semantic table/list AT equivalent. |
| **3. Unpartitioned Schematic Tape / Bar Diagram** *(Singapore Bar / SBI Schema)* | **Algebraic missing-piece equations** (`1/4 + ? = 7/12`, `1/4 + 1/___ = 7/12`); **two-sided balance** (`1/2 + 1/4 = ? + 1/8`); **large sharing** (`7 ÷ 8` as 1 person-bar × 8 = 7 wholes) | Any missing-operand / balance family, OR sharing above ~4–5 rows | Identifying structural relation (part-part-whole, difference, balance, equal groups) before solving | **High.** Always 1–2 bars with 2–3 labeled segments + `?`; O(1) with respect to denominator/divisor. |
| **4. Sparse Benchmark-Anchored Number Line** (`0, 1/2, 1, 2` without `1/n` ticks) | **Expression-vs-target comparison** (`5/6 + 3/8` vs `1`); **scaling inequalities** (`7/8 × 5/9` vs `7/8`); **open inequalities**; magnitude sanity checks | Task tests magnitude, ordering, or scaling direction (not exact `1/n` tick counting) | Selecting qualitative region, predicting scaling direction, justifying via nearest benchmark | **Very High.** 3–5 fixed landmarks; wide discrete region controls avoid precision dragging and tick crowding. |
| **5. Compact Ratio / Equivalence Table** *(or Grouped Meter-Key Strip)* | **Equivalence & missing denominator** (`4/12 → 1/?`); **large measuring** (`4 ÷ 2/5`); **multiplicative missing factors** (`3/5 × ? = 9/20`) | Measuring exceeds `12–15` cells, or scaling/equivalence steps where unit counting is tedious | Identifying multiplicative scale factor (`× k` / `÷ k`) across rows/columns | **Very High.** Native HTML table semantics; reflows cleanly at `360px / 200%` text. |
| **6. Small-Number Parallel Worked Analogy** *(Vertically Stacked Bridge)* | Level-2 Help (`02-interaction-grammar.md §51`) on large Tier 2/3 problems (`5/6 × 3/8`, `1/4 + 1/___ = 7/12`) | On-demand Help or Bridge episodes when target exceeds Tier 1 grid ceiling | Answering one targeted structural mapping prompt before returning to target problem | **High (when stacked vertically).** Tiny 4–6 cell reference graphic stays legible at `360px`. |
| **7. Faded Worked Example / Symbolic Step Scaffolds** | Fluency goals (`+`, `−`, `×`, algebraic equations) and valid out-of-bounds learner entries (`DECISION-008/011/036`) | Fluency-stage goals or authorized continuation beyond visual capacity | Owning progressively earlier solution steps (backward fading) | **Very High.** Pure structured math typography + compact numeric/choice controls. |

---

## 5. Six Concrete Design Rules Adopted for FractionFlow

1. **Never drop visuals directly to bare symbols at a size threshold** — transition from Tier 1 (unit-accurate) to Tier 2 (O(1) schematic) or authorized continuation.
2. **Enforce 3-control separation** (`visualFitTier`, `problemStructure`, `scaffoldLevel`), freezing the beat schedule deterministically at episode construction (`DECISION-034`).
3. **Gate every Tier 1 → Tier 2 shift behind an explicit Bridge episode**, keeping individual practice runs within one stable representation tier (`02-interaction-grammar.md §34`).
4. **Use a vertically stacked Small-Number Parallel Worked Analogy as Level-2 Help** for Tier 2/3 episodes rather than attempting dense grids.
5. **Require O(1) visual complexity and first-class linear text/ARIA parity at `360px / 200%` text** before expanding any Tier 2 bank.
6. **Preserve honest boundaries without marking valid learner math wrong** (`DECISION-036`).

---

## References
- **Repository:** `reports/orchestration/representation-capacity-and-scaffold-fading-research.md`; `docs/founding/01-instructional-model.md`; `docs/founding/02-interaction-grammar.md`; `docs/decision-log.md` (`DECISION-008`, `011`, `016`, `034`, `035`, `036`); `reports/development/plan-114-expand-fit-limited-problem-banks/owner-fit-options.md`.
- **Literature:** Fuchs et al. (2021) *IES Practice Guide: Assisting Students Struggling with Mathematics* (Recs 3–4); Siegler et al. (2010) *IES Fractions Practice Guide*; Fuchs et al. (2013, 2017) *Fraction Face-Off!* RCTs; Siegler & Lortie-Forgues (2015); Prediger (2008); Fyfe, McNeil, Son, & Goldstone (2014); Fyfe & Nathan (2019); Kokkonen & Schalk (2021); Kokkonen et al. (2022); Hegarty & Kozhevnikov (1999); Jitendra et al. (SBI meta-analyses); Ng & Lee (2009); Atkinson, Renkl, & Merrill (2003); Kalyuga & Sweller (2005); Rittle-Johnson & Star / Gentner; Carbonneau et al. (2013); Peltier et al. (2020); Ainsworth (2006); Rau, Aleven, & Rummel (2017); Cramer (Rational Number Project); Lamon; Gravemeijer.
