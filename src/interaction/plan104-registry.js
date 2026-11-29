import {PLAN104_PRODUCTS,PLAN104_SETS,PLAN104_DECIMALS,PLAN104_IMPROPER,PLAN104_BENCHMARK} from '../content/plan104-banks.js';
import {resolvePlan100} from '../content/plan100-products.js';
import {identityPlan102} from '../content/plan102-construct-improper.js';
import {createPlan100Episode,updatePlan100Episode} from './plan100-products.js';
import {createPlan101,applyPlan101} from './plan101-decimal-episode.js';
import {createPlan102,applyPlan102} from './plan102-construct-improper.js';
import {createPlan103,applyPlan103} from './plan103-benchmark-episode.js';

const rows = [
  ['product','Multiply a fraction by a whole number',PLAN104_PRODUCTS],
  ['set','Find a fraction of a set',PLAN104_SETS],
  ['decimal-forward','Write a fraction as a decimal',PLAN104_DECIMALS.filter(r=>r.direction==='fraction-to-decimal')],
  ['decimal-reverse','Write a decimal as a fraction',PLAN104_DECIMALS.filter(r=>r.direction==='decimal-to-fraction')],
  ['improper','Write an improper fraction',PLAN104_IMPROPER],
  ['benchmark','Compare a sum with one',PLAN104_BENCHMARK],
];
export const PLAN104_TYPES = Object.freeze(rows.map(([family,label,records])=>Object.freeze({id:`plan104-${family}`,label,setId:`plan104-${family}-set`,setRevision:'2',family,items:Object.freeze(records.map(record=>Object.freeze({id:record.itemId??record.id,episodeDefinitionId:`plan104-${family}`,episodeDefinitionRevision:'2'})))})));

export function resolvePlan104(identity) {
  if (!identity || Object.keys(identity).sort().join(',')!=='definitionId,definitionRevision,itemId,itemRevision,setId,setRevision,typeId') throw new TypeError('Invalid Plan 104 identity');
  const type=PLAN104_TYPES.find(t=>t.id===identity.typeId);
  if (!type || identity.definitionId!==type.id || identity.definitionRevision!=='2' || identity.setId!==type.setId || identity.setRevision!=='2' || identity.itemRevision!=='2' || !type.items.some(item=>item.id===identity.itemId)) throw new TypeError('Unknown Plan 104 membership');
  return type;
}
export function plan104Identity(type,item) { const identity={typeId:type.id,definitionId:item.episodeDefinitionId,definitionRevision:item.episodeDefinitionRevision,setId:type.setId,setRevision:type.setRevision,itemId:item.id,itemRevision:'2'}; resolvePlan104(identity); return identity; }
export function createPlan104(identity) {
  const type=resolvePlan104(identity), id=identity.itemId; let episode;
  if (type.family==='product'||type.family==='set') episode=createPlan100Episode(type.family,resolvePlan100(type.family,id),type.family==='product'?'structured':'grouping');
  else if (type.family.startsWith('decimal-')) episode=createPlan101({itemId:id,revision:'2'});
  else if (type.family==='improper') {const record=PLAN104_IMPROPER.find(r=>r.itemId===id); episode=createPlan102(identityPlan102(record));}
  else episode=createPlan103({id,schemaVersion:1});
  return {plan104:true,identity:{...identity},episodeDefinition:{id:type.id,revision:'2'},status:'active',episode};
}
export function applyPlan104(state,intent) {
  const type=resolvePlan104(state.identity); let episode;
  if(type.family==='product'||type.family==='set') episode=updatePlan100Episode(state.episode,intent);
  else if(type.family.startsWith('decimal-')) episode=applyPlan101(state.episode,intent);
  else if(type.family==='improper') episode=applyPlan102(state.episode,intent);
  else episode=applyPlan103(state.episode,intent);
  return {...state,episode,status:completePlan104({episode})?'resolved':'active'};
}
export function completePlan104(state) { const e=state.episode; return e.status==='accepted'||e.result==='correct'||e.result?.status==='correct'; }
