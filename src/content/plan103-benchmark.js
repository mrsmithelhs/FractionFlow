import { auditPlan103 } from '../math/plan103-benchmark.js';
import { PLAN104_BENCHMARK } from './plan104-banks.js';
const cases = [[7,8,2,9,'gap',0],[5,6,1,8,'gap',0],[3,4,1,4,'gap',0],[7,10,1,4,'gap',0],[2,3,2,6,'gap',0],[3,8,2,5,'half',0],[5,8,3,5,'half',0],[1,6,4,5,'gap',1]];
export const PLAN103_RECORDS=Object.freeze(cases.map(([a,b,c,d,cueKind,cueAnchor],i)=>Object.freeze({schemaVersion:1,id:`p103-${i+1}`,operation:'add',benchmark:1,operands:Object.freeze([Object.freeze({numerator:a,denominator:b}),Object.freeze({numerator:c,denominator:d})]),cueKind,cueAnchor})));
auditPlan103(PLAN103_RECORDS);
export function resolvePlan103(identity) { if (!identity || Object.keys(identity).sort().join(',') !== 'id,schemaVersion' || identity.schemaVersion !== 1) throw new TypeError('Unknown Plan 103 identity'); const record=[...PLAN103_RECORDS,...PLAN104_BENCHMARK].find(r=>r.id===identity.id); if(!record) throw new TypeError('Unknown Plan 103 case'); return record; }
