import {describe,it,expect} from 'vitest';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
import {PLAN108_RECORDS,PLAN108_TYPES,resolveDivision} from '../src/content/plan108-division-task.js';
import {divisionAnswer,gradeDivision} from '../src/math/plan108-division.js';
import {createDivision,applyDivision,projectDivision} from '../src/interaction/plan108-division-episode.js';
const id=itemId=>({itemId,revision:'1'});
const edit=(state,field,value)=>applyDivision(state,{type:'edit',field,value});
describe('Plan 108 division family',()=>{
 it('freezes and resolves exactly the approved batches and results',()=>{
  expect(Object.isFrozen(PLAN108_RECORDS)).toBe(true);expect(PLAN108_TYPES.map(t=>t.items.length)).toEqual([6,6]);
  expect(PLAN108_RECORDS.map(r=>r.mode==='share'?`${divisionAnswer(r).numerator}/${divisionAnswer(r).denominator}`:String(divisionAnswer(r).count))).toEqual(['3/4','1/2','3/2','2/5','4/3','1/2','12','2','6','8','6','5']);
  expect(()=>resolveDivision(id('division-share-07'))).toThrow();expect(()=>resolveDivision({...id('division-share-01'),mode:'share'})).toThrow();
 });
 it('uses exact fraction equivalence and whole-number count with strict format',()=>{
  const share=resolveDivision(id('division-share-03')),measure=resolveDivision(id('division-measure-01'));
  expect(gradeDivision(share,{numerator:'6',denominator:'4'}).status).toBe('correct');
  expect(gradeDivision(share,{numerator:'2',denominator:'3'}).status).toBe('unequal');
  for(const pair of [['0','2'],['1','0'],['-1','2'],['1.5','1'],['1234567','1']]) expect(gradeDivision(share,{numerator:pair[0],denominator:pair[1]}).status).toBe('malformed');
  expect(gradeDivision(share,{numerator:'',denominator:'2'}).status).toBe('incomplete');
  expect(gradeDivision(measure,{count:'12'}).status).toBe('correct');
  for(const value of ['1/2','12.0','-12','1234567']) expect(gradeDivision(measure,{count:value}).status).toBe('malformed');
  expect(gradeDivision(measure,{count:'3'}).status).toBe('unequal');
 });
 it('retains drafts and help through retry and views without projecting the answer',()=>{
  let state=createDivision(id('division-share-03'));state=edit(state,'numerator','2');state=edit(state,'denominator','3');state=applyDivision(state,{type:'help'});state=applyDivision(state,{type:'check'});
  expect(state.result).toBe('unequal');expect(projectDivision(state).answer).toBeNull();state=applyDivision(state,{type:'view'});expect(state.draft).toMatchObject({numerator:'2',denominator:'3'});expect(state.help).toBe(true);
  state=edit(state,'numerator','6');expect(state.result).toBeNull();state=edit(state,'denominator','4');state=applyDivision(state,{type:'check'});expect(state.status).toBe('resolved');expect(projectDivision(state).answer).toEqual({numerator:'3',denominator:'2'});expect(projectDivision(state).showAlternate).toBe(true);expect(projectDivision(state).representation).toEqual({wholeCount:2,partsPerWhole:2,filledParts:3,rows:2});expect(state.submitted).toEqual({numerator:'6',denominator:'4'});expect(()=>applyDivision(state,{type:'check'})).toThrow();
 });
 it('reconstructs every legal family intent and rejects invalid fields and actions',()=>{
  let state=createDivision(id('division-measure-01'));state=edit(state,'count','3');state=applyDivision(state,{type:'check'});state=applyDivision(state,{type:'help'});state=edit(state,'count','12');state=applyDivision(state,{type:'check'});state=applyDivision(state,{type:'view'});
  expect(projectDivision(state).representation).toEqual({wholeCount:1,partsPerWhole:4,filledParts:4,rows:3});const envelope=createReplayEnvelope(state);expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v32');expect(replayEpisode(envelope)).toEqual(state);expect(()=>replayEpisode({...envelope,schemaVersion:'fractionflow.episode-replay/v31'})).toThrow();expect(()=>replayEpisode({...envelope,extra:true})).toThrow();expect(state.intents.reduce(applyDivision,createDivision(state.identity))).toEqual(state);expect(()=>edit(createDivision(state.identity),'numerator','1')).toThrow();expect(()=>applyDivision(state,{type:'help'})).toThrow();
 });
});
