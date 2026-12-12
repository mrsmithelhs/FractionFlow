import { deepFreeze } from '../schema.js';

export const PLAN58_RECORDS = deepFreeze([
  ['three-fourths', '3', '4', 'proper'],
  ['four-fourths', '4', '4', 'one'],
  ['five-fourths', '5', '4', 'mixed'],
  ['six-fourths', '6', '4', 'unreduced'],
  ['three-halves', '3', '2', 'different-unit'],
  ['eight-fourths', '8', '4', 'two'],
].map(([itemId, numerator, denominator, purpose]) => ({
  itemId, itemRevision: '1', purpose, form: { numerator, denominator },
})));

export const PLAN58_RECORDS_V2 = deepFreeze([
  ...PLAN58_RECORDS,
  ...[
    ['one-half', '1', '2', 'proper-half'],
    ['two-thirds', '2', '3', 'proper-third'],
    ['four-thirds', '4', '3', 'mixed-third'],
    ['five-thirds', '5', '3', 'mixed-two-thirds'],
    ['six-thirds', '6', '3', 'two-thirds'],
    ['seven-fourths', '7', '4', 'near-two-fourths'],
  ].map(([itemId, numerator, denominator, purpose]) => ({
    itemId, itemRevision: '1', purpose, form: { numerator, denominator },
  })),
]);
