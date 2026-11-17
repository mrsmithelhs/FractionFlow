# Plan 93 design review bundle — frozen proposed sketch

Please review this self-contained, authored example independently. This is a sketch, not a screenshot or implemented behavior. Give at most three ranked findings with exact step, observed evidence, shortest useful edit, and the mathematical decision or necessary information preserved. Zero findings is fine. Examine wordiness, repeated directions, answer leakage, unit/whole honesty, controls and help. Do not assume a provider verdict establishes learner evidence or owner acceptance.

## Shared task and mathematical responsibility

Eight lengths each measure `3/5` meter. The whole is one meter. Each length has three pieces of size one fifth of a meter; there are eight groups. The product is 24 fifths of a meter, equivalent to 4 4/5 meters. Count (24 pieces) and size (one fifth of a meter per piece) are different. Before success, a compact sketch shows one length as three fifths, labeled “8 equal lengths”; it is explicitly one example group, not a picture of the total. Equivalent linear text: “One length is three fifths of a meter. There are eight equal lengths.” No total or completed result model is present before a correct Check.

## Candidate A — direct product (recommendation)

- Prompt: “Each length is 3/5 meter. What is the total length of 8 equal lengths?” Equation `8 × 3/5`.
- Response: choose Whole / Fraction / Mixed number; labeled inputs for that form and fixed unit “meters”; Help and Check. The three form choices appear for every case, so their presence does not signal the answer. A fraction's denominator is editable. Accept equivalent values, including `24/5` and `4 4/5`; no simplification requirement. The learner chooses a strategy and determines the product.
- Wrong example `8/5`, Check: “Check your answer and try again.” Preserve editable answer; editing clears feedback. Empty: “Enter an answer first.” Invalid notation: “Check the numbers in your answer.”
- Optional Help: “How many fifths are in one length? There are 8 equal lengths.” It does not give the total. Help remains optional.
- Correct Check: “That's right.” Show `8 × 3/5 = 24/5 = 4 4/5 meters`; “Each length has 3 fifths. Eight lengths have 24 fifths. Five fifths make a meter.” A grouped summary and equivalent linear text show this relation. Next uses the existing progression action, with no further required answer.

## Candidate B — count then product

Same prompt, equation, one-group sketch, factors, and help. First ask “How many fifths are in all 8 lengths?” A number field is followed by the fixed label “fifths,” then Help and Check. Wrong count: “Check your answer and try again.” Preserve the entry. On correct `24`, say “That's right. 24 fifths.” This count already establishes the product's value. A mandatory next prompt “Name 24 fifths in meters” and the same form selector would assess notation/form rather than another independent multiplication decision, and visibly disclose `24/5`; alternatively show `24/5 = 4 4/5 meters` as explanatory feedback and progress. Which sequence earns its steps and preserves the intended mathematical decision?

A fixed denominator in a direct-product field would suggest the fifths strategy and exclude other correct forms. A prefilled mixed-number frame could signal a result above one. The proposed universal form selector avoids those signals but adds controls; assess whether the added choice earns its space. The unit-count field deliberately fixes “fifths” because that is what the question asks.

## Accepted FractionFlow comparison

In the accepted Plan 58 construction task, the learner names whole and source-piece counts; the app supplies mixed notation after acceptance. Plan 84 asks the learner to choose an equivalent fraction for a displayed mixed number, then reveals both forms at one point after a correct Check. These are precedents for a brief meaningful decision and withheld verification, not multiplication acceptance or proof of the proposed sketch.

All sketches require later keyboard, non-drag touch, linear-view and narrow/reflow checks; their accessibility is not established here. External findings remain design observations, separate from mounted tests, actual learner evidence and owner decisions.
