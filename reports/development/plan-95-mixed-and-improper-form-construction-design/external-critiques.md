# Sanitized external critiques

Frozen input: critic-bundle.md plus the skeptical reviewer brief in reports/orchestration/plans-93-99-external-ui-review.md. Both received identical prompt text. Synthetic design only; no mounted or learner evidence.

## Claude Sonnet 5.5

# Plan 95 review: 3 findings, ranked

I walked both sketches as a first-time learner. The text is the only evidence, so everything about layout, focus and screen-reader output is an inference that needs a mounted check.

## 1. Sketch A, steps 1-2: with one whole and a visible denominator, the decision reduces to adding two numbers on screen

**Evidence:** Every candidate (`1 2/8`, `1 1/4`, `1 3/4`, and the `1 1/6` probe) has exactly one whole and a fixed denominator. A learner can get `10` by computing 8 + 2 without understanding that a whole is 8 eighths.

The help line "One whole is 8 eighths" supplies the 8 and puts the number in plain view. The remaining decision is just "add the other number."

Plan 84's distractors, such as 12/8 or 3/8, at least force a choice between rules. Sketch A removes them, and nothing replaces them.

**Change:** Keep A, since producing a count is a real step up from recognizing one. Make two edits:
- Rephrase the help as a question: **How many eighths make one whole?** The learner still supplies the 8.
- Do not count correct production as evidence of understanding. For the study, add a non-runtime probe where the add-rule fails, such as `2 1/4 → □/4`. The existing `1 1/6 → □/6` probe is the same pattern as A and only measures procedure transfer.

**What distinguishes real symbolic responsibility from a practiced procedure:** A learner who succeeds on A and then on `2 1/4 → □/4`, or who can explain "why 8 + 2" in the "How do the wholes and sixths name the same amount?" probe. A learner who passes only the 1-whole items has the add-rule.

**Preserves:** The learner decides how many eighths are in a whole and how many more there are.

## 2. Sketch B as a separate variation largely duplicates Plan 58

**Evidence:** Plan 58 already asks for the whole-bar count and the remaining-piece count, and it already separates "wrong amount" from "equal but ungrouped." B asks for the same two numbers in a notation template. The grouping decision is identical, and the new demand is only typing `1` and `3` into slots.

Plan 58's success state already shows the mixed numeral, so the notation mapping is not withheld there.

B's step 4 feedback, **Group the fourths into wholes**, also names the move. Combined with the help "One whole is 4 fourths," the learner only has to subtract 4.

**Change:** Don't build B as its own variation. If notation entry needs testing, use it as a late, optional step inside Plan 58. If B ships anyway, shorten step 4 to **Same amount. Can you make any wholes?** That keeps the ungrouped/unequal distinction without telling the learner what to do.

**Preserves:** The learner decides whether to regroup, and equal-but-ungrouped (`0 7/4`) stays distinguishable from wrong.

## 3. Mixed-numeral and fraction layout needs a mounted accessibility check before copy is locked

**Evidence:** `1 2/8 = [ ] / 8` mixes a mixed numeral, an input and a stacked fixed denominator. Risks:
- **Misreading `1 2/8`:** A screen reader may read it as "one two eighths" or "twelve eighths," which invites the concatenation error `12`. The accessible text needs to say "1 and 2 eighths" without hinting at the answer.
- **Wrapping at enlarged size:** The input can detach from its fixed denominator. In B, two inputs and a stacked 4 can lose the whole/numerator association.
- **Focus on failure:** Moving focus to the feedback is fine, but the learner needs a clear return to the field. The input names "numerator" and "denominator" must not repeat the target number.

**Change:** Add mounted checks at narrow width and 200% text, with a screen-reader pass on the `1 2/8` reading. Also check that focus returns to the input after editing.

**Preserves:** Access to the question without leaking the answer.

## Cases I checked that did not need a finding

- **Reverse pairs:** Non-consecutive ordering is sufficient.
- **`1 4/4` and `8/4 = 2`:** Correctly kept as validation controls.
- **Repeated IDs:** Eleven forms mapping to seven amounts is the right warning. Don't pad the batch with cosmetic variants.
- **Success copy:** "That's right." matches Plan 84 and Plan 58.

## Gemini Hydrogen

### Plan 95 — Design Review (3 Ranked Findings)

