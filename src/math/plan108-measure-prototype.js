export function measurePrototypeProjection(task) {
 const {total,numerator,divisor,revision}=task;
 if (![total,numerator,divisor].every(Number.isSafeInteger)||total<1||total>4||numerator<1||numerator>=divisor||divisor<2||divisor>8||total*divisor>20||(total*divisor)%numerator!==0) throw new TypeError('Invalid prototype operands');
 if(revision==='3' && (total>3||divisor>5||total*divisor>12)) throw new TypeError('Outside narrow tier');
 const cells=total*divisor,count=cells/numerator;
 return {cells,count,partsPerLength:numerator,partsPerMeter:divisor,meterMarks:Array.from({length:total+1},(_,i)=>i*divisor),groupMarks:Array.from({length:count+1},(_,i)=>i*numerator),crossings:Array.from({length:total-1},(_,i)=>(i+1)*divisor).filter(x=>x%numerator!==0)};
}
export function gradeMeasurePrototype(task, value) {
 if (typeof value !== 'string') throw new TypeError('Invalid measuring draft');
 if (!value) return 'incomplete';
 if (!/^\d{1,6}$/.test(value)) return 'malformed';
 return BigInt(value) === BigInt(measurePrototypeProjection(task).count) ? 'correct' : 'unequal';
}
export function sharingPrototypeRepresentation(task) {
 return {wholeCount:Math.ceil(task.total/task.divisor),partsPerWhole:task.divisor,filledParts:task.total,rows:task.divisor};
}
