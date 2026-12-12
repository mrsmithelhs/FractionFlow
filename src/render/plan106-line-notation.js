import { createPlan106,applyPlan106,projectPlan106 } from '../interaction/plan106-line-notation-episode.js';
import { createSymbolicFraction } from './symbolic.js';

const svgNS='http://www.w3.org/2000/svg';
export function mountPlan106(root,identity,onNext=()=>{},options={}) {
  let state=options.initialState ?? createPlan106(identity);
  const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined) node.textContent=text;return node;};
  function send(intent,focus) { state=options.applyIntent?options.applyIntent(intent):applyPlan106(state,intent); render();root.querySelector(`[data-focus="${focus}"]`)?.focus(); }
  function button(label,focus,action) {const node=element('button',label);node.type='button';node.dataset.focus=focus;node.onclick=action;return node;}
  function render() {
    const scene=projectPlan106(state), done=state.result?.status==='correct';
    root.replaceChildren();
    const heading=element('h1',`Name the point in ${scene.unit}.`);root.append(heading);
    const summary=`The line starts at 0 and ends at ${scene.endpoint}. Each whole is split into ${scene.denominator} equal spaces. ${scene.position}`;
    if (state.linear) root.append(element('p',summary));
    else {
      const frame=element('div');frame.className='p106-line';frame.setAttribute('role','img');frame.setAttribute('aria-label',summary);
      const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 360 130');svg.setAttribute('aria-hidden','true');
      const add=(tag,attrs,text)=>{const node=document.createElementNS(svgNS,tag);for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,String(value));if(text!==undefined)node.textContent=text;svg.append(node);};
      const last=scene.endpoint*scene.denominator, x=index=>25+310*index/last;
      add('line',{x1:x(0),y1:65,x2:x(last),y2:65,stroke:'currentColor','stroke-width':2});
      for(let i=0;i<=last;i++) {const whole=i%scene.denominator===0;add('line',{x1:x(i),y1:65,x2:x(i),y2:whole?78:73,stroke:'currentColor','stroke-width':whole?2:1});if(whole)add('text',{x:x(i),y:108,'text-anchor':'middle'},i/scene.denominator);}
      add('circle',{cx:x(scene.pointIndex),cy:65,r:7,fill:'#8a3000',stroke:'white','stroke-width':1.5});
      if(done) add('text',{x:x(scene.pointIndex),y:45,'text-anchor':scene.pointIndex===last?'end':'middle'},`${scene.answer.numerator}/${scene.answer.denominator}`);
      frame.append(svg);root.append(frame);
    }
    if (!options.hideViewToggle) {
      const view=button(state.linear?'Show picture':'Show text only','view',()=>send({type:'view'},'view'));
      view.classList.add('fraction-control','app-secondary-button');
      root.append(view);
    }
    if (!done) {
      const form=element('form');form.onsubmit=event=>{event.preventDefault();send({type:'check'},'feedback');};
      const label=element('label');label.className='p106-fraction';const caption=element('span',`Numerator of a fraction in ${scene.unit}`);caption.className='sr-only';
      const input=element('input');input.type='text';input.inputMode='numeric';input.maxLength=128;input.value=state.draft;
      input.oninput=()=>{state=options.applyIntent?options.applyIntent({type:'edit',value:input.value}):applyPlan106(state,{type:'edit',value:input.value});const feedback=root.querySelector('[data-focus="feedback"]');feedback.textContent='';};
      const denominator=element('span',String(scene.denominator));denominator.className='p106-denominator';denominator.setAttribute('aria-hidden','true');label.append(caption,input,denominator);form.append(label);
      const help=button(state.help?'Close help':'Need help?','help',()=>send({type:'help'},'help'));help.classList.add('fraction-control','app-secondary-button');help.setAttribute('aria-expanded',String(state.help));form.append(help);
      if(state.help)form.append(element('p',`Each whole has ${scene.denominator} equal parts. Count the parts from 0 to the point.`));
      const check=element('button','Check');check.classList.add('fraction-control','control-btn');check.type='submit';form.append(check);root.append(form);
    }
    const status=state.result?.status;
    const feedback=element('p',({incomplete:'Enter a numerator.',malformed:'Use whole number digits.',unequal:`Check how many ${scene.unit} reach the point. Try again.`,correct:"That's right."})[status] || '');
    if(done) feedback.className='plan50-success';
    else if(status==='unequal') feedback.className='house-retry';
    else if(status==='incomplete' || status==='malformed') feedback.className='house-attention';
    feedback.setAttribute('role','status');feedback.tabIndex=-1;feedback.dataset.focus='feedback';root.append(feedback);
    if(done) {
      const answer=element('p','The point is ');answer.append(createSymbolicFraction(scene.answer.numerator,scene.answer.denominator,{variant:'compact'}));answer.append('.');root.append(answer,element('p',scene.explanation));
      const next=button(options.nextLabel ?? 'Next problem','next',onNext);next.classList.add('fraction-control','control-btn');root.append(next);
    }
  }
  render();return {getState:()=>state};
}
