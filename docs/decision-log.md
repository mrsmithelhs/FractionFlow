# Decision Log

This file records decisions that should guide future work. New entries should include a date and rationale.

**Append-only.** Do not edit or remove entries. If a decision is superseded, add a new entry that references the old one.

This file is orchestrator/owner-owned. Implementers propose but do not edit.

## Accepted decisions

Use this shape for accepted decisions:

```markdown
### DECISION-001 - Short decision title

**Date:** YYYY-MM-DD

**Decision:** What was decided.

**Rationale:** Why this decision is the right tradeoff for now.

**Supersedes / related:** Optional links to older decisions, packets, or resolved open questions.
```

### DECISION-001 - Use GitHub Actions for static GitHub Pages deployment

**Date:** 2026-09-18

**Decision:** FractionFlow deploys its static site through the repository's GitHub Actions
workflow. The workflow installs locked dependencies, runs the headless test command, builds
`dist/`, and deploys that generated artifact to GitHub Pages. Build output remains ignored and
is not a source-branch artifact.

**Rationale:** This gives the project a reproducible build-and-deploy path without repository
secrets, a publishing branch, a backend, or any runtime third-party origin. It also keeps
generated output separate from the repository's durable source and specifications. The Plan 01
smoke page was locally built and publicly verified over HTTPS; that evidence proves deployment
plumbing only, not learner-facing readiness, pedagogy, or accessibility.

**Supersedes / related:** `docs/development/plan-01-tooling-deployment-spike.md`; public smoke
URL: `https://mrsmithelhs.github.io/FractionFlow/`.

### DECISION-002 - Plan 03 content-contract and bulk-audit semantics

**Date:** 2026-09-18

**Decision:** Plan 03 uses operation-specific structural selectors for like-denominator,
nested-denominator, shared-factor, and relatively-prime addition/subtraction. Reducible-result
and crosses-one-whole are orthogonal overlays, with every allowed selector/overlay combination
declared explicitly; under the initial proper-fraction profile, crosses-one-whole is addition-only.
Problem instances use a common exact-mathematical contract with a discriminated generated-versus-
curated provenance section, an explicit result state, and immutable source content. The initial
development profile remains replaceable, but bulk reporting must distinguish sampled draws from
unique mathematical instances and report finite candidate-space coverage whenever practical.

**Rationale:** This maintains the founding distinction between mathematical structure and
cross-cutting result properties, avoids inventing generator history for curated fixtures, and
prevents a large sampled batch from being misread as broad content variety when a deliberately
narrow default profile has a small eligible state space.

**Supersedes / related:** `docs/development/plan-03-content-contracts-and-deterministic-generation.md`;
`reports/development/plan-03-content-contracts-and-deterministic-generation/mechanism-review.md`.

### DECISION-003 - Presentation posture: accessibility and learner-facing register

**Date:** 2026-09-19

**Decision:** Accessibility increases access to the learning experience; it does not replace the
experience with an explanatory control panel. The default learner experience optimizes for
mathematical clarity, calm hierarchy, low cognitive load, and efficient mouse/touch interaction.
Motion-enabled presentation may be the default; reduced-motion must remain available, discoverable,
and meaning-preserving without needing to feel identical. Mouse and touch may be the most prominent
interaction path while keyboard and non-precision alternatives remain viable for every required
decision. Accessibility semantics do not imply a large visible textual interface and may use
progressive disclosure. Basic participation must not depend on a hidden or teacher-only mode. Full
posture: `docs/presentation-posture.md` Part 1.

Part 2 of that document further rules that specification vocabulary is never learner-facing
vocabulary, that the research apparatus is never visible to the learner, and that the product never
asks a learner to produce research artifacts. Internal records keep the analytic vocabulary; the
separation runs between what is recorded and what is displayed.

**Rationale:** The founding documents already define accessibility as a participation floor rather
than a mandate that every access mode be equally prominent (`05-quality-and-validation.md` §44),
and already require calmness as functional (`00-principles.md` §18), a stable instructional
hierarchy (`02-interaction-grammar.md` §71), and over-scaffolding review
(`05-quality-and-validation.md` §20). This records how those contracts apply as the project enters
presentation layers, so accessibility is not misapplied as license for cognitive overload or an
explanatory-text-first interface — and equally, so "calm" is not misapplied as license to degrade
the floor. Part 2 exists because `plan-04` introduced a research apparatus the founding documents
were never written against: §33 guards mathematical jargon and §16 guards psychological overclaim,
but neither covers the vocabulary of conditions, transfer, provenance, and outcome measures.

**Supersedes / related:** `docs/presentation-posture.md`;
`docs/founding/05-quality-and-validation.md` §§33, 44; `docs/founding/02-interaction-grammar.md`
§§71–72; open questions OQ-13, OQ-14, OQ-15.

### DECISION-004 - Reading-level target for learner-facing text

**Date:** 2026-09-19

**Decision:** Learner-facing interface text targets approximately a grade 2–3 reading level — two
or more grades below the upper-elementary audience — so that reading is never the barrier to the
mathematics. The mathematical terms the episode teaches are exempt and are introduced with meaning
rather than avoided. The target is enforced through working rules (one idea per string, a prompt of
about 12 words, active voice, no conditionals in a prompt that asks for a response, concrete words,
no culture-dependent idiom) and human review — **not** through a readability formula. Full rules:
`docs/presentation-posture.md` Part 2.

**Rationale:** `05-quality-and-validation.md` §33 requires review for reading burden and age
appropriateness but sets no target, so nothing could be checked against it. Formula-based gating
was rejected because Flesch–Kincaid and its relatives produce meaningless scores below roughly 100
words; gating on one would have been a proxy metric of exactly the kind this project's guardrails
warn about.

**Supersedes / related:** `docs/presentation-posture.md` Part 2; resolves the target half of OQ-10;
`D-19`.

### DECISION-005 - Efficacy research is a sidequest, not a primary concern

**Date:** 2026-09-19

**Decision:** High-quality instructional-efficacy research may be advanced someday but is not a
primary concern and is not a gate on shipping. The project's realistic evidence ladder is solo
review, then a handful of children with parental permission, then possibly a single classroom with
teacher approval — all small-n, none randomized, none controlled, none powered. Consequently the
`plan-04` prototype-variable register is retained as a **disqualification** instrument rather than
a **selection** instrument: it can rule a condition out, it cannot rule one in, and its conclusion
rule will correctly and permanently return "consistent with A and B" for the selection question.
Claims name their evidence tier and n; "evidence shows X is better" is not an available sentence.
Full posture: `docs/evidence-posture.md`.

**Rationale:** The register's discriminating experiments assume randomized or counterbalanced
comparison, which this project will not run. Leaving that mismatch unrecorded would have produced
either a permanently blocked decision, waiting on a study that was never coming, or an overclaim
built on a handful of observations. Naming the ladder makes both failure modes visible. This does
not lower the accessibility floor or the mathematical-correctness bar: small-n evidence is *strong*
at participation-floor failures — one child unable to complete a required decision is conclusive —
and mathematical truth is established deterministically in `src/math/`.

**Supersedes / related:** `docs/evidence-posture.md`;
`docs/development/phase-2-first-slice-design/prototype-variable-register.md`; reframes OQ-01;
partially answers OQ-05; amends OQ-07; `06-roadmap.md` §16.

### DECISION-006 - Design conditions must be swappable at runtime in the deployed build

**Date:** 2026-09-19

**Decision:** The Phase 2 build must allow the provisional design condition to be swapped at
runtime in the deployed static build, so alternatives can be exercised during ordinary browser
testing without a rebuild. Conditions are selected **upstream** as an episode configuration and
presentation mode feeding the normal `mathematical state → instructional state → presentation`
pipeline — never as a renderer-level toggle — and the active condition is recorded in the replay
and defect-report envelope. Available conditions are enumerated in one registry so that no
condition exists only as dead code. The switcher is **not** the learner preference surface and must
not be merged with it. The reaching mechanism and whether it ships publicly are open as OQ-16.

**Rationale:** DECISION-005 establishes that the provisional condition is in practice the shipped
condition, which makes the architectural claim that conditions are swappable load-bearing rather
than aspirational. A runtime switcher makes that claim continuously testable and is the cheapest
available defense against the OQ-01 inertia risk. Selecting upstream rather than at the renderer
keeps the separation rule intact: `D-05` prompt density and `CM-01` prompt form change instructional
state, not merely presentation, so a render-layer flag would have crossed a layer boundary.

**Supersedes / related:** OQ-01; OQ-16;
`docs/development/phase-2-first-slice-design/scene-model-position.md`;
`docs/founding/04-system-architecture.md` §§41–42.

### DECISION-007 - Phase 2 provisional display and prompt condition bundle

**Date:** 2026-09-19

**Decision:** The provisional display and prompt condition for Phase 2 is Bundle 1:
1. **D-01 (Animated subdivision):** Animated subdivision transition showing the physical dividing of unit parts into common unit pieces at a calm, learner-paced speed; reduced-motion provides an instant, static equivalent preserving the identical semantic post-state and quantity invariance.
2. **D-02 (Semantic morph-in-place):** Transformation subdivides the fraction bar in place with anchored spatial continuity, avoiding vertical stacking and viewport crowding on mobile screens.
3. **D-05 (Focused key-beat prompts):** Structured prompts at core decision boundaries (Notice, Choose common denominator, Rename, Operate, Resolve) targeting grade 2–3 reading level (~12 words per prompt, active voice, concrete nouns) without conversational clutter or prompt fragmentation.
4. **CM-01 (Structured mapping check):** A low-motor, single-tap invariant verification check (e.g. "Is the shaded amount still the same? [Yes / No]") to explicitly probe correspondence without imposing written language or essay-typing burdens.

This bundle is labeled not-decided and swappable at runtime upstream per DECISION-006.

**Rationale:** Selected on pedagogical craft grounds and presentation posture rules rather than awaiting unfeasible statistical comparisons (DECISION-005). Morph-in-place preserves the founding principle of the stable whole and avoids mobile layout bloat. 1-tap structured mapping preserves invariant verification without violating the grade 2–3 reading/writing target (DECISION-004) or creating motor barriers on touch devices.

**Supersedes / related:** Resolves OQ-01; operationalizes DECISION-005 and DECISION-006; references `D-01`, `D-02`, `D-05`, `CM-01`, `docs/presentation-posture.md`.

### DECISION-008 - Representation-eligibility verdict and Phase 2 D-06 ceilings

**Date:** 2026-09-19

