import { PLAN112_TYPES } from './plan112-catalog.js';
import { PLAN113_LIKE_ADDITION_RECORDS, PLAN113_LIKE_ADDITION_SET } from '../content/data/plan113-like-addition.js';
import { PLAN113_LIKE_ADDITION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN35_PLAN113_RECORDS, PLAN35_PLAN113_SET } from '../content/data/plan35-addition-recipe-records.js';
import { PLAN36_PLAN113_RECORDS, PLAN36_PLAN113_SET } from '../content/data/plan36-like-denominator-subtraction-records.js';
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
 if(base.id==='like-denominator-addition') return {...base,setId:PLAN113_LIKE_ADDITION_SET.id,setRevision:PLAN113_LIKE_ADDITION_SET.revision,episodeDefinition:PLAN113_LIKE_ADDITION_EPISODE_DEFINITION,items:PLAN113_LIKE_ADDITION_RECORDS.map(r=>({id:r.itemId,fixtureId:r.fixtureId,authoringRevision:r.authoringRevision,episodeDefinitionId:PLAN113_LIKE_ADDITION_EPISODE_DEFINITION.id,episodeDefinitionRevision:'2'}))};
 if(base.id==='sum-under-one') {
  const prior=new Map(base.items.map(item=>[item.id,item])), candidates=new Map(PLAN35_PLAN113_RECORDS.map(record=>[record.itemId,record]));
  const items=PLAN35_PLAN113_SET.itemIds.map(id=>{if(prior.has(id))return prior.get(id);const r=candidates.get(id);if(!r)throw new TypeError('Missing Plan 35 item');return {id:r.itemId,fixtureId:r.fixtureId,authoringRevision:r.authoringRevision,episodeDefinitionId:r.definitionId,episodeDefinitionRevision:r.definitionRevision,patternId:r.recipeId,patternRevision:r.patternRevision,targetDenominator:r.targetDenominator,taskDataId:r.taskDataId,taskDataRevision:r.taskDataRevision};});
  return {...base,setRevision:'8',items};
 }
 if(base.id==='like-denominator-subtraction') {
  const prior=new Map(base.items.map(item=>[item.id,item])),candidates=new Map(PLAN36_PLAN113_RECORDS.map(record=>[record.itemId,record]));
  const items=PLAN36_PLAN113_SET.itemIds.map(id=>{if(prior.has(id))return prior.get(id);const r=candidates.get(id);if(!r)throw new TypeError('Missing Plan 36 item');return {id:r.itemId,fixtureId:r.fixtureId,authoringRevision:r.authoringRevision,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision,recipe:r.recipe,taskData:r.taskData,taskDataRevision:r.taskData.revision,leftNumerator:r.leftNumerator,rightNumerator:r.rightNumerator,denominator:r.denominator};});
  return {...base,setRevision:'2',items};
 }
 if(base.id==='symbolic-fraction-comparison') return {...base,setId:PLAN45_COMPARISON_PRACTICE_SET_V2.id,setRevision:'2',items:PLAN45_COMPARISON_PRACTICE_SET_V2.itemIds.map(id=>({id,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision}))};
 const records=banks.get(base.id);return records?{...base,setRevision:'2',items:records.map(r=>({id:r.itemId,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision}))}:base;
});
export const PLAN113_TYPES=deepFreeze([...types,{...PLAN113_MISSING_TYPE,label:'Find the missing fraction',family:'missing-fraction'}]);
