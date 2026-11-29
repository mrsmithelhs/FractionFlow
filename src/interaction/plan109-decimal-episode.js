import { resolvePlan109 } from '../content/plan109-decimal-task.js';
import { gradePlan101, parsePlan101Decimal } from '../math/plan101-decimal.js';
import { createFraction, equalFractions } from '../math/fraction.js';
import { plan101Example } from '../math/plan101-example.js';

export function createPlan109(identity) {
  resolvePlan109(identity);
  return { plan109:true, identity:{...identity}, draft:{decimal:'',numerator:'',denominator:''}, help:false, result:null, intents:[] };
}
export function applyPlan109(state,intent) {
  const task=resolvePlan109(state.identity);
  const keys=Object.keys(intent||{}).sort().join(',');
  const done=state.result?.status==='correct';
  const next={...state,draft:{...state.draft}};
  if (intent?.type==='edit' && keys==='field,type,value' && typeof intent.value==='string' && intent.value.length<=128 && !done &&
      (task.direction==='fraction-to-decimal' ? intent.field==='decimal' : ['numerator','denominator'].includes(intent.field))) {
    next.draft[intent.field]=intent.value;
    next.result=null;
  } else if (intent?.type==='help' && keys==='type' && !done) next.help=!state.help;
  else if (intent?.type==='check' && keys==='type' && !done) next.result=gradePlan101(task,state.draft);
  else throw new TypeError('Invalid Plan 109 intent');
  return {...next,intents:[...state.intents,{...intent}]};
}
export function plan109Example(task) {
  if (task.code.startsWith('O')) {
    const example=plan101Example(task);
    return {numerator:example.count,denominator:example.places,decimal:example.decimal,bridge:null,places:example.places};
  }
  const value=task.direction==='fraction-to-decimal'
    ? createFraction(BigInt(task.source.numerator),BigInt(task.source.denominator))
    : parsePlan101Decimal(task.source.decimal).value;
  if (task.code==='R1') return {numerator:1,denominator:5,decimal:'0.2',bridge:{numerator:2,denominator:10},places:10,multiplier:2};
  const example={numerator:3,denominator:25,decimal:'0.12',bridge:{numerator:12,denominator:100},places:100,multiplier:4};
  if (equalFractions(value,createFraction(3n,25n))) throw new TypeError('Help must differ from the active value');
  return example;
}

const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
export function projectPlan109(state) {
  const task=resolvePlan109(state.identity);
  const forward=task.direction==='fraction-to-decimal';
  const result={task,example:plan109Example(task),success:null};
  if (state.result?.status!=='correct') return result;
  if (forward) {
    const n=BigInt(task.source.numerator),d=BigInt(task.source.denominator);
    const bridge=10n%d===0n?10n:100n;
    result.success={submitted:state.result.submitted,bridge:bridge===d?null:{numerator:String(n*bridge/d),denominator:String(bridge)}};
  } else {
    const value=parsePlan101Decimal(task.source.decimal).value;
    const count=value.numerator*100n/value.denominator;
    const divisor=gcd(value.numerator,value.denominator);
    const reduced={numerator:String(value.numerator/divisor),denominator:String(value.denominator/divisor)};
    const submitted=state.result.submitted.split('/');
    const same=(a,b)=>BigInt(a.numerator)===BigInt(b.numerator)&&BigInt(a.denominator)===BigInt(b.denominator);
    const entered={numerator:submitted[0],denominator:submitted[1]};
    const hundredths={numerator:String(count),denominator:'100'};
    const candidate=same(entered,reduced)?hundredths:reduced;
    result.success={submitted:entered,alternate:same(entered,candidate)?null:candidate,gridCount:Number(count)};
  }
  return result;
}