**Decision:** Representation-eligibility is computed deterministically upstream in `src/content/` (e.g. `checkBarEligibility`) before episode instantiation. For Phase 2, initial conservative fraction-bar ceilings are established: common denominator <= 24 and single-operand scale factor <= 8. Problem instances and paths within these bounds return `eligible`. Valid mathematical instances or learner-selected common denominators exceeding these bounds fail closed to `valid-but-outside-representation-capability` and transition to an authorized symbolic continuation rather than attempting illegible hairline rendering.

**Rationale:** Plan 03 previously left `representationFacts.eligibility` as the string `'deferred'`. Establishing an explicit content-layer capability function prevents the renderer from deciding eligibility, enforces the unidirectional pipeline (`content -> instructional -> presentation`), protects mobile viewports from unreadable hairline subdivision smudges, and cleanly supports both the canonical LCD (12) and alternate path (24) for the synthetic fixture while safely gating unbounded generated instances.

**Supersedes / related:** Resolves OQ-02; resolves the Phase 2 portion of `D-06`; `episode-definition.md` §2.

### DECISION-009 - Supported-environment matrix for Phase 2 (D-22)

**Date:** 2026-09-19

**Decision:** The supported-environment matrix for the Phase 2 implementation packet and public GitHub Pages verification is:
1. **Browsers / OS:** Modern evergreen Chrome/Chromium (Desktop, ChromeOS, Android), Safari (macOS, iOS/iPadOS), Firefox, and Edge.
2. **Viewports / Layout:** Responsive width range from 360px (mobile portrait / compact handhelds) through 768px–1024px (tablets / Chromebooks) to 1440px (desktop), reflowing cleanly without loss of controls or horizontal scrolling down to 320px.
3. **Input modalities:** Touch (tap/select with child-appropriate target sizing, zero precision dragging required), pointer/mouse, and full keyboard navigation (focus indicators, tab order, Enter/Space/Arrow activation).
4. **Motion:** Motion-enabled by default; full semantic and inspectable parity under `prefers-reduced-motion: reduce` (instant static transitions).
5. **Semantic accessibility:** Valid DOM ARIA semantics, inspectable linear reading order, and status announcements compatible with standard OS/browser screen readers (VoiceOver, NVDA, TalkBack, ChromeVox).
6. **Contrast and Zoom:** WCAG 2.1 AA contrast ratios (minimum 4.5:1 for body text, 3:1 for graphical controls and fraction bar boundaries); text scaling and browser zoom up to 200% without clipping or layout breakage.
7. **Explicit exclusions:** Legacy browsers (IE11, pre-Chromium Edge, outdated WebViews), custom audio/sound effect engines, native app shells/wrappers, and offline service worker/PWA caching (deferred under D-21).

**Rationale:** Aligns testing and verification obligations with actual elementary school and home hardware (Chromebooks, iPads, family phones, laptops) without imposing impossible testing matrices on a static-only, small-n project. Explicitly enumerating exclusions prevents scope creep and makes the participation floor concretely falsifiable.

**Supersedes / related:** Resolves OQ-03; resolves `D-22`; `docs/development/phase-2-first-slice-design/evidence-and-accessibility-plan.md`.

### DECISION-010 - Adopt WCAG 2.2 AA as accessibility standard

**Date:** 2026-09-19

**Decision:** The project adopts WCAG 2.2 AA as its accessibility standard, superseding the
WCAG 2.1 reference in DECISION-009. This explicitly activates Criterion 2.5.7 (Dragging Movements —
providing an alternative that does not require dragging for any required action) and Criterion 2.5.8
(Target Size Minimum — minimum 24x24 CSS pixels with sufficient spacing, designed with child-appropriate
margins).

**Rationale:** The project's founding principles require that required learner decisions be completable
without precision dragging and with child-appropriate touch targets. WCAG 2.1 lacked formal success
criteria for dragging movements and minimum target sizes; adopting WCAG 2.2 AA aligns the project's
formal compliance standard directly with its core accessibility posture (DECISION-003;
`docs/presentation-posture.md`) and provides explicit normative criteria for OQ-13 and Batch B.

**Supersedes / related:** Supersedes the WCAG standard specification in DECISION-009; resolves OQ-03;
informs OQ-13; `docs/presentation-posture.md`.

### DECISION-011 - Reconcile Phase 2 presentation ceilings (LCD <= 30, scale factor <= 12)

**Date:** 2026-09-19

**Decision:** The presentation-layer eligibility ceilings for fraction-bar rendering in Phase 2 are
set to: common denominator <= 30 and single-operand scale factor <= 12, superseding the conservative
limits (24 and 8) in DECISION-008. Valid mathematical instances or proposals exceeding these bounds
fail closed to `valid-but-outside-representation-capability` and route to authorized symbolic continuation.

**Rationale:** Reconciles presentation eligibility with the content layer's generator profile
(`src/content/profiles.js:17-18`, `maxAlternateScaleFactor: 12n`), eliminating the contradiction where
the content layer asserted a supported alternate path that the renderer rejected. A sweep of the 6
relatively-prime pairs in `phase1-dev-default` under these ceilings confirms that all 6 pairs have
renderable canonical paths (including (5,6) with LCD 30), and 4 of 6 pairs (2,3; 2,5; 3,4; 3,5) have
renderable non-LCD alternate paths (such as alternate denominator 30 for 3,5). Paths with denominators
above 30 (such as alternate 40 for 4,5 and alternate 60 for 5,6) fail closed to symbolic continuation,
preventing illegible hairline subdivision on mobile viewports.

**Supersedes / related:** Supersedes DECISION-008; resolves OQ-02 and Phase 2 portion of `D-06`;
`episode-definition.md` §2.

### DECISION-012 - Instantiate CM-01-M as visual matching task with distractors

**Date:** 2026-09-19

**Decision:** In the provisional condition bundle (DECISION-007), the connection-making prompt form
(CM-01-M) is instantiated as a visual matching task with distractors — e.g. *"Tap the bar that shows the
same amount as 2/3"*, presenting the target bar (8/12) alongside plausible distractors (such as 7/12 or
9/12). It is not a binary "Is the shaded amount still the same? [Yes / No]" verification.

**Rationale:** A binary verification whose correct answer is always "Yes" rapidly degenerates into a
ritualized trial that measures compliance rather than equivalence reasoning, collapsing toward Rival N
while bearing Rival M's label. Because the prototype register is a disqualification instrument
(DECISION-005), an undisqualifiable task is an empirical dead end. Presenting a visual matching choice
preserves 1-tap, low-motor, no-keyboard, grade 2–3 reading accessibility while providing a genuine,
falsifiable measurement of whether the learner recognizes quantity preservation across unit renaming.

**Supersedes / related:** Narrows and clarifies DECISION-007 (CM-01 arm); resolves OQ-01;
`prototype-variable-register.md`.

### DECISION-013 - Tap/direct-select as primary interaction; drag as optional enhancement

**Date:** 2026-09-19

**Decision:** Direct tap/click selection and keyboard navigation are the primary interaction modes
for all required learner decisions and inputs (noticing unit match, choosing common denominator,
renaming, operating on numerators, and invariant matching). Dragging is never required to complete
any decision. If drag-and-drop or continuous slider manipulation is implemented, it operates strictly
as an optional progressive enhancement that mirrors the discrete tap/click actions and shares the
exact same underlying instructional state transitions.

**Rationale:** Fulfills WCAG 2.2 AA Success Criterion 2.5.7 (Dragging Movements) and founding
accessibility contracts (`05-quality-and-validation.md` §44). Precision dragging is a known, silent
failure mode for upper-elementary children on touchscreens (tablets, Chromebooks, phones), where
inaccurate drops lead to false mathematical errors. Making tap/select primary guarantees that motor
dexterity is never a barrier to demonstrating mathematical understanding.

**Supersedes / related:** Resolves OQ-13; conforms to DECISION-010 (WCAG 2.2 AA SC 2.5.7);
`docs/presentation-posture.md` Part 1.

### DECISION-014 - Beat-gated DOM lifecycle and on-demand scaffold disclosure

**Date:** 2026-09-19

**Decision:** The DOM and accessibility tree lifecycle is strictly gated by the active instructional beat:
1. **Unreached beats and future mathematical values** (target denominators, scale factors, converted
   numerators, operation sums, and preferred final forms) are **not mounted in the DOM at all** until
   the instructional engine reaches that beat. Pre-mounting with `aria-hidden` or `display: none` is
   forbidden for future unreached answers.
2. **Current beat:** Mounts only the current question, active mathematical representations, and
   unanswered choice/input controls. Completed prior beats remain mounted as inspectable context.
3. **Secondary scaffolds:** Hints, orienting cues, and representation aids are disclosed on-demand
   only upon explicit learner request (e.g. activating a help button), simultaneously updating the visual
   scene and accessibility tree while logging support provenance.

**Rationale:** Reconciles progressive disclosure (`docs/presentation-posture.md` Part 1) with the
scaffold-leakage invariants (`D-16`; `evidence-and-accessibility-plan.md` §§98–132). Screen-reader virtual
cursors and DOM inspection frequently expose pre-mounted hidden elements, leaking future answers and
failing automated invariants. Beat-gated mounting makes scaffold leakage structurally impossible while
keeping the accessibility tree concise, focused, and in parity with the visual scene.

**Supersedes / related:** Resolves OQ-14; operationalizes `D-16` scaffold-leakage invariants;
`docs/presentation-posture.md` Part 1.

### DECISION-015 - Entry-page gear icon and settings menu for condition switching and future preferences

**Date:** 2026-09-19

**Decision:** The design-condition switcher is reached via a settings gear icon located on the
application's entry page (`src/app/`). Activating the gear icon opens a settings menu. This menu serves
as the container for:
1. **Design/Review Conditions:** Swapping among registered upstream episode conditions (D-01 animated/static,
   D-02 morph/juxtapose/sequential, D-05 prompt cadence, CM-01 connection-making) in the deployed build
   per DECISION-006.
2. **Future Settings:** Housing future learner and application preferences (such as reduced motion,
   contrast, audio toggles, and session options) as they are introduced.

To preserve Presentation Posture Part 2 Rule 2 (the research apparatus is never visible to the learner),
condition options inside this menu must use plain-language, child-safe descriptions of visual/interaction
styles (e.g. "Visual change: Smooth / Side-by-side / Step-by-step") **and** be clearly grouped under a
distinct "Reviewer / Teacher Options" section, with raw specification codes (`D-01`, `CM-01`, etc.) kept
in internal data attributes rather than user-facing strings.

