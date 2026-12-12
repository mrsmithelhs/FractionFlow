import { deepFreeze } from './schema.js';

const rows = [['a',2,4,5],['b',2,4,7],['c',2,4,8],['d',3,4,9],['e',2,2,3],['f',2,8,10]];
export const PLAN106_RECORDS = deepFreeze(rows.map(([letter,endpoint,denominator,pointIndex]) => ({
  id:`line-v1-${letter}`, revision:'1', endpoint, denominator, pointIndex,
})));
const rowsV2 = [
  [2,2,3],[2,3,4],[2,3,5],[2,4,5],[2,4,7],[2,4,8],[2,5,7],[2,5,9],
  [2,8,10],[2,8,13],[2,10,13],[2,10,17],[3,2,5],[3,3,8],[3,4,9],[3,5,12],
];
export const PLAN106_RECORDS_V2 = deepFreeze(rowsV2.map(([endpoint,denominator,pointIndex], idx) => ({
  id:`line-v2-${String(idx+1).padStart(2,'0')}`, revision:'2', endpoint, denominator, pointIndex,
})));
export const PLAN106_PRACTICE_TYPE = deepFreeze({
  id: 'plan106-line-notation',
  label: 'Name a point on a number line',
  setId: 'plan106-line-notation',
  setRevision: '2',
  episodeDefinition: { id: 'plan106-line-notation', revision: '2' },
  items: PLAN106_RECORDS_V2.map((record) => ({
    id: record.id,
    revision: record.revision,
    episodeDefinitionId: 'plan106-line-notation',
    episodeDefinitionRevision: record.revision,
  })),
});
const keys = value => value && typeof value === 'object' && !Array.isArray(value) ? Object.keys(value).sort().join(',') : '';
export function identityPlan106(record) { return {id:record.id,revision:record.revision}; }
export function resolvePlan106(identity) {
  if (keys(identity)!=='id,revision') throw new TypeError('Invalid Plan 106 identity');
  const record = [...PLAN106_RECORDS, ...PLAN106_RECORDS_V2].find(row => row.id===identity.id && row.revision===identity.revision);
  if (!record) throw new TypeError('Unknown Plan 106 identity');
  return record;
}
export function validatePlan106Record(record) {
  if (keys(record)!=='denominator,endpoint,id,pointIndex,revision') throw new TypeError('Invalid Plan 106 record');
  const original=resolvePlan106(identityPlan106(record));
  const allowedDenominators = record.revision === '1'
    ? [2,4,8]
    : record.endpoint === 3
      ? [2,3,4,5]
      : [2,3,4,5,8,10];
  if (!Object.keys(original).every(key=>record[key]===original[key]) || !Number.isInteger(record.pointIndex)
    || ![2,3].includes(record.endpoint) || !allowedDenominators.includes(record.denominator)
    || record.pointIndex<=record.denominator || record.pointIndex>record.endpoint*record.denominator) throw new TypeError('Altered Plan 106 record');
  return original;
}
