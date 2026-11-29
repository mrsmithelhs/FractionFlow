import {resolveDivision} from '../content/plan108-division-task.js';
import {divisionAnswer,gradeDivision} from '../math/plan108-division.js';
export function createDivision(identity){
 resolveDivision(identity);
 return {plan108division:true,episodeDefinition:{id:'plan108-division',revision:'1'},status:'active',identity:{...identity},draft:{numerator:'',denominator:'',count:''},help:false,view:'picture',result:null,submitted:null,intents:[]};
}
export function applyDivision(state,intent){
 const task=resolveDivision(state.identity),keys=Object.keys(intent||{}).sort().join(','),done=state.status==='resolved';
 const next={...state,draft:{...state.draft}};
 if(intent?.type==='view'&&keys==='type') next.view=state.view==='picture'?'text':'picture';
 else if(intent?.type==='help'&&keys==='type'&&!done) next.help=!state.help;
 else if(intent?.type==='edit'&&keys==='field,type,value'&&!done&&typeof intent.value==='string'&&intent.value.length<=128){
  if(!(task.mode==='share'?['numerator','denominator']:['count']).includes(intent.field)) throw new TypeError('Invalid division field');
  next.draft[intent.field]=intent.value;next.result=null;
 }else if(intent?.type==='check'&&keys==='type'&&!done){
  const result=gradeDivision(task,state.draft);next.result=result.status;
  if(result.status==='correct'){next.status='resolved';next.submitted=result.submitted;next.help=false;}
 }else throw new TypeError('Invalid division intent');
 return {...next,intents:[...state.intents,{...intent}]};
}
export function projectDivision(state){
 const task=resolveDivision(state.identity),answer=divisionAnswer(task);
 const help=task.mode==='share'?`Think about ${task.divisor} equal shares. Would one meter per person use more or less than ${task.total} meters?`:`How many 1/${task.divisor}-meter lengths fit in one meter?`;
 const done=state.status==='resolved';
 const representation=done ? task.mode==='share'
  ? {wholeCount:Math.floor((task.total+task.divisor-1)/task.divisor),partsPerWhole:task.divisor,filledParts:task.total,rows:task.divisor}
  : {wholeCount:1,partsPerWhole:task.divisor,filledParts:task.divisor,rows:task.total} : null;
 const showAlternate=done && task.mode==='share' && (BigInt(state.submitted.numerator)!==BigInt(answer.numerator) || BigInt(state.submitted.denominator)!==BigInt(answer.denominator));
 return {task,help,answer:done?answer:null,submitted:done?state.submitted:null,representation,showAlternate};
}