*Clarification 2026-09-19, owner-authorized:* the conjunction above was recorded as "or" and is corrected
to "and" on the day of entry. With "or", relabeling alone satisfied the rule and condition switching sat
beside learner preferences with no separation — dissolving DECISION-006's surface-separation rule rather
than narrowing it as this entry's Supersedes line states. Both the plain-language register and the
distinct grouping are required.

**Rationale:** Provides an intuitive, discoverable, and touch-accessible reaching mechanism on static
GitHub Pages across desktop, tablet, and mobile devices without requiring URL manipulation or devtools
consoles. Consolidates settings architecture early into an entry-page gear menu that scales to future
preferences while strictly guarding the learner-facing register against academic and specification jargon.

**Supersedes / related:** Resolves OQ-16; modifies the surface separation rule in DECISION-006 by hosting
conditions and preferences in one entry-page menu with internal section/register separation;
`docs/presentation-posture.md` Part 2.

### DECISION-016 - Primary learner profile: conceptually-repairing upper-elementary learner

**Date:** 2026-09-19

**Decision:** The primary learner for FractionFlow as a whole is an upper-elementary learner (grades 4–6)
who has encountered fractions and addition/subtraction in school, but lacks conceptual grounding, relies
on fragile rote procedures, or holds persistent misconceptions (such as adding numerators and denominators
across). The product is an intervention and sense-making environment rather than an introductory first-exposure
curriculum.

Consequently, first-run placement (`D-08`) and backward routing (`D-09`) are oriented around diagnostic entry
and targeted visual repair: when a learner struggles with unlike addition, the system routes backward to
prerequisite equivalence or unit-partitioning episodes as repair interventions, rather than forcing a linear
progression from unit fractions.

**Rationale:** The project's founding mission is practicing fraction addition and subtraction calmly and
effectively. Novice learners approaching fractions for the first time require extensive physical manipulatives
and introductory sharing contexts; upper-elementary learners struggling with operations need visual models
to understand *why* common denominators are required and *how* equivalent renaming preserves quantity.
Scoping to the conceptually-repairing learner provides a stable anchor for curriculum sequencing in Phase 3
and beyond.

**Supersedes / related:** Resolves OQ-09; guides future resolution of `D-08` and `D-09`;
`docs/founding/01-instructional-model.md`.

### DECISION-017 - Learner string authoring and review workflow

**Date:** 2026-09-19

**Decision:** The authoring and verification lifecycle for learner-facing text is assigned as follows:
1. **Centralized table:** All learner-facing strings (prompts, guidance, status announcements, accessible
   descriptions, button labels, error recovery messages) must be authored in a centralized content table
   (e.g. `src/content/strings.js` or an episode string catalog), not scattered inline in renderer components.
2. **Implementer authoring:** The implementer drafts all episode strings in this table against the working
   rules in DECISION-004 and Presentation Posture Part 2 (grade 2–3 reading level, ~12 words per prompt,
   active voice, concrete words, no specification vocabulary).
3. **Review gate:** Reviewing strings against the working rules and child-comprehension review questions is
   a mandatory, blocking gate in the implementer's progress report and orchestrator review before packet
   acceptance.

**Rationale:** Resolves the operational half of OQ-10. Establishing a concrete authoring location and gating
step ensures that DECISION-004 is enforced as an active control rather than an aspirational policy, preventing
adult specification terminology from leaking into the interface.

**Supersedes / related:** Resolves remaining half of OQ-10; complements DECISION-004;
`docs/presentation-posture.md` Part 2.

### DECISION-018 - Specification stopping rule and transition to implementation

**Date:** 2026-09-19

**Decision:** The project transitions from design-and-specification to implementation immediately upon
completion of Batch D (resolving Phase 2 exit-gate criteria). The Phase 2 implementation packet specifies
only mathematical state contracts, instructional state machines, scene projections, and accessibility
invariants; it leaves concrete visual tuning, layout coordinates, CSS styling, and animation durations to
be discovered and refined in running code. All post-slice features (session dose `D-07`, multi-episode
progression, placement `D-08`, backward routing `D-09`, shared-device identity `D-10`, portable tokens `D-11`)
remain strictly deferred.

**Rationale:** Resolves OQ-11. With ~3,700 lines of source code and ~45,800 lines of documentation, further
prose specification risks designing speculative abstractions that cannot be validated without running software.
Drawing a hard boundary at Batch D allows the project to produce its first working vertical slice and test
its architectural pipeline against reality.

**Supersedes / related:** Resolves OQ-11; gates Phase 2 implementation packet creation.

### DECISION-019 - Gear menu holds the design-condition switcher only

**Date:** 2026-09-19

**Decision:** Supersedes DECISION-015. The entry-page gear icon and its menu exist for **one purpose
in Phase 2**: switching among the registered upstream design conditions that Plan 04's
prototype-variable register enumerates (D-01 display, D-02 choreography, D-05 prompt cadence, CM-01
connection-making form), per DECISION-006 and the Bundle 1 provisional condition of DECISION-007 and
DECISION-012.

No learner or application preferences are assigned to this menu at this stage. Reduced motion,
contrast, audio, and session options are **not** placed here by this decision. The menu is a
plausible future home for such settings, but that is a later decision, not a current allocation.

Consequently:

1. **DECISION-006's surface-separation rule is preserved, not modified.** DECISION-015's Supersedes
   line claimed to modify it by hosting conditions and preferences together. With preferences removed,
   nothing is merged and the original rule stands intact: the condition switcher is not the learner
   preference surface.
