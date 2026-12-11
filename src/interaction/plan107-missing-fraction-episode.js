import {resolvePlan107} from '../content/plan107-missing-fraction-task.js';
import {gradePlan107} from '../math/plan107-missing-fraction.js';
export function createPlan107(identity){const task=resolvePlan107(identity);return {plan107:true,episodeDefinition:{id:'plan107-missing-fraction',revision:'1'},identity:{...identity},task,status:'active',draft:{numerator:'',denominator:''},help:false,result:null,submitted:null,intents:[]};}
export function applyPlan107(state,intent){const task=resolvePlan107(state.identity),keys=Object.keys(intent||{}).sort().join(',');let next={...state,draft:{...state.draft}};
 if(intent?.type==='edit'&&keys==='field,type,value'&&state.status==='active'&&['numerator','denominator'].includes(intent.field)&&typeof intent.value==='string'&&intent.value.length<=128){next.draft[intent.field]=intent.value;next.result=null;}
 else if(intent?.type==='help'&&keys==='type'&&state.status==='active')next.help=!state.help;
 else if(intent?.type==='check'&&keys==='type'&&state.status==='active'){const result=gradePlan107(task,state.draft);next.result=result.status;if(result.status==='correct'){next.status='resolved';next.submitted=result.submitted;}}
 else throw new TypeError('Invalid Plan 107 intent');return {...next,intents:[...state.intents,{...intent}]};}
