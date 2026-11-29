import {describe,it,expect} from 'vitest';
import {PLAN109_RECORDS,resolvePlan109} from '../src/content/plan109-decimal-task.js';
import {createPlan109,applyPlan109,plan109Example,projectPlan109} from '../src/interaction/plan109-decimal-episode.js';
import {parsePlan101Decimal} from '../src/math/plan101-decimal.js';
import {createFraction,equalFractions} from '../src/math/fraction.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
import {PLAN104_DECIMALS} from '../src/content/plan104-banks.js';
import {resolvePlan101} from '../src/content/plan101-decimal-task.js';
import {createPlan101,applyPlan101} from '../src/interaction/plan101-decimal-episode.js';
import {PLAN104_TYPES,plan104Identity,createPlan104,applyPlan104} from '../src/interaction/plan104-registry.js';
describe('Plan 109 isolated decimal progression',()=>{
 it('contains exact bounded source membership and mixed progression',()=>{const fd=PLAN109_RECORDS.filter(r=>r.direction==='fraction-to-decimal'),df=PLAN109_RECORDS.filter(r=>r.direction==='decimal-to-fraction');expect(fd).toHaveLength(36);expect(df).toHaveLength(35);expect(new Set(fd.map(r=>r.code)).size).toBe(36);expect(fd[10].source).toEqual({numerator:6,denominator:100});let run=0;for(const r of fd){const {numerator:n,denominator:d}=r.source;expect(n).toBeGreaterThan(0);expect(n).toBeLessThan(d);const gcd=(a,b)=>b?gcd(b,a%b):a;expect(100%(d/gcd(n,d))).toBe(0);run=r.code.startsWith('O')&&d===100?run+1:0;expect(run).toBeLessThanOrEqual(3);}expect(PLAN104_DECIMALS.find(r=>r.itemId==='p104-decimal-15-fd').source).toEqual({numerator:6,denominator:100});});
 it('uses different-value help for every item',()=>{for(const task of PLAN109_RECORDS){const ex=plan109Example(task);const value=task.direction==='fraction-to-decimal'?createFraction(BigInt(task.source.numerator),BigInt(task.source.denominator)):parsePlan101Decimal(task.source.decimal).value;expect(equalFractions(value,createFraction(BigInt(ex.numerator),BigInt(ex.denominator)))).toBe(false);}});
 it('reconstructs historical v22 and v27 conversion identities and results',()=>{
  let old=createPlan101({itemId:'p101-3-fd',revision:'1'});old=applyPlan101(old,{type:'edit',field:'decimal',value:'0.06'});old=applyPlan101(old,{type:'check'});const oldReplay=createReplayEnvelope(old);expect(oldReplay.schemaVersion).toBe('fractionflow.episode-replay/v22');expect(replayEpisode(oldReplay)).toEqual(old);
  const type=PLAN104_TYPES.find(t=>t.family==='decimal-forward'),item=type.items.find(x=>x.id==='p104-decimal-15-fd');let review=createPlan104(plan104Identity(type,item));review=applyPlan104(review,{type:'edit',field:'decimal',value:'0.06'});review=applyPlan104(review,{type:'check'});const replay=createReplayEnvelope(review);expect(replay.schemaVersion).toBe('fractionflow.episode-replay/v27');expect(replayEpisode(replay)).toEqual(review);
 });
 it('projects exact submitted spelling and natural bridges without duplicates',()=>{
  const forward=code=>{const task=PLAN109_RECORDS.find(r=>r.code===code&&r.direction==='fraction-to-decimal');let state=createPlan109({itemId:task.itemId,revision:'1'});const answer=code==='R1'?'0.4':'0.1';state=applyPlan109(state,{type:'edit',field:'decimal',value:answer});return projectPlan109(applyPlan109(state,{type:'check'})).success;};
  expect(forward('R1').bridge).toEqual({numerator:'4',denominator:'10'});expect(forward('O1').bridge).toBeNull();
  const task=PLAN109_RECORDS.find(r=>r.code==='R2'&&r.direction==='decimal-to-fraction');let state=createPlan109({itemId:task.itemId,revision:'1'});
  for(const [field,value] of [['numerator','000003'],['denominator','000004']])state=applyPlan109(state,{type:'edit',field,value});
  state=applyPlan109(state,{type:'check'});expect(projectPlan109(state).success).toEqual({submitted:{numerator:'000003',denominator:'000004'},alternate:{numerator:'75',denominator:'100'},gridCount:75});
 });
 it('uses unit-place examples for copied direct records and relevant bridges for renaming',()=>{
  const get=(code,direction)=>plan109Example(PLAN109_RECORDS.find(r=>r.code===code&&r.direction===direction));
  expect(get('O15','fraction-to-decimal')).toMatchObject({denominator:100,places:100,bridge:null});
  expect(get('R3','fraction-to-decimal')).toMatchObject({numerator:3,denominator:25,bridge:{numerator:12,denominator:100},places:100});
  expect(get('R1','decimal-to-fraction')).toMatchObject({numerator:1,denominator:5,places:10});
 });
 it('checks every bank item and keeps wrong answers editable',()=>{
  for(const task of PLAN109_RECORDS){let s=createPlan109({itemId:task.itemId,revision:'1'});const edits=task.direction==='fraction-to-decimal'?{decimal:'0.00'}:{numerator:'0',denominator:'1'};for(const [field,value] of Object.entries(edits))s=applyPlan109(s,{type:'edit',field,value});s=applyPlan109(s,{type:'check'});expect(s.result.status).toBe('unequal');s=applyPlan109(s,{type:'edit',field:task.direction==='fraction-to-decimal'?'decimal':'numerator',value:'1'});expect(s.result).toBeNull();}
 });
 it('accepts equivalents, rejects unequal, and preserves v29 replay and old identities',()=>{const task=PLAN109_RECORDS.find(r=>r.code==='R2'&&r.direction==='decimal-to-fraction');let s=createPlan109({itemId:task.itemId,revision:'1'});for(const [field,value] of [['numerator','3'],['denominator','4']])s=applyPlan109(s,{type:'edit',field,value});s=applyPlan109(s,{type:'check'});expect(s.result.status).toBe('correct');expect(replayEpisode(createReplayEnvelope(s))).toEqual(s);let t=createPlan109(s.identity);for(const [field,value] of [['numerator','75'],['denominator','100']])t=applyPlan109(t,{type:'edit',field,value});expect(applyPlan109(t,{type:'check'}).result.status).toBe('correct');expect(resolvePlan101({itemId:'p104-decimal-15-fd',revision:'2'}).source).toEqual({numerator:6,denominator:100});expect(()=>resolvePlan109({itemId:'p104-decimal-15-fd',revision:'2'})).toThrow();});
});