2. **The whole menu is the reviewer surface.** The DECISION-015 clarification requiring both
   plain-language labels *and* a distinct "Reviewer / Teacher Options" grouping is superseded by the
   simpler arrangement: the menu is reviewer-facing in its entirety. Condition options still use
   plain-language, child-safe descriptions of visual and interaction style (e.g. "Visual change:
   Smooth / Side-by-side / Step-by-step") with specification codes (`D-01`, `CM-01`) kept in internal
   data attributes, because a curious learner may open it.
3. **Condition selection does not persist across sessions.** A reload returns to the provisional
   default condition. This keeps Phase 2 free of any browser-stored state and prevents a switched
   condition from following one user to the next on a shared device.

**Rationale:** Plan 04's register exists to compare visual composition arrangements, and the gear menu
was introduced to make that comparison exercisable in the deployed build. Attaching unrelated future
preferences to it in the same decision widened the surface beyond its purpose and created a
preference-storage obligation that Phase 2 does not otherwise have.

Phase 2 needs no learner preference surface at all. Every `05-quality-and-validation.md` §44
participation-floor item is met either by always-on design — keyboard operability and non-drag
interaction (DECISION-013), semantic DOM and linear reading order, preserved responsibility across
paths — or by an operating-system and browser preference the application honors rather than hosts:
`prefers-reduced-motion` for motion, browser zoom and text scaling for text size. Nothing on the floor
depends on a control the learner must find. That satisfies DECISION-003's requirement that basic
participation never depend on a hidden or teacher-only mode more strongly than a menu would, because
it depends on no menu at all.

**Supersedes / related:** Supersedes DECISION-015 and its 2026-09-19 clarification; restores
DECISION-006 unmodified; related to DECISION-007, DECISION-012, DECISION-013; narrows OQ-15, whose
formal disposition belongs to Batch D; updates OQ-16.

### DECISION-020 - Phase 2 acceptance conditions and child observation gate

**Date:** 2026-09-19

**Decision:** Phase 2 acceptance is achievable upon solo review, automated/mechanized verification,
and adult accessibility and instructional review, including deployment verification at the public
GitHub Pages URL. Child observation is not a blocking gate on Phase 2 acceptance. Informal, small-n
child observations with parental permission remain valuable post-acceptance disqualification evidence
that may occur on no fixed schedule per DECISION-005.

**Rationale:** Resolves OQ-05. The accessibility participation floor (`05-quality-and-validation.md` §44)
is a design and review obligation verified deterministically and via expert accessibility review, not
an empirical research finding. Small-n child evidence serves strictly to disqualify broken conditions
rather than select winners. Requiring child observation as a blocking gate would create an indefinite
scheduling deadlock for an open-source static learning project without altering the mathematical or
architectural validity of the vertical slice.

**Supersedes / related:** Resolves OQ-05; clarifies `docs/founding/06-roadmap.md` §§16, 25;
references DECISION-005.

### DECISION-021 - Owner/Teacher aesthetic coherence review rubric

**Date:** 2026-09-19

**Decision:** The Roadmap §25 exit-gate criterion of "aesthetic coherence" (and §23 attention to
restraint, calm, whitespace, and layout) is evaluated using a 4-point Owner/Teacher Review Rubric
derived from `docs/presentation-posture.md`. Any single violation is a blocking failure at the Phase 2
acceptance gate:
1. **Restraint against dashboard accumulation:** No competing metrics, secondary counters, progress
   meters, or persistent chrome may clutter the scene or compete with the fraction bar and current question.
2. **Language and register clarity:** All learner-facing strings must pass DECISION-004 working rules
   (grade 2–3 reading level, ~12 words per prompt, active voice, concrete words, zero specification or
   research terminology).
3. **Child-appropriate touch targets and spacing:** Interactive controls must comply with WCAG 2.2
   SC 2.5.8 (>= 24x24px) with generous visual margins to prevent accidental touches.
4. **Calm pacing and anchored inspection:** Visual transitions must be learner-triggered, calm, and
   spatially anchored in the stable whole, with endpoints remaining inspectable indefinitely without auto-advancing.

**Rationale:** Resolves OQ-06. Replaces an unfalsifiable qualitative slogan with a concrete, binary
checklist. Linking failure directly to presentation-posture review questions ensures that "calm" is an
actionable architectural standard that implementers can design against and reviewers can enforce.

**Supersedes / related:** Resolves OQ-06; operationalizes `docs/founding/06-roadmap.md` §§23, 25;
`docs/presentation-posture.md`.

### DECISION-022 - Reporting rules for participation-floor and accessibility outcomes

**Date:** 2026-09-19

**Decision:** For all small-n learner observations (solo review, small group of children, single classroom),
reporting of participation-floor and accessibility outcomes must be conducted at the individual level,
reporting worst-case tail events. An aggregate mean or percentage success rate cannot be used to mask an
individual access lockout (such as one child unable to operate a control).

Aggregate statistics are permitted when sample sizes warrant them, and this rule does not foreclose larger
testing if it becomes possible and warranted later; however, aggregate metrics must complement, never
substitute for, worst-case individual access reporting.

**Rationale:** Resolves OQ-07. At small sample sizes (n approx 5), statistical averages are uninformative
and misleading. A single child locked out by a motor or reading barrier is a complete failure of the
participation floor. Requiring individual and tail-first reporting honors the disqualification role of
evidence under DECISION-005 while preserving the option for larger studies in the future.

**Supersedes / related:** Resolves OQ-07; references DECISION-005; `docs/evidence-posture.md`.

### DECISION-023 - Relocate centralized learner strings to `src/render/strings.js`

**Date:** 2026-09-19

**Decision:** The centralized catalog for learner-facing copy mandated by DECISION-017 is located at
`src/render/strings.js`, superseding the `src/content/strings.js` path in DECISION-017. All other provisions
of DECISION-017 (centralized table, implementer authoring, blocking review gate against DECISION-004 rules)
stand unchanged.

**Rationale:** Conforms to the repository area map (`AGENTS.md:21-24`). `src/content/` owns exact
arithmetic, instance generation, and problem seeds, with zero DOM and zero UI dependencies. Learner-facing
copy is presentation state that serves both the graphical rendering layer and the accessible linear
alternative. Placing strings in `src/render/` maintains the clean architectural boundary of the math core
and content pipeline.

**Supersedes / related:** Amends the file location in DECISION-017; `AGENTS.md`.

### DECISION-024 - Disposition of remaining Phase 2 blockers and specification completion

**Date:** 2026-09-19

**Decision:** Formally disposes of the remaining items in the Phase 2 blocking section of
`docs/open-questions.md`:
1. **OQ-08 (Transfer task): Dissolved.** Uncued transfer is struck from the prototype register's primary
   outcomes because it is unmeasurable on a small-n disqualification evidence ladder (DECISION-005). No
   transfer task is required for Phase 2.
2. **OQ-04 (Accommodation vs scaffold): Downgraded to implementation decision.** Relegated to code
   authoring for the accessible linear path; any support adaptation is decided and recorded with rationale
   during implementation per DECISION-018.
3. **OQ-15 (Preference persistence on shared devices): Reclassified to Deferred Past Phase 2.** Phase 2
   ships no in-app learner preference surface (DECISION-019); floor items are satisfied by always-on design
   or native OS/browser settings. OQ-15 becomes live only when in-app learner preferences are introduced.

With OQ-01 through OQ-03, OQ-05 through OQ-07, OQ-13, OQ-14, and OQ-16 resolved by accepted decisions,
and OQ-04, OQ-08, and OQ-15 disposed of above, the Phase 2 blocking section is empty. Per DECISION-018,
the **Phase 2 design and specification phase is declared complete**, clearing the way for orchestrator
reconciliation and implementation packet drafting.

**Supersedes / related:** Amends DECISION-018; dissolves OQ-08; downgrades OQ-04; reclassifies OQ-15;
updates `prototype-variable-register.md`.

### DECISION-025 - Fraction-bar segments are not interactive targets

**Date:** 2026-09-19

**Decision:** Individual fraction-bar segments are **not** tap, click, or focus targets. The bar is a
display surface. Every required learner decision — noticing the unit mismatch, choosing a common
denominator, supplying scale factors and equivalent numerators, operating, matching, and resolving —
is made through discrete controls, choice lists, or numeric entry, each sized and spaced per WCAG 2.2
SC 2.5.8 (DECISION-010) independently of how many parts the bar is divided into.

**Rationale:** Resolves finding R2 of `reports/orchestration/phase-2-specification-reconciliation.md`.
Without this rule the decision set was self-contradicting at its extremes: DECISION-011 permits an LCD
of 30, DECISION-009 supports a 360px viewport, and DECISION-021 criterion 3 makes a sub-24px target a
blocking acceptance failure. A 30-part bar at 360px yields roughly 12px per segment, so a
segment-interactive design would have been rejected by the project's own acceptance gate using content
its own ceiling permits.

Decoupling target size from denominator also means the visual cramping the owner accepted at high LCD
on narrow screens stays what it was intended to be — a *visual discrimination* tradeoff — rather than
silently becoming a motor-accessibility failure. Segment count may grow with the mathematics; control
size may not shrink with it.

**Supersedes / related:** Resolves reconciliation finding R2; constrains DECISION-013; depends on
DECISION-010 and DECISION-021; bounds DECISION-011 and DECISION-009.

### DECISION-026 - Connection-making checks include check-the-premise cases

**Date:** 2026-09-19

**Decision:** The CM-01 connection-making check, instantiated as a matching task with plausible
distractors by DECISION-012, must also include cases where the expected or habitual answer is **not**
the correct one. A learner must not be able to succeed by always selecting the reassuring option.
Where a yes/no or confirm-style form is used at all, the correct answer varies across instances.

**Rationale:** Completes finding R1. DECISION-012 removed the invariant-yes form because it was
undisqualifiable; this decision removes the deeper failure the invariant-yes form exposed. A check whose
answer never changes is dismissed the way a license agreement is dismissed — clicked through to make it
go away — and it then measures compliance rather than understanding, which is useless to a register
that exists only to disqualify (DECISION-005).

This activates, for the connection-making check only, the check-the-premise recommendation recorded
under `D-05` in `reports/orchestration/founding-docs-review/deferred-recommendations.md`: deliberate
items that reveal choreography-following rather than reasoning. `D-05`'s broader questions of prompt
density and cadence remain deferred and are not reopened here.

Constraint: a check-the-premise case must remain mathematically honest and calm. It presents a genuinely
incorrect transformation to be identified, never a trick of wording, ambiguous framing, or a deliberately
misleading visual. Founding rule `05-quality-and-validation.md` §16 continues to apply — the system
reports what happened mathematically and does not claim knowledge of the learner's beliefs.

**Supersedes / related:** Completes reconciliation finding R1; extends DECISION-012; narrowly activates
the `D-05` check-the-premise recommendation; related to DECISION-005 and `05-quality-and-validation.md`
§16.

### DECISION-027 - The replay control is built, not removed or relabelled

**Date:** 2026-09-20

**Decision:** "Replay the last change" re-presents the most recently established transition using the
active design condition's treatment. It is a re-display and changes no mathematical or instructional
state. It is not removed, and it is not relabelled to describe the sentence it currently prints.

**Rationale:** `plan-09` review found the control inert — it appends to `replayHistory` and
`supportHistory`, prints one sentence, and changes nothing visible. Its only state effect feeds
`evidenceCategory`'s `independent-transfer` branch, which also requires `support.label ===
'independent'`, never true while support is pinned at `high support`.

Two facts decided this. `02-interaction-grammar.md` §38, "Replay Should Be Available for Important
Transformations," names *equivalent-fraction subdivision* as its first candidate — precisely this
episode — and requires replay to be secondary and unobtrusive, which the footer placement satisfies.
Removing the control would therefore have been a deviation from a founding document, not a free
simplification.

And the architectural objection dissolved on inspection. Replay does not need `replayHistory`, which
`SCENE_HISTORY_KEYS` rightly forbids in the scene. It needs to re-present `transition.pre` and
`transition.post`, which the scene has projected since `plan-06` and which both renderers learned to
consume in Repairs 03 and 05. The control is cheap now because that work already happened.

Under the "New parts only" condition, replay is the only way a learner sees the before state at all,
so the control earns its place rather than duplicating what is already on screen.

**Supersedes / related:** implements `02-interaction-grammar.md` §38; depends on the transition
contract from `plan-06` and its consumption in `plan-09` Repairs 03 and 05; related to DECISION-014.

### DECISION-028 - A correct common denominator is acknowledged in the milestone line

**Date:** 2026-09-20

**Decision:** A valid common-denominator choice is acknowledged by parameterizing the existing
completed-beat milestone line, not by adding a control, a beat, or a new element:

- least: "Common denominator: 12 — the smallest one."
- valid but not least: "Common denominator: 24 — both fractions can use it."

The non-least form does not mention that a smaller denominator exists.

**Rationale:** The app gave targeted feedback on wrong answers and nothing but a checkmark on right
ones, and `strings.decide.validLeast` and `validNonLeast` were authored but unreachable. What they add
beyond the checkmark is mathematical: that the chosen denominator is the *smallest*, which is the LCD
concept named at the moment the learner earns it.

The milestone slot was chosen over a confirmation message at the beat because `decide` has the
tightest vertical budget in the episode, three repairs were spent reclaiming that space, and
DECISION-021 criterion 1 blocks acceptance on chrome that competes with the current question. Folding
the acknowledgement into a line that already exists costs nothing.

The non-least wording is deliberate. Both routes are mathematically valid and the episode supports
both; a learner who chooses 24 is not making a mistake and is not told they made one.

No mathematics moves into the renderer. `src/math/validation.js` already computes
`classification: 'valid-least' | 'valid-non-least'` and the instructional layer captures it; only the
scene projection was missing.

**Supersedes / related:** makes `strings.decide.validLeast` and `validNonLeast` reachable; constrained
by DECISION-021 criterion 1 and DECISION-004; related to DECISION-011.

### DECISION-029 - The app has an entry page that gates the episode, and the gear lives there

**Date:** 2026-09-21

**Decision:** Resolves OQ-19. FractionFlow opens on an **entry page** carrying the app's name. The
learner must act on it to begin; it is not a splash that passes through. Consequently:

1. **The entry page gates the episode.** Arriving at the app is not the same as arriving mid-problem.
   The episode is entered deliberately.
2. **The reviewer's gear menu lives on the entry page only**, and is not reachable while an episode is
   being worked. Switching a design condition therefore means starting a fresh episode. This makes
   DECISION-019's requirement — that switching never alters the learner's established work —
   structurally impossible to violate rather than a rule to be honored, and it removes the reviewer
   control from the learner's work surface, where the Phase 2 rendered screens showed the menu
   overlapping the completion message.
3. **"Try this problem again" is retained**, alongside a control that returns to the entry page. The
   two are kept because they serve different intentions — retry this problem, versus leave it — and
   **they must discard exactly the same episode state**, asserted by a route witness rather than by
   inspection. Two notions of reset that diverge is a defect; two labels over one discard is not.
4. **The app title returns to the entry page** as the primary identity. Its placement on the episode
   surface is whatever the instructional hierarchy and the `plan-09` Repair 01 clutter boundary allow,
   which may be the footer as now or may be nothing at all.
5. **What the entry page holds beyond the name** is not settled here. It stays a mechanism-gate
   proposal in `plan-12`, to be judged on rendered screens, because it is a restraint question and
   DECISION-021 criterion 1 applies to the entry page exactly as it applies to the episode.

No accounts, no storage, no persistence, no progress. Condition selection still does not survive a
reload. Static-only (DECISION-001).

**Rationale:** The footer title and the floating gear were both adopted in `plan-09` Repair 01 as
explicit workarounds for a page that did not exist, and both were recorded as temporary at the time.
OQ-19 asked five questions; the owner answered four on 2026-09-21 and deliberately left the fifth
where it can be judged against real screens.

Confining the gear to the entry page was the least obvious of the four and the most load-bearing. It
converts a behavioral guarantee into a structural one, which is the same move that closed several
`plan-09` defects: the reliable way to keep a mechanism from doing harm is to make the harmful path
unreachable rather than to forbid it.

**Supersedes / related:** Resolves OQ-19; constrains DECISION-019 by relocating the menu without
widening its purpose; preserves DECISION-001, DECISION-006, DECISION-021 criterion 1; governs
`plan-12`; makes `plan-13` depend on `plan-12`.

### DECISION-030 - The gear menu also carries reviewer-selected support level

**Date:** 2026-09-21

**Decision:** Amends DECISION-019. The gear menu's purpose widens from *"switching among the registered
upstream design conditions that Plan 04's prototype-variable register enumerates"* to **switching among
reviewer-selected instructional configuration**, of which the register's four axes (D-01 display, D-02
choreography, D-05 prompt cadence, CM-01 connection-making form) and **support level** are the members
in this phase.

Everything else in DECISION-019 stands unchanged:

- The menu remains **reviewer-facing in its entirety**. Support level is not a learner preference, and
  this amendment does not create one. DECISION-006's surface-separation rule is untouched.
- Plain-language labels; specification codes stay in internal data attributes.
- **No persistence across reload.** A reload returns to the default support level as it returns to the
  default condition.
- No learner or application preferences — reduced motion, contrast, audio, and session options remain
  outside this menu.

Support level is selected **upstream, as episode configuration**, and reaches presentation only through
instructional state. It is not a renderer flag, and per DECISION-029 it is chosen on the entry page
before an episode begins, so it does not change under a learner mid-episode.

**This amendment authorizes a surface, not a policy.** Which support level a given learner receives,
and whether it ever changes in response to performance, is out of scope here and in `plan-13`.

**Rationale:** `src/interaction/support.js` builds a four-level ladder across six dimensions;
`state.support` is written once at construction with every dimension pinned at `high support` and never
updated. Roadmap §22 asks the slice to demonstrate "the architectural ability to fade," and the owner
accepted that §25 criterion in a stated weak condition on 2026-09-21 precisely because the ladder has
no writer.

A reviewer-reachable selector is what the ladder lacks, and DECISION-019 as written did not authorize
one: support level is not among the register's four axes. The three ways an implementer would have
closed that gap unaided were all unacceptable — quietly extending the gear beyond its stated purpose,
making support a learner preference, or accepting a test-only constructor argument, which is the exact
unreachable-mechanism failure `plan-13` exists to repair. Naming the widening in a decision is the
honest version of the first of those.

The alternative considered was adding support level to the prototype-variable register, which would
have made it gear-eligible under DECISION-019 unamended. That was rejected as heavier than the need:
the register exists to hold rival hypotheses with falsification observations and conclusion rules, and
this phase wants to *demonstrate* that fading is architecturally possible, not to adjudicate between
support designs. If support level later becomes a variable the project means to falsify, it can be
registered then.

**Supersedes / related:** Amends DECISION-019; preserves DECISION-006 unmodified; depends on
DECISION-029 for the surface's location; unblocks `plan-13`; related to DECISION-016 and Roadmap §22.

### DECISION-031 - Practice types are addressable by URL fragment; conditions and learner state are not

**Date:** 2026-09-21

**Decision:** The entry page's practice types are addressable by a **URL fragment** — for example
`https://…/FractionFlow/#sum-under-one` — so that a teacher can hand out a link that opens a chosen
kind of practice directly.

Constraints, all of them load-bearing:

1. **Fragment only.** Not a path segment, which would need a server-side rewrite the static
   deployment path does not have (DECISION-001), and not a query string, so that nothing about the
   link is ever sent to a server or logged by one.
2. **Practice type only.** The fragment names *what kind of problem*, and nothing else.
3. **The design-condition switcher is explicitly NOT URL-addressable.** No `#bundle-2`, no condition in
   any part of the URL. DECISION-019 requires condition selection not to persist across a reload
   precisely so a switched condition cannot follow one user to the next on a shared device; a shareable
   link would restore exactly the stickiness that decision removed. The same exclusion applies to
   support level under DECISION-030. Both stay reviewer choices made on the entry page, in that
   session, and nowhere else.
4. **No learner state in the URL, ever** — no progress, no answers, no attempt counts, no identifiers.
   This restates `plan-12`'s existing prohibition rather than softening it.
5. **An unrecognized or malformed fragment opens the entry page normally**, with no error shown to the
   learner. A stale link from a future practice type that does not exist yet must be indistinguishable
   from arriving at the front door.
6. **A fragment naming a practice type that exists must actually start it.** This is a route claim and
   belongs in `plan-14`'s matrix like any other; a fragment that silently lands on the entry page
   instead is the same defect as a dead button.

**Rationale:** The owner is a teacher who will hand this to students, and "use this link" is the
realistic distribution mechanism for a static site with no accounts. Retrofitting addressability after
the entry page is built is more disruptive than allowing for it while it is being designed, and the
cost now is small: the entry page already has to decide which practice type to start.

The exclusions matter more than the feature. A URL is the most durable and most shareable state a
static application has, which makes it exactly the wrong place for anything the project has
deliberately kept non-persistent. Conditions and support levels are reviewer instruments for
comparison; making them linkable would turn a deliberate session choice into something that spreads.

**Supersedes / related:** Extends DECISION-029's entry page; preserves DECISION-001 and DECISION-019
point 3; constrains DECISION-030; governs `plan-12`; witnessed by `plan-14`; related to OQ-23, whose
"try another problem" control will select from the same practice-type registry.

### DECISION-032 - Results crossing one whole use a discrete multi-whole stack

**Date:** 2026-09-21

**Decision:** Resolves **OQ-20**. A result greater than one is drawn as a **discrete multi-whole
stack**: one bar per whole, stacked vertically, every unit segment the same pixel width in every bar
(`plan-10` dossier, `crossing-one-whole.md`, Candidate 1). `7/8 + 3/8` renders as a full bar of eight
eighths above a bar with two of eight shaded.

Adopted because it is the only candidate that preserves **length conservation** — one eighth is the
same width anywhere on the screen — while letting a learner count the improper quantity directly
(ten eighths) and while avoiding horizontal scrolling or microscopic segments at 360px.

Four constraints attach, and they are part of the decision:

1. **Collapsing the addend bars at `operate` is required, not optional.** Two addend bars plus a
   two-whole result stack is four bars and roughly 200px of visual elements. On entering `operate`, the
   addend bars are dismounted from the active stage and collapsed into the completed-beats summary as
   compact text, per DECISION-014.
2. **The multi-whole stack must be sized against the choreography conditions, not only at rest.** The
   `plan-10` correction found that a juxtaposed or sequential replay adds comparison rows of 47–112px
   at the same beat, which can push the active control to **701–746px** — past the 740px fold. The
   Phase 3 packet implementing this must measure the stack **under every registered condition with a
   replay active**, not only in the default condition at rest.
3. **Nothing on the stack may state the result the learner is being asked to produce.** Before the
   learner responds at `operate`, no element may display the improper total or its mixed equivalent.
   The visual shows the quantity; the learner supplies the count. This is the scaffold-leakage boundary
   and it is the specific risk this representation carries, because the answer is legible from the
   picture in a way it was not for a proper-fraction sum.
4. **Row labels stay in learner language.** Register terms such as "Completed Whole" or "Partial
   Remainder" fail DECISION-004 and DECISION-021 criterion 2. Where a label is needed at all, it is
   plain ("Whole 1", "Whole 2"), and a per-row count that merely restates the readout beside it is
   removed — the `plan-09` Repair 02 finding that "1 WHOLE" was redundant with the image applies here
   unchanged.

**Learner-facing notation in Phase 3 remains the improper fraction.** The input asks for the total
count of eighths; the readout shows `10/8`. The resolve beat may calmly state that `10/8 is 1 whole
and 2/8` as information, which is not the same as requiring mixed-number computation (DECISION-033).

**Rationale:** The current renderer does not merely lack this capability; it lies about it. With its
guard removed, `createTrackAndReadout({ numerator: 10, denominator: 8 })` builds eight segments, shades
all eight, and prints `10 / 8` beside a bar byte-identical to `8/8`. The guard at
`src/render/fraction-bar.js:90` is honest refusal, and OQ-20 asks what to draw instead.

Candidate 2 (a continuous extended track) and Candidate 3 (a solid whole-tile accumulator) were
considered and are recorded in the dossier. The stack was preferred because it keeps the unit visible
and countable at the boundary, which is the thing being taught.

**Supersedes / related:** Resolves OQ-20; governs the Phase 3 packet implementing results crossing one
whole; depends on DECISION-014 for the collapse mechanism; constrained by DECISION-009, DECISION-021
criteria 1 and 2, and DECISION-025; accommodates DECISION-033.

### DECISION-033 - Mixed numbers stay out of Phase 3, and Phase 5 owes a strategy

**Date:** 2026-09-21

**Decision:** Mixed numbers do **not** enter Phase 3 as an operational type, an input type, or a
required learner notation. Phase 3 operations conclude in improper form. Roadmap §§38–44 keep mixed
numbers as Phase 5, behind the §91 decision checkpoint.

Permitted in Phase 3: a calm informational statement at `resolve` that `10/8 is 1 whole and 2/8`. That
is a reading of the picture the learner already has, not a computation they are asked to perform.

**The owner's condition is recorded as an obligation, not a deferral:** *"if we don't have a good
strategy for them yet, we can keep them out of Phase 3. But we will need a strategy."* There is
currently no mixed-number instructional strategy anywhere in the project — only the mathematics
(`src/math/mixed-number.js`, including `regroupForSubtraction`, which is Phase 5 §43 decomposition) and
five roadmap sections describing what the phase must cover.

So: **the strategy is owed before Phase 5 begins, and §91 is where it is written.** The Phase 3 work on
DECISION-032 must not foreclose it, and the dossier argues it does not — the multi-whole stack is
structurally the mixed-number visual already (`1 + 2/8`), needing only a different readout mode, so
Phase 5 reuses the renderer rather than replacing it.

**Rationale:** Admitting mixed numbers to Phase 3 would impose input parsing, symbolic-row layout,
classification, recovery copy, and regrouping interaction across all four layers, for a phase whose
question is whether the existing grammar generalizes across *proper-fraction* operations. It would also
bypass §91, a checkpoint the roadmap placed deliberately.

Keeping them out is not a judgement that they are unimportant. `src/math/mixed-number.js` is complete
and §13 explicitly permitted building it early; what does not exist is any account of how a learner
should meet them.

**Supersedes / related:** Confirms Roadmap §24 and §§38–44; preserves the §91 checkpoint; related to
DECISION-032, which must accommodate rather than foreclose; raises OQ-24.

### DECISION-034 - The episode arc is a schedule computed once from the problem

**Date:** 2026-09-29

**Decision:** Resolves **OQ-26**. The fixed seven-beat arc in `src/interaction/episode.js` becomes a
**beat schedule computed once, at episode construction, from the content instance, and frozen** for
the life of the episode.

1. **The schedule is a function of the problem only** — `renamingCount`, which operands need renaming,
   and the operation. It is episode configuration, like the active condition: deterministic, testable,
   and outside the scene's history.
2. **It is never re-derived during an episode.** A learner's actions never reshape the arc. Errors
   produce recovery within a beat, exactly as now. A schedule that responds to learner behavior is
   adaptive sequencing, which is Roadmap Phase 6 and 7, and it is not authorized here.
3. **Schedule entries are beat instances, not beat names.** `transform-left` and `transform-right` are
   explicit entries. A like-denominator problem has neither; a nested problem has one; the canonical
   Phase 2 problem has both. The side stops being implicit state inside a single `transform` beat.
4. **It lands as its own refactor packet, before any new problem family**, and the canonical instance
   must produce **exactly** today's arc. The proof is the `plan-14` route matrix: every route stays
   green with **no route edited**. A route that has to be changed to pass is evidence the refactor
   changed behavior.
5. **The invariants move with it.** DECISION-014's beat-gated mounting, the scaffold-leakage
   invariants, the completed-beats summary, and replay provenance key on schedule position rather than
   beat name. The route matrix gains one row per distinct schedule shape as new families arrive.

**Rationale:** The `plan-10` reach assessment found that the fixed arc forces a like-denominator
learner to choose a common denominator the problem already has and to enter two conversions that
change nothing, and forces a nested learner to convert an operand already in the target unit. Every
Phase 3 family after the canonical one needs a variable arc.

Computing the schedule once rather than per beat is the load-bearing choice. It keeps the schedule a
property of the problem instead of a record of the learner, which is the same line `SCENE_HISTORY_KEYS`
draws for the scene, and it keeps adaptive behavior out of a phase whose question is whether the
grammar generalizes.

Landing it alone, under a green route matrix, isolates the structural risk from the first new family's
content risk. If the refactor breaks something, the matrix says so before any new content exists to
confuse the diagnosis.

**Supersedes / related:** Resolves OQ-26; constrains DECISION-014; governs `plan-16`; precedes every
Phase 3 problem-family packet; related to DECISION-032, whose crossing-one-whole packet will be among
the first consumers of a non-canonical schedule.

## Proposed but not yet accepted

Use the same `**Date:** YYYY-MM-DD` field for proposals, using the proposal date.

*(Implementer proposals waiting for owner review go here.)*

## Accepted owner disposition — 2026-10-04

The owner accepted all six recommendations in the next-wave owner-decision summary.
These decisions authorize the policy and draft amendments below, not initiation of
draft packets, source mechanisms, packet completion, observations or deployment.

### DECISION-035 - Organize entry by small learner goals

**Date:** 2026-10-04

**Decision:** Keep the entry page organized around a small number of meaningful
learner practice goals. Nested and shared-factor denominator relationships are
variations within a suitable goal, not a button taxonomy. Specific reviewer routes
may retain distinct content identities. Plan 21 will make labels, mappings and
selection/reach details concrete before implementation; it need not reopen this
direction choice. Unavailable practice stays absent.

**Rationale:** Internal mathematical families should provide practice variety
without making the learner navigate a growing list of specification terms.

**Supersedes / related:** DECISION-029/031; Plans 17–21; Roadmap §30.

### DECISION-036 - Bound unsupported valid units honestly in the current demo

**Date:** 2026-10-04

**Decision:** For the current reviewed practice, use an explicit task boundary and
usable recovery when a mathematically valid common denominator lacks authored
path coverage or reviewed representation capability. Acknowledge mathematical
validity; explain that this practice cannot use that unit and allow another entry,
retry or return. Do not advance into missing reflection or draw an unsupported bar.
Do not classify the unit as mathematically wrong, silently coerce it, or impose a
mathematical ceiling. Plan 22 proposes the upstream enforcement, feedback and
identity/replay compatibility mechanism before source changes.

For this bounded demo repair, this amends DECISION-008/011's symbolic-continuation
authorization: a complete generic symbolic continuation is not required now.
Reassess broader coverage and executable symbolic continuation when the vetted
content/capability set expands; see the follow-up obligations record.

**Rationale:** An honest recoverable boundary is a smaller repair than generalizing
all authored reflection paths, while preserving exact mathematical truth.

**Supersedes / related:** Amends DECISION-008/011 for this scope; preserves
DECISION-028's valid-answer distinction; Plan 22.

### DECISION-037 - Start nested addition with a focused renaming decision

**Date:** 2026-10-04

**Decision:** The first nested episode asks which fraction needs renaming to use
the common unit already available in the problem. Retain that meaningful learner
decision and one conversion, with both operand orders proven. It is a distinct
authored task with explicit definition identity, not an unrestricted denominator
choice whose valid alternatives are marked wrong. DECISION-034's frozen schedule
remains unchanged. Plan 18 still requires an execution mechanism proposal.

General common-unit choice for nested addition remains a follow-up review obligation;
implementing it requires an explicitly approved task/schedule contract and proven
alternate-unit coverage. The first focused task does not establish general-family reach.

**Rationale:** This tests the one-renaming grammar without inventing conversions
or silently changing the schedule in response to a denominator choice.

**Supersedes / related:** DECISION-028/034; Plan 18; Roadmap §28.

### DECISION-038 - Show the combined multi-whole stack after the accepted total

**Date:** 2026-10-04

**Decision:** For crossing-one-whole addition, retain the two addends while the
learner calculates. After a correct total is accepted, replace the addends with
the inspectable discrete multi-whole result stack. Wrong submissions retain the
calculation view. Do not mount the combined result graphic or expose its total
before acceptance. Preserve equal-width wholes, equal unit subdivisions, short
labels, replay inspection and actual narrow-screen measurements; never accumulate
four active bars. This changes DECISION-032's operate-collapse timing.

**Rationale:** Keeping the addends visible makes the learner's calculation
responsibility clearer and avoids a pre-answer combined countable result. The prior
decision expressly allowed countability; this is an owner policy amendment, not a
retroactive defect finding against that permission.

**Supersedes / related:** Amends DECISION-032 timing; Plan 17; DECISION-021.

### DECISION-039 - Omit conversion reflection from the first like-denominator task

**Date:** 2026-10-04

**Decision:** The first like-denominator episode has `includeReflection: false`
and the arc encounter → notice → operate → resolve. Transformation-specific
conditions are inapplicable. Identical output across those conditions/support
dimensions is legitimate when no relevant task exists; keep the canonical episode's
condition witnesses intact. Do not invent a trivial conversion or unchanged-fraction
question to manufacture diversity. Later concept reflection needs its own meaningful
purpose, authored task and approval; omission is not debt to force reflection back.

**Rationale:** The zero-renaming episode should teach the work it actually requires.

**Supersedes / related:** DECISION-034; Plan 20; OQ-21; Roadmap §28.

### DECISION-040 - Start variety with a vetted authored set and learner-triggered Next

**Date:** 2026-10-04

**Decision:** Start next-instance practice with a small reviewed authored set and
a learner-triggered Next problem action. Retry keeps content identity and starts
fresh; Next changes vetted content and starts fresh. No automatic advance, session
dose, adaptation, tracking or persistence is introduced. Plan 21 proposes concrete
selection/order, exhaustion/refusal, configuration, focus and replay semantics and
a bounded follow-on implementation packet before activation.

Bounded generated learner practice remains a roadmap follow-up after the authored
selection contract is demonstrated. This staging does not discharge §30's broader
variety requirement. OQ-23's source/control direction is decided; its concrete
contract and implemented reachable behavior remain outstanding.

**Rationale:** A vetted set isolates selection and reset behavior from unreviewed
instructional/representation coverage in generated content.

**Supersedes / related:** DECISION-029/035; Plan 21; OQ-23; Roadmap §30;
`docs/development/phase-3-follow-up-obligations.md`.

### DECISION-041 - Adopt the bounded authored-set and Next contract

**Date:** 2026-10-09

**Decision:** The owner accepted the Plan 21 delivery-review recommendation.
Retain targeted learner goals with staged availability: today's “Add fractions
with different denominators” will group nested/shared-factor variation when those
paths are admitted; other goals appear only when their learner paths are admitted.
The first fixed set is the
existing `2/3 + 1/4`, then the proposed `1/2 + 1/3`. Approval permits authoring
the second candidate; it is not yet admitted or learner-reachable.

Offer learner-triggered “Next problem” only after actual episode completion,
including reflection when enabled. Keep the existing return action as the
mid-task exit. At exhaustion, give a short explicit message and return to practice
choices; no silent wrap, automatic advance or generated fallback. Retry retains
the item identity and starts fresh; Next selects a different vetted identity and
starts fresh. Clear answers, drafts, help, recovery and replay work. Return/re-entry
starts the goal's stable first item. Preserve the selected access view and reviewer
settings unless explicitly changed; task applicability must not silently mutate
those selections. Pin content, episode-definition revision and authored task-data
identity so existing replay meaning remains reconstructable.

Plan 26 drafts the bounded implementation and retains a pre-source mechanism gate
for selection/admission wiring, compatibility/refusal handling, focus and replay.
Plan 21's investigation is accepted; source activation, rendered/agency acceptance
and publication remain separate. Two items prove the selection/reset increment,
not Roadmap §30's content breadth. OQ-23 remains open until reachable behavior is
delivered and accepted. Generated practice and purposeful task variants remain
follow-up work.

**Rationale:** A small authored set isolates Next and reset correctness while
preserving learner control and established task semantics.

**Supersedes / related:** Implements the detailed policy direction of
DECISION-035/040; Plan 21 delivery review; Plan 26; OQ-23.

### DECISION-042 - Adopt reusable compact full-operation task patterns

**Date:** 2026-10-15

**Decision:** The owner approved the revised Plan 29 contract. Adopt construct
and inspect/keep/repair as reusable full-operation patterns, with problem identity
separate from versioned pattern identity. The first compact unlike-addition
recipes retain encounter acknowledgment, each required transform, one operation
answer and resolve navigation; supply the target denominator as context and omit
separate notice, denominator choice and reflection. Do not attribute omitted or
provided work to the learner. Preserve constructed, confirmed, repaired and
provided provenance, exact validation, assistance and valid no-op handling.

For new definitions only, extend DECISION-034 to derive the frozen schedule from
validated problem plus an immutable authored pattern selected before responses.
Legacy definitions, schedules, numerical bank and replay meaning remain intact.
Unknown patterns fail closed. A bounded source follow-on must specify versioned
set integration and prove both patterns across multiple existing problems with
shared code. Initial assignments are fixed; constrained sampling is future work.

Approval closes the design packet and permits drafting its source follow-on;
source activation retains a mechanism gate. It does not authorize a universal
engine, random/adaptive selection, new representations or learner tracking.
Shorter schedules and reusable contracts do not establish learning or engagement
benefits. Sequence-level conceptual coverage and learner evaluation remain later
work. Standalone focused practice is optional, not the primary first integration.

**Rationale:** Purposeful variation should shorten individual episodes and scale
across a compact problem bank, without bespoke per-problem instructional code.

**Related:** Plan 29 scale-and-integration addendum; DECISION-034/041; Roadmap §28.

### DECISION-043 - Permit bounded Luna orchestration with Sol review

**Date:** 2026-10-15

**Decision:** After inspecting Plan 33's one-plan Luna-subagent result, the owner
amended the Sol-only orchestrator-subagent restriction. Orchestrators may use
Luna-class subagents for appropriate purposes, including implementing packets.
Keep explicit scope/ownership, self-contained briefs, persisted checkpoints,
single-writer discipline and applicable mechanism/owner gates. Sol-class reviewers
and all advisor consultations remain read-only at low/medium reasoning effort;
no Astra consultation without a specific owner exception. Child fan-out is not
implicitly authorized. Do not silently substitute models or roles.

The pilot demonstrates a reviewable bounded delivery with active parent supervision,
not quantified cost savings or suitability for every packet. Requested versus
independently observable model identity and unavailable token/billing data remain
explicit. No broader settings/fleet rollout or automatic next-packet launch follows.

**Related:** AGENTS owner override; orchestrator/implementer prompts; Plan 33
pilot checkpoints; Bootstrap Plan 49 (tracked by its own orchestrator).

### DECISION-044 - Shorten the focused nested-addition episode

**Date:** 2026-10-17

**Decision:** At Plan 18's renewed mechanism gate, the owner explicitly selected
the five-step task: encounter, choose which fraction needs renaming to eighths,
perform that one conversion, add, and finish. Omit the older packet's standalone
Notice acknowledgment and final reflection. The side-selection question carries
the useful denominator-comparison work. Prove both operand orders and keep the
unchanged operand visible as provided original context, without fabricated work.

DECISION-037's focused side-selection policy and DECISION-034's frozen schedule
remain intact. Valid alternate units are outside the offered response grammar,
not mathematical errors. New definition/replay identities and explicit set
membership preserve older episode meanings. This authorizes the bounded Plan 18
mechanism amendment and staged source work, not general denominator choice,
random selection, adaptive support, deployment or final rendered acceptance.

**Rationale:** Preserve a meaningful decision and the complete mathematical task
without repeating checks in an already lengthy episode sequence. Learning and
engagement effects remain unmeasured.

**Related:** Plan 18 Requirement 0 proposal and mechanism review; DECISION-037/042.

### DECISION-045 - Adopt the first takeaway subtraction task and varied batch

**Date:** 2026-10-18

**Decision:** The owner adopted Plan36's reviewed task and instructed closure
and creation of a batch implementation packet. Begin learner subtraction with
same-denominator takeaway on one stable whole: encounter/Take away as one grouped
operation action, supply the remaining fraction, finish. No repeated per-part
clicks, extra acknowledgment, Notice/reflection or learner Replay. The action
triggers inspection; it does not demonstrate selection/understanding of a count.

Adopt the eight operand-defined records and goal **Subtract fractions with the
same denominator**. Positive proper source operands may retain unreduced authored
forms; left is at least right, so equal operands/zero is included and negatives
are excluded. Accept any exact-equivalent response and display the learner's
accepted form. Withhold numeric result labels before acceptance, including zero;
retain whole/partition/removal marks. No automatic equivalence line afterward.
Requested assistance is concise and view-appropriate, with identical behavior
under the existing high/medium support profiles rather than an invented difference.

Plan36's exact identities, strict v5 context/intent proposal, app-local drafts
and bounded source/validation map guide Plan38. Its Requirement0 must confirm
actual wiring before source; existing v1-v4 and addition behavior remain protected.
This adopts a task-specific representation for remaining amount, not a universal
takeaway/comparison winner, efficacy claim, source delivery or deployment approval.
Comparison/difference and broader subtraction families remain follow-up work.

**Rationale:** Start subtraction with a clear operation meaning and short learner
responsibility while scaling a compact varied batch through exact algorithms.
The zero case is a natural boundary of this recipe, not a new lesson by default.

**Related:** Plan36 owner-acceptance.md, design-contract.md and dossier-review.md;
Plan38; OQ-25; DECISION-040/041/042.

### DECISION-046 - Adopt the first 0-to-1 bar-to-number-line bridge task design

**Date:** 2026-10-18

**Decision:** The owner adopted Plan 37's reviewed design dossier (`requirement-0-investigation.md`,
`design-contract.md`, `annotated-flow.md`, `implementation-and-validation.md`,
and `dossier-review.md`) and authorized closing `plan-37`.

