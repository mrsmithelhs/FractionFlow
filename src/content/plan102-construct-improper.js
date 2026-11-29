import { PLAN104_IMPROPER } from './plan104-banks.js';
const rows = [['a','mixed',1,2,8],['b','mixed',2,1,4],['c','whole',2,0,4],['d','mixed',1,3,4],['e','mixed',2,2,3],['f','whole',1,0,6]];
export const PLAN102_REVISION = '1';
export const PLAN102_DEFINITION = 'construct-improper-v1';
export const PLAN102_SET = 'construct-improper-review-v1';
export const PLAN102_RECORDS = Object.freeze(rows.map(([id,kind,whole,remainder,denominator])=>Object.freeze({itemId:`construct-improper-v1-${id}`, revision:PLAN102_REVISION, definition:PLAN102_DEFINITION, set:PLAN102_SET, source:Object.freeze(kind==='whole'?{kind,whole}:{kind,whole,remainder,denominator}), denominator})));
export function resolvePlan102(identity) {
  if (!identity || Object.keys(identity).sort().join(',') !== 'definition,itemId,revision,set') throw new TypeError('Unknown Plan 102 identity');
  const pool=identity.definition===PLAN102_DEFINITION && identity.set===PLAN102_SET && identity.revision===PLAN102_REVISION ? PLAN102_RECORDS : identity.definition==='construct-improper-v2' && identity.set==='construct-improper-plan104-v2' && identity.revision==='2' ? PLAN104_IMPROPER : [];
  const record=pool.find(r=>r.itemId===identity.itemId); if(!record) throw new TypeError('Unknown Plan 102 item'); return record;
}
export function identityPlan102(record) { return {definition:record.definition,set:record.set,revision:record.revision,itemId:record.itemId}; }
export function validatePlan102Record(record) {
  const original=resolvePlan102(identityPlan102(record));
  const keys = o => Object.keys(o).sort().join(',');
  if(keys(record)!==keys(original) || !record.source || keys(record.source)!==keys(original.source) || Object.keys(original).some(k=>k!=='source' && record[k]!==original[k]) || Object.keys(original.source).some(k=>record.source[k]!==original.source[k])) throw new TypeError('Altered Plan 102 record');
  return original;
}
