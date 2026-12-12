import {describe,it,expect} from 'vitest';
import {PRACTICE_TYPES} from '../src/app/practice-types.js';
import {PLAN112_TYPES} from '../src/app/plan112-catalog.js';
import {PLAN112_STAGED_TYPES,plan112StagedIdentity,createPlan112Staged,applyPlan112Staged} from '../src/interaction/plan112-staged.js';
import {PLAN104_TYPES} from '../src/interaction/plan104-registry.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
import {PLAN109_RECORDS} from '../src/content/plan109-decimal-task.js';

describe('Plan 112 ordinary admission',()=>{
 it('admits all ten ready banks into PRACTICE_TYPES without duplicate chooser identities and preserves historical v1/v2 prefixes',()=>{
  expect(PLAN112_TYPES).toBe(PRACTICE_TYPES);
  expect(PRACTICE_TYPES).toHaveLength(26);
  expect(PRACTICE_TYPES.every(t=>Object.isFrozen(t)&&Object.isFrozen(t.items)&&t.items.every(Object.isFrozen))).toBe(true);
  expect(new Set(PRACTICE_TYPES.map(t=>t.id)).size).toBe(PRACTICE_TYPES.length);
  for(const [id,revision,count] of [['unlike-denominator-subtraction','3',30],['mixed-number-addition-with-regrouping','2',30],['mixed-number-subtraction-without-decomposition','2',30],['mixed-number-subtraction-with-decomposition','2',30]]) {
   const admitted=PRACTICE_TYPES.find(t=>t.id===id);
   expect(admitted.setRevision).toBe(revision);expect(admitted.items).toHaveLength(count);
  }
  for(const t of PLAN104_TYPES.filter(t=>!t.family.startsWith('decimal-'))) expect(PRACTICE_TYPES.find(x=>x.id===t.id)).toBe(t);
  for(const t of PLAN112_STAGED_TYPES) expect(PRACTICE_TYPES.find(x=>x.id===t.id)).toBe(t);
 });
 it('preserves both renaming decisions and flexible reverse answers in staged replay',()=>{
  const type=PLAN112_STAGED_TYPES.find(t=>t.family==='decimal-forward'),item=type.items.find(i=>i.id==='p109-fd-05');
  for(const [denominator,numerator,decimal] of [['10','4','0.4'],['100','40','0.40']]) {
   let state=createPlan112Staged(plan112StagedIdentity(type,item));
   for(const intent of [{type:'edit',field:'choice',value:denominator},{type:'check'},{type:'edit',field:'numerator',value:numerator},{type:'check'},{type:'edit',field:'decimal',value:decimal},{type:'check'}]) state=applyPlan112Staged(state,intent);
   expect(state.stage).toBe('done');expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(state))))).toEqual(state);
  }
  const reverse=PLAN112_STAGED_TYPES.find(t=>t.family==='decimal-reverse');
  let state=createPlan112Staged(plan112StagedIdentity(reverse,reverse.items.find(i=>i.id==='p109-df-05')));
  for(const intent of [{type:'edit',field:'choice',value:'tenths'},{type:'check'},{type:'edit',field:'fractionNumerator',value:'2'},{type:'edit',field:'fractionDenominator',value:'5'},{type:'check'}]) state=applyPlan112Staged(state,intent);
  expect(state.stage).toBe('done');expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(state))))).toEqual(state);
 });
 it('binds every staged item to its direction and replays its exact identity, rejecting cross-set and old-body substitution',()=>{
  for(const type of PLAN112_STAGED_TYPES) {
   const direction=type.family==='decimal-forward'?'fraction-to-decimal':'decimal-to-fraction';
   expect(type.items.map(i=>i.id)).toEqual(PLAN109_RECORDS.filter(r=>r.direction===direction).map(r=>r.itemId));
   for(const item of type.items) {
    const identity=plan112StagedIdentity(type,item);let state=createPlan112Staged(identity);
    state=applyPlan112Staged(state,{type:'help'});
    const envelope=JSON.parse(JSON.stringify(createReplayEnvelope(state)));
    expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v35');expect(replayEpisode(envelope)).toEqual(state);
    expect(()=>replayEpisode({...envelope,identity:{...identity,setId:'wrong'}})).toThrow();
   }
   expect(()=>plan112StagedIdentity(type,{id:'p104-decimal-1-fd'})).toThrow();
  }
 });
});
