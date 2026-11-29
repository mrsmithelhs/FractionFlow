import {describe,it,expect} from 'vitest';
import {PLAN108_MEASURE_R2,PLAN108_MEASURE_R2_TYPE,resolveMeasureR2} from '../src/content/plan108-division-task.js';
import {projectMeasureR2,gradeMeasureR2} from '../src/math/plan108-division.js';
import {createMeasureR2,applyMeasureR2,projectMeasureEpisodeR2} from '../src/interaction/plan108-measure-r2.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
describe('revised measuring',()=>{
 it('keeps nine immutable ordered cases and exact counts',()=>{
  expect(PLAN108_MEASURE_R2_TYPE.items.map(x=>x.id)).toEqual(PLAN108_MEASURE_R2.map(x=>x.itemId));
  expect(PLAN108_MEASURE_R2.map(x=>projectMeasureR2(x).count)).toEqual([12,2,6,3,8,5,6,4,5]);
  expect(()=>projectMeasureR2({total:3,numerator:2,divisor:3})).toThrow();
  expect(()=>resolveMeasureR2({itemId:'division-measure-01',revision:'2'})).toThrow();
 });
 it('projects independent boundaries and rejects denominator shortcut',()=>{
  const [a,b,c]=[3,5,7].map(i=>projectMeasureR2(PLAN108_MEASURE_R2[i]));
  expect([a.meterMarks,a.groupMarks,a.crossings]).toEqual([[0,3,6],[0,2,4,6],[3]]);
  expect([b.meterMarks,b.groupMarks,b.crossings]).toEqual([[0,5,10],[0,2,4,6,8,10],[5]]);
  expect([c.meterMarks,c.groupMarks,c.crossings]).toEqual([[0,4,8,12],[0,3,6,9,12],[4,8]]);
  expect(gradeMeasureR2(PLAN108_MEASURE_R2[3],{count:'6'}).status).toBe('unequal');
  expect(gradeMeasureR2(PLAN108_MEASURE_R2[3],{count:'3'}).status).toBe('correct');
 });
 it('withholds projection, preserves draft and help, and round trips each v34 record',()=>{
  for(const task of PLAN108_MEASURE_R2){
   const id={itemId:task.itemId,revision:'2'};let state=createMeasureR2(id);
   expect(projectMeasureEpisodeR2(state).representation).toBeNull();state=applyMeasureR2(state,{type:'edit',field:'count',value:'0'});state=applyMeasureR2(state,{type:'check'});state=applyMeasureR2(state,{type:'help'});state=applyMeasureR2(state,{type:'view'});expect(state.draft.count).toBe('0');state=applyMeasureR2(state,{type:'edit',field:'count',value:String(projectMeasureR2(task).count)});state=applyMeasureR2(state,{type:'check'});
   const envelope=createReplayEnvelope(state);expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v34');expect(replayEpisode(envelope)).toEqual(state);expect(()=>replayEpisode({...envelope,schemaVersion:'fractionflow.episode-replay/v32'})).toThrow();expect(()=>replayEpisode({...envelope,extra:1})).toThrow();
  }
 });
});