The first number-line task (`bridge.bar-to-line-same-amount.v1`) connects a fraction's
part-whole bar amount to its location on a `[0, 1]` number line via `encounter → locate → resolve`:
- The reference fraction bar `[0, 1]` remains persistently visible directly above the `[0, 1]`
  number line with strictly aligned horizontal start (`x0`) and end (`x1`) coordinates.
- Learner selection uses a two-step preview/confirm grammar (`select` preview → `Check Position`
  confirm dispatching `propose-number-line-location` with an exact wire fraction), avoiding drag
  or precision-pointer requirements.
- High Support displays full `1/b` ticks for `b in {2, 3, 4, 6, 8}` with emphasized `0`, `1/2`, `1`
  benchmarks and staggered `44x44px` hit targets at `b = 8`; Medium Support displays sparse `0`,
  `1/2`, `1` benchmarks with discrete exact candidates (`>= 50px` spacing).
- The eight vetted `[0, 1]` seed items (`bridge-01-half-2` through `bridge-08-five-sixths-med`,
  including unreduced bar `2/4` mapped to `1/2`) use exact rational wire fractions and leak no
  target answer in scene projection or accessible step descriptions prior to `resolve`.

This decision adopts the design specification only. Phase 3 bar-stability completion (Roadmap §31)
and the representation checkpoint (§90) remain explicit prerequisites before activating Phase 4
number-line source code. The multi-whole `[0, 2]` stack-to-line magnitude transfer obligation and
larger-denominator (`b > 8`) line-density investigation remain open follow-up obligations.

