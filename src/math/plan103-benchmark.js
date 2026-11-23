const keys = (o, expected) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).sort().join(',') === expected.split(',').sort().join(',');
const gcd = (a,b) => b ? gcd(b,a%b) : a;
export function validatePlan103(record) {
  if (!keys(record,'schemaVersion,id,operation,benchmark,operands,cueKind,cueAnchor') || record.schemaVersion !== 1 || typeof record.id !== 'string' || !/^p103-[a-z0-9-]+$/.test(record.id) || record.operation !== 'add' || record.benchmark !== 1 || !Array.isArray(record.operands) || record.operands.length !== 2 || !['gap','half'].includes(record.cueKind) || ![0,1].includes(record.cueAnchor)) throw new TypeError('Invalid Plan 103 record');
  for (const f of record.operands) if (!keys(f,'numerator,denominator') || !Number.isSafeInteger(f.numerator) || !Number.isSafeInteger(f.denominator) || f.numerator < 1 || f.denominator > 100 || f.numerator >= f.denominator) throw new TypeError('Invalid proper fraction');
  if (record.cueKind === 'half') { const [a,b]=record.operands; if ((2*a.numerator-a.denominator)*(2*b.numerator-b.denominator) <= 0) throw new TypeError('Half cue requires both fractions strictly on the same side of one half'); }
  return record;
}
export function relationPlan103(record) { validatePlan103(record); const [a,b]=record.operands; const delta=a.numerator*b.denominator+b.numerator*a.denominator-a.denominator*b.denominator; return delta < 0 ? 'less' : delta > 0 ? 'greater' : 'equal'; }
export function auditPlan103(records) {
  const ids=new Set(), pairs=new Set();
  for (const record of records) { validatePlan103(record); const pair=record.operands.map(f=>{const g=gcd(f.numerator,f.denominator);return `${f.numerator/g}/${f.denominator/g}`;}).sort().join('+'); if(ids.has(record.id)||pairs.has(pair)) throw new TypeError('Duplicate Plan 103 case'); ids.add(record.id); pairs.add(pair); }
  return true;
}
export function rationalePlan103(record) {
  validatePlan103(record); const [a,b]=record.operands; const relation=relationPlan103(record); const words={less:'less than',equal:'equal to',greater:'greater than'};
  if(record.cueKind==='half') return `Both fractions are ${words[relation]} 1/2, so their sum is ${words[relation]} 1.`;
  const anchor=record.operands[record.cueAnchor], other=record.operands[1-record.cueAnchor]; const g=gcd(anchor.denominator-anchor.numerator,anchor.denominator); const gap=`${(anchor.denominator-anchor.numerator)/g}/${anchor.denominator/g}`;
  return `${anchor.numerator}/${anchor.denominator} is ${gap} short of 1. ${other.numerator}/${other.denominator} is ${words[relation]} ${gap}, so the sum is ${words[relation]} 1.`;
}
