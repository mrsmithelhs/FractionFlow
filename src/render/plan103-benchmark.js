import { createSymbolicFraction } from './symbolic.js';
import { createPlan103, applyPlan103, projectPlan103 } from '../interaction/plan103-benchmark-episode.js';
import { stackFractions } from './review-fractions.js';
const el=(tag,text,attrs={})=>{const e=document.createElement(tag);if(text!==null)e.textContent=text;for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
export function mountPlan103(root,identity,onNext=()=>{}) {
 let state=createPlan103(identity);root.replaceChildren();const content=el('div',null),status=el('p','',{role:'status','aria-live':'polite',class:'p103-status'});const tail=el('div',null);root.append(content,tail);
 function send(intent) {state=applyPlan103(state,intent);draw();const message={empty:'Choose an answer first.',wrong:'Not quite. Try again.',correct:"That's right."}[state.result]||'';if(status.textContent!==message)status.textContent=message;status.classList.toggle('plan50-success',state.result==='correct');stackFractions(root);const target=intent.type==='check'?(state.result==='correct'?'next':'check'):intent.type==='help'?'help':intent.type==='select'?`choice-${intent.value}`:null;if(target)root.querySelector(`[data-focus="${target}"]`)?.focus();}
 function button(label,focus,action) {const b=el('button',label,{type:'button','data-focus':focus});b.addEventListener('click',action);return b;}
 function draw() {content.replaceChildren();tail.replaceChildren();const scene=projectPlan103(state),accepted=scene.result==='correct';
 content.append(el('h1','How does the sum compare with 1?'));const expression=el('p',null,{class:'p103-expression',role:'math','aria-label':`${scene.operands[0].numerator} over ${scene.operands[0].denominator} plus ${scene.operands[1].numerator} over ${scene.operands[1].denominator}`});expression.append(createSymbolicFraction(scene.operands[0].numerator,scene.operands[0].denominator,{ariaHidden:true}),document.createTextNode(' + '),createSymbolicFraction(scene.operands[1].numerator,scene.operands[1].denominator,{ariaHidden:true}));content.append(expression);
 if(!accepted) {const field=el('fieldset',null,{'aria-label':'Choose how the sum compares with 1'});for(const [value,label] of [['less','Less than 1'],['equal','Equal to 1'],['greater','Greater than 1']]) {const wrap=el('label',null,{class:'p103-choice'}),input=el('input',null,{type:'radio',name:'p103-choice',value,'data-focus':`choice-${value}`});input.checked=scene.choice===value;input.addEventListener('change',()=>send({type:'select',value}));wrap.append(input,document.createTextNode(label));field.append(wrap);}content.append(field);
 const help=button(scene.help?'Hide help':'Help','help',()=>send({type:'help'}));help.setAttribute('aria-expanded',String(scene.help));content.append(help,button('Check','check',()=>send({type:'check'})),status);if(scene.help) content.append(el('p',scene.cue,{class:'p103-help'}));
 } else {content.append(status);tail.append(el('p',scene.rationale,{class:'p103-success'}));tail.append(button('Next problem','next',onNext));}
 }
 draw();stackFractions(root);return {getState:()=>state};
}
