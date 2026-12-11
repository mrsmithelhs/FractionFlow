import { createPlan100Episode, updatePlan100Episode, plan100Explanation, plan100GroupingProjection } from '../interaction/plan100-products.js';
import { stackFractions } from './review-fractions.js';
import { bindNumericEnterCheck } from './numeric-enter-check.js';
const el=(tag,text,attrs={})=>{const e=document.createElement(tag); if(text!==null)e.textContent=text; for(const [k,v] of Object.entries(attrs)) e.setAttribute(k,v); return e;};
// A scattered set avoids suggesting a particular grouping or selected subset.
const counterPositions=[[60,45],[155,90],[255,60],[100,135],[230,140],[189,46],[83,72],[28,27],[166,62],[228,74],[127,146],[286,133],[286,65],[284,91],[37,139],[262,105],[172,140],[79,160],[64,114],[217,113],[243,27],[182,91],[137,72],[133,114],[90,25],[108,62],[287,24],[25,101],[166,113],[256,133]];
function setPicture(quantity) {
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 320 180'); svg.setAttribute('class','p100-set-picture');
 svg.setAttribute('role','img'); svg.setAttribute('aria-label',`${quantity} ungrouped counters.`);
 for(const [cx,cy] of counterPositions.slice(0,quantity)) { const circle=document.createElementNS('http://www.w3.org/2000/svg','circle'); circle.setAttribute('cx',cx); circle.setAttribute('cy',cy); circle.setAttribute('r','8'); svg.append(circle); }
 return svg;
}
function arrangeCounters(svg, projection) {
 const dots=svg.querySelectorAll('circle');
 const offsets=[[0,0],[-14,-12],[14,-12],[-14,12],[14,12],[0,22]];
 for (const [groupIndex, group] of projection.groups.entries()) for (const [index, dotIndex] of group.entries()) {
  // The admitted recipe allows up to 15 counters in a group; compact those
  // larger clusters instead of assuming the current records' maximum of six.
  const compact=group.length>offsets.length;
  const offset=compact ? [(index%5-2)*14,(Math.floor(index/5)-1)*14] : offsets[index];
  const center=compact ? [320*(groupIndex+.5)/projection.groups.length,90] : [40+(groupIndex%4)*80,40+Math.floor(groupIndex/4)*90];
  const [x,y]=projection.grouped ? [center[0]+offset[0],center[1]+offset[1]] : counterPositions[dotIndex];
  dots[dotIndex].setAttribute('cx',x); dots[dotIndex].setAttribute('cy',y);
  dots[dotIndex].setAttribute('r',projection.grouped && compact?'6':'8');
 }
 svg.setAttribute('aria-label',projection.grouped?projection.summary:`${dots.length} ungrouped counters.`);
}
function animateCounters(svg, previous) {
 if(!previous || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 svg.querySelectorAll('circle').forEach((dot,index)=>{
  const dx=previous[index][0]-Number(dot.getAttribute('cx'));
  const dy=previous[index][1]-Number(dot.getAttribute('cy'));
  dot.animate([{transform:`translate(${dx}px, ${dy}px)`},{transform:'translate(0px, 0px)'}],{duration:320,easing:'ease-in-out'});
 });
}
export function mountPlan100(root,{kind,record,onNext=()=>{},initialState,applyIntent,nextLabel='Next problem'}) {
 let state=initialState ?? createPlan100Episode(kind,record,kind==='product'?'structured':'grouping');
 const picture=kind==='set'?setPicture(record.quantity):null;
 const live=el('p','',{class:'p100-announcement','aria-live':'polite','aria-atomic':'true'});
 const dispatch=a=>{const previous=a.type==='group' && state.view==='visual' ? [...picture.querySelectorAll('circle')].map(dot=>[Number(dot.getAttribute('cx')),Number(dot.getAttribute('cy'))]) : null; state=applyIntent ? applyIntent(a) : updatePlan100Episode(state,a); draw(); stackFractions(root); if(a.type==='group' && state.view==='visual') animateCounters(picture,previous); const target=a.type==='check' ? (state.status==='accepted'?'next':'check') : a.type==='form'?'form':a.type==='view'?(a.view==='visual'?'linear':'visual'):a.type==='help'?'help':a.type==='group'?'group':null; if(target) root.querySelector(`[data-focus="${target}"]`)?.focus(); if(a.type==='group' && state.grouped) requestAnimationFrame(()=>{if(state.grouped && live.isConnected) live.textContent=plan100GroupingProjection(state).summary;});};
 function draw(){
  root.replaceChildren(); const r=record, accepted=state.status==='accepted';
  root.append(el('h1',kind==='product'?`How long are ${r.quantity} lengths that each measure ${r.a}/${r.b} meter?`:`What is ${r.a}/${r.b} of ${r.quantity} counters?`));
  const view=state.view==='visual'?'linear':'visual'; const toggle=el('button',view==='linear'?'Read the steps':'Show the picture',{type:'button','data-focus':view}); toggle.addEventListener('click',()=>dispatch({type:'view',view})); root.append(toggle);
  if(state.view==='visual' && kind==='product') { const figure=el('div',null,{class:'reference',role:'img','aria-label':`One length is ${r.a} of ${r.b} equal parts of one meter. There are ${r.quantity} equal lengths.`}); for(let i=0;i<r.b;i++)figure.append(el('span',null,{class:i<r.a?'part filled':'part'})); root.append(el('p','One length, shown against one meter:'),figure,el('p',`${r.quantity} equal lengths`)); }
  else if(state.view==='visual' && kind==='set' && !accepted) { arrangeCounters(picture,plan100GroupingProjection(state)); root.append(picture); }
  else if(state.view==='linear' && (kind==='product' || !accepted)) root.append(el('p',kind==='product'?`One length is ${r.a}/${r.b} of one meter. There are ${r.quantity} equal lengths.`:`Make ${r.b} equal groups. Work out how many counters go in one group, then find the total in ${r.a} of those groups.`));
  if(kind==='set' && !accepted) {
   const group=el('button','Group counters',{type:'button','aria-pressed':String(state.grouped),'data-focus':'group'}); group.addEventListener('click',()=>dispatch({type:'group'})); root.append(group);
   if(state.grouped && state.view==='linear') root.append(el('p',plan100GroupingProjection(state).summary));
   live.textContent=''; root.append(live);
  }
  if(accepted){
   const result=el('section',null,{'aria-live':'polite'}); result.append(el('p',"That's right.",{class:'plan50-success'}));
   if(kind==='set'){const {count,perGroup:per}=plan100Explanation(kind,r.a,r.b,r.quantity); result.append(el('p',`${r.quantity} counters split into ${r.b} equal groups make ${per} counters in each group. Taking ${r.a} groups gives ${count} counters.`)); if(state.view==='visual'){const group=el('div',null,{class:'groups p100-set-groups','aria-hidden':'true'}); for(let i=0;i<r.b;i++){const g=el('div',null,{class:'group'+(i<r.a?' selected':'')}); g.append(el('span',i<r.a?'Taken':'Not taken')); const dots=el('div',null,{class:'p100-group-counters'}); for(let j=0;j<per;j++)dots.append(el('span','●',{class:'counter'})); g.append(dots); group.append(g);} result.append(group);}}
   else {const v=plan100Explanation(kind,r.a,r.b,r.quantity), q=v.whole, rem=v.remainder; const form=rem==='0'?q:q==='0'?`${v.numerator}/${v.denominator}`:`${q} ${rem}/${v.denominator}`; result.append(el('p',`${r.quantity} × ${r.a}/${r.b} = ${form} meters. ${r.b} pieces of size 1/${r.b} make one meter.`));}
   const next=el('button',nextLabel,{type:'button','data-focus':'next'});next.classList.add('fraction-control','control-btn');next.addEventListener('click',onNext); result.append(next);root.append(result);return;
  }
  const inputs=kind==='set'?[['count','How many counters?','How many counters?']]:[['whole','Wholes','Whole number'],['numerator','Top','Top (numerator)'],['denominator','Bottom','Bottom (denominator)']];
  const composing=new Set(), answerInputs=[];
  const fieldset=el('div',null,{class:kind==='product'?'p100-structured':'fields'});for(const [name,labelText,accessibleName] of inputs){const label=el('label',labelText,{class:`p100-${name}`});const input=el('input',null,{type:'text',inputmode:'numeric',autocomplete:'off','aria-label':accessibleName});input.value=state.fields[name];input.addEventListener('compositionstart',()=>composing.add(input));input.addEventListener('compositionend',()=>composing.delete(input));input.addEventListener('input',()=>{const action={type:'edit',name,value:input.value};state=applyIntent?applyIntent(action):updatePlan100Episode(state,action); const f=root.querySelector('[role=status]');if(f)f.textContent='';});label.append(input);fieldset.append(label);answerInputs.push(input);} root.append(fieldset);
  const help=el('button',state.help?'Close help':'Need help?',{type:'button','aria-expanded':String(state.help),'data-focus':'help'});help.classList.add('fraction-control','app-secondary-button');help.addEventListener('click',()=>dispatch({type:'help'}));root.append(help);
  if(state.help)root.append(el('p',kind==='set'?`You can draw the counters or use small objects to share them equally.`:`Start with ${r.a} ${r.a===1?'piece':'pieces'} of size 1/${r.b} meter in one length. Add the same amount for each additional length.`));
  const check=el('button','Check',{type:'button','data-focus':'check'});check.classList.add('fraction-control','control-btn');check.addEventListener('click',()=>dispatch({type:'check'}));root.append(check);
  const valid=node=>root.isConnected&&node.isConnected&&root.contains(node)&&state.status!=='accepted';
  for(const input of answerInputs)bindNumericEnterCheck(input,check,{valid,composing:()=>composing.size>0});
  const messages={'choose-form':'Choose an answer form.',empty:'Enter an answer first.',invalid:kind==='set'?'Enter a whole number of counters.':'Check the numbers in your answer.',mixed:'Use a positive whole number and a proper fraction for a mixed number.',bound:'Use numbers no greater than 9999.',incorrect:'Check your answer and try again.'}; root.append(el('p',messages[state.feedback]||'',{role:'status'}));
 }
 draw(); stackFractions(root); return {getState:()=>state};
}

