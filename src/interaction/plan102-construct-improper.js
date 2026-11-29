import {resolvePlan102,identityPlan102} from '../content/plan102-construct-improper.js';
import {gradePlan102,describePlan102} from '../math/plan102-construct-improper.js';
export function createPlan102(identity){const task=resolvePlan102(identity); return {identity:identityPlan102(task),draft:'',help:false,linear:false,result:null,intents:[]};}
export function applyPlan102(state,intent){
 const task=resolvePlan102(state.identity); if(!intent || typeof intent!=='object') throw new TypeError('Invalid intent');
 const keys=Object.keys(intent).sort().join(','); const next={...state};
 if(intent.type==='edit' && keys==='type,value' && typeof intent.value==='string' && intent.value.length<=128 && state.result?.status!=='correct'){next.draft=intent.value;next.result=null;}
 else if(intent.type==='help' && keys==='type') next.help=!state.help;
 else if(intent.type==='linear' && keys==='type') next.linear=!state.linear;
 else if(intent.type==='check' && keys==='type' && state.result?.status!=='correct') next.result=gradePlan102(task,state.draft);
 else throw new TypeError('Invalid Plan 102 intent');
 next.intents=[...state.intents,{...intent}]; return next;
}
export function recordPlan102(state){if(state?.identity?.revision!=='1') throw new TypeError('Invalid historical Plan 102 state');return {schema:'fractionflow.plan102-replay/v1',identity:{...state.identity},intents:state.intents.map(i=>({...i}))};}
export function replayPlan102(record){if(!record || Object.keys(record).sort().join(',')!=='identity,intents,schema' || record.schema!=='fractionflow.plan102-replay/v1' || record.identity?.revision!=='1' || !Array.isArray(record.intents)) throw new TypeError('Invalid replay');return record.intents.reduce(applyPlan102,createPlan102(record.identity));}

const units={2:'halves',3:'thirds',4:'fourths',5:'fifths',6:'sixths',7:'sevenths',8:'eighths'};
export function projectPlan102(state){const task=resolvePlan102(state.identity);return {source:task.source,denominator:task.denominator,unit:units[task.denominator],...describePlan102(task)};}
