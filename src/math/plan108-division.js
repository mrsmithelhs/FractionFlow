import {createFraction,compareFractions,gcd} from './fraction.js';
const digits=/^\d{1,6}$/;
export function divisionAnswer(task){
 if(!task || !Number.isInteger(task.total) || task.total<1 || !Number.isInteger(task.divisor) || task.divisor<1 || !['share','measure'].includes(task.mode)) throw new TypeError('Invalid division task');
 if(task.mode==='measure') return {count:task.total*task.divisor};
 const numerator=BigInt(task.total),denominator=BigInt(task.divisor),factor=gcd(numerator,denominator);
 return {numerator:String(numerator/factor),denominator:String(denominator/factor)};
}
export function gradeDivision(task,draft){
 const fields=task.mode==='share'?['numerator','denominator']:['count'];
 if(fields.some(f=>typeof draft[f]!=='string')) throw new TypeError('Invalid division draft');
 if(fields.some(f=>draft[f]==='')) return {status:'incomplete'};
 if(fields.some(f=>!digits.test(draft[f]))) return {status:'malformed'};
 const answer=divisionAnswer(task);
 if(task.mode==='measure') return {status:BigInt(draft.count)===BigInt(answer.count)?'correct':'unequal',submitted:draft.count};
 if(BigInt(draft.numerator)===0n || BigInt(draft.denominator)===0n) return {status:'malformed'};
 const candidate=createFraction(BigInt(draft.numerator),BigInt(draft.denominator));
 const target=createFraction(BigInt(answer.numerator),BigInt(answer.denominator));
 return {status:compareFractions(candidate,target)===0?'correct':'unequal',submitted:{numerator:draft.numerator,denominator:draft.denominator}};
}