**Rationale:** Give the number line a genuine instructional role (connecting part-whole area to
linear magnitude on a shared `[0, 1]` unit) with honest 360px touch geometry and full linear
accessibility, without prematurely declaring Phase 3 complete.

**Related:** Plan 37 `owner-acceptance.md`, `design-contract.md`, `dossier-review.md`; Roadmap §§31–37,
71, 90; DECISION-010/011/025.

### DECISION-047 - Investigate maintainability at the Phase 3 boundary before Plan 39

**Date:** 2026-10-20

**Status:** Owner approved sequencing and investigation; no refactor approved.

The owner accepted a bounded maintainability investigation between Plan 40
acceptance/closure plus the Roadmap §31/§90 checkpoint and Plan 39 implementation.
Plan 41 examines response lifecycle ownership, practice admission and representation
integration, comparing focused vanilla extraction with a fair component/template
alternative on the same seam. It must recommend one justified first slice or no
change and define a measurable follow-up edit. Vue remains an option, not an
adopted dependency. No source changes or framework experiment are authorized.

The resulting sequence is Plan 40 closure/checkpoint → Plan 41 investigation and
owner disposition → separately approved prerequisite refactor, if justified →
Plan 39. Drafting Plan 41 may occur while Plan 40 is repaired; execution waits.
Any prerequisite refactor needs its own packet and an explicit Plan 39 dependency.
The adopted Plan 37 task and separate rendered/deployment gates remain in force.