#### 1. Sketch B duplicates Plan 58’s mathematical decision without adding genuine symbolic responsibility
- **Exact step:** Sketch B, Steps 1–5 (`7/4 = [wholes] [numerator] / 4`, feedback `"The amount is the same. Group the fourths into wholes."`).
- **Observed evidence:** Plan 58 already presents an improper fraction, asks for counts of whole bars and remaining pieces, distinguishes wrong amount from equal-but-ungrouped, and reveals the mixed notation on success. Sketch B pre-supplies the mixed-number structure and fixes `4` below `[numerator]`, reducing the learner’s entry to the exact same two counts (`1` and `3`) with the exact same equal-but-ungrouped check (`0` and `7`). The learner never chooses the denominator or constructs mixed-number syntax unassisted.
- **Shortest actionable change:** Either omit Sketch B as a separate variation (retaining Plan 58), **or** require the learner to supply the denominator as well (`7/4 = [wholes] [numerator] / [denominator]`) so they must preserve the unit rather than filling pre-labeled slots.
- **Decision / information preserved:** Preserves the grouping decision (whole count and remaining parts) while ensuring any added variation requires a distinct symbolic decision (unit preservation) rather than repeating Plan 58.

#### 2. Single-whole-only candidate pairs and transfer probes (`wholes = 1`) allow a mechanical shortcut
- **Exact step:** Candidate comparison (`1 3/4 ↔ 7/4`, `1 1/4 ↔ 5/4`, `1 2/8 ↔ 10/8`) and proposed transfer probes (`1 1/6 → □/6`, `11/6 → □ □/6`), affecting Sketch A Step 1 and Sketch B Step 1.
- **Observed evidence:** Every candidate pair and both transfer probes have `wholes = 1`. In Sketch A, a learner can pass by adding `denominator + numerator` without reasoning about wholes; in Sketch B, a learner can always enter `1` for `[wholes]` and `numerator − denominator` for `[numerator]` without deciding how many wholes fit. Additionally, with only three pairs shared across both directions, non-consecutive reverse pairs can still be recalled across a short session.
- **Shortest actionable change:** Add multi-whole items (e.g., `2 1/4 ↔ 9/4`, `11/4 ↔ 2 3/4`) to the core batch and transfer probes so `[wholes]` varies beyond `1`.
- **Decision / information preserved:** Preserves the learner’s decision of *how many* wholes are in the amount while keeping the supplied-denominator unit and short prompt copy intact.

#### 3. Sketch B’s two-input stacked form omits denominator/equation context in accessible naming and risks layout breakage
- **Exact step:** Sketch B, Step 1 (`7/4 = [wholes] [numerator] / 4`, "fixed `4` appears below the numerator input; both inputs have distinct accessible names").
- **Observed evidence:** Sketch A Step 1 explicitly specifies that its input’s accessible name identifies both numerator and denominator, whereas Sketch B Step 1 only specifies "distinct accessible names" without stating that `[numerator]` announces the fixed `4` or that `[wholes]` and `[numerator]` reference `7/4 =`. Visually, placing `[wholes]` inline beside a stacked `[numerator] / 4` control risks awkward line wrapping or misalignment on narrow viewports or enlarged text.
- **Shortest actionable change:** Specify accessible names that bind each field to its role and unit (e.g., `"whole number part of 7/4"` and `"numerator over 4"`), and wrap `[wholes] [numerator] / 4` in an atomic non-wrapping group.
- **Decision / information preserved:** Preserves necessary unit (`4`) and target (`7/4`) information for screen-reader and zoomed/narrow-viewport learners without leaking the answer.

---

### Mounted Checks Required (Cannot Be Verified from Unimplemented Sketch)
- **Narrow / enlarged layout:** Verify at narrow mobile widths and 200%/400% zoom that `1 2/8 = [numerator] / 8` and `7/4 = [wholes] [numerator] / 4` keep the stacked fraction bar aligned and do not wrap `[wholes]` away from `[numerator] / 4` or clip input borders.
- **Accessible naming & focus:** Verify with a screen reader that Sketch B’s inputs announce the fixed denominator `4` and equation context, and that focus movement to feedback (Sketch A Step 3, Sketch B Steps 3–4) and clearing on edit behave as specified.
- **Answer leakage:** Inspect rendered DOM attributes, `aria-label`s, optional help text, and any post-success number line (Sketch A Step 4) to confirm no target values or completed equalities are exposed before `Check` succeeds.


## Review execution and limits

Both fresh text-only calls used identical frozen bundle and skeptical brief, with no source or learner data supplied. Claude requested `claude-sonnet-5-5`, medium effort, disabled tools and no session persistence; its stream reported the requested model, zero available tools and successful completion in 38.4 seconds, with no tool calls. Gemini requested `gemini-4-hydrogen-medium`, medium effort, plan mode, 70-second inner timeout and a deny policy; its stream reported the requested model and success in 42.0 seconds. It attempted one `run_command` directory listing in the fresh temporary working directory; the policy denied it. No successful tool calls or file reads were observed. Its init listed tools despite the deny policy; the attempted command's denied result is the direct evidence of enforcement for that attempt, not proof of every possible tool restriction. Neither provider's effective internal effort is independently observable. The critiques are design opinions based on supplied text; they do not establish learner outcomes or mounted behavior. Raw streams were removed after extracting the sanitized response; temporary empty working directories were cleaned up. See [disposition](task-design.md#external-critique-disposition-2026-11-17).
