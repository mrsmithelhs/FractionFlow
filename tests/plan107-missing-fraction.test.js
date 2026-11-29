import {test,expect} from 'vitest';
import {PLAN107_RECORDS} from '../src/content/plan107-missing-fraction-task.js';
import {gradePlan107} from '../src/math/plan107-missing-fraction.js';
import {createPlan107,applyPlan107} from '../src/interaction/plan107-missing-fraction-episode.js';
import {prepareProgressionTransaction} from '../src/app/app.js';
import {PLAN107_TYPE} from '../src/content/plan107-missing-fraction-task.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
const grade=(i,n,d)=>gradePlan107(PLAN107_RECORDS[i],{numerator:n,denominator:d}).status;
test('all six exact relations and equivalents',()=>{for(const [i,n,d] of [[0,'14','24'],[1,'6','8'],[2,'3','8'],[3,'1','2'],[4,'0','6'],[5,'2','8']])expect(grade(i,n,d)).toBe('correct');expect(grade(5,'5','4')).toBe('unequal');});
test('zero, incomplete, malformed and bounds remain distinct',()=>{expect(grade(4,'0','')).toBe('correct');expect(grade(4,'0','0')).toBe('zero-denominator');expect(grade(4,'','')).toBe('incomplete');expect(grade(4,'1','')).toBe('incomplete');expect(grade(4,'','3')).toBe('incomplete');expect(grade(4,'x','1')).toBe('malformed');expect(grade(4,'0000000','1')).toBe('range');expect(grade(4,'000000','1')).toBe('correct');});
test('replay preserves draft, help, error and successful submitted equivalent',()=>{let s=createPlan107({itemId:'p107-part-unlike',revision:'1'});for(const intent of [{type:'edit',field:'numerator',value:'1'},{type:'help'},{type:'check'},{type:'edit',field:'numerator',value:'14'},{type:'edit',field:'denominator',value:'24'},{type:'check'}])s=applyPlan107(s,intent);const e=createReplayEnvelope(s);expect(e.schemaVersion).toContain('v31');expect(replayEpisode(e)).toEqual(s);expect(s.submitted).toEqual({numerator:'14',denominator:'24'});expect(()=>applyPlan107(s,{type:'check'})).toThrow();expect(()=>replayEpisode({...e,identity:{itemId:'p107-nope',revision:'1'}})).toThrow();});

test('resolved response can prepare the next registered episode',()=>{let s=createPlan107({itemId:'p107-part-unlike',revision:'1'});for(const intent of [{type:'edit',field:'numerator',value:'7'},{type:'edit',field:'denominator',value:'12'},{type:'check'}])s=applyPlan107(s,intent);const result=prepareProgressionTransaction({currentState:s,practiceType:PLAN107_TYPE,activeIndex:0,actionKind:'advance',prepareDestination:(type,index)=>({item:type.items[index],instance:null,state:createPlan107({itemId:type.items[index].id,revision:'1'})})});expect(result.ok).toBe(true);});