**Rationale:** Evaluate observed cross-file lifecycle protocols and duplicated
response wiring before adding representations. File size and test totals alone
cannot establish maintenance benefit; evidence workflow defects must be separated
from source-organization causes.

**Related:** Plan 41; Plan 39; maintainability-architecture-review-disposition.md.

### DECISION-048 - Adopt the refined Plan 41 findings and initiate strengthened Plan 42

**Date:** 2026-10-20

**Status:** Owner approved bounded pilot initiation; mechanism and acceptance gates remain.

The owner directed strengthening Plan 42 with the orchestrator's ownership,
removed-knowledge, generalization and deferred-review criteria, then marking it
in-progress for owner dispatch. This adopts the refined Plan 41 disposition:
targeted guards → reviewed baseline → vanilla operate-response ownership slice →
parity and isolated maintenance evaluation → Plan 39. Plan 41 is closed as an
accepted investigation, not proof the refactor's predicted benefits exist.

The app retains authoritative drafts and focus timing, the region owns current
response controls and raw intent wiring, and the shell retains recovery rendering.
Production behavior stays unchanged; F1 copy/error association is isolated to
evaluation arms. Requirement 0 stops before source, with another checkpoint after
guard baseline. No Vue/dependency, admission, remount or other-region extraction.

MAINT-42-A/B/C explicitly require pilot acceptance review, preview-pattern fit at
Plan 39's mechanism gate, and post-number-line reassessment of deferred ownership
and remount work. Framework readability and evidence/harness costs remain separate
questions. No claim of universal scaling or measured agent-efficiency benefit.
New source scope and deployment remain separately gated.

