import {describe,it,expect} from 'vitest';
import {PLAN102_RECORDS,identityPlan102,resolvePlan102,validatePlan102Record} from '../src/content/plan102-construct-improper.js';
import {gradePlan102} from '../src/math/plan102-construct-improper.js';
import {createPlan102,applyPlan102,recordPlan102,replayPlan102} from '../src/interaction/plan102-construct-improper.js';
describe('Plan 102 family',()=>{
 it('accepts each authored numerator and preserves unit',()=>{expect(PLAN102_RECORDS.map((r,i)=>gradePlan102(r,['10','9','8','7','8','6'][i]).status)).toEqual(Array(6).fill('correct'));expect(PLAN102_RECORDS[0].denominator).toBe(8);});
 it('rejects altered records and identities',()=>{const r=PLAN102_RECORDS[0];expect(()=>validatePlan102Record({...r,source:{...r.source,remainder:4}})).toThrow();expect(()=>resolvePlan102({...identityPlan102(r),revision:'2'})).toThrow();expect(()=>validatePlan102Record({...r,denominator:4})).toThrow();});
 it('distinguishes input errors and incorrect values',()=>{const r=PLAN102_RECORDS[0];for(const [v,status] of [['','incomplete'],['  ','incomplete'],['-1','malformed'],['1.0','malformed'],['１２','malformed'],['1000','malformed'],['0','unequal'],['9','unequal'],['10','correct']])expect(gradePlan102(r,v).status).toBe(status);});
 it('retains retry, help and view through exact replay',()=>{let s=createPlan102(identityPlan102(PLAN102_RECORDS[4]));for(const intent of [{type:'help'},{type:'edit',value:'7'},{type:'check'},{type:'linear'},{type:'edit',value:'8'},{type:'check'}])s=applyPlan102(s,intent);expect(s.result.status).toBe('correct');expect(replayPlan102(recordPlan102(s))).toEqual(s);expect(()=>applyPlan102(s,{type:'edit',value:'9'})).toThrow();});
});
