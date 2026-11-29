import { createFraction, equalFractions } from './fraction.js';
import { validatePlan106Record } from '../content/plan106-line-notation-task.js';

export function gradePlan106(record,draft) {
  const task=validatePlan106Record(record);
  if (typeof draft!=='string') throw new TypeError('Draft must be text');
  if (draft.trim()==='') return {status:'incomplete'};
  if (!/^[0-9]{1,3}$/.test(draft)) return {status:'malformed'};
  const answer=createFraction(BigInt(draft),task.denominator);
  const target=createFraction(task.pointIndex,task.denominator);
  return {status:equalFractions(answer,target)?'correct':'unequal'};
}
export function describePlan106(record) {
  const task=validatePlan106Record(record);
  const target=createFraction(task.pointIndex,task.denominator);
  return {numerator:Number(target.numerator),denominator:Number(target.denominator),
    whole:Number(target.numerator/target.denominator), remainder:Number(target.numerator%target.denominator)};
}
