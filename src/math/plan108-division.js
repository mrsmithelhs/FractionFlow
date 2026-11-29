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

export function projectMeasureR2(task) {
  const {total, numerator, divisor} = task || {};
  if (![total, numerator, divisor].every(Number.isSafeInteger) || total < 1 || total > 3 || divisor < 2 || divisor > 5 || numerator < 1 || numerator >= divisor) throw new TypeError('Invalid measuring operands');
  const cells = total * divisor;
  if (cells > 12 || cells % numerator !== 0) throw new TypeError('Measuring task requires a bounded whole count');
  const count = cells / numerator;
  const meterMarks = Array.from({length: total + 1}, (_, index) => index * divisor);
  const groupMarks = Array.from({length: count + 1}, (_, index) => index * numerator);
  const crossings = meterMarks.slice(1, -1).filter(mark => mark % numerator !== 0);
  return {cells, count, partsPerLength: numerator, partsPerMeter: divisor, meterMarks, groupMarks, crossings};
}
export function gradeMeasureR2(task, draft) {
  if (typeof draft.count !== 'string') throw new TypeError('Invalid measuring draft');
  if (!draft.count) return {status: 'incomplete'};
  if (!digits.test(draft.count)) return {status: 'malformed'};
  return {status: BigInt(draft.count) === BigInt(projectMeasureR2(task).count) ? 'correct' : 'unequal', submitted: draft.count};
}
