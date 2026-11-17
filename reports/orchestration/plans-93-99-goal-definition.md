# FractionFlow Plans 93–99 goal definition

Draft for launch. Pin the starting commit, confirm available worker and browser capacity, and record the owner review chat and any agreed cutoff when the owner starts the goal.

## Objective

Take Plans 93–99 from design through owner adoption, implementation, problem-bank expansion, and verified production release for the adopted work. Record the owner's decision and rationale for any design or variant deferred from the wave.

## Design and implementation

1. Run the design investigations in parallel where capacity allows. Honor each packet’s Requirement 0 gate and give each investigator its own report folder. Present the learner sequences and recommended first slices for owner adoption. Use the [external UI review workflow](plans-93-99-external-ui-review.md) at design and rendered implementation review. Terra-medium reviewers coordinate independent Claude Sonnet medium and Gemini Hydrogen medium critiques and verify findings before owner review.
2. Turn adopted designs into implementation packets with exact scope, task and recipe contracts, replay obligations, and acceptance evidence. Group tasks that share an implementation seam when that reduces duplication. Give disjoint work to parallel writers and serialize shared source and Git edits. Use a working ordinary-app preview for owner rendered review.
3. Draft one shared catalog and production integration packet once the adopted scope is known. Recipe owners may prepare and validate their own versioned batches in parallel. Assign a single lead to shared registry, practice selection and integration changes.

## Catalog and production integration

- Target at least 30 meaningfully distinct problems per adopted episode type where the approved recipe and representation bounds support it. Use compact records and deterministic checks for exact values, admission, identities, coverage and duplicates. If a recipe falls short, give the measured limit, its cause and the decision needed to extend it. For variants within an existing family, report the additional learner decisions separately from operand changes.
- Record a disposition for each adopted task across versioned catalog and replay, standalone practice, the chooser and featured rotation, managed practice and capability checks, and optional browser-local history. State the intended exposure, evidence and reason for any exclusion. Verify default behavior and fit fallback, preserve historical replay, and extend local observation only where the task provides evidence the existing consent and record contracts can represent.
- Verify representative ordinary-app journeys, prior protected behavior and the production build. Queue each rendered decision with the exact commit, reproducible preview, learner journey and evidence limits. After owner rendered acceptance, obtain the separate production release decision and verify the approved behavior at the deployed site.

## Completion evidence

Every plan has a recorded disposition. Every released task has its adopted sequence, verified versioned batch, review decisions, integration coverage and deployed witness recorded. Record explicit owner-approved exceptions and any follow-up. At an agreed cutoff, stop admitting work, drain or stop owned jobs, and report missing evidence and the next action.

## Implementation preparation at the design adoption gate

The [owner queue](plans-93-99-owner-review-queue.md) contains the seven design decisions. Use the adopted answers to pick the implementation groups. The following ownership split is a dispatch proposal based on the current source.

| Scope | Proposed owner and boundaries |
| --- | --- |
| Recipe and episode behavior | Each family worker owns its new records, task validation, instructional state, family renderer and focused tests. For an adopted Plan 95 variation, pin the Plan 84 behavior and replay before touching its renderer. For Plan 97, first resolve which transformations alter the established forms and schedule. Keep that shared arithmetic work out of concurrent writers’ scopes. |
| Shared math and presentation | One assigned writer per shared path. Coordinate exact multiplication and division helpers together if both are adopted. Inspect the existing fraction and mixed-number inputs before adding shared controls. Establish a need from the adopted tasks and preserve existing callers. |
| Ordinary app and replay | One integration lead owns episode registration and dispatch, the practice registry, the app shell and the shared replay module. Family workers supply exact identities and replay oracles. The integration lead checks old envelopes, new reconstruction and direct progression through normal entry. |
| Catalog and release | Family owners curate and validate versioned records. One lead owns shared chooser and rotation exposure, managed admission and fit, optional local record integration, protected browser routes, and the production build. Keep an explicit disposition for each family, including admission gaps and the evidence behind any exclusion. |

Current source entry points for those assignments are [episode definitions](../../src/interaction/episode-definition.js), [replay](../../src/interaction/replay.js), [app composition](../../src/app/app.js), [practice registration](../../src/app/practice-types.js), [entry projection](../../src/app/entry-projection.js), [managed session composition](../../src/app/magnitude-session.js), and [managed fit](../../src/app/managed-fit.js). [Plan 92's catalog](../../src/app/plan92-catalog.js) and [practice record coordinator](../../src/app/plan92-practice-record.js) are specific integration seams that need explicit implementation scope if the wave uses them.
