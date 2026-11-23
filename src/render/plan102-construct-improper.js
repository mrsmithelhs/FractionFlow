import {resolvePlan102} from '../content/plan102-construct-improper.js';
import {createPlan102,applyPlan102,projectPlan102} from '../interaction/plan102-construct-improper.js';
const units={2:'halves',3:'thirds',4:'fourths',5:'fifths',6:'sixths',7:'sevenths',8:'eighths'};
export function mountPlan102(root,identity,onNext=()=>{}, options={}){
 const content=document.createElement('div');const post=document.createElement('div');const status=document.createElement('p');status.setAttribute('role','status');status.tabIndex=-1;root.replaceChildren(content,status,post);
 let state=createPlan102(identity); const task=resolvePlan102(identity), s=task.source, d=task.denominator;
 const source=s.kind==='whole'?`${s.whole}`:`${s.whole} and ${s.remainder}/${d}`;
 const {total,groups:pieceGroups}=projectPlan102(state);
 function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b;}
 function send(intent){state=applyPlan102(state,intent);render(); if(intent.type==='check') root.querySelector('[role=status]')?.focus(); else if(intent.type==='help') root.querySelector('[data-help]')?.focus(); else if(intent.type==='linear') root.querySelector('[data-view]')?.focus();}
 function render(){
  content.replaceChildren();post.replaceChildren();const h=document.createElement('h1');h.textContent=`Write a fraction in ${units[d]} that names the same amount.`;content.append(h);
  const prompt=document.createElement('p');prompt.className='p102-source';prompt.setAttribute('aria-label',source);if(s.kind==='whole') prompt.textContent=source;else {const whole=document.createElement('span');whole.textContent=s.whole;const stack=document.createElement('span');stack.className='p102-source-stack';stack.setAttribute('aria-hidden','true');const num=document.createElement('span');num.textContent=s.remainder;const den=document.createElement('span');den.textContent=d;stack.append(num,den);prompt.append(whole,stack);}content.append(prompt);
  if(state.result?.status!=='correct'){const form=document.createElement('form');form.onsubmit=e=>{e.preventDefault();send({type:'check'});};
  const fraction=document.createElement('label');fraction.className='p102-fraction'; const label=document.createElement('span');label.className='sr-only';label.textContent=`Numerator of a fraction in ${units[d]}`;
  const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.maxLength=128;input.value=state.draft;input.disabled=state.result?.status==='correct';input.oninput=()=>{state=applyPlan102(state,{type:'edit',value:input.value});root.querySelector('[role=status]').textContent='';};
  const denominator=document.createElement('span');denominator.className='p102-denominator';denominator.setAttribute('aria-hidden','true');denominator.textContent=d;fraction.append(label,input,denominator);form.append(fraction);
  const check=document.createElement('button');check.textContent='Check';check.disabled=state.result?.status==='correct';form.append(check);content.append(form);
  const help=button(state.help?'Close help':'Help',()=>send({type:'help'}));help.dataset.help='';content.append(help);
  if(state.help){const p=document.createElement('p');p.textContent=`One whole has ${d} equal ${units[d]}.`;content.append(p);}}
  status.textContent=({incomplete:'Enter a numerator.',malformed:'Use whole number digits.',unequal:'Not quite. Try again.',correct:`That’s right. ${source} = ${total}/${d}.`})[state.result?.status]||'';
  if(state.result?.status==='correct'){
   const section=document.createElement('section');const groups=pieceGroups.map(n=>`${n}/${d}`);
   const explanation=document.createElement('p');explanation.textContent=`${source} = ${groups.join(' + ')} = ${total}/${d}.`;section.append(explanation);
   const view=button(state.linear?'Show picture':'Show text only',()=>send({type:'linear'}));view.dataset.view='';section.append(view);
   if(!state.linear){if(options.visual==='line'){
    const wrap=document.createElement('div');wrap.className='p102-line';wrap.setAttribute('role','img');wrap.setAttribute('aria-label',`Number line from 0 to 3 in ${units[d]}. ${source} and ${total}/${d} name the same point.`);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 330 80');svg.setAttribute('aria-hidden','true');
    const el=(tag,attrs)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n;};
    el('line',{x1:15,y1:32,x2:315,y2:32,stroke:'currentColor','stroke-width':2});for(let i=0;i<=3*d;i++){const x=15+i*100/d;el('line',{x1:x,y1:32,x2:x,y2:i%d===0?45:39,stroke:'currentColor'});if(i%d===0){const t=el('text',{x,y:65,'text-anchor':'middle','font-size':15});t.textContent=i/d;}}
    el('circle',{cx:15+total*100/d,cy:32,r:5,fill:'#b05116'});wrap.append(svg);section.append(wrap);
   }else{const visual=document.createElement('div');visual.className='p102-groups';visual.setAttribute('role','img');visual.setAttribute('aria-label',`${groups.join(' plus ')}. Each whole is divided into ${d} equal pieces.`);
    for(let g=0;g<pieceGroups.length;g++){const bar=document.createElement('div');bar.className='p102-bar';for(let i=0;i<d;i++){const cell=document.createElement('span');if(i<pieceGroups[g])cell.className='filled';bar.append(cell);}visual.append(bar);}section.append(visual);}}
   post.append(section);post.append(button('Next problem',onNext));
  }
 }
 render();return {getState:()=>state};
}
