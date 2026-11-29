import { deepFreeze } from './schema.js';

const rows = [['a',2,4,5],['b',2,4,7],['c',2,4,8],['d',3,4,9],['e',2,2,3],['f',2,8,10]];
export const PLAN106_RECORDS = deepFreeze(rows.map(([letter,endpoint,denominator,pointIndex]) => ({
  id:`line-v1-${letter}`, revision:'1', endpoint, denominator, pointIndex,
})));
const keys = value => value && typeof value === 'object' && !Array.isArray(value) ? Object.keys(value).sort().join(',') : '';
export function identityPlan106(record) { return {id:record.id,revision:record.revision}; }
export function resolvePlan106(identity) {
  if (keys(identity)!=='id,revision') throw new TypeError('Invalid Plan 106 identity');
  const record = PLAN106_RECORDS.find(row => row.id===identity.id && row.revision===identity.revision);
  if (!record) throw new TypeError('Unknown Plan 106 identity');
  return record;
}
export function validatePlan106Record(record) {
  if (keys(record)!=='denominator,endpoint,id,pointIndex,revision') throw new TypeError('Invalid Plan 106 record');
  const original=resolvePlan106(identityPlan106(record));
  if (!Object.keys(original).every(key=>record[key]===original[key]) || !Number.isInteger(record.pointIndex)
    || ![2,3].includes(record.endpoint) || ![2,4,8].includes(record.denominator)
    || record.pointIndex<=record.denominator || record.pointIndex>record.endpoint*record.denominator) throw new TypeError('Altered Plan 106 record');
  return original;
}
