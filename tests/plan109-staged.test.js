import {describe,it,expect} from 'vitest';
import {PLAN109_STAGED_TYPES,resolveStaged,createStaged,applyStaged,projectStaged} from '../src/interaction/plan109-staged.js';
import {createPlan109,applyPlan109} from '../src/interaction/plan109-decimal-episode.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
const make=id=>createStaged({itemId:id,revision:'2'}),edit=(s,field,value)=>applyStaged(s,{type:'edit',field,value}),check=s=>applyStaged(s,{type:'check'});
describe('staged decimal conversion',()=>{
 for(const [den,n,decimal] of [['10','4','0.4'],['100','40','0.40']])it(`accepts 2/5 through ${den}`,()=>{let s=make('p109-fd-05');s=check(edit(s,'choice',den));expect(s.stage).toBe('rename');s=applyStaged(s,{type:'help'});s=edit(s,'numerator','3');s=check(s);expect(s.result).toBe('unequal');expect(s.draft.numerator).toBe('3');s=applyStaged(s,{type:'view'});expect(s.help).toBe(true);s=check(edit(s,'numerator',n));expect(s.stage).toBe('decimal');s=check(edit(s,'decimal',decimal));expect(s.stage).toBe('done');const envelope=createReplayEnvelope(s);expect(envelope.schemaVersion).toContain('v30');expect(replayEpisode(envelope)).toEqual(s);});
 it('rejects invalid denomination and keeps prior work',()=>{let s=make('p109-fd-20');s=check(edit(s,'choice','10'));expect(s.stage).toBe('denominator');s=check(edit(s,'choice','100'));expect(s.stage).toBe('rename');expect(projectStaged(s).help).toContain('20 × 5');expect(()=>edit(s,'decimal','0.35')).toThrow();});
 for(const [n,d] of [['3','4'],['75','100']])it(`accepts 0.75 as ${n}/${d}`,()=>{let s=make('p109-df-13');s=check(edit(s,'choice','hundredths'));s=edit(edit(s,'fractionNumerator',n),'fractionDenominator',d);s=check(s);expect(s.stage).toBe('done');expect(projectStaged(s).success.submitted).toEqual({numerator:n,denominator:d});});
 it('keeps historical v29 reconstruction and refuses stage jumps',()=>{
  let old=createPlan109({itemId:'p109-fd-05',revision:'1'});old=applyPlan109(old,{type:'edit',field:'decimal',value:'0.4'});old=applyPlan109(old,{type:'check'});const replay=createReplayEnvelope(old);expect(replay.schemaVersion).toContain('v29');expect(replayEpisode(replay)).toEqual(old);
  expect(()=>replayEpisode({schemaVersion:'fractionflow.episode-replay/v30',identity:old.identity,learnerIntents:[]})).toThrow();expect(()=>edit(make('p109-fd-05'),'decimal','0.4')).toThrow();
 });
 it('supports twentieths and direct hundredths without leaking prior to rename',()=>{
  for(const id of ['p109-fd-20','p109-fd-32']){let s=make(id);expect(projectStaged(s).success).toBeNull();s=check(edit(s,'choice','100'));const answer=id.endsWith('20')?'35':'5';s=check(edit(s,'numerator',answer));expect(s.stage).toBe('decimal');expect(s.renamed).toBe(answer);}
  expect(make('p109-fd-11').stage).toBe('decimal');
 });
 it('completes every admitted record with an exact place-value response',()=>{
  for(const type of PLAN109_STAGED_TYPES)for(const item of type.items){const task=resolveStaged({itemId:item.id,revision:'2'});let s=make(item.id);
   if(task.direction==='fraction-to-decimal'){
    const {numerator:n,denominator:d}=task.source;if(s.stage==='denominator'){const target=10%d===0?10:100;s=check(edit(s,'choice',String(target)));s=check(edit(s,'numerator',String(n*target/d)));}
    const count=n*100/d;const decimal=`0.${String(count).padStart(2,'0')}`;s=check(edit(s,'decimal',decimal));
   }else{const digits=task.source.decimal.split('.')[1],unit=digits.length===1?'tenths':'hundredths';s=check(edit(s,'choice',unit));s=edit(edit(s,'fractionNumerator',String(Number(digits))),'fractionDenominator',String(10**digits.length));s=check(s);}
   expect(s.stage).toBe('done');expect(replayEpisode(createReplayEnvelope(s))).toEqual(s);
  }
 });
 it('uses original trailing zero for unit and enforces v30 identity',()=>{let s=make('p109-df-08');s=check(edit(s,'choice','tenths'));expect(s.result).toBe('unequal');s=check(edit(s,'choice','hundredths'));expect(s.stage).toBe('fraction');expect(()=>createStaged({itemId:'p109-df-08',revision:'1'})).toThrow();});
});
