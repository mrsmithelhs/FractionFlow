# Task design — proposed, not mounted

## Recommendation and comparison

Start with a symbolic missing-part equation, then transfer to a missing-start subtraction. The learner must identify which relationship makes the blank fit and find its value; counting up and inverse operations are both valid. A constructed fraction is the primary decision. Do not add equation choice in the first slice: alongside a displayed equation it repeats information; in a context-only task it may reveal the relationship. A later controlled comparison could ask whether context-only equation choice reveals an independently useful modeling decision, without treating a correct choice as proof of independent modeling.

Matched alternative for the first example:

- Symbolic: `□ + 1/4 = 5/6` / “What fraction makes this true?”
- Context: “A tank held some water; after 1/4 of the tank was added, it held 5/6 of the tank.” / “How much of the tank did it hold before?”

Both describe the same unknown and a whole tank. The sentence situates the quantities but adds reading and temporal inference; it also supplies a directional cue in “added.” It is not established that the added reading earns its space or improves transfer. Prefer the symbolic first slice pending critique; test the context as a matched alternative, not an assumed improvement. For missing start, compare `□ − 1/4 = 1/2` with “A tank held some water; after 1/4 of the tank was removed, it held 1/2 of the tank.” / “How much of the tank did it hold before?” Both amounts refer to tank capacity. Here the answer is 3/4 rather than the first example's 7/12. Context wording remains a proposal; “added” and “removed” may make operation selection easier, and no task should be solvable from a keyword alone.

No picture in the first slice. A correctly scaled line with both endpoints or a bar with visible unknown length can make the numeric answer countable without the intended relationship decision. A future optional schematic must leave that length and endpoint unmarked, label the whole consistently, and receive an equivalent linear description without answer-revealing hidden text. Do not assume a visual is honest merely because its label is hidden.

## Proposed learner journey — symbolic first case

1. Show `□ + 1/4 = 5/6`, “What fraction makes this true?”, numerator and denominator fields, `Check`, and `Help` (initially closed). No answer, completed picture, or calculated result appears in visible or accessible content. Fields are initially empty. The learner enters `1` and `2`.
2. On `Check`, retain `1/2` and show “Check the equation with your fraction. Try again.” Keep focus understandable and associate feedback with the response. An empty or incomplete fraction gets “Enter a numerator and denominator.” No correctness claim is made before Check.
3. On `Help`, show “Try writing 1/4 and 5/6 with the same denominator.” This offers a possible foothold without giving the denominator or answer; counting up or inverse reasoning remains available. Keep the draft and feedback. The learner may close help or revise without a drag gesture.
4. The learner changes the fields to `7` and `12`, then selects `Check`. Accept exact equivalents such as `14/24` within the eventual input bounds. Show “That's right.” and the completed equation using the submitted form; offer `Next problem`. Show the checked equation only after acceptance.
5. Next presents `□ − 1/4 = 1/2` with fresh empty fields. The role changes from missing part of a sum to the starting amount before subtraction; correct answer `3/4`. Do not infer transfer merely from one correct response or the sequence position. Include mixed-order later tests to probe cueing.

Use normal tab order and labeled fields with keyboard activation, visible focus, non-drag touch targets and the same editable fraction response in the linear path. Help and draft persist through retry and view changes; Next resets them. Mounted checks must examine actual focus/announcements, 360×740 and 200% root text, overflow and usable targets. These are design requirements, not completed device or assistive-technology checks.

## Boundaries and evidence

The current Plan 51 source has four common-unit, unequal proper-position records, comparison followed by unsigned distance, and accepts an equivalent fraction for distance. Plan 59 has six registered same-unit start/operation records with endpoint placement; all accepted endpoints are strictly between zero and one. Plan 40 asks for the result of subtraction after renaming, rather than a missing start. These are adjacent decisions, not proof the proposed task is redundant or educationally effective. The research link in Plan 98 motivates separating relationships from computation but does not establish an effect for this proposed short task; no new literature claim is made here.

A future implementation needs a distinct record and episode identity, validated exact math upstream of presentation, replay/version compatibility, draft/help and stale-response checks, and an independently reviewed source packet. Later chooser, scheduler and history coverage each require separate evidence and authorization. No learner outcome, mounted rendering, implementation, or owner adoption is claimed.

## Review-informed input and transfer details

For these two fraction fields, propose accepting `0` in the numerator with an empty denominator as zero; preserve the raw draft and display a standalone 0 in the accepted equation. Also accept `0/n` for positive denominators within documented input bounds. A zero denominator, including `0/0`, is invalid: “The denominator can’t be 0.” A nonzero numerator without a denominator remains incomplete. Malformed input gets “Enter whole numbers in the fraction fields.” Out-of-range input gets “Use smaller numbers.” before equivalence judgment, never incorrect-math feedback. The eventual implementation packet must choose and justify concrete bounds and test them; no bound is implied here. A whole-number-only zero entry, focus and accessible explanation require mounted review.

Include `3/4 − □ = 1/2` (missing amount `1/4`) in a varied later comparison: simply reversing the displayed operation would give `5/4` rather than the answer. This is a diagnostic example, not proof of conceptual understanding. A matched context (“A tank held 3/4 of its capacity; some water was removed, leaving 1/2 of its capacity. How much of the tank's capacity was removed?”) may test relationship modeling when the equation is not shown. Its value over the reading load remains an empirical question; avoid assuming an opposite-keyword rule is reasoning. Bind fields explicitly to the missing fraction visually and in their accessible names; inspect the mounted placement.
