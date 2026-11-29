import { PLAN112_TYPES } from './plan112-catalog.js';
import { PLAN45_COMPARISON_PRACTICE_SET_V2 } from '../content/data/plan45-symbolic-fraction-comparison-records.js';
import { PLAN50_REVISION_2_RECORDS } from '../content/data/plan50-number-line-collection-records.js';
import { PLAN51_REVISION_2_RECORDS } from '../content/data/plan51-distance-records.js';
import { PLAN59_REVISION_2_RECORDS } from '../content/data/plan59-directed-endpoint-records.js';
import { PLAN72_REVISION_2_RECORDS } from '../content/plan72-mixed-addition-task.js';
import { PLAN113_MISSING_TYPE } from '../interaction/plan113-missing-bank.js';
import { deepFreeze } from '../content/schema.js';

// DEV review only; ordinary chooser and managed admission remain unchanged.
const banks = new Map([
  ['number-line-collection',PLAN50_REVISION_2_RECORDS],
  ['fraction-distance',PLAN51_REVISION_2_RECORDS],
  ['directed-number-line-endpoint',PLAN59_REVISION_2_RECORDS],
  ['mixed-number-addition-without-regrouping',PLAN72_REVISION_2_RECORDS],
]);
const types=PLAN112_TYPES.map(base=>{
 if(base.id==='symbolic-fraction-comparison') return {...base,setId:PLAN45_COMPARISON_PRACTICE_SET_V2.id,setRevision:'2',items:PLAN45_COMPARISON_PRACTICE_SET_V2.itemIds.map(id=>({id,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision}))};
 const records=banks.get(base.id);return records?{...base,setRevision:'2',items:records.map(r=>({id:r.itemId,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision}))}:base;
});
export const PLAN113_TYPES=deepFreeze([...types,{...PLAN113_MISSING_TYPE,label:'Find the missing fraction',family:'missing-fraction'}]);
