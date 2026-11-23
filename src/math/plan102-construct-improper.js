import {createFraction,equalFractions} from './fraction.js';
import {createMixedNumber,mixedToImproper} from './mixed-number.js';
import {validatePlan102Record} from '../content/plan102-construct-improper.js';
export function gradePlan102(record, draft) {
  const task=validatePlan102Record(record);
  if(typeof draft!=='string') throw new TypeError('Draft must be text');
  if(draft.trim()==='') return {status:'incomplete'};
  if(!/^[0-9]{1,3}$/.test(draft)) return {status:'malformed'};
  const s=task.source;
  const target=s.kind==='whole'?createFraction(s.whole,1):mixedToImproper(createMixedNumber(s.whole,createFraction(s.remainder,s.denominator)));
  return {status:equalFractions(createFraction(BigInt(draft),task.denominator),target)?'correct':'unequal',submitted:draft};
}

export function describePlan102(record){const task=validatePlan102Record(record);const s=task.source;const total=s.kind==='whole'?BigInt(s.whole)*BigInt(task.denominator):mixedToImproper(createMixedNumber(s.whole,createFraction(s.remainder,s.denominator))).numerator;return {total:Number(total),groups:[...Array(s.whole).fill(task.denominator),...(s.remainder?[s.remainder]:[])]};}
