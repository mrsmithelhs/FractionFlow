import {describe,it,expect} from 'vitest';
import {PLAN104_TYPES,plan104Identity,createPlan104,applyPlan104} from '../src/interaction/plan104-registry.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
import {PLAN104_PRODUCTS,PLAN104_SETS,PLAN104_DECIMALS,PLAN104_IMPROPER,PLAN104_BENCHMARK} from '../src/content/plan104-banks.js';
import {validatePlan100Record} from '../src/content/plan100-products.js';
import {validatePlan102Record} from '../src/content/plan102-construct-improper.js';
import {auditPlan103,relationPlan103} from '../src/math/plan103-benchmark.js';
import {plan101Example} from '../src/math/plan101-example.js';
import {gradePlan101} from '../src/math/plan101-decimal.js';
import {gradePlan102} from '../src/math/plan102-construct-improper.js';
import {getEpisodeDefinition} from '../src/interaction/episode-definition.js';
import {createHash} from 'node:crypto';
import {recordPlan101,replayPlan101} from '../src/interaction/plan101-decimal-episode.js';
import {recordPlan102,replayPlan102} from '../src/interaction/plan102-construct-improper.js';
import {recordPlan103,replayPlan103} from '../src/interaction/plan103-benchmark-episode.js';

describe('Plan 104 set review progression', () => {
 it('keeps all bank members, sample four, and separates unit-group runs', () => {
  const type=PLAN104_TYPES.find(t=>t.family==='set');
  const ids=type.items.map(item=>item.id);
  expect(ids).toHaveLength(30);
  expect(new Set(ids).size).toBe(30);
  expect(new Set(ids)).toEqual(new Set(PLAN104_SETS.map(r=>r.itemId)));
  expect(ids[3]).toBe(PLAN104_SETS[3].itemId);
  const records=ids.map(id=>PLAN104_SETS.find(r=>r.itemId===id));
  let run=0;
  for (const r of records) { run=r.quantity/r.b===1 ? run+1 : 0; expect(run).toBeLessThanOrEqual(2); }
 });
});

