import {test, expect} from 'vitest';
import {setupMockDOM, teardownMockDOM} from './fixtures/mock-dom.js';
import {createFractionFlowApp} from '../src/app/app.js';
import {PLAN113_TYPES} from '../src/app/plan113-catalog.js';
import {resolveMixedAdditionPreview} from '../src/app/plan113-mixed-preview.js';
import {replayEpisode} from '../src/interaction/replay.js';

const f=(n,d)=>({kind:'fraction',numerator:String(n),denominator:String(d)});
test('preview traverses canonical identities and replay, then returns; the sample does not change the sequence',()=>{
 const doc=setupMockDOM(),make=doc.createElement.bind(doc);
 doc.createElement=tag=>{const el=make(tag);el.append=(...children)=>children.forEach(c=>el.appendChild(c));return el;};
 const root=doc.createElement('div');doc.body.appendChild(root);
 const app=createFractionFlowApp({root,practiceTypes:PLAN113_TYPES,plan112Review:true,plan113Review:true,mixedAdditionReview:true,reviewStartIndex:18,presentationMode:'instant-test'}).mount();
 try {
  root.querySelector('[data-entry-chooser]').click();
  expect(root.querySelector('[data-entry-role="browse"][data-practice-type="like-denominator-addition"]')).toBeNull();
  expect(root.querySelector('[data-entry-role="browse"][data-practice-type="sum-under-one"]')).toBeNull();
  root.querySelector('[data-practice-type="mixed-addition-preview"]').click();
  expect(root.querySelector('.app-episode').hasAttribute('data-mixed-addition-preview')).toBe(true);
  app.dispatch({type:'acknowledge-encounter'});
  app.dispatch({type:'submit-notice',matchesUnits:false});
  expect(app.getState().beat).toBe('notice');
  root.querySelector('.app-restart-button').click();
  expect(app.getState().beat).toBe('encounter');
  const seq=resolveMixedAdditionPreview(PLAN113_TYPES);
  const actions=[
   [{type:'acknowledge-encounter'},{type:'submit-notice',matchesUnits:true},{type:'submit-operation-result',proposed:f(5,7)}],
   [{type:'acknowledge-encounter'},{type:'select-renaming-side',side:'left'},{type:'submit-equivalent-form',proposed:f(4,8)},{type:'submit-operation-result',proposed:f(7,8)}],
   [{type:'acknowledge-encounter'},{type:'submit-equivalent-form',proposed:f(8,12)},{type:'submit-equivalent-form',proposed:f(3,12)},{type:'submit-operation-result',proposed:f(11,12)}],
   [{type:'acknowledge-encounter'},{type:'submit-notice',matchesUnits:true},{type:'submit-operation-result',proposed:f(22,24)}],
  ];
  for(let i=0;i<4;i++) {
   expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(seq[i].type.items[seq[i].index].id);
   for(const action of actions[i])app.dispatch(action);
   expect(app.getState().beat).toBe('resolve');
   expect(replayEpisode(app.getReplayEnvelope())).toEqual(app.getState());
   const button=[...root.querySelectorAll('.app-visual-view .active-beat-controls button')].find(x=>x.textContent===(i===3?'Back to start':'Next problem'));
   expect(button).toBeTruthy();button.click();
   if(i===0) {button.click();expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(seq[1].type.items[seq[1].index].id);}
  }
  expect(root.querySelector('.app-entry-page').hasAttribute('hidden')).toBe(false);
  expect(root.querySelector('.app-episode').hasAttribute('data-mixed-addition-preview')).toBe(false);
 } finally {app.destroy();teardownMockDOM();}
});
test('resolver rejects missing or duplicate source identities',()=>{
 expect(()=>resolveMixedAdditionPreview([])).toThrow();
 expect(()=>resolveMixedAdditionPreview([...PLAN113_TYPES,PLAN113_TYPES.find(t=>t.id==='sum-under-one')])).toThrow();
});
test('ordinary Plan 113 chooser remains separate and historical types cannot be substituted',()=>{
 const doc=setupMockDOM(),make=doc.createElement.bind(doc);
 doc.createElement=tag=>{const el=make(tag);el.append=(...children)=>children.forEach(c=>el.appendChild(c));return el;};
 const root=doc.createElement('div');doc.body.appendChild(root);
 const app=createFractionFlowApp({root,practiceTypes:PLAN113_TYPES,plan112Review:true,plan113Review:true,presentationMode:'instant-test'}).mount();
 try {expect(root.querySelector('[data-practice-type="mixed-addition-preview"]')).toBeNull();expect(root.querySelector('[data-practice-type="sum-under-one"]')).toBeTruthy();expect(root.querySelector('[data-practice-type="like-denominator-addition"]')).toBeTruthy();}
 finally {app.destroy();teardownMockDOM();}
 const altered=PLAN113_TYPES.map(t=>t.id==='sum-under-one'?{...t,setRevision:'7'}:t);
 expect(()=>resolveMixedAdditionPreview(altered)).toThrow();
});
