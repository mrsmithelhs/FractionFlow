import { describe,it,expect } from 'vitest';
import { PLAN106_RECORDS,identityPlan106,resolvePlan106,validatePlan106Record } from '../src/content/plan106-line-notation-task.js';
import { gradePlan106 } from '../src/math/plan106-line-notation.js';
import { createPlan106,applyPlan106,projectPlan106 } from '../src/interaction/plan106-line-notation-episode.js';
import { createReplayEnvelope,replayEpisode } from '../src/interaction/replay.js';

describe('Plan 106 adopted batch and state',()=>{
  it('admits only the six exact records and grades the specified unit',()=>{
    expect(PLAN106_RECORDS.map(r=>[r.endpoint,r.denominator,r.pointIndex])).toEqual([[2,4,5],[2,4,7],[2,4,8],[3,4,9],[2,2,3],[2,8,10]]);
    for(const r of PLAN106_RECORDS) {
      expect(resolvePlan106(identityPlan106(r))).toBe(r);
      expect(gradePlan106(r,String(r.pointIndex)).status).toBe('correct');
      expect(gradePlan106(r,'0').status).toBe('unequal');
      expect(gradePlan106(r,'').status).toBe('incomplete');
      for(const draft of ['1.5','-1','1/2',' 7','1234']) expect(gradePlan106(r,draft).status).toBe('malformed');
      expect(()=>validatePlan106Record({...r,pointIndex:r.pointIndex+1})).toThrow();
    }
    expect(()=>resolvePlan106({id:'line-v1-a',revision:'2'})).toThrow();
    expect(()=>resolvePlan106({id:'line-v1-a',revision:'1',extra:true})).toThrow();
  });
  it('withholds answer, preserves draft through views, and supports retry then success',()=>{
    let s=createPlan106(identityPlan106(PLAN106_RECORDS[1]));
    expect(projectPlan106(s)).not.toHaveProperty('answer');
    expect(projectPlan106(s).position).toBe('The point is on the third small tick after 1.');
    for(const intent of [{type:'edit',value:'6'},{type:'check'},{type:'help'},{type:'view'}])s=applyPlan106(s,intent);
    expect(s.result.status).toBe('unequal');expect(s.draft).toBe('6');expect(s.help).toBe(true);
    expect(projectPlan106(s)).not.toHaveProperty('explanation');
    s=applyPlan106(s,{type:'edit',value:'7'});expect(s.result).toBeNull();s=applyPlan106(s,{type:'check'});
    expect(projectPlan106(s).answer).toEqual({numerator:7,denominator:4});
    expect(()=>applyPlan106(s,{type:'check'})).toThrow();expect(()=>applyPlan106(s,{type:'edit',value:'8'})).toThrow();
    expect(applyPlan106(s,{type:'view'}).linear).toBe(false);
    expect(()=>applyPlan106(s,{type:'view',extra:true})).toThrow();
  });
  it('describes endpoint and beyond-two point without supplying numerator',()=>{
    const c=projectPlan106(createPlan106(identityPlan106(PLAN106_RECORDS[2])));
    const d=projectPlan106(createPlan106(identityPlan106(PLAN106_RECORDS[3])));
    expect(c.position).toBe('The point is at the whole-number mark 2.');
    expect(d.position).toBe('The point is on the first small tick after 2.');expect(d.endpoint).toBe(3);
  });
  it('round trips exact state and rejects tampered replay for every record',()=>{
    for(const record of PLAN106_RECORDS) {
      let s=createPlan106(identityPlan106(record));
      for(const intent of [{type:'edit',value:'0'},{type:'check'},{type:'help'},{type:'view'},{type:'edit',value:String(record.pointIndex)},{type:'check'}]) {
        s=applyPlan106(s,intent);
        const envelope=createReplayEnvelope(s);
        expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v28');
        expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(s);
      }
      const envelope=createReplayEnvelope(s);
      expect(()=>replayEpisode({...envelope,identity:{...envelope.identity,revision:'2'}})).toThrow();
      expect(()=>replayEpisode({...envelope,learnerIntents:[...envelope.learnerIntents,{type:'check'}]})).toThrow();
      expect(()=>createReplayEnvelope({...s,draft:'999'})).toThrow();
    }
  });
});
