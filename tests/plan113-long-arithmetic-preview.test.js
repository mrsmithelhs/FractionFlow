import {test,expect} from 'vitest';
import {setupMockDOM,teardownMockDOM} from './fixtures/mock-dom.js';
import {createFractionFlowApp} from '../src/app/app.js';
import {PLAN113_TYPES} from '../src/app/plan113-catalog.js';
import {LONG_ADDITION_PREVIEW,LONG_SUBTRACTION_PREVIEW,resolveLongArithmeticPreview} from '../src/app/plan113-mixed-preview.js';
import {replayEpisode} from '../src/interaction/replay.js';

const fraction=(n,d)=>({kind:'fraction',numerator:String(n),denominator:String(d)});
function run(operation, rows) {
 const doc=setupMockDOM(),make=doc.createElement.bind(doc);
 doc.createElement=tag=>{const el=make(tag);el.append=(...children)=>children.forEach(c=>el.appendChild(c));return el;};
 const root=doc.createElement('div');doc.body.appendChild(root);
 const app=createFractionFlowApp({root,practiceTypes:PLAN113_TYPES,plan112Review:true,plan113Review:true,longArithmeticReview:true,reviewStartIndex:18,presentationMode:'instant-test'}).mount();
 try {
  const chooser=root.querySelector('[data-entry-chooser]');if(chooser.getAttribute('aria-expanded')==='false')chooser.click();
  for(const id of ['sum-under-one','like-denominator-addition','like-denominator-subtraction','unlike-denominator-subtraction','long-add-preview','long-subtract-preview']) expect(root.querySelector(`[data-practice-type="${id}"]`)).toBeTruthy();
  root.querySelector(`[data-practice-type="long-${operation}-preview"]`).click();
  for(let i=0;i<rows.length;i++) {
   expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(rows[i][1]);
   if(i===2) {root.querySelector('.app-restart-button').click();expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(rows[i][1]);}
   let guard=0;
   while(app.getState().beat!=='resolve' && guard++<12) {
    const s=app.getState(),ctx=s.taskContext,forms=s.content.operands;
    const d=Number(ctx?.targetDenominator || forms.left.initialForm.denominator);
    const converted=side=>{const x=forms[side].initialForm;return Number(x.numerator)*d/Number(x.denominator);};
    if(s.beat==='encounter')app.dispatch({type:s.episodeDefinition.id==='phase-3-like-denominator-takeaway-subtraction'?'mark-subtrahend-amount':'acknowledge-encounter'});
    else if(s.beat==='notice')app.dispatch({type:'submit-notice',matchesUnits:true});
    else if(s.beat==='decide')app.dispatch({type:'select-renaming-side',side:ctx.requiredSides[0]});
    else if(s.beat==='transform') {
     const side=s.expectedResponse.target,n=converted(side);
     if(ctx.patternId?.includes('inspect')) {
      const c=ctx.candidates[side],valid=Number(c.numerator)*Number(forms[side].initialForm.denominator)===Number(forms[side].initialForm.numerator)*Number(c.denominator);
      app.dispatch(valid?{type:'keep-inspected-form'}:{type:'repair-inspected-form',numerator:String(n)});
     } else app.dispatch({type:'submit-equivalent-form',proposed:fraction(n,d)});
    } else if(s.beat==='operate')app.dispatch({type:operation==='add'?'submit-operation-result':'submit-subtraction-result',proposed:fraction(converted('left')+(operation==='add'?1:-1)*converted('right'),d)});
    else throw new Error(`Unexpected beat ${s.beat}`);
   }
   expect(app.getState().beat,rows[i][1]).toBe('resolve');
   expect(replayEpisode(app.getReplayEnvelope())).toEqual(app.getState());
   const button=[...root.querySelectorAll('.app-visual-view .active-beat-controls button')].find(x=>x.textContent===(i===rows.length-1?'Back to start':'Next problem'));
   expect(button,rows[i][1]).toBeTruthy();button.click();
   if(i===0) {button.click();expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(rows[1][1]);}
  }
  expect(root.querySelector('.app-entry-page').hasAttribute('hidden')).toBe(false);
 } finally {app.destroy();teardownMockDOM();}
}
test('all 12 addition records retain canonical replay and ordered progression',()=>run('add',LONG_ADDITION_PREVIEW));
test('all 12 subtraction records retain canonical replay and ordered progression',()=>run('subtract',LONG_SUBTRACTION_PREVIEW));
test('long manifest rejects fixture and version substitution',()=>{
 expect(()=>resolveLongArithmeticPreview([], 'add')).toThrow();
 const changed=PLAN113_TYPES.map(t=>t.id==='sum-under-one'?{...t,items:t.items.map((x,i)=>i===0?{...x,fixtureId:'wrong'}:x)}:t);
 expect(()=>resolveLongArithmeticPreview(changed,'add')).toThrow();
});
test('the reviewed order stays exact and retains the accepted four-item opening',()=>{
 expect(LONG_ADDITION_PREVIEW.map(r=>r[1])).toEqual(['plan113-like-add-01','nested-one-half-plus-three-eighths','two-thirds-plus-one-fourth','plan113-like-add-19','plan113-like-add-03','one-half-plus-one-third','plan113-like-add-10','plan35-identify-half-three-tenths-10','plan35-construct-half-fifth-10','plan113-like-add-05','one-third-plus-one-fourth','plan113-like-add-07']);
 expect(LONG_SUBTRACTION_PREVIEW.map(r=>r[1])).toEqual(['takeaway-8-5-minus-2','plan40-identify-five-sixths-one-third-6','plan85-takeaway-05','plan40-construct-half-fifth-10','plan40-inspect-two-thirds-one-fourth-12','plan85-takeaway-06','plan85-isolated-identify-three-fourths-one-half-4','plan85-takeaway-24','plan85-takeaway-13','plan85-isolated-construct-five-sixths-one-fourth-12','plan85-takeaway-23','plan85-isolated-inspect-four-fifths-one-half-10']);
});
test('four focused choices still open their canonical first records in long mode',()=>{
 const doc=setupMockDOM(),make=doc.createElement.bind(doc);
 doc.createElement=tag=>{const el=make(tag);el.append=(...children)=>children.forEach(c=>el.appendChild(c));return el;};
 const root=doc.createElement('div');doc.body.appendChild(root);
 const app=createFractionFlowApp({root,practiceTypes:PLAN113_TYPES,plan112Review:true,plan113Review:true,longArithmeticReview:true,presentationMode:'instant-test'}).mount();
 try {for(const id of ['sum-under-one','like-denominator-addition','like-denominator-subtraction','unlike-denominator-subtraction']) {
  const chooser=root.querySelector('[data-entry-chooser]');if(chooser.getAttribute('aria-expanded')==='false')chooser.click();
  root.querySelector(`[data-practice-type="${id}"]`).click();
  expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe(PLAN113_TYPES.find(type=>type.id===id).items[0].id);
  root.querySelector('.app-return-button').click();
 }} finally {app.destroy();teardownMockDOM();}
});
