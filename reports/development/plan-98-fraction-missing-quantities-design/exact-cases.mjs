import assert from 'node:assert/strict';
const f=(n,d)=>{ n=BigInt(n); d=BigInt(d); if(d<=0n) throw Error('invalid denominator'); return [n,d]; };
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const cases=[
 ['part-unlike','add','left',f(1,4),f(5,6),f(7,12),f(14,24),f(1,2)],
 ['start-unlike','subtract','left',f(1,4),f(1,2),f(3,4),f(6,8),f(1,4)],
 ['part-same','add','left',f(2,8),f(5,8),f(3,8),f(6,16),f(2,8)],
 ['start-same','subtract','left',f(2,6),f(1,6),f(3,6),f(1,2),f(1,6)],
 ['zero','add','left',f(2,6),f(2,6),f(0,1),f(0,6),f(1,6)],
 ['result-control','add','result',f(1,4),f(1,2),f(3,4),f(6,8),f(1,4)],
 ['removed-transfer','subtract','right',f(3,4),f(1,2),f(1,4),f(2,8),f(5,4)],
 ['right-transfer','add','right',f(1,3),f(3,4),f(5,12),f(10,24),f(1,3)],
];
for(const [id,op,role,a,b,answer,equivalent,wrong] of cases){
 const calc=op==='add'?add:sub;
 const valid=x=>role==='left'?eq(calc(x,a),b):role==='right'?eq(calc(a,x),b):eq(calc(a,b),x);
 assert(valid(answer),id); assert(valid(equivalent),id+' equivalent'); assert(!valid(wrong),id+' wrong');
 console.log(id+': forward check, equivalent and wrong response passed');
}
assert(!eq(cases[0][5],cases[1][5])); assert.throws(()=>f(1,0));
console.log('Distinct first/transfer answers and zero-denominator rejection passed.');
