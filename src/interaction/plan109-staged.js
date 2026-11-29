import {PLAN109_RECORDS,resolvePlan109} from '../content/plan109-decimal-task.js';
import {gradePlan101,parsePlan101Decimal} from '../math/plan101-decimal.js';
import {projectPlan109} from './plan109-decimal-episode.js';

export const PLAN109_STAGED_TYPES=Object.freeze(['fraction-to-decimal','decimal-to-fraction'].map(direction=>Object.freeze({id:`plan109-staged-${direction}`,family:direction,items:Object.freeze(PLAN109_RECORDS.filter(r=>r.direction===direction).map(r=>Object.freeze({id:r.itemId,revision:'2'})))})));
export function resolveStaged(identity){
 if(!identity||Object.keys(identity).sort().join(',')!=='itemId,revision'||identity.revision!=='2')throw new TypeError('Invalid staged identity');
 return resolvePlan109({itemId:identity.itemId,revision:'1'});
}
export function createStaged(identity){
 const task=resolveStaged(identity),forward=task.direction==='fraction-to-decimal';
 return {plan109staged:true,episodeDefinition:{id:'plan109-staged',revision:'2'},status:'active',identity:{...identity},stage:forward?([10,100].includes(task.source.denominator)?'decimal':'denominator'):'unit',draft:{choice:'',numerator:'',decimal:'',fractionNumerator:'',fractionDenominator:''},chosen:null,renamed:null,unit:null,help:false,view:'picture',result:null,intents:[]};
}
export function applyStaged(state,intent){
 const task=resolveStaged(state.identity),keys=Object.keys(intent||{}).sort().join(','),done=state.stage==='done';
 const next={...state,draft:{...state.draft}};
 if(intent?.type==='view'&&keys==='type')next.view=state.view==='picture'?'text':'picture';
 else if(intent?.type==='help'&&keys==='type'&&!done)next.help=!state.help;
 else if(intent?.type==='edit'&&keys==='field,type,value'&&!done&&typeof intent.value==='string'&&intent.value.length<=128){
  const allowed={denominator:['choice'],unit:['choice'],rename:['numerator'],decimal:['decimal'],fraction:['fractionNumerator','fractionDenominator']}[state.stage];
  if(!allowed?.includes(intent.field))throw new TypeError('Invalid stage field');
  if(intent.field==='choice'&&!['','10','100','tenths','hundredths'].includes(intent.value))throw new TypeError('Invalid choice');
  next.draft[intent.field]=intent.value;next.result=null;
 } else if(intent?.type==='check'&&keys==='type'&&!done){
  let status='unequal';
  if(state.stage==='denominator'){
   const choice=state.draft.choice;status=!choice?'incomplete':['10','100'].includes(choice)&&Number(choice)%task.source.denominator===0?'correct':'unequal';
   if(status==='correct'){next.chosen=Number(choice);next.stage='rename';next.draft.choice='';}
  }else if(state.stage==='unit'){
   const choice=state.draft.choice,unit=task.source.decimal.split('.')[1].length===1?'tenths':'hundredths';status=!choice?'incomplete':choice===unit?'correct':'unequal';
   if(status==='correct'){next.unit=unit;next.stage='fraction';next.draft.choice='';}
  }else if(state.stage==='rename'){
   const value=state.draft.numerator.trim();status=!value?'incomplete':!/^\d{1,6}$/.test(value)?'malformed':BigInt(value)===BigInt(task.source.numerator)*BigInt(state.chosen/task.source.denominator)?'correct':'unequal';
   if(status==='correct'){next.renamed=value;next.stage='decimal';}
  }else{
   const draft=state.stage==='decimal'?{decimal:state.draft.decimal}:{numerator:state.draft.fractionNumerator,denominator:state.draft.fractionDenominator};
   const graded=gradePlan101(task,draft);status=graded.status;if(status==='correct'){next.stage='done';next.status='resolved';next.submitted=graded.submitted;}
  }
  next.result=status; if(status==='correct')next.help=false;
 }else throw new TypeError('Invalid staged intent');
 return {...next,intents:[...state.intents,{...intent}]};
}
export function projectStaged(state){
 const task=resolveStaged(state.identity),forward=task.direction==='fraction-to-decimal';
 const p={task,stage:state.stage,help:'',success:null,renamedCount:state.renamed===null?null:Number(state.renamed)};
 if(state.stage==='denominator')p.help=`Check whether 10 or 100 is a multiple of ${task.source.denominator}.`;
 else if(state.stage==='rename')p.help=`${task.source.denominator} × ${state.chosen/task.source.denominator} = ${state.chosen}. Multiply the top number by ${state.chosen/task.source.denominator}, too.`;
 else if(state.stage==='decimal'){const d=state.chosen??task.source.denominator;p.help=`The denominator is ${d}. Each part is one ${d===10?'tenth':'hundredth'}. Use the ${d===10?'tenths':'hundredths'} place.`;}
 else if(state.stage==='unit')p.help=`The last written digit is ${task.source.decimal.split('.')[1].length===1?'one place':'two places'} to the right of the decimal point.`;
 else if(state.stage==='fraction')p.help=`Think about how many ${state.unit} the decimal names.`;
 if(state.stage==='done'){
  if(forward)p.success={submitted:state.submitted};
  else {const fake={plan109:true,identity:{itemId:state.identity.itemId,revision:'1'},result:{status:'correct',submitted:state.submitted}};const prior=projectPlan109(fake).success;const value=parsePlan101Decimal(task.source.decimal).value;const places=task.source.decimal.split('.')[1].length===1?10n:100n;const count=value.numerator*places/value.denominator;const entered=state.submitted.split('/');const place={numerator:String(count),denominator:String(places)};const same=(x,y)=>BigInt(x.numerator)===BigInt(y.numerator)&&BigInt(x.denominator)===BigInt(y.denominator);const submitted={numerator:entered[0],denominator:entered[1]};const candidate=same(submitted,place)?prior.alternate:place;p.success={submitted,alternate:candidate&&!same(submitted,candidate)?candidate:null,gridCount:prior.gridCount};}
 }
 return p;
}
