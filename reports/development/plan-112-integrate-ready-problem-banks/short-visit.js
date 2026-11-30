import '../../../src/app/styles.css';import '../../../src/styles/render.css';
import {withinReviewEnvelope,checkRenderedReviewFit} from './short-visit-fit.js';
import {createFractionFlowApp} from '../../../src/app/app.js';import {makeReviewVisits,restoreReviewVisit} from './short-visit-policy.js';
if(!import.meta.env.DEV)throw new Error('Review preview requires Vite development mode');
const params=new URLSearchParams(location.search),raw=params.get('seed');if(raw!==null&&!/^\d+$/.test(raw))throw new TypeError('Invalid review seed');
const seed=raw===null?crypto.getRandomValues(new Uint32Array(1))[0]:Number(raw),visits=makeReviewVisits(seed);for(const visit of visits)restoreReviewVisit(visit.manifest);
// This isolated review route never accepts deep links: app hash navigation would
// bypass its measured launch gate. Remove the initial fragment before mount and
// consume later hash changes before the app registers its listener.
function stripFragment(){if(location.hash)history.replaceState(null,'',location.pathname+location.search);}
stripFragment();window.addEventListener('hashchange',event=>{event.stopImmediatePropagation();stripFragment();});
const root=document.querySelector('#app'),dialog=document.querySelector('#layout-recovery'),notice=document.querySelector('#recovery-message'),newVisit=document.querySelector('#new-visit');
// Inert storage prevents this review from reading or changing learner records, even if enabled elsewhere.
const noRecord={read:async()=>null,enable:async()=>null,stop:async()=>null,clear:async()=>null,record:async()=>null,reset:async()=>null,close(){}};
const app=createFractionFlowApp({root,practiceTypes:visits.map(v=>v.type),presentationMode:'instant-test',sessionTestHooks:{recordStorage:noRecord}}).mount();
root.querySelectorAll('[data-session-entry],#fractionflow-session-cue,.comparison-record-panel').forEach(e=>e.remove());
const envelope=()=>withinReviewEnvelope({width:innerWidth,height:innerHeight,font:Number.parseFloat(getComputedStyle(document.documentElement).fontSize)});
const measured=()=>checkRenderedReviewFit(root).ok;
let previousFocus=null;function refuse(){if(dialog.open)return;previousFocus=document.activeElement;document.querySelector('#recovery-detail').textContent=(active()?'Your problem is still here. ':'')+'Adjust the window or text size, then check again.';dialog.showModal();}
function active(){return !!app.getState()&&!root.querySelector('.app-episode')?.hasAttribute('hidden');}
function syncNew(){newVisit.hidden=active();}
function recheckActive(){if(active()&&!measured())refuse();}
window.addEventListener('resize',recheckActive);
new ResizeObserver(recheckActive).observe(root);
let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;recheckActive();});}).observe(root,{subtree:true,childList:true,attributes:true,characterData:true});
dialog.addEventListener('cancel',e=>e.preventDefault());document.querySelector('#recheck-layout').addEventListener('click',()=>{if(!(active()?measured():envelope())){notice.textContent='The layout still needs more room.';return;}notice.textContent='';dialog.close();if(previousFocus?.isConnected)previousFocus.focus();else if(active())root.querySelector('.app-episode')?.focus();});document.querySelector('#recovery-exit').addEventListener('click',()=>{dialog.close();root.querySelector('.app-return-button').click();syncNew();});
root.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;const launch=button.matches('[data-practice-type]'),next=button.closest('.plan74-result,.plan78-result,.plan82-result'),back=button.matches('.app-return-button');if(back){queueMicrotask(syncNew);return;}if(!launch&&!next){if(active()&&!measured()){event.preventDefault();event.stopImmediatePropagation();refuse();}return;}if(!envelope()||!measured()){event.preventDefault();event.stopImmediatePropagation();refuse();return;}queueMicrotask(()=>{syncNew();if(active()&&!measured())refuse();});},true);
root.addEventListener('keydown',event=>{if(active()&&!measured()){event.preventDefault();event.stopImmediatePropagation();refuse();}},true);
newVisit.addEventListener('click',()=>{if(!active())location.href=location.pathname;});
window.shortReviewDiagnostics=()=>({seed,manifests:visits.map(v=>structuredClone(v.manifest)),fit:measured(),fitResult:checkRenderedReviewFit(root),state:app.getState()});
