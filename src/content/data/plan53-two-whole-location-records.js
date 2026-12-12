import { deepFreeze } from "../schema.js";
const PLAN53_RECORDS = deepFreeze([
  ["zero-fourths", "0", "4", "zero"],
  ["three-fourths", "3", "4", "proper"],
  ["four-fourths", "4", "4", "one"],
  ["five-fourths", "5", "4", "beyond-one"],
  ["six-fourths", "6", "4", "non-reduced"],
  ["three-halves", "3", "2", "equivalent-unit"],
  ["eight-fourths", "8", "4", "two"],
  ["ten-eighths", "10", "8", "conditional-density"]
].map(([itemId, numerator, denominator, purpose]) => ({ itemId, itemRevision: "1", purpose, form: { numerator, denominator } })));
const PLAN53_RECORDS_V2 = deepFreeze([
  ["zero-fourths", "0", "4", "zero"],
  ["one-half", "1", "2", "proper-half"],
  ["two-thirds", "2", "3", "proper-third"],
  ["three-fourths", "3", "4", "proper"],
  ["five-sixths", "5", "6", "proper-sixth"],
  ["four-fourths", "4", "4", "one"],
  ["five-fourths", "5", "4", "beyond-one"],
  ["seven-sixths", "7", "6", "beyond-one-sixth"],
  ["four-thirds", "4", "3", "beyond-one-third"],
  ["six-fourths", "6", "4", "non-reduced"],
  ["three-halves", "3", "2", "equivalent-unit"],
  ["five-thirds", "5", "3", "beyond-one-thirds"],
  ["eleven-sixths", "11", "6", "near-two-sixth"],
  ["eight-fourths", "8", "4", "two"],
].map(([itemId, numerator, denominator, purpose]) => ({ itemId, itemRevision: "1", purpose, form: { numerator, denominator } })));
export {
  PLAN53_RECORDS,
  PLAN53_RECORDS_V2
};
