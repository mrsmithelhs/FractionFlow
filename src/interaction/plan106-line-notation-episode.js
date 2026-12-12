import { deepFreeze } from '../content/schema.js';
import { resolvePlan106,identityPlan106 } from '../content/plan106-line-notation-task.js';
import { gradePlan106,describePlan106 } from '../math/plan106-line-notation.js';

const units={2:'halves',3:'thirds',4:'fourths',5:'fifths',8:'eighths',10:'tenths'};
const ordinals=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'];
const keys=value=>value && typeof value==='object' && !Array.isArray(value) ? Object.keys(value).sort().join(',') : '';
export function createPlan106(identity) {
  const task=resolvePlan106(identity);
  return deepFreeze({identity:identityPlan106(task),draft:'',help:false,linear:false,result:null,intents:[]});
}
export function applyPlan106(state,intent) {
  const task=resolvePlan106(state.identity);
  const done=state.result?.status==='correct';
  let next;
  if (intent?.type==='edit' && keys(intent)==='type,value' && typeof intent.value==='string' && intent.value.length<=128 && !done)
    next={...state,draft:intent.value,result:null};
  else if (intent?.type==='help' && keys(intent)==='type' && !done) next={...state,help:!state.help};
  else if (intent?.type==='view' && keys(intent)==='type') next={...state,linear:!state.linear};
  else if (intent?.type==='check' && keys(intent)==='type' && !done) next={...state,result:gradePlan106(task,state.draft)};
  else throw new TypeError('Invalid Plan 106 intent');
  return deepFreeze({...next,intents:[...state.intents,{...intent}]});
}
export function projectPlan106(state) {
  const task=resolvePlan106(state.identity), derived=describePlan106(task);
  const position=derived.remainder===0 ? `The point is at the whole-number mark ${derived.whole}.`
    : `The point is on the ${ordinals[derived.remainder]} small tick after ${derived.whole}.`;
  const unit=units[task.denominator];
  const explanation=derived.remainder===0 ? `${derived.whole} wholes are ${derived.numerator} ${unit}.`
    : `${derived.whole===1?'One whole is':`${derived.whole} wholes are`} ${derived.whole*task.denominator} ${unit}; ${derived.remainder} more ${unit} make ${derived.numerator} ${unit}.`;
  return {endpoint:task.endpoint,denominator:task.denominator,pointIndex:task.pointIndex,unit,position,
    ...(state.result?.status==='correct'?{answer:{numerator:derived.numerator,denominator:derived.denominator},explanation}:{})};
}
