import { resolvePlan103 } from '../content/plan103-benchmark.js';
import { relationPlan103, rationalePlan103 } from '../math/plan103-benchmark.js';
export function createPlan103(identity) { const task=resolvePlan103(identity); return {identity:{id:task.id,schemaVersion:task.schemaVersion},choice:null,help:false,linear:false,result:null,intents:[]}; }
export function applyPlan103(state,intent) {
 const task=resolvePlan103(state.identity); if(!intent || typeof intent!=='object') throw new TypeError('Invalid intent'); const keys=Object.keys(intent).sort().join(','); let next={...state};
 if(intent.type==='select' && keys==='type,value' && ['less','equal','greater'].includes(intent.value) && state.result!=='correct') {next.choice=intent.value;next.result=null;}
 else if(intent.type==='check' && keys==='type' && state.result!=='correct') next.result=!state.choice?'empty':state.choice===relationPlan103(task)?'correct':'wrong';
 else if(intent.type==='help' && keys==='type') next.help=!state.help;
 else if(intent.type==='linear' && keys==='type') next.linear=!state.linear;
 else throw new TypeError('Invalid Plan 103 intent');
 next.intents=[...state.intents,{...intent}]; return next;
}
export function recordPlan103(state) {if(!/^p103-[1-8]$/.test(state?.identity?.id ?? '')) throw new TypeError('Invalid historical Plan 103 state');return {schema:'fractionflow.plan103-replay/v1',identity:{...state.identity},intents:state.intents.map(i=>({...i}))};}
export function replayPlan103(record) {if(!record || Object.keys(record).sort().join(',')!=='identity,intents,schema' || record.schema!=='fractionflow.plan103-replay/v1' || !/^p103-[1-8]$/.test(record.identity?.id ?? '') || !Array.isArray(record.intents)) throw new TypeError('Invalid Plan 103 replay'); return record.intents.reduce(applyPlan103,createPlan103(record.identity));}

export function projectPlan103(state) {
 const task=resolvePlan103(state.identity); const a=task.operands[task.cueAnchor], b=task.operands[1-task.cueAnchor];
 return {operands:task.operands, choice:state.choice, help:state.help, result:state.result, cue:state.help ? (task.cueKind==='half'?'Compare each fraction with one half.':`How far is ${a.numerator}/${a.denominator} from 1? Compare that gap with ${b.numerator}/${b.denominator}.`) : null, rationale:state.result==='correct'?rationalePlan103(task):null};
}
