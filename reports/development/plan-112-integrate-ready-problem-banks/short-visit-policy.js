import {drawPracticeItems} from '../../../src/app/plan87-draw.js';
import {PLAN74_ADDITION_PRACTICE_TYPE,PLAN78_SUBTRACTION_PRACTICE_TYPE,PLAN82_SUBTRACTION_PRACTICE_TYPE} from '../../../src/app/practice-types.js';
import {PLAN74_RECORDS_V2} from '../../../src/content/plan74-mixed-addition-task.js';
import {PLAN78_RECORDS_V2} from '../../../src/content/plan78-mixed-subtraction-task.js';
import {PLAN82_RECORDS_V2} from '../../../src/content/plan82-mixed-subtraction-task.js';
import {deepFreeze} from '../../../src/content/schema.js';
// Explicit observed identity boundary. It is not an application fit class.
const banks=deepFreeze([
 {base:PLAN74_ADDITION_PRACTICE_TYPE,records:PLAN74_RECORDS_V2,ids:['plan74-add-01','plan74-add-04','plan74-add-06','plan74-add-15','plan74-add-30'],categories:{'plan74-add-01':'whole','plan74-add-04':'whole','plan74-add-06':'remainder','plan74-add-15':'remainder','plan74-add-30':'remainder'}},
 {base:PLAN78_SUBTRACTION_PRACTICE_TYPE,records:PLAN78_RECORDS_V2,ids:['plan78-subtract-01','plan78-subtract-15','plan78-subtract-30']},
 {base:PLAN82_SUBTRACTION_PRACTICE_TYPE,records:PLAN82_RECORDS_V2,ids:['plan82-subtract-01','plan82-subtract-15','plan82-subtract-30']},
]);
export function makeReviewVisits(seed){
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw new TypeError('Invalid review seed');
 return deepFreeze(banks.map(({base,records,ids,categories})=>{
  const pool=ids.map(itemId=>({setId:base.setId,revision:'2',itemId}));const plan=drawPracticeItems({items:pool,seed});let selected;
  if(categories){const chosen=['whole','remainder'].map(c=>plan.permutation.find(i=>categories[i.itemId]===c));for(const item of plan.permutation)if(chosen.length<4&&!chosen.includes(item))chosen.push(item);selected=plan.permutation.filter(item=>chosen.includes(item));}else selected=plan.draw;
  const manifest={schemaVersion:'fractionflow.short-visit-review/v1',policy:'plan112-reviewed-mixed@1',fitEvidence:'plan112-exact-11@1',seed,bank:base.id,items:selected.map(x=>({...x}))};
  const type={...base,setRevision:'2',items:selected.map(({itemId})=>{const r=records.find(x=>x.itemId===itemId);if(!r)throw new TypeError('Missing reviewed record');return {id:r.itemId,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision};})};
  return {manifest,type};
 }));
}
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])])):value;
export function restoreReviewVisit(manifest){
 if(!manifest||Object.keys(manifest).sort().join(',')!=='bank,fitEvidence,items,policy,schemaVersion,seed')throw new TypeError('Invalid review manifest');
 const entry=makeReviewVisits(manifest.seed).find(x=>x.manifest.bank===manifest.bank);
 if(!entry||JSON.stringify(canonical(entry.manifest))!==JSON.stringify(canonical(manifest)))throw new TypeError('Unknown or altered review manifest');return entry;
}
