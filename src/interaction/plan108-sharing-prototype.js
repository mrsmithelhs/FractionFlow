import {sharingPrototypeRepresentation} from '../math/plan108-measure-prototype.js';
import {resolveSharingPrototype} from '../content/plan108-measure-prototype.js';
import {divisionAnswer,gradeDivision} from '../math/plan108-division.js';
export function createSharingPrototype(identity){resolveSharingPrototype(identity);return {plan108sharingPrototype:true,episodeDefinition:{id:'plan108-sharing-prototype',revision:'3'},status:'active',identity:{...identity},draft:{numerator:'',denominator:''},help:false,view:'picture',result:null,submitted:null,intents:[]};}
export function applySharingPrototype(state,intent){const task=resolveSharingPrototype(state.identity),keys=Object.keys(intent||{}).sort().join(','),done=state.status==='resolved',next={...state,draft:{...state.draft}};
 if(intent?.type==='view'&&keys==='type')next.view=state.view==='picture'?'text':'picture';
 else if(intent?.type==='help'&&keys==='type'&&!done)next.help=!state.help;
 else if(intent?.type==='edit'&&keys==='field,type,value'&&!done&&['numerator','denominator'].includes(intent.field)&&typeof intent.value==='string'&&intent.value.length<=128){next.draft[intent.field]=intent.value;next.result=null;}
 else if(intent?.type==='check'&&keys==='type'&&!done){const r=gradeDivision(task,state.draft);next.result=r.status;if(r.status==='correct'){next.status='resolved';next.submitted=r.submitted;next.help=false;}}
 else throw new TypeError('Invalid sharing prototype intent');return {...next,intents:[...state.intents,{...intent}]};}
export function projectSharingPrototype(state){const task=resolveSharingPrototype(state.identity),answer=divisionAnswer(task),done=state.status==='resolved';return {task,help:`Think about ${task.divisor} equal shares. Would one meter per person use more or less than ${task.total} meters?`,answer:done?answer:null,submitted:done?state.submitted:null,representation:done?sharingPrototypeRepresentation(task):null,showAlternate:done&&(BigInt(state.submitted.numerator)!==BigInt(answer.numerator)||BigInt(state.submitted.denominator)!==BigInt(answer.denominator))};}
