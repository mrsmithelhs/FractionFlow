import {measurePrototypeProjection,gradeMeasurePrototype} from '../math/plan108-measure-prototype.js';
import {resolveMeasurePrototype} from '../content/plan108-measure-prototype.js';
export function createMeasurePrototype(identity) {resolveMeasurePrototype(identity);return {plan108measurePrototype:true,episodeDefinition:{id:'plan108-measure-prototype',revision:identity.revision},status:'active',identity:{...identity},draft:{count:''},help:false,view:'picture',result:null,submitted:null,intents:[]};}
export function applyMeasurePrototype(state,intent) {
 const task=resolveMeasurePrototype(state.identity),keys=Object.keys(intent||{}).sort().join(','),done=state.status==='resolved',next={...state,draft:{...state.draft}};
 if(intent?.type==='view'&&keys==='type') next.view=state.view==='picture'?'text':'picture';
 else if(intent?.type==='help'&&keys==='type'&&!done) next.help=!state.help;
 else if(intent?.type==='edit'&&keys==='field,type,value'&&!done&&intent.field==='count'&&typeof intent.value==='string'&&intent.value.length<=128){next.draft.count=intent.value;next.result=null;}
 else if(intent?.type==='check'&&keys==='type'&&!done){const v=state.draft.count;next.result=gradeMeasurePrototype(task,v);if(next.result==='correct'){next.status='resolved';next.submitted=v;next.help=false;}}
 else throw new TypeError('Invalid prototype intent');
 return {...next,intents:[...state.intents,{...intent}]};
}
export function projectMeasurePrototype(state){
 const task=resolveMeasurePrototype(state.identity),names={2:'halves',3:'thirds',4:'fourths',5:'fifths',6:'sixths',7:'sevenths',8:'eighths'};
 const help=`Count the ${names[task.divisor]} in ${task.total} ${task.total===1?'meter':'meters'}. Each length uses ${task.numerator} ${task.numerator===1?'part':'parts'}.`;
 if(state.status!=='resolved')return {task,help,answer:null,representation:null,submitted:null};
 const g=measurePrototypeProjection(task),crossing=g.crossings.length?` ${g.crossings.length===1?'One length crosses a meter mark.':`${g.crossings.length} lengths cross meter marks.`}`:'';
 return {task,help,answer:{count:g.count},representation:g,unitRepresentation:{wholeCount:1,partsPerWhole:task.divisor,filledParts:task.divisor,rows:task.total},submitted:state.submitted,description:`${task.total} ${task.total===1?'meter contains':'meters contain'} ${g.cells} ${names[task.divisor]}. Each length uses ${task.numerator} ${task.numerator===1?'part':'parts'}, making ${g.count} lengths.${crossing}`};
}
