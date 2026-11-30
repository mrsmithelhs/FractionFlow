import {test,expect} from 'vitest';
import {setupMockDOM,teardownMockDOM} from './fixtures/mock-dom.js';
import {createFractionFlowApp} from '../src/app/app.js';
import {PLAN113_TYPES} from '../src/app/plan113-catalog.js';
import {replayEpisode} from '../src/interaction/replay.js';

function mounted(options={}) {
 const doc=setupMockDOM(),make=doc.createElement.bind(doc);
 doc.createElement=tag=>{const el=make(tag);el.append=(...children)=>children.forEach(c=>el.appendChild(c));el.insertBefore=(child,before)=>{if(child.parentNode)child.parentNode.removeChild(child);const index=el.children.indexOf(before);el.children.splice(index,0,child);child.parentNode=el;return child;};return el;};
 const root=doc.createElement('div');doc.body.appendChild(root);
 const app=createFractionFlowApp({root,practiceTypes:PLAN113_TYPES,plan112Review:true,plan113Review:true,housePairReview:true,presentationMode:'instant-test',...options}).mount();
 return {root,app,done:()=>{app.destroy();teardownMockDOM();}};
}
function choose(root,id) {const chooser=root.querySelector('[data-entry-chooser]');if(chooser.getAttribute('aria-expanded')==='false')chooser.click();root.querySelector(`[data-practice-type="${id}"]`).click();}
test('unlike addition keeps Help before local Check and preserves a helper draft on view switch',()=>{
 const {root,app,done}=mounted();try {
  choose(root,'sum-under-one');
  expect(root.querySelector('.app-episode').getAttribute('data-house-pair-preview')).toBe('sum-under-one');
  app.dispatch({type:'acknowledge-encounter'});
  const host=root.querySelector('.app-visual-view');
  const button=host.querySelector('.control-submit-btn'),help=host.querySelector('.app-secondary-button');
  expect(button.textContent).toBe('Check');expect(help.parentNode).toBe(button.parentNode);
  expect([...button.parentNode.children].indexOf(help)).toBeLessThan([...button.parentNode.children].indexOf(button));
  help.click();
  const input=root.querySelector('#transform-help-multiplier-left');expect(input).toBeTruthy();input.value='4';
  root.querySelector('.app-view-toggle').click();
  expect(root.querySelector('#linear-transform-help-multiplier-left').value).toBe('4');
  expect(replayEpisode(app.getReplayEnvelope())).toEqual(app.getState());
  root.querySelector('.app-return-button').click();
  expect(root.querySelector('.app-episode').hasAttribute('data-house-pair-preview')).toBe(false);
 }finally{done();}
});
test('comparison success follows model and adjacent distance is not marked',()=>{
 const {root,app,done}=mounted({reviewStartIndex:10});try {
  choose(root,'symbolic-fraction-comparison');app.dispatch({type:'submit-fraction-comparison',proposed:'>'});
  const verification=root.querySelector('.app-visual-view .plan45-verification');
  expect(verification.children[0].classList.contains('plan45-model-pair')).toBe(true);
  expect(verification.children[1].classList.contains('house-success')).toBe(true);
  expect(replayEpisode(app.getReplayEnvelope())).toEqual(app.getState());
  root.querySelector('.app-return-button').click();choose(root,'fraction-distance');
  expect(root.querySelector('.app-episode').hasAttribute('data-house-pair-preview')).toBe(false);
 }finally{done();}
});
