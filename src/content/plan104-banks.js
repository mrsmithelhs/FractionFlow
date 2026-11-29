// Deterministic, bounded candidate memberships for the Plan 104 review registry.
// The v1 review records in the family modules remain separate historical inputs.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const key = (a, b) => `${a / gcd(a, b)}/${b / gcd(a, b)}`;
const freeze = rows => Object.freeze(rows.map(row => Object.freeze(row)));

function select(rows, getKey, count = 30) {
  const seen = new Set();
  return rows.filter(row => { const k = getKey(row); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, count);
}

// Interleave denominator and multiplier to avoid treating successive numeric
// increments as a balanced bank. The audit checks actual category coverage.
const products = [];
for (let n = 1; n <= 15; n++) for (let b = 2; b <= 8; b++) for (let a = 1; a < b; a++) products.push([a,b,n]);
const sets = [];
for (let size = 1; size <= 15; size++) for (let b = 2; b <= 8; b++) for (let a = 1; a < b; a++) if (b * size <= 30) sets.push([a,b,b*size]);
const mix = (a,b,c,d=0) => (a*739+b*313+c*193+d*101)%1009;
products.sort((x,y)=>mix(...x)-mix(...y));
const productsSelected = select(products, ([a,b,n]) => `${key(a,b)}:${n}`, 1000);
const productGroups = [[],[],[]];
for (const row of productsSelected) { const [a,b,n] = row, raw = a*n; productGroups[raw < b ? 0 : raw % b === 0 ? 1 : 2].push(row); }
const productRows = [[1,4,3],[3,8,2],[3,5,8],[3,5,15], ...Array.from({length:10}, (_, i) => productGroups.map(group => group[i])).flat()];
const uniqueProducts=select(productRows,([a,b,n])=>`${key(a,b)}:${n}`,30);
const setRows = [];
for (const size of [1,2,3,4,5,6,10,15]) {
  const candidates=sets.filter(row=>row[2]/row[1]===size);
  for (let i=0;i<Math.min(4,candidates.length);i++) setRows.push(candidates[Math.floor(i*candidates.length/Math.min(4,candidates.length))]);
}
for (const candidate of sets) if (setRows.length<30 && !setRows.includes(candidate)) setRows.push(candidate);
const setWitnesses=[[3,5,15],[3,5,5],[2,3,18],[1,2,30]];
const curatedSets=select([...setWitnesses,...setRows,...sets],([a,b,total])=>`${key(a,b)}:${total}`,30);

export const PLAN104_PRODUCTS = freeze(uniqueProducts.map(([a,b,quantity],i)=>({itemId:`p104-product-${i+1}`,itemRevision:'2',a,b,quantity,context:'length'})));
export const PLAN104_SETS = freeze(curatedSets.map(([a,b,quantity],i)=>({itemId:`p104-set-${i+1}`,itemRevision:'2',a,b,quantity,context:'counters'})));

// Distinct values, including tenths, internal zero and trailing-zero spellings.
const hundredths = [10,20,30,40,50,60,70,80,90,1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,21,22,23];
export const PLAN104_DECIMALS = freeze(hundredths.flatMap((value,i) => {
  const decimal = value%10===0 && i%2===0 ? `0.${value/10}` : `0.${String(value).padStart(2,'0')}`;
  return [
    {itemId:`p104-decimal-${i+1}-fd`,revision:'2',direction:'fraction-to-decimal',source:Object.freeze(value % 10 === 0 && i % 2 === 0 ? {numerator:value/10,denominator:10} : {numerator:value,denominator:100}),response:'decimal-value'},
    {itemId:`p104-decimal-${i+1}-df`,revision:'2',direction:'decimal-to-fraction',source:Object.freeze({decimal}),response:'fraction-value'},
  ];
}));

const improper = [];
for (let denominator=2; denominator<=8; denominator++) for (let whole=1; whole<=2; whole++) for (let remainder=1; remainder<denominator; remainder++) improper.push({whole,remainder,denominator});
const improperRows = select([{whole:1,remainder:2,denominator:8},...improper], r => `${r.whole}+${key(r.remainder,r.denominator)}`, 28);
export const PLAN104_IMPROPER = freeze([
  ...improperRows.map((r,i)=>({itemId:`p104-improper-${i+1}`,revision:'2',definition:'construct-improper-v2',set:'construct-improper-plan104-v2',source:Object.freeze({kind:'mixed',whole:r.whole,remainder:r.remainder,denominator:r.denominator}),denominator:r.denominator})),
  ...[1,2].map((whole,i)=>({itemId:`p104-improper-whole-${whole}`,revision:'2',definition:'construct-improper-v2',set:'construct-improper-plan104-v2',source:Object.freeze({kind:'whole',whole}),denominator:i ? 4 : 6})),
]);

const benchmark = [];
for(let b=2;b<=10;b++) for(let a=1;a<b;a++) for(let d=2;d<=10;d++) for(let c=1;c<d;c++) {
  const relation=Math.sign(a*d+c*b-b*d), pair=[key(a,b),key(c,d)].sort().join('+');
  benchmark.push({a,b,c,d,relation,pair});
}
benchmark.sort((x,y)=>mix(x.a,x.b,x.c,x.d)-mix(y.a,y.b,y.c,y.d));
const benchmarkWitnesses=[[7,8,2,9],[3,4,1,4],[3,8,2,5]].map(([a,b,c,d])=>({a,b,c,d,relation:Math.sign(a*d+c*b-b*d),pair:[key(a,b),key(c,d)].sort().join('+')}));
const benchmarkGroups = [-1,0,1].map(relation=>select([...benchmarkWitnesses,...benchmark].filter(r=>r.relation===relation),r=>r.pair,15));
const benchmarkRows=Array.from({length:10},(_,i)=>benchmarkGroups.map(group=>group[i])).flat();
// Replace two cases with valid same-side-of-half examples while retaining
// unique normalized operand pairs and below/above balance.
benchmarkRows[3]={a:1,b:3,c:1,d:4}; benchmarkRows[5]={a:2,b:3,c:3,d:4};
benchmarkRows.sort((x,y)=>mix(x.a,x.b,x.c,x.d)-mix(y.a,y.b,y.c,y.d));
const orderedGroups=new Map([-1,0,1].map(relation=>[relation,benchmarkRows.filter(r=>Math.sign(r.a*r.d+r.c*r.b-r.b*r.d)===relation)]));
const relationOrder=[-1,1,-1,0,1,1,0,-1,0,1,-1,-1,0,1,0,-1,1,0,0,-1,1,-1,0,1,-1,0,1,0,-1,1];
const orderedBenchmark=relationOrder.map(relation=>orderedGroups.get(relation).shift());
export const PLAN104_BENCHMARK = freeze(orderedBenchmark.map((r,i)=>({schemaVersion:1,id:`p103-p104-${i+1}`,operation:'add',benchmark:1,operands:Object.freeze([Object.freeze({numerator:r.a,denominator:r.b}),Object.freeze({numerator:r.c,denominator:r.d})]),cueKind:(r.a===1&&r.b===3&&r.c===1&&r.d===4)||(r.a===2&&r.b===3&&r.c===3&&r.d===4)?'half':'gap',cueAnchor:i%2})));
