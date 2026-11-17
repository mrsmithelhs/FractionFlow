import assert from 'node:assert/strict';
import { createFraction, equalFractions, improperToMixed, createMixedNumber, mixedToImproper } from '../../../src/math/index.js';

function derive({ numerator:a, denominator:b, factor:n }) {
  if (![a,b,n].every(Number.isSafeInteger) || b<2 || b>8 || a<1 || a>=b || n<1 || n>15) throw new RangeError('outside proposed recipe');
  const raw = createFraction(BigInt(n)*BigInt(a), BigInt(b));
  const mixed = improperToMixed(raw);
  return {raw, mixed};
}
const cases = [
  [{numerator:1,denominator:4,factor:3},3n,4n,0n,3n],
  [{numerator:3,denominator:8,factor:2},6n,8n,0n,6n],
  [{numerator:1,denominator:2,factor:2},2n,2n,1n,0n],
  [{numerator:3,denominator:5,factor:8},24n,5n,4n,4n],
  [{numerator:3,denominator:5,factor:15},45n,5n,9n,0n],
  [{numerator:2,denominator:5,factor:7},14n,5n,2n,4n],
];
for (const [record,num,den,whole,rem] of cases) {
  const {raw,mixed}=derive(record);
  assert.deepEqual([raw.numerator,raw.denominator,mixed.whole,mixed.fraction.numerator],[num,den,whole,rem]);
  assert.deepEqual(derive(record),derive(record));
  assert(equalFractions(raw,mixedToImproper(mixed)));
  console.log(`${record.factor} × ${record.numerator}/${record.denominator} = ${num}/${den}; whole=${whole}, remaining ${rem}/${den}`);
}
assert(equalFractions(derive(cases[1][0]).raw,createFraction(3,4)));
assert(equalFractions(derive(cases[1][0]).raw,createFraction(12,16)));
assert(equalFractions(derive(cases[3][0]).raw,mixedToImproper(createMixedNumber(4,createFraction(4,5)))));
assert(equalFractions(derive(cases[4][0]).raw,createFraction(18,2)));
assert(!equalFractions(derive(cases[3][0]).raw,createFraction(8,5)));
for (const bad of [{numerator:0,denominator:5,factor:2},{numerator:5,denominator:5,factor:2},{numerator:1,denominator:1,factor:2},{numerator:1,denominator:9,factor:2},{numerator:1,denominator:5,factor:0},{numerator:1,denominator:5,factor:16},{numerator:1.5,denominator:5,factor:2}]) assert.throws(()=>derive(bad),RangeError);
assert.throws(()=>createFraction(1,0),RangeError);
console.log('Equivalent values, wrong value, rejected bounds and repeat derivations checked.');
const boundary = derive({numerator:3,denominator:8,factor:4}).raw;
for (const value of [createFraction(12,8),createFraction(3,2),mixedToImproper(createMixedNumber(1,createFraction(4,8))),mixedToImproper(createMixedNumber(1,createFraction(1,2)))]) assert(equalFractions(boundary,value));
assert(equalFractions(derive({numerator:2,denominator:3,factor:6}).raw,createFraction(4,1)));
console.log('Review follow-up equivalent forms and whole fraction checked; notation parser remains unimplemented.');
