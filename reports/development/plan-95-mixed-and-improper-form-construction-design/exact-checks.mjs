import assert from 'node:assert/strict';
import { createFraction, equalFractions, simplifyFraction } from '../../../src/math/fraction.js';
import { createMixedNumber, mixedToImproper, improperToMixed } from '../../../src/math/mixed-number.js';

const f = (n, d) => createFraction(BigInt(n), BigInt(d));
const mixed = (w, n, d) => createMixedNumber(BigInt(w), f(n, d));
for (const [n, d, w, r] of [[7,4,1,3], [5,4,1,1], [10,8,1,2], [8,4,2,0], [3,4,0,3]]) {
  const actual = improperToMixed(f(n, d));
  assert.deepEqual([actual.whole, actual.fraction.numerator, actual.fraction.denominator], [BigInt(w), BigInt(r), BigInt(d)]);
  const roundtrip = mixedToImproper(actual);
  assert.deepEqual([roundtrip.numerator, roundtrip.denominator], [BigInt(n), BigInt(d)]);
}
assert(equalFractions(mixedToImproper(mixed(1,4,4)), f(8,4)));
assert(!equalFractions(mixedToImproper(mixed(1,2,4)), f(7,4)));
function classify(rawWhole, rawRemainder, numerator, denominator) {
  if (rawWhole === '' || rawRemainder === '') return 'missing';
  if (![rawWhole, rawRemainder].every(s => typeof s === 'string' && s.length <= 32 && /^[0-9]+$/.test(s))) return 'malformed';
  const w = BigInt(rawWhole), r = BigInt(rawRemainder), d = BigInt(denominator);
  if (!equalFractions(mixedToImproper(mixed(w,r,d)), f(numerator,d))) return 'unequal';
  return r >= d ? 'equal-ungrouped' : 'grouped';
}
assert.equal(classify('', '0', 8, 4), 'missing');
assert.equal(classify('1', '-1', 7, 4), 'malformed');
assert.equal(classify('1', '2', 7, 4), 'unequal');
assert.equal(classify('1', '4', 8, 4), 'equal-ungrouped');
assert.equal(classify('2', '0', 8, 4), 'grouped');
assert.equal(classify('0', '3', 3, 4), 'grouped');
assert.equal(classify('1', '2', 10, 8), 'grouped');
function countAmounts(denominators) {
  const values = new Set();
  let forms = 0;
  for (const denominator of denominators) {
    for (let remainder = 1; remainder < denominator; remainder++) {
      forms++;
      const value = simplifyFraction(f(denominator + remainder, denominator));
      values.add(`${value.numerator}/${value.denominator}`);
    }
  }
  return { forms, amounts: values.size };
}
assert.deepEqual(countAmounts([2, 4, 8]), { forms: 11, amounts: 7 });
assert.deepEqual(countAmounts([2, 3, 4, 5, 6, 7, 8, 9, 10]), { forms: 45, amounts: 31 });
console.log('PASS: five exact round trips; denominator preservation; form classification controls; 11 authored forms / 7 exact amounts.');
console.log('Proposed widening through tenths: 45 forms / 31 exact amounts before fit and task review.');
