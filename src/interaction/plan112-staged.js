import {PLAN109_RECORDS} from '../content/plan109-decimal-task.js';
import {deepFreeze} from '../content/schema.js';
import {createStaged,applyStaged} from './plan109-staged.js';
import {getEpisodeDefinition} from './episode-definition.js';

const rows=[['decimal-forward','Write a fraction as a decimal','fraction-to-decimal'],['decimal-reverse','Write a decimal as a fraction','decimal-to-fraction']];
export const PLAN112_STAGED_TYPES=deepFreeze(rows.map(([family,label,direction])=>{
 const id=`plan104-${family}`;
 return {id,label,family,setId:`${id}-set`,setRevision:'3',adapter:'plan112-staged',items:PLAN109_RECORDS.filter(r=>r.direction===direction).map(r=>({id:r.itemId,revision:'2',episodeDefinitionId:id,episodeDefinitionRevision:'3'}))};
}));
export function resolvePlan112Staged(identity){
 if(!identity||Object.keys(identity).sort().join(',')!=='definitionId,definitionRevision,itemId,itemRevision,setId,setRevision,typeId')throw new TypeError('Invalid Plan 112 staged identity');
 const type=PLAN112_STAGED_TYPES.find(t=>t.id===identity.typeId);
 if(!type||identity.definitionId!==type.id||identity.definitionRevision!=='3'||identity.setId!==type.setId||identity.setRevision!=='3'||identity.itemRevision!=='2'||!type.items.some(i=>i.id===identity.itemId))throw new TypeError('Unknown Plan 112 staged membership');
 const definition=getEpisodeDefinition(identity.definitionId,identity.definitionRevision);
 if(definition.adapter!=='plan112-staged'||definition.family!==type.family)throw new TypeError('Invalid Plan 112 definition');
 return type;
}
export function plan112StagedIdentity(type,item){
 const identity={typeId:type.id,definitionId:type.id,definitionRevision:'3',setId:type.setId,setRevision:'3',itemId:item.id,itemRevision:'2'};resolvePlan112Staged(identity);return identity;
}
export function createPlan112Staged(identity){
 resolvePlan112Staged(identity);return {...createStaged({itemId:identity.itemId,revision:'2'}),episodeDefinition:getEpisodeDefinition(identity.definitionId,identity.definitionRevision),plan112Staged:true,identity:{...identity}};
}
export function applyPlan112Staged(state,intent){
 resolvePlan112Staged(state.identity);const identity=state.identity;const next=applyStaged({...state,identity:{itemId:identity.itemId,revision:'2'}},intent);return {...next,identity};
}