**Related:** Plan 41 orchestration review; Plan 42; Plan 39; phase-3-follow-up-obligations.md.

### DECISION-049 - Repair the number-line task before owner acceptance

**Date:** 2026-10-21

**Status:** Owner approved Repair 02; technical and rendered acceptance pending.

After using the local Plan 39 task, the owner rejected the redundant opening
step, the aligned bar that disclosed the location, vague linear choices and the
absence of direct pointer placement. The owner authorized a supervised Luna
repair and a bounded browser walkthrough pilot. The replacement task begins
with the fraction and an unplaced token; placement remains a draft until Check.
The accepted result may then show the aligned bar and its mathematical relation
to the chosen location. Exact selectable locations come from instructional state,
with precise linear options, movement buttons and direct pointer/touch input.

The orchestrator approved definition revision 2 / replay v8 for that changed
instructional contract, retaining revision 1 / v7 and frozen historical replay
evidence. Eight existing content records remain unchanged. Multiple-fraction
placement and alternate source representations remain future design work.

The owner also directed a cost limit: aim for one consolidated Sol read-only
review per plan or review, with a second only for a substantial unresolved issue.
Browser walkthrough observations complement deterministic checks and owner
judgment; model walkthroughs establish neither learner efficacy nor physical-
device or assistive-technology behavior. Deployment remains separately gated.

**Related:** Plan 39 Repair 02 mechanism proposal and review; browser-walkthrough-review.md;
Plan 39 owner-review-repair-02-proposal.md; AGENTS.md owner consultation limits.

### DECISION-050 - Replace empty completion acknowledgments with direct progression

**Date:** 2026-10-23

**Decision:** The owner adopted a shared progression repair after the Plan39
review exposed the same navigation-only Finish step across current addition,
subtraction and number-line families. Once the last meaningful task is accepted,
retain the useful result and offer learner-triggered Next problem directly in
the local action area. One activation advances one vetted identity with fresh
state. At the final item, show concise exhaustion meaning and Back to start;
do not add another acknowledgment or a new summary screen. Preserve substantive
reflection/premise responses; an action opening another task says Continue.

Plan43 owns the bounded shared behavior. Its pre-source mechanism gate must
settle completion/intent timing, state ownership, focus, failure atomicity and
historical definition/replay compatibility. Plan39 Repair04 follows acceptance
of that shared behavior and retains only its visual layout/affordance work and
integration checks. The owner requested packet preparation, not implementation
launch, another chat, packet closure or deployment.

This refines DECISION-041/042's resolve-navigation requirement: no extra learner
acknowledgment is required when there is no further task or useful information.
It does not remove actual completion/recording obligations or skip reflection,
permit automatic item advance, change old envelopes or accept current rendering.
No extra explanations should be invented to justify an otherwise empty button.

**Related:** Plan43; Plan39 Repair04; DECISION-041/042/044/045/049.

### DECISION-051 - Trial Luna high-effort review subagents

**Date:** 2026-10-24

**Decision:** The owner changed the standing default for read-only review
subagents to Luna at high reasoning effort, aiming to reduce orchestration
usage. This supersedes older Sol-default reviewer settings in packets/handoffs;
implementation stays Luna medium by default. Use bounded cold-context reviews,
normally one consolidated call, and keep routine follow-up verification inline.
Do not automatically escalate to Sol/Astra or silently substitute unavailable
settings. Retain independent artifact verification and owner acceptance gates.

Cross-provider review may offer a useful different perspective; this is a pilot
hypothesis, not evidence of measured effectiveness, cost or learner benefit.
Record actual capabilities and review limits. Earlier Sol reviews retain their
actual historical attribution. See the owner amendment in AGENTS.md.


### DECISION-052 - Bounded Terra-medium review and no duplicate review pass

**Date:** 2026-10-31

**Decision:** The owner permits Codex implementers to use a Terra-medium read-only
review when orchestration judges their work substantial. Cross-harness review
uses Terra medium unless efficient inline inspection is sufficient. Orchestration
must not duplicate an implementer's Terra pass on the same delivery turn; retain
independent artifact checks and inspect significant concerns in the parent thread.
Use cold context and a default role honoring the requested model/effort, no silent
substitution, no Sol/Astra authorization, and existing acceptance/deployment gates.
This refines DECISION-051 without relabeling past Luna/Sol reviews or changing
implementation settings. It is review policy, not a measured efficiency claim.


### DECISION-053 - Adopt symbolic-first fraction comparison with one chosen model

**Date:** 2026-10-31

**Decision:** The owner adopted the revised Plan44 task with one chosen source model per problem, closed Plan44, and requested an implementation packet. Start with both original stacked fractions and no bars; use one direct inequality selection and Check. Optional help may model either source fraction, but the first choice persists through wrong responses, help/view changes and remounts until acceptance. Reveal both honest aligned models only after acceptance. Next or an explicit fresh-problem restart resets choice and assistance under existing fresh-state rules.

Keep one concise help disclosure, exact-core truth, original unreduced forms, accessible spoken relation meanings, existing More/Less profiles and shared direct progression. Assistance is not independent mastery evidence. The initial compact 12-pair proposal remains bounded to positive proper source forms with denominators <=10; no automatic larger-capacity, adaptation or strategy-chooser activation. The adopted report contract governs over the earlier unadopted aligned-bar and switching recommendations.

Plan45 implements only after its Requirement0 mechanism approval; no source launch, replay schema number, push or deployment follows from design adoption. Line comparison, unsigned distance, mixed values and broader task variation remain separate.

### DECISION-054 - Standardize correct-answer confirmation

**Date:** 2026-11-08

**Decision:** Use “That's right.” as the house confirmation of an accepted
learner answer. When a task-specific explanation helps learners connect their
work to the math, put it in the result area above the confirmation. An equation,
model or brief explanation can show what the learner demonstrated. Avoid repeating
what that area already shows. Preserve the same mathematical information in the
linear view and keep active prompts and recovery feedback distinct from confirmation.

This refines the copy guidance in the [Plan 52 feedback contract](../reports/development/plan-52-house-learner-feedback-style/surface-approval.md).
The [Plan 90 subtraction repair](../reports/development/plan-90-goal-linked-managed-practice/subtraction-copy-repair.md)
applies the rule to unlike-denominator subtraction. Review the remaining
success messages before changing them, so any useful mathematical explanation
has a clear place in the result.

### DECISION-055 - Adopt the three-tier representation policy for scaling beyond unit grids

**Date:** 2026-12-06

**Decision:** The owner adopts the **three-tier representation policy** as the design baseline for new problem families and visual-scaling work:

1. **Tier 1 — Partitioned Unit-Accurate:** Draw exact `1/n` cells or ticks for small-number conceptual grounding within reviewed `360px` / `200%` text legibility and touch ceilings.
2. **Tier 2 — O(1) Schematic Visuals:** Use structural diagrams whose visual complexity stays constant as denominators or divisors grow — open/generic area rectangles and partial-product boxes, unpartitioned labeled tape/bar schemas, sparse benchmark number lines (`0, 1/2, 1, 2`) and zoomed local-interval lines, and compact `2×2` or `2×3` ratio/equivalence tables — each with first-class linear text and ARIA parity.
3. **Tier 3 — Faded-Step Symbolic:** Structured symbolic execution with backward-faded step scaffolds and honest recoverable boundaries (`DECISION-036`) when learner entries exceed authored visual capability.
4. **No binary cliff:** Exceeding a unit-grid density ceiling transitions to an O(1) Tier 2 schematic or authorized continuation; never strip visual support straight to bare symbols merely because denominators or cell counts grow.
5. **Three-control separation:** Deterministically separate `visualFitTier`, `problemStructure`, and `scaffoldLevel` in `src/math/` and `src/content/`, freezing the resulting beat schedule once at episode construction (`DECISION-034`). A large-denominator problem may remain high-support.
6. **Stable runs and explicit bridge:** Keep each practice run within one stable representation tier rather than oscillating mid-run on accidental denominator draws. Introduce Tier 2 through an explicit **Bridge episode** requiring an active learner correspondence check.
7. **Small-Number Parallel Worked Analogy as Level-2 Help:** On Tier 2/3 episodes, optional Help stacks a tiny 4–6 cell partitioned analogy vertically above the large target with one alignment cue rather than attempting dense hairline grids.

**Evidence boundaries:** Specific numeric grid cutoffs (e.g., cell or tick ceilings) are engineering, accessibility, and legibility bounds rather than empirically fixed cognitive cutoffs. Stacking a small-number parallel analogy above a larger target in FractionFlow remains a design hypothesis to validate through rendered review and observation.

**Related:** `DECISION-008`, `DECISION-011`, `DECISION-016`, `DECISION-034`, `DECISION-035`, `DECISION-036`; [three-tier-representation-policy-research.md](../reports/orchestration/three-tier-representation-policy-research.md); [representation-capacity-and-scaffold-fading-research.md](../reports/orchestration/representation-capacity-and-scaffold-fading-research.md); Plans 115–122.

### DECISION-056 - Adopt seeded 6-problem short-visit selection and normalized-value uniqueness

**Date:** 2026-12-08 (recorded 2026-12-11)

**Decision:** From `ORQ-04` (`reports/orchestration/owner-review-sidecar.md`, pin `cd51582`), adopt Option A for ordinary standalone selection across expanded problem banks:

1. **Seeded category-coverage short-visit draw (6-problem maximum):** Select up to **6 distinct problems** per visit (parameterized from the 4-item `drawPracticeItems` prototype cap), using an immutable visit manifest for historical replay, graceful shorter visits when fewer than 6 fitted tasks are available, and no cross-visit memory when optional local history is off.
2. **At most one per normalized mathematical value per visit:** For paired equivalent-value contrasts (e.g., `2/5` vs `40/100` for `0.4`, `1/20` vs `5/100` for `0.05`, `0.4` vs `0.40`), admit at most one representative per normalized value per visit, preserving both records in the bank and reserving the counterpart for optional future post-success comparison.

Full per-bank fit certification, the general historical visit-replay schema, named ordinary bank admission, and production deployment remain separate gates.

**Related:** `DECISION-040`, `DECISION-041`; [owner-review-sidecar.md](../reports/orchestration/owner-review-sidecar.md); [short-visit-investigation.md](../reports/development/plan-112-integrate-ready-problem-banks/short-visit-investigation.md); [short-visit-prototype.md](../reports/development/plan-112-integrate-ready-problem-banks/short-visit-prototype.md); Plans 112–114, 117, 119, 121–122.
