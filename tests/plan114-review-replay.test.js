import {describe,it,expect} from 'vitest';
import {MEASURE_TIER_14,MEASURE_FIT_PROBES,SHARING_PROTOTYPE} from '../src/content/plan108-measure-prototype.js';
import {PLAN114_PREVIEW_TYPES,parsePlan114Preview} from '../src/app/plan114-preview.js';
import {PRACTICE_TYPES} from '../src/app/practice-types.js';
import {createMeasurePrototype,applyMeasurePrototype} from '../src/interaction/plan108-measure-prototype.js';
import {createSharingPrototype,applySharingPrototype} from '../src/interaction/plan108-sharing-prototype.js';
import {measurePrototypeProjection} from '../src/math/plan108-measure-prototype.js';
import {divisionAnswer} from '../src/math/plan108-division.js';
import {createReplayEnvelope,replayEpisode} from '../src/interaction/replay.js';
describe('Plan 114 review isolation and replay',()=>{
 it('keeps distinct 14, 4 and 31 sets out of ordinary chooser',()=>{expect(Object.values(PLAN114_PREVIEW_TYPES).map(x=>x.items.length)).toEqual([14,4,31]);for(const type of Object.values(PLAN114_PREVIEW_TYPES))expect(PRACTICE_TYPES.some(x=>x.id===type.id)).toBe(false);});
 it('round trips each exact identity and rejects tampering and historical schema reuse',()=>{for(const task of [...MEASURE_TIER_14,...MEASURE_FIT_PROBES,...SHARING_PROTOTYPE]){let id={itemId:task.itemId,revision:task.revision},sharing=task.mode==='share',s=sharing?createSharingPrototype(id):createMeasurePrototype(id),apply=sharing?applySharingPrototype:applyMeasurePrototype;if(sharing){const a=divisionAnswer(task);s=apply(s,{type:'edit',field:'numerator',value:a.numerator});s=apply(s,{type:'edit',field:'denominator',value:a.denominator});}else s=apply(s,{type:'edit',field:'count',value:String(measurePrototypeProjection(task).count)});s=apply(s,{type:'check'});const env=createReplayEnvelope(s);expect(env.schemaVersion).toBe(`fractionflow.episode-replay/v${sharing?'38':'37'}`);expect(replayEpisode(env)).toEqual(s);expect(()=>replayEpisode({...env,extra:true})).toThrow();expect(()=>replayEpisode({...env,schemaVersion:`fractionflow.episode-replay/v${sharing?'32':'34'}`})).toThrow();expect(()=>replayEpisode({...env,schemaVersion:'fractionflow.episode-replay/v36'})).toThrow();}});
});

it('gates query parsing to DEV, supported tiers, range and unambiguous entry',()=>{const p=q=>new URLSearchParams(q);expect(parsePlan114Preview(p('review-plan114=share&sample=31'),true)).toEqual({mode:'share',sample:31});expect(parsePlan114Preview(p('review-plan114=share&sample=31'),false)).toBeNull();for(const q of ['review-plan114=share&sample=32','review-plan114=stress&sample=0','review-plan114=narrow&sample=1.5','review-plan114=bogus','review-plan114=share&review-plan113=1','review-plan114=share&review-wave=106-line'])expect(parsePlan114Preview(p(q),true)).toBeNull();});
