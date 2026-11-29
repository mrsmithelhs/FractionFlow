import { describe, it, expect } from 'vitest';
import { resolvePlan100 } from '../src/content/plan100-products.js';
import { createPlan100Episode, updatePlan100Episode, plan100GroupingProjection } from '../src/interaction/plan100-products.js';
import { createPlan101, applyPlan101 } from '../src/interaction/plan101-decimal-episode.js';
import { createReplayEnvelope, replayEpisode } from '../src/interaction/replay.js';
import { PLAN102_RECORDS, identityPlan102 } from '../src/content/plan102-construct-improper.js';
import { createPlan102, applyPlan102 } from '../src/interaction/plan102-construct-improper.js';
import { createPlan103, applyPlan103 } from '../src/interaction/plan103-benchmark-episode.js';

describe('review wave shared replay',()=>{
  it('replays grouping separately from legacy set semantics',()=>{
    const record=resolvePlan100('set','set-03');
    let state=createPlan100Episode('set',record,'grouping');
    for(const action of [{type:'edit',name:'count',value:'2'},{type:'check'},{type:'group'},{type:'view',view:'linear'}]) state=updatePlan100Episode(state,action);
    expect(state.feedback).toBe('incorrect'); expect(state.fields.count).toBe('2');
    expect(plan100GroupingProjection(state)).toEqual({grouped:true,groups:[[0,1,2,3,4,5],[6,7,8,9,10,11],[12,13,14,15,16,17]],summary:'3 equal groups, 6 counters in each group.'});
    const envelope=createReplayEnvelope(state); expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v26');
    expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    expect(()=>replayEpisode({...envelope,schemaVersion:'fractionflow.episode-replay/v21'})).toThrow();
    expect(()=>replayEpisode({...envelope,kind:'product',identity:{itemId:'product-01',itemRevision:'1'}})).toThrow();
    const old=createPlan100Episode('set',record); expect(replayEpisode(createReplayEnvelope(old))).toEqual(old);
    state=updatePlan100Episode(state,{type:'group'}); expect(state.grouped).toBe(false);
    const larger=plan100GroupingProjection({...state,record:{...record,b:2,quantity:30}});
    expect(larger.groups.map(group=>group.length)).toEqual([15,15]);
    expect(larger.groups.flat()).toEqual(Array.from({length:30},(_,i)=>i));
  });
  it('reconstructs Plan 100 draft, retry, help and accepted state from pinned identity',()=>{
    let state=createPlan100Episode('product',resolvePlan100('product','product-01'));
    for(const action of [{type:'form',form:'fraction'},{type:'edit',name:'numerator',value:'2'},{type:'edit',name:'denominator',value:'4'},{type:'check'},{type:'help'},{type:'edit',name:'numerator',value:'3'},{type:'check'}]) state=updatePlan100Episode(state,action);
    const envelope=createReplayEnvelope(state); expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    expect(()=>replayEpisode({...envelope,identity:{...envelope.identity,itemRevision:'unknown'}})).toThrow();
    expect(()=>replayEpisode({...envelope,learnerIntents:[{type:'edit',name:'evil',value:'1'}]})).toThrow();
    expect(()=>createReplayEnvelope({...state,feedback:'fake'})).toThrow();
  });
  it('keeps legacy v21 and structured v25 product semantics separate',()=>{
    let legacy=createPlan100Episode('product',resolvePlan100('product','product-01'));
    for(const action of [{type:'form',form:'fraction'},{type:'edit',name:'numerator',value:'3'},{type:'edit',name:'denominator',value:'4'},{type:'check'}]) legacy=updatePlan100Episode(legacy,action);
    const old=createReplayEnvelope(legacy); expect(old.schemaVersion).toContain('/v21'); expect(replayEpisode(JSON.parse(JSON.stringify(old)))).toEqual(legacy);
    let state=createPlan100Episode('product',resolvePlan100('product','product-01'),'structured');
    for(const action of [{type:'edit',name:'numerator',value:'3'},{type:'edit',name:'denominator',value:'4'},{type:'check'}]) state=updatePlan100Episode(state,action);
    const fresh=createReplayEnvelope(state); expect(fresh.schemaVersion).toContain('/v25'); expect(replayEpisode(JSON.parse(JSON.stringify(fresh)))).toEqual(state);
    expect(()=>replayEpisode({...fresh,learnerIntents:[{type:'form',form:'whole'}]})).toThrow();
  });
  it('reconstructs Plan 101 and rejects unknown revision and intents',()=>{
    let state=createPlan101({itemId:'p101-1-df',revision:'1'});
    for(const action of [{type:'edit',field:'numerator',value:'1'},{type:'edit',field:'denominator',value:'10'},{type:'check'},{type:'help'},{type:'edit',field:'numerator',value:'3'},{type:'check'}]) state=applyPlan101(state,action);
    const envelope=createReplayEnvelope(state); expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    expect(()=>replayEpisode({...envelope,identity:{...envelope.identity,revision:'2'}})).toThrow();
    expect(()=>replayEpisode({...envelope,learnerIntents:[{type:'unknown'}]})).toThrow();
  });
  it('reconstructs Plan 102 and fails closed for altered identity',()=>{
    let state=createPlan102(identityPlan102(PLAN102_RECORDS[0]));
    for(const action of [{type:'edit',value:'9'},{type:'check'},{type:'help'},{type:'edit',value:'10'},{type:'check'}]) state=applyPlan102(state,action);
    const envelope=createReplayEnvelope(state); expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    expect(()=>replayEpisode({...envelope,identity:{...envelope.identity,revision:'2'}})).toThrow();
    expect(()=>replayEpisode({...envelope,learnerIntents:[{type:'edit',value:1}]})).toThrow();
  });
  it('reconstructs Plan 103 and fails closed for altered identity',()=>{
    let state=createPlan103({id:'p103-1',schemaVersion:1});
    for(const action of [{type:'select',value:'less'},{type:'check'},{type:'help'},{type:'select',value:'greater'},{type:'check'}]) state=applyPlan103(state,action);
    const envelope=createReplayEnvelope(state); expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    expect(()=>replayEpisode({...envelope,identity:{...envelope.identity,schemaVersion:2}})).toThrow();
    expect(()=>replayEpisode({...envelope,learnerIntents:[{type:'select',value:'other'}]})).toThrow();
  });
});
