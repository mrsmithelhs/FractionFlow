# Plan 94 — Requirement 0 scope proposal

**Disposition:** Proposed for orchestration approval; investigation and external review have not begun. Preflight `node scripts/dev/plan-status.js check 94` returned RUNNABLE. Committed baseline: `56ac560c5183d19e9687dae020cfed58bb962269`.

## Investigation and learner decision

Design one translation per episode: a single given value, one requested other form, one response and one Check. Compare fraction-to-decimal text entry with decimal-to-fraction structured entry. For the latter, compare a given denominator when the unit is supplied (for example, `0.06 = ?/100`) against choosing a denominator when that is the mathematical decision (for example, `0.5 = ?/?`). Sketch entry, incorrect Check and recovery, optional help, correct Check and Next for both directions. Help may expose the base-ten unit but must not supply the requested notation; reveal the completed equivalence only after a correct Check.

Compare a hundredths grid for partition and regrouping against a sparse number line for shared magnitude, including a no-teaching-display route. Recommend where a representation earns its space and how it preserves the same whole. This is a design comparison, not a commitment to mount both in every episode.

Start the candidate slice with positive values below one expressible in tenths or hundredths, both directions: direct cases, `6/100 ↔ 0.06`, and `5/10`, `50/100`, `0.5`, `0.50`. Compare `3/4 ↔ 0.75` through `75/100` separately; include it only if the extra equivalence decision has a coherent path. Distinguish task direction and requested form from an exact numeric value key. Examine `1/3` (repeating) and `1/8` (terminating beyond hundredths) as different exclusions. Percentages, rounding, repeating notation, decimal operations and long division stay outside scope.

## Sources and evidence to inspect

- Read Plans 39 and 45, relevant founding and decision documents, and existing number-line, comparison, exact fraction, episode, content and practice/history code and tests. Identify reuse versus new place-value parsing and presentation; do not assume a current feature from a report.
- Consult the packet's linked Common Core 4.NF.C.5–6, Illustrative Mathematics unit-square, equivalent-decimal and number-line lessons, and Malone et al. intervention. Record what each source supports and its limits; do not claim learner efficacy from a design analogy.
- Produce report-local reproducible arithmetic evidence for integer-over-power-of-ten parsing, exact rational equality, deterministic hundredths admission, numeric duplicate keys, and the boundary examples. Specify feedback for leading/trailing zeros, missing digits, malformed entry, wrong value and right value in a different requested form; retain submitted spelling and distinguish value acceptance from an explicitly requested unit/form.
- Sketch equivalent information, decisions and recovery for keyboard, non-drag touch and linear routes. Plan fit and focus-order checks at 360×740 at normal and 200% root text, especially grid readability. Propose fresh transfer examples in each direction without the teaching display; keep learning evidence separate from arithmetic and browser checks. Identify later replay, launch, candidate admission and optional-history consequences.
- Prepare matched synthetic design-review material per the wave brief: exact prompt-to-Next sequence, learner decision, error/recovery, help and feedback, and a concise accepted FractionFlow example, labeling sketches. The assigned reviewer coordinates the specified independent external critiques after the appropriate gate; no external calls are part of this proposal.

## Decisions for the dossier and owner

Recommend the response contract and when denominator choice is the skill; grid, number-line and linear roles; first-slice bounds and treatment of `3/4`; value versus form feedback; compact record shape and fit checks. Present alternatives and evidence limits for owner adoption of the conversion recipe, response contract and first slice. Record unresolved choices rather than deciding on the owner's behalf. Implementation, public practice membership, scheduler, learner records and deployment remain separately gated.

**Stop:** Await orchestration approval of this scope before writing the dossier. Consultation is not warranted for this prose-only scope proposal; the later dossier will record its applicable disposition.
