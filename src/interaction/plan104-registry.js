import {PLAN104_PRODUCTS,PLAN104_SETS,PLAN104_DECIMALS,PLAN104_IMPROPER,PLAN104_BENCHMARK} from '../content/plan104-banks.js';
import {resolvePlan100} from '../content/plan100-products.js';
import {identityPlan102} from '../content/plan102-construct-improper.js';
import {createPlan100Episode,updatePlan100Episode} from './plan100-products.js';
import {createPlan101,applyPlan101} from './plan101-decimal-episode.js';
import {createPlan102,applyPlan102} from './plan102-construct-improper.js';
import {createPlan103,applyPlan103} from './plan103-benchmark-episode.js';
import {PLAN104_DEFINITIONS} from './plan104-definitions.js';
import {getEpisodeDefinition} from './episode-definition.js';

// Curated review progression separates the one-counter-per-group cases while
// retaining the first four review samples. Bank identities remain unchanged.
const setReviewOrder = [1,2,3,4,5,9,6,13,7,17,8,21,30,10,11,12,14,15,16,18,19,20,22,23,24,25,26,27,28,29];
const orderedSets = setReviewOrder.map(position => PLAN104_SETS[position - 1]);

const rows = [
  ['product','Multiply a fraction by a whole number',PLAN104_PRODUCTS],
  ['set','Find a fraction of a set',orderedSets],
  ['decimal-forward','Write a fraction as a decimal',PLAN104_DECIMALS.filter(r=>r.direction==='fraction-to-decimal')],
  ['decimal-reverse','Write a decimal as a fraction',PLAN104_DECIMALS.filter(r=>r.direction==='decimal-to-fraction')],
  ['improper','Write an improper fraction',PLAN104_IMPROPER],
  ['benchmark','Compare a sum with one',PLAN104_BENCHMARK],
];
export const PLAN104_TYPES = Object.freeze(rows.map(([family,label,records])=>{const definition=PLAN104_DEFINITIONS.find(d=>d.family===family);return Object.freeze({id:definition.id,label,setId:`${definition.id}-set`,setRevision:'2',family,items:Object.freeze(records.map(record=>Object.freeze({id:record.itemId??record.id,episodeDefinitionId:definition.id,episodeDefinitionRevision:definition.revision})))});}));

export function resolvePlan104(identity) {
  if (!identity || Object.keys(identity).sort().join(',')!=='definitionId,definitionRevision,itemId,itemRevision,setId,setRevision,typeId') throw new TypeError('Invalid Plan 104 identity');
  const type=PLAN104_TYPES.find(t=>t.id===identity.typeId);
  if (!type || identity.definitionId!==type.id || identity.definitionRevision!=='2' || identity.setId!==type.setId || identity.setRevision!=='2' || identity.itemRevision!=='2' || !type.items.some(item=>item.id===identity.itemId)) throw new TypeError('Unknown Plan 104 membership');
  const definition=getEpisodeDefinition(identity.definitionId,identity.definitionRevision); if(definition.adapter!=='plan104' || definition.family!==type.family) throw new TypeError('Invalid Plan 104 definition');
  return type;
}
export function plan104Identity(type,item) { const identity={typeId:type.id,definitionId:item.episodeDefinitionId,definitionRevision:item.episodeDefinitionRevision,setId:type.setId,setRevision:type.setRevision,itemId:item.id,itemRevision:'2'}; resolvePlan104(identity); return identity; }
export function createPlan104(identity) {
  const type=resolvePlan104(identity), id=identity.itemId; let episode;
  if (type.family==='product'||type.family==='set') episode=createPlan100Episode(type.family,resolvePlan100(type.family,id),type.family==='product'?'structured':'grouping');
  else if (type.family.startsWith('decimal-')) episode=createPlan101({itemId:id,revision:'2'});
  else if (type.family==='improper') {const record=PLAN104_IMPROPER.find(r=>r.itemId===id); episode=createPlan102(identityPlan102(record));}
  else episode=createPlan103({id,schemaVersion:1});
  return {plan104:true,identity:{...identity},episodeDefinition:getEpisodeDefinition(identity.definitionId,identity.definitionRevision),status:'active',episode};
}
export function applyPlan104(state,intent) {
  const type=resolvePlan104(state.identity); let episode;
  const done=completePlan104(state), action=intent?.type;
  // v27 records only controls actually offered by the adopted mounted task.
  // Legacy reducers remain unchanged for their historical envelopes.
  if(type.family==='product'||type.family==='set') {
    if(done ? action!=='view' : !['edit','view','help','check',...(type.family==='set'?['group']:[])].includes(action)) throw new TypeError('Intent is not available in Plan 104');
    if(action==='edit' && !(type.family==='set'?['count']:['whole','numerator','denominator']).includes(intent.name)) throw new TypeError('Field is not available in Plan 104');
    if(action==='view' && intent.view===(state.episode.view)) throw new TypeError('View action must toggle');
  } else if(type.family==='improper') {
    if(done ? action!=='linear' : !['edit','help','check'].includes(action)) throw new TypeError('Intent is not available in Plan 104');
  } else if(done || !(type.family==='benchmark'?['select','help','check']:['edit','help','check']).includes(action)) throw new TypeError('Intent is not available in Plan 104');
  if(type.family==='product'||type.family==='set') episode=updatePlan100Episode(state.episode,intent);
  else if(type.family.startsWith('decimal-')) episode=applyPlan101(state.episode,intent);
  else if(type.family==='improper') episode=applyPlan102(state.episode,intent);
  else episode=applyPlan103(state.episode,intent);
  return {...state,episode,status:completePlan104({episode})?'resolved':'active'};
}
export function completePlan104(state) { const e=state.episode; return e.status==='accepted'||e.result==='correct'||e.result?.status==='correct'; }