describe('Plan 104 admitted review banks',()=>{
 it('validates all memberships and replay versions without cross-admission',()=>{
  for(const type of PLAN104_TYPES) {
   expect(getEpisodeDefinition(type.id,'2')).toMatchObject({id:type.id,revision:'2',family:type.family,adapter:'plan104'});
   expect(()=>getEpisodeDefinition(type.id,'unknown')).toThrow();
   expect(type.items).toHaveLength(30);
   for(const item of type.items) {
    const identity=plan104Identity(type,item),state=createPlan104(identity);
    const roundtrip=JSON.parse(JSON.stringify(createReplayEnvelope(state)));
    expect(replayEpisode(roundtrip)).toEqual(state);
    expect(()=>replayEpisode({...roundtrip,identity:{...identity,setRevision:'unknown'}})).toThrow();
    expect(()=>replayEpisode({...roundtrip,identity:{...identity,typeId:'other'}})).toThrow();
   }
   const state=createPlan104(plan104Identity(type,type.items[0]));
   const intent=type.family==='product'?{type:'edit',name:'numerator',value:'1'}:type.family==='set'?{type:'edit',name:'count',value:'1'}:type.family==='decimal-forward'?{type:'edit',field:'decimal',value:'0.1'}:type.family==='decimal-reverse'?{type:'edit',field:'numerator',value:'1'}:type.family==='improper'?{type:'edit',value:'1'}:{type:'select',value:'less'};
   const changed=applyPlan104(state,intent); expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(changed))))).toEqual(changed);
   const historical=type.family==='product'||type.family==='set'?{schemaVersion:'fractionflow.episode-replay/v21',kind:type.family,identity:{itemId:state.identity.itemId,itemRevision:'2'},learnerIntents:[]}:type.family.startsWith('decimal-')?{schemaVersion:'fractionflow.episode-replay/v22',identity:state.episode.identity,learnerIntents:[]}:type.family==='improper'?{schemaVersion:'fractionflow.episode-replay/v23',identity:state.episode.identity,learnerIntents:[]}:{schemaVersion:'fractionflow.episode-replay/v24',identity:state.episode.identity,learnerIntents:[]};
   expect(()=>replayEpisode(historical)).toThrow();
   if(type.family==='product'||type.family==='set') for(const version of ['v25','v26']) expect(()=>replayEpisode({...historical,schemaVersion:`fractionflow.episode-replay/${version}`})).toThrow();
  }
 });
 it('rejects forged controls outside the mounted v27 surface',()=>{
  const fresh=family=>{const type=PLAN104_TYPES.find(t=>t.family===family);return createPlan104(plan104Identity(type,type.items[0]));};
  expect(()=>applyPlan104(fresh('set'),{type:'edit',name:'whole',value:'1'})).toThrow();
  expect(()=>applyPlan104(fresh('product'),{type:'form',form:'whole'})).toThrow();
  for(const family of ['decimal-forward','decimal-reverse','benchmark','improper']) expect(()=>applyPlan104(fresh(family),{type:'linear'})).toThrow();
  for(const [family,intent] of [['set',{type:'edit',name:'whole',value:'1'}],['decimal-forward',{type:'linear'}],['benchmark',{type:'linear'}],['improper',{type:'linear'}]]) {const state=fresh(family),envelope=createReplayEnvelope(state);expect(()=>replayEpisode({...envelope,learnerIntents:[intent]})).toThrow();}
  expect(()=>applyPlan104(fresh('set'),{type:'view',view:'visual'})).toThrow();
  let improper=fresh('improper');improper=applyPlan104(improper,{type:'edit',value:'10'});improper=applyPlan104(improper,{type:'check'});expect(improper.status).toBe('resolved');expect(()=>applyPlan104(improper,{type:'help'})).toThrow();expect(applyPlan104(improper,{type:'linear'}).episode.linear).toBe(true);
 });
 it('keeps historical raw replay separate and pins ID to payload',()=>{
  for(const [family,record,replay,schema] of [['decimal-forward',recordPlan101,replayPlan101,'fractionflow.plan101-replay/v1'],['decimal-reverse',recordPlan101,replayPlan101,'fractionflow.plan101-replay/v1'],['improper',recordPlan102,replayPlan102,'fractionflow.plan102-replay/v1'],['benchmark',recordPlan103,replayPlan103,'fractionflow.plan103-replay/v1']]) {const type=PLAN104_TYPES.find(t=>t.family===family),state=createPlan104(plan104Identity(type,type.items[0]));expect(()=>record(state.episode)).toThrow();expect(()=>replay({schema,identity:state.episode.identity,intents:[]})).toThrow();}
  // Never update this digest alone: a membership/payload change needs a new
  // identity/revision and a preserved historical resolver and replay witness.
  const bytes=JSON.stringify([PLAN104_PRODUCTS,PLAN104_SETS,PLAN104_DECIMALS,PLAN104_IMPROPER,PLAN104_BENCHMARK]);
  expect(createHash('sha256').update(bytes).digest('hex')).toBe('9601c39044a2572edd8c4699f0157197d945d28f9cbb3be946726b2e6918b78a');
 });
 it('audits bounds, decision variety, and support examples',()=>{
  for(const r of PLAN104_PRODUCTS) validatePlan100Record('product',r);
  for(const r of PLAN104_SETS) validatePlan100Record('set',r);
  for(const r of PLAN104_IMPROPER) {validatePlan102Record(r); expect(r.source.whole).toBeGreaterThanOrEqual(1);expect(r.source.whole).toBeLessThanOrEqual(2);expect(r.denominator).toBeGreaterThanOrEqual(2);expect(r.denominator).toBeLessThanOrEqual(8);if(r.source.kind==='mixed'){expect(r.source.denominator).toBe(r.denominator);expect(r.source.remainder).toBeGreaterThan(0);expect(r.source.remainder).toBeLessThan(r.denominator);} const n=r.source.whole*r.denominator+(r.source.remainder??0);expect(gradePlan102(r,String(n)).status).toBe('correct');}
  auditPlan103(PLAN104_BENCHMARK);
  const gcd=(a,b)=>b?gcd(b,a%b):a, key=(a,b)=>`${a/gcd(a,b)}/${b/gcd(a,b)}`;
  expect(new Set(PLAN104_IMPROPER.map(r=>`${r.source.whole}:${r.source.kind==='whole'?'0':key(r.source.remainder,r.denominator)}`)).size).toBe(30);
  expect(new Set(PLAN104_PRODUCTS.map(r=>`${key(r.a,r.b)}:${r.quantity}`)).size).toBe(30);
  const proper=PLAN104_PRODUCTS.filter(r=>r.a*r.quantity<r.b);
  expect(new Set(proper.map(r=>r.quantity)).size).toBeGreaterThan(1);
  expect(PLAN104_PRODUCTS.some(r=>r.a===3&&r.b===5&&r.quantity===8)).toBe(true);
  expect(PLAN104_PRODUCTS.some(r=>r.a===3&&r.b===5&&r.quantity===15)).toBe(true);
  expect(new Set(PLAN104_SETS.map(r=>`${r.a}:${r.b}:${r.quantity}`)).size).toBe(30);
  expect(new Set(PLAN104_SETS.map(r=>`${key(r.a,r.b)}:${r.quantity}`)).size).toBe(30);
  for(const [a,b,quantity] of [[3,5,15],[3,5,5],[2,3,18],[1,2,30]]) expect(PLAN104_SETS.some(r=>r.a===a&&r.b===b&&r.quantity===quantity)).toBe(true);
  expect(PLAN104_SETS[0]).toMatchObject({a:3,b:5,quantity:15});
  expect(new Set(PLAN104_SETS.map(r=>r.quantity/r.b)).size).toBeGreaterThanOrEqual(5);
  expect(Math.max(...PLAN104_SETS.map(r=>r.quantity))).toBe(30);
  expect(PLAN104_DECIMALS.filter(r=>r.direction==='decimal-to-fraction').some(r=>r.source.decimal.length===3)).toBe(true);
  expect(PLAN104_DECIMALS.filter(r=>r.direction==='decimal-to-fraction').some(r=>r.source.decimal==='0.06')).toBe(true);
  const forward=PLAN104_DECIMALS.filter(r=>r.direction==='fraction-to-decimal');
  const reverse=PLAN104_DECIMALS.filter(r=>r.direction==='decimal-to-fraction');
  expect(new Set(forward.map(r=>key(r.source.numerator,r.source.denominator))).size).toBe(30);
  expect(forward.map(r=>r.source.numerator/r.source.denominator)).toEqual(reverse.map(r=>Number(r.source.decimal)));
  expect(forward.every(r=>[10,100].includes(r.source.denominator)&&r.source.numerator>0&&r.source.numerator<r.source.denominator)).toBe(true);
  for(const r of PLAN104_DECIMALS) {const example=plan101Example(r); const source=r.direction==='fraction-to-decimal'?r.source.numerator/r.source.denominator:Number(r.source.decimal); expect(example.count/example.places).not.toBe(source); const draft=r.direction==='fraction-to-decimal'?{decimal:source.toFixed(2)}:{numerator:String(Math.round(source*100)),denominator:'100'};expect(gradePlan101(r,draft).status).toBe('correct');}
  expect(PLAN104_IMPROPER.some(r=>r.denominator===8)).toBe(true);
  expect(PLAN104_IMPROPER.some(r=>r.source.whole===2&&r.source.kind==='mixed')).toBe(true);
  const relations=PLAN104_BENCHMARK.map(relationPlan103); for(const x of ['less','equal','greater']) expect(relations.filter(r=>r===x)).toHaveLength(10);
  expect(PLAN104_BENCHMARK.filter(r=>r.cueKind==='half')).toHaveLength(2);
  for(const [a,b,c,d] of [[7,8,2,9],[3,4,1,4],[3,8,2,5]]) expect(PLAN104_BENCHMARK.some(r=>r.operands[0].numerator===a&&r.operands[0].denominator===b&&r.operands[1].numerator===c&&r.operands[1].denominator===d)).toBe(true);
  expect(relations.join(',')).not.toContain('equal,equal,equal');
 });
});
