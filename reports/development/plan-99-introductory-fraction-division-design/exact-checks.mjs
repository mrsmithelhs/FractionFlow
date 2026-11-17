import assert from 'node:assert/strict';
const gcd = (a,b) => b === 0n ? a : gcd(b,a%b);
function divide(a,b,c,d) {
  assert(a > 0n && b > 0n && c > 0n && d > 0n, 'positive operands and denominators required');
  const n=a*d, den=b*c, g=gcd(n,den); return [n/g,den/g];
}
function matches(n,d,expected) { return n > 0n && d > 0n && n*expected[1] === d*expected[0]; }
const sharing=[[3,4,3,4],[1,2,1,2],[2,5,2,5],[3,2,3,2],[4,3,4,3],[2,4,1,2]];
const measure=[[3,4,12],[1,2,2],[2,3,6],[2,4,8],[3,2,6],[1,5,5]];
for (const [whole,people,n,d] of sharing) assert.deepEqual(divide(BigInt(whole),1n,BigInt(people),1n),[BigInt(n),BigInt(d)]);
for (const [whole,den,count] of measure) assert.deepEqual(divide(BigInt(whole),1n,1n,BigInt(den)),[BigInt(count),1n]);
assert.deepEqual(divide(1n,2n,3n,1n),[1n,6n]);
assert.deepEqual(divide(4n,1n,5n,1n),[4n,5n]);
assert.deepEqual(divide(4n,1n,1n,5n),[20n,1n]);
assert.throws(() => divide(3n,1n,0n,1n));
assert.throws(() => divide(3n,1n,-1n,1n));
assert(matches(6n,4n,[3n,2n]));
assert(!matches(4n,3n,[3n,4n]));
assert(!matches(3n,0n,[3n,4n]));
let shares=0, groups=0;
for(let w=1;w<=4;w++) for(let p=2;p<=5;p++) { divide(BigInt(w),1n,BigInt(p),1n); shares++; }
for(let w=1;w<=3;w++) for(let d=2;d<=5;d++) { assert(divide(BigInt(w),1n,1n,BigInt(d))[0]<=15n); groups++; }
assert.equal(shares,16); assert.equal(groups,12);
console.log('12 batch records, contrast cases, invalid divisors, equivalent/reversed responses, and 16+12 eligibility pairs verified.');
// Candidate pairs deduplicate by ordered whole and divisor; values/counts deduplicate separately.
const ratioKey=(w,d)=>{const x=gcd(BigInt(w),BigInt(d));return `${BigInt(w)/x}/${BigInt(d)/x}`;};
const wideShares=[],wideGroups=[];
for(let w=1;w<=6;w++) for(let d=2;d<=8;d++) {
  wideShares.push([w,d]); if(w*d<=24) wideGroups.push([w,d]);
}
assert.equal(new Set(wideShares.map(([w,d])=>`${w}/${d}`)).size,42);
assert.equal(new Set(wideShares.map(([w,d])=>ratioKey(w,d))).size,29);
assert.equal(new Set(wideGroups.map(([w,d])=>`${w}/${d}`)).size,32);
assert.equal(new Set(wideGroups.map(([w,d])=>w*d)).size,17);
assert.equal(new Set(sharing.map(([w,d])=>ratioKey(w,d))).size,5);
assert.equal(new Set(measure.map(([w,d])=>w*d)).size,5);
assert(!sharing.some(([w,d])=>w===1&&d===3));
assert(!measure.some(([w,d])=>w===1&&d===3));
console.log('Widening: 42 share pairs / 29 distinct share values; 32 measuring pairs / 17 distinct counts. Initial: 5 values or counts each; fresh 1/3 pair absent.');
