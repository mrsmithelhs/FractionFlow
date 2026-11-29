import {describe,it,expect} from 'vitest';
import {parsePlan101Decimal,parsePlan101Fraction,gradePlan101} from '../src/math/plan101-decimal.js';
import {PLAN101_RECORDS,resolvePlan101,plan101CapacityKeys} from '../src/content/plan101-decimal-task.js';
import {createPlan101,applyPlan101,recordPlan101,replayPlan101} from '../src/interaction/plan101-decimal-episode.js';
describe('Plan 101',()=>{
 it('classifies bounded input and grades equivalent forms exactly',()=>{
  for(const x of ['', '.5','5.']) expect(parsePlan101Decimal(x).status).toBe('incomplete');
  for(const x of ['-0.5','0,5','0.1234567','1e0','0. 5']) expect(parsePlan101Decimal(x).status).toBe('malformed');
  expect(parsePlan101Fraction('1','0').status).toBe('malformed'); expect(parsePlan101Fraction('','2').status).toBe('incomplete');
  const half=PLAN101_RECORDS.find(r=>r.itemId==='p101-4-fd'); for(const decimal of ['0.5','0.50','00.500']) expect(gradePlan101(half,{decimal}).status).toBe('correct');
  const six=PLAN101_RECORDS.find(r=>r.itemId==='p101-3-df'); expect(gradePlan101(six,{numerator:'3',denominator:'50'}).status).toBe('correct'); expect(gradePlan101(six,{numerator:'6',denominator:'10'}).status).toBe('unequal');
 });
 it('pins identities and proves distinct capacity',()=>{expect(new Set(plan101CapacityKeys()).size).toBe(99); expect(()=>resolvePlan101({itemId:'p101-1-fd',revision:'2'})).toThrow(); expect(()=>resolvePlan101({itemId:'p101-1-fd',revision:'1',source:'altered'})).toThrow();});
 it('replays drafts, help, retry and submitted spelling',()=>{let s=createPlan101({itemId:'p101-3-df',revision:'1'}); for(const i of [{type:'edit',field:'numerator',value:'3'},{type:'help'},{type:'linear'},{type:'edit',field:'denominator',value:'10'},{type:'check'},{type:'edit',field:'denominator',value:'50'},{type:'check'}]) s=applyPlan101(s,i); expect(s.result).toEqual({status:'correct',submitted:'3/50'}); expect(replayPlan101(recordPlan101(s))).toEqual(s);});
});
import { plan101Example } from '../src/math/plan101-example.js';
import { createFraction, equalFractions } from '../src/math/fraction.js';

describe('worked example',()=>{
 it('never equals the active value, including equivalent trailing-zero spellings',()=>{
  const tasks=[...PLAN101_RECORDS, {direction:'decimal-to-fraction',source:{decimal:'0.10'}}, {direction:'fraction-to-decimal',source:{numerator:10,denominator:100}}, {direction:'decimal-to-fraction',source:{decimal:'0.01'}}];
  for(const task of tasks){ const example=plan101Example(task); const source=task.direction==='fraction-to-decimal' ? createFraction(BigInt(task.source.numerator),BigInt(task.source.denominator)) : parsePlan101Decimal(task.source.decimal).value; expect(equalFractions(source,parsePlan101Decimal(example.decimal).value)).toBe(false); }
 });
});
