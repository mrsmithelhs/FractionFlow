import assert from 'node:assert/strict';
// Independent integer cross-products; no floating point or product implementation.
const cases = [
  ['A',7,8,2,9,'above'], ['B',5,6,1,8,'below'],
  ['C',3,4,1,4,'equal'], ['D',4,5,1,6,'below'],
  ['E',9,10,2,15,'above'], ['F',2,3,2,6,'equal'],
  ['G',7,10,1,4,'below'], ['H',5,6,2,9,'above'],
  ['I',5,8,1,2,'above'], ['J',3,5,1,3,'below'],
  ['K',2,9,7,8,'above'], ['L',3,4,2,8,'equal'],
  ['M',3,8,2,5,'below'], ['N',5,8,3,5,'above']
];
const ids = new Set();
for (const [id,a,b,c,d,expected] of cases) {
  assert(!ids.has(id)); ids.add(id);
  assert(b > 0 && d > 0 && a > 0 && a < b && c > 0 && c < d);
  const numerator = a*d+c*b, denominator = b*d;
  const actual = numerator < denominator ? 'below' : numerator > denominator ? 'above' : 'equal';
  assert.equal(actual, expected, id);
  for (const option of ['below','equal','above']) assert.equal(option === actual, option === expected);
  console.log(`${id}: ${a}/${b} + ${c}/${d} = ${numerator}/${denominator}; ${actual} 1`);
}
assert.deepEqual([...new Set(cases.map(x=>x[5]))].sort(), ['above','below','equal']);
