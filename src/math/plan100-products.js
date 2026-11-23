import { createFraction, equalFractions } from './fraction.js';
export function plan100Product(a,b,n) { return createFraction(BigInt(a)*BigInt(n),BigInt(b)); }
export function plan100SetCount(a,b,total) { const A=BigInt(a), B=BigInt(b), T=BigInt(total); if(B<=0n || T%B!==0n) throw new RangeError('set must divide into equal whole-object groups'); return A*(T/B); }
export function plan100Equivalent(n,d,target) { return equalFractions(createFraction(n,d),target); }
export function plan100Explanation(kind, a, b, quantity) {
 if(kind==='set') return {perGroup:Number(BigInt(quantity)/BigInt(b)),count:plan100SetCount(a,b,quantity).toString()};
 const v=plan100Product(a,b,quantity), q=v.numerator/v.denominator, rem=v.numerator%v.denominator;
 return {numerator:v.numerator.toString(),denominator:v.denominator.toString(),whole:q.toString(),remainder:rem.toString()};
}
