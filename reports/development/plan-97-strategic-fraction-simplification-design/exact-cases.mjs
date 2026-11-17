import assert from 'node:assert/strict';
import { createFraction, simplifyFraction, convertToDenominator, addAtCommonDenominator, areEquivalent } from '../../../src/math/index.js';
const f = (n,d) => createFraction(BigInt(n),BigInt(d));
const show = x => `${x.numerator}/${x.denominator}`;
const cases = [
  {label:'equal rename count', a:f(6,8), b:f(1,4), unit:8, reducedUnit:4, result:'8/8', reducedResult:'4/4'},
  {label:'preserve avoids work', a:f(1,4), b:f(8,12), reduce:'b', unit:12, reducedUnit:12, result:'11/12', reducedResult:'11/12'},
  {label:'smaller arithmetic costs extra transformation', a:f(6,12), b:f(1,4), unit:12, reducedUnit:4, result:'9/12', reducedResult:'3/4'},
  {label:'same supplied unit', a:f(6,12), b:f(3,12), unit:12, reducedUnit:4, reduceBoth:true, result:'9/12', reducedResult:'3/4'},
  {label:'already reduced control', a:f(1,4), b:f(2,3), unit:12, reducedUnit:12, result:'11/12', reducedResult:'11/12'},
  {label:'unfamiliar', a:f(9,12), b:f(1,8), unit:24, reducedUnit:8, result:'21/24', reducedResult:'7/8'},
];
for (const c of cases) {
  const ra = c.reduce === 'b' ? c.a : simplifyFraction(c.a);
  const rb = c.reduce === 'b' || c.reduceBoth ? simplifyFraction(c.b) : c.b;
  assert(areEquivalent(c.a,ra)); assert(areEquivalent(c.b,rb));
  const direct = addAtCommonDenominator(c.a,c.b,BigInt(c.unit));
  const reduced = addAtCommonDenominator(ra,rb,BigInt(c.reducedUnit));
  assert.equal(show(direct),c.result); assert.equal(show(reduced),c.reducedResult);
  assert(areEquivalent(direct,reduced));
  for (const [x,u] of [[c.a,c.unit],[c.b,c.unit],[ra,c.reducedUnit],[rb,c.reducedUnit]]) assert(areEquivalent(x,convertToDenominator(x,BigInt(u))));
  console.log(`${c.label}: ${show(direct)} = ${show(reduced)}`);
}
assert(!areEquivalent(f(1,4),f(3,8)));
assert(areEquivalent(f(6,8),f(3,4)));
console.log('Exact route and equivalence checks passed.');
