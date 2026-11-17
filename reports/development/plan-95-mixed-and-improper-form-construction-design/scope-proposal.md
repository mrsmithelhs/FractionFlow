# Plan 95 — Requirement 0 scope proposal

2026-11-17. **Proposed investigation; stop for orchestration approval.** Packet preflight `node scripts/dev/plan-status.js check plan-95` returned RUNNABLE. Committed HEAD inspected: `5bc5508d3962bd5e9e502d20c2539a9501719105`; wave base: `56ac560c5183d19e9687dae020cfed58bb962269`. These pins identify different checkpoints, not a claim that the working tree is clean.

## Question and comparison

Investigate whether independently writing equivalent forms adds a worthwhile learner decision, and whether an existing family can carry it without adding a second beat. Compare the actual accepted journeys, not just the form displayed on success:

- **Plan 58:** Given an improper fraction, the learner enters counts of whole bars and remaining pieces, then Checks. Blank is unknown, zero is explicit, and an equal but ungrouped count is distinguished from a wrong amount. The app supplies mixed notation after acceptance. Thus the learner already constructs the grouping, but does not independently write the mixed numeral. Compare its accepted `5/4` and `8/4` journeys and count fields with proposed notation fields.
- **Plan 84:** Given a mixed number, the learner chooses one of four improper fractions and Checks. A correct answer reveals a shared number-line point and equality; the app supplies the explanation. Selection establishes a learner-owned equivalence decision, but available choices can support recognition without independently producing the numerator. Compare its `1 2/8` journey and withholding rules.

Sketch each candidate as a lean house-style task: one supplied form, a short actionable prompt, one response and one Check, brief recoverable feedback, then direct progression. For mixed to improper, hold the authored denominator fixed beside a numerator field. For improper to mixed, hold the same denominator fixed beside whole and numerator fields. No pre-answer completed grouping, equality or target point; optional unit help must preserve the decision. Compare the latter directly with Plan 58: merely relabeling its count fields may not justify a separate activity. Investigate whether an existing-family variation provides the distinct notation responsibility coherently, and whether Plan 84 can similarly carry construction without conflating recognition with production. Do not presume either an extension or a new family is warranted.

Working hypothesis: mixed-to-improper construction has the clearest added demand over choice; improper-to-mixed construction warrants inclusion only if asking the learner to connect counts to independently entered symbolic form earns its extra cost over Plan 58. This is a question for the investigation and owner, not an adoption decision. Recommend one direction, both, or neither based on the comparisons and proposed transfer probes.

## Candidate scope and evidence

Start with `7/4 ↔ 1 3/4`, `5/4 ↔ 1 1/4`, and `10/8 ↔ 1 2/8`; retain the authored denominator and do not require reduction. Examine `8/4 = 2` as a whole-only boundary and a below-one control. Compare equal but ungrouped `1 4/4` for `8/4`; do not silently accept it as the requested grouped form. Determine whether the whole-only case belongs in a first slice or validation only. Begin within existing two-whole and denominator 2/4/8 precedents; wider admission needs separate evidence, including the Plan 85 bridge probe.

Inspect current Plan 58 and 84 interaction, scenes and accepted evidence, Plan 83's learner-decision distinction, and `src/math/mixed-number.js` plus fraction creation/equality behavior. In a later approved dossier, use reproducible report-local exact checks to distinguish malformed/missing, unequal, equal but unrequested/ungrouped, and valid grouped answers; explicitly test blank versus zero and remainder less than denominator. Verify authored notation is retained separately if math helpers normalize it. These are proposed checks, not results.

For each direction propose an unfamiliar transfer example with target model withheld, plus a unit-grouping explanation probe. Distinguish producing a form, explaining equality and transfer; sketches, exact checks and external critiques cannot establish learner understanding. Propose keyboard and non-drag touch paths, linear equivalents, and mounted reflow/withholding checks at 360×740 at normal and 200% root text; record physical-device, actual assistive-technology and learner evidence separately. Describe future versioning, replay, entry, scheduling and coverage obligations without implementing them.

For external design review, prepare the matched sequence required by the wave brief: exact prompt and copy, error and recovery, help, success and progression, the mathematical decision, and an accepted house-style comparison. Mark sketches as sketches. Orchestration and its assigned reviewer own provider coordination; no external calls are made at this gate.

## Decisions and boundary

Request orchestration approval of this investigation scope before the dossier. Later ask the owner whether the added response demand merits neither, one, or both directions; whether a variation or separate activity is appropriate; and whether the whole-only boundary belongs in the initial slice. Owner adoption, implementation, runtime admission and release are separate gates. This proposal changes no source, learner records, public membership, packet status or deployment.

Advisor disposition: consultation is not warranted for this report-only scope proposal. The specified external design review remains a later, separately coordinated workflow.
