import {projectDivision} from '../interaction/plan108-division-episode.js';
import {createSymbolicFraction} from './symbolic.js';
import {bindNumericEnterCheck} from './numeric-enter-check.js';

// This module owns its scene styles; no shared stylesheet changes are needed.
const CSS=`.p108-fields{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}.p108-fraction{display:grid;gap:.3rem}.p108-fraction label{display:flex;align-items:center;gap:.5rem}.p108-fraction label:first-child{border-bottom:2px solid currentColor;padding-bottom:.3rem}.p108-fields input{width:6rem;min-height:2.75rem;font-size:1.1em}.p108-scene button{min-height:2.75rem;margin:.4rem .5rem .4rem 0}.p108-model{max-width:100%;height:auto;display:block}.p108-model text{font-size:13px}.p108-model rect{stroke:#31515b;stroke-width:1}.p108-model .filled{fill:#8bc8d0}.p108-model .empty{fill:#fff}.p108-result{margin-top:1rem}`;
const NS='http://www.w3.org/2000/svg';
function model(task,representation,description){
 const svg=document.createElementNS(NS,'svg'),el=(tag,attrs)=>{const node=document.createElementNS(NS,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));return node;};
 svg.setAttribute('viewBox',`0 0 ${85+representation.wholeCount*100} ${55+representation.rows*35}`);svg.setAttribute('class','p108-model');svg.setAttribute('role','img');svg.setAttribute('aria-label',description);
 const text=(x,y,value)=>{const n=el('text',{x,y});n.textContent=value;svg.append(n);};
 const meterWidth=100, start=75, divisor=representation.partsPerWhole;
 if(task.mode==='share'){
  const wholeCount=representation.wholeCount;
  for(let i=0;i<divisor;i++){
   const y=30+i*35;text(0,y+17,`Person ${i+1}`);
   for(let j=0;j<wholeCount*divisor;j++) svg.append(el('rect',{x:start+j*meterWidth/divisor,y,width:meterWidth/divisor,height:20,class:j<representation.filledParts?'filled':'empty'}));
   for(let w=0;w<wholeCount;w++)text(start+w*meterWidth,y+32,`${w}–${w+1} m`);
  }
 }else{
  for(let i=0;i<task.total;i++){
   const y=30+i*35;text(0,y+17,`Meter ${i+1}`);
   for(let j=0;j<divisor;j++)svg.append(el('rect',{x:start+j*meterWidth/divisor,y,width:meterWidth/divisor,height:20,class:'filled'}));
  }
 }
 return svg;
}
export function mountDivision108(root,state,apply,onNext,nextLabel='Next problem'){
 const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
 const p=projectDivision(state),task=p.task,done=state.status==='resolved';
 const dispatch=(intent,focus)=>{const next=apply(intent);mountDivision108(root,next,apply,onNext,nextLabel);root.querySelector(`[data-focus="${focus}"]`)?.focus();};
 root.replaceChildren();root.classList.add('p108-scene');const style=el('style',CSS);root.append(style);
 const title=el('h1',task.mode==='share'?'Share equally':'Count equal lengths');root.append(title);
 const question=el('p',task.mode==='share'?`${task.divisor} people share ${task.total} ${task.total===1?'meter':'meters'} equally. How many meters does each person get?`:`How many 1/${task.divisor}-meter lengths fit in ${task.total} ${task.total===1?'meter':'meters'}?`);root.append(question);
 if(!done){
  const form=el('div'),inputs=[],composing=new Set();
  const fields=el('div');fields.className='p108-fields';const holder=el('div');holder.className=task.mode==='share'?'p108-fraction':'';
  const specs=task.mode==='share'?[['numerator','Numerator'],['denominator','Denominator']]:[['count','Lengths']];
  for(const [field,labelText] of specs){const label=el('label',labelText+' '),input=el('input');input.type='text';input.inputMode='numeric';input.maxLength=128;input.value=state.draft[field];input.setAttribute('aria-describedby','p108-feedback');input.addEventListener('compositionstart',()=>composing.add(input));input.addEventListener('compositionend',()=>composing.delete(input));input.oninput=()=>{state=apply({type:'edit',field,value:input.value});const feedback=root.querySelector('#p108-feedback');if(feedback)feedback.textContent='';};label.append(input);holder.append(label);inputs.push(input);}
  fields.append(holder);if(task.mode==='share')fields.append(el('span','meters per person'));form.append(fields);
  const check=el('button','Check');check.type='button';check.onclick=()=>dispatch({type:'check'},'feedback');form.append(check);root.append(form);const valid=node=>root.isConnected&&node.isConnected&&root.contains(node)&&state.status!=='resolved';for(const input of inputs)bindNumericEnterCheck(input,check,{valid,composing:()=>composing.size>0});
  const help=el('button',state.help?'Close help':'Help');help.type='button';help.dataset.focus='help';help.setAttribute('aria-expanded',String(state.help));help.onclick=()=>dispatch({type:'help'},'help');root.append(help);if(state.help){const section=el('section');section.setAttribute('aria-label','Help');section.append(el('p',p.help));root.append(section);}
 }
 const feedback=el('p',state.result==='correct'?"That's right.":state.result==='incomplete'?'Finish entering your answer.':state.result==='malformed'?(task.mode==='share'?'Use positive whole-number digits for both parts.':'Use whole-number digits for the number of lengths.'):state.result==='unequal'?(task.mode==='share'?'That share does not fit yet. Try again.':'That number does not fit yet. Try again.'):'');if(done)feedback.className='plan50-success';feedback.id='p108-feedback';feedback.setAttribute('role','status');feedback.tabIndex=-1;feedback.dataset.focus='feedback';root.append(feedback);
 if(done){
  const result=el('div');result.className='p108-result';const equation=el('p');
  if(task.mode==='share'){
   equation.append(`${task.total} ÷ ${task.divisor} = `,createSymbolicFraction(p.submitted.numerator,p.submitted.denominator,{variant:'compact'}));
   if(p.showAlternate) equation.append(' = ',createSymbolicFraction(p.answer.numerator,p.answer.denominator,{variant:'compact'}));
   equation.append(' meters per person.');
  }else equation.append(`${task.total} ÷ 1/${task.divisor} = ${p.answer.count} lengths.`);
  result.append(equation);
  const desc=task.mode==='share'?`Each of ${task.divisor} people gets ${p.answer.numerator}/${p.answer.denominator} meters. Each whole meter has the same width.`:`Each meter holds ${task.divisor} lengths of 1/${task.divisor} meter. ${task.total} ${task.total===1?'meter holds':'meters hold'} ${p.answer.count} lengths.`;
  if(state.view==='text')result.append(el('p',desc));else result.append(model(task,p.representation,desc));root.append(result);
  const next=el('button',nextLabel);next.type='button';next.onclick=onNext;root.append(next);
 }
 return state;
}
