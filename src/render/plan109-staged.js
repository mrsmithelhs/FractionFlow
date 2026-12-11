import {projectStaged} from '../interaction/plan109-staged.js';
import {createSymbolicFraction} from './symbolic.js';
export function mountStaged109(root,state,apply,onNext,nextLabel='Next problem'){
 const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
 const frac=(n,d)=>createSymbolicFraction(n,d,{variant:'compact'});
 const projectionState=state.plan112Staged ? {...state,identity:{itemId:state.identity.itemId,revision:'2'}} : state;
 const p=projectStaged(projectionState),task=p.task,forward=task.direction==='fraction-to-decimal',done=state.stage==='done';
 const dispatch=(intent,focus)=>{const previous=state.stage,next=apply(intent);mountStaged109(root,next,apply,onNext,nextLabel);const target=intent.type==='check'&&next.stage===previous?'feedback':focus;root.querySelector(`[data-focus="${target}"]`)?.focus();};
 root.replaceChildren();
 const prompt=state.stage==='denominator'?'Which denominator can you use?':state.stage==='rename'?'Rename the fraction.':state.stage==='unit'?'What unit does the last written digit show?':forward?'Write a decimal equal to':'Write a fraction equal to';
 const title=el('h1',prompt);title.tabIndex=-1;title.dataset.focus='stage';root.append(title);
 const given=el('p');if(forward)given.append(frac(task.source.numerator,task.source.denominator));else given.append(task.source.decimal);root.append(given);
 if(forward){const desc=`One whole is divided into ${task.source.denominator} equal parts. ${task.source.numerator} parts are shaded.`;if(state.view==='text')root.append(el('p',desc));else{const model=el('div');model.className='p109-stage-parts';model.dataset.parts=String(task.source.denominator);model.setAttribute('role','img');model.setAttribute('aria-label',desc);for(let i=0;i<task.source.denominator;i++){const part=el('span');if(i<task.source.numerator)part.className='shade';model.append(part);}root.append(model);}}
 if(state.chosen){const line=el('p','Chosen denominator: ');line.append(String(state.chosen));root.append(line);}
 if(state.renamed!==null){const line=el('p');line.append(frac(task.source.numerator,task.source.denominator),' = ',frac(state.renamed,state.chosen));root.append(line);const description=`The same whole has ${state.chosen} equal parts. ${state.renamed} parts are shaded.`;if(state.view==='text')root.append(el('p',description));else{const model=el('div');model.className='p109-stage-parts';model.dataset.parts=String(state.chosen);model.setAttribute('role','img');model.setAttribute('aria-label',description);for(let i=0;i<state.chosen;i++){const part=el('span');if(i<p.renamedCount)part.className='shade';model.append(part);}root.append(model);}}
 if(state.unit)root.append(el('p',`Last written digit: ${state.unit}.`));
 if(!done){
  const form=el('form');form.onkeydown=e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault();};
  form.onsubmit=e=>{e.preventDefault();dispatch({type:'check'},'stage');};
  if(state.stage==='denominator'||state.stage==='unit'){
   const group=el('fieldset'),legend=el('legend',state.stage==='denominator'?'Choose a denominator':'Choose a unit');legend.className='sr-only';group.append(legend);
   for(const choice of state.stage==='denominator'?['10','100']:['tenths','hundredths']){const label=el('label'),input=el('input');input.type='radio';input.name='p109-choice';input.value=choice;input.checked=state.draft.choice===choice;input.onchange=()=>{state=apply({type:'edit',field:'choice',value:choice});};label.append(input,` ${choice}`);group.append(label);}form.append(group);
  }else{
   if(state.stage==='rename'){const line=el('p');line.append(frac(task.source.numerator,task.source.denominator),' = ');form.append(line);}
   const fields=state.stage==='rename'?[['numerator','Numerator']]:state.stage==='decimal'?[['decimal','Decimal']]:[['fractionNumerator','Numerator'],['fractionDenominator','Denominator']];
   const host=el('div');host.className=state.stage==='fraction'?'p101-fraction-entry':state.stage==='rename'?'p109-fixed-entry':'';
   for(const [key,label] of fields){const wrap=el('label',label),input=el('input');input.type='text';input.inputMode=key==='decimal'?'decimal':'numeric';input.maxLength=128;input.value=state.draft[key];input.oninput=()=>{state=apply({type:'edit',field:key,value:input.value});const status=root.querySelector('[role=status]');if(status)status.textContent='';};wrap.append(input);host.append(wrap);}
   if(state.stage==='rename'){const fixed=el('span',String(state.chosen));fixed.className='p109-fixed-denominator';host.append(fixed);}form.append(host);
  }
  const help=el('button',state.help?'Close help':'Need help?');help.classList.add('fraction-control','app-secondary-button');help.type='button';help.dataset.focus='help';help.setAttribute('aria-expanded',String(state.help));help.onclick=()=>dispatch({type:'help'},'help');form.append(help);if(state.help){const region=el('section');region.setAttribute('aria-label','Help');region.append(el('p',p.help));form.append(region);}
  const check=el('button','Check');check.classList.add('fraction-control','control-btn');check.type='submit';form.append(check);root.append(form);
 }
 const feedback=el('p',state.result==='correct'?(done?"That's right.":''):state.result==='incomplete'?'Finish entering your answer.':state.result==='malformed'?(state.stage==='decimal'?'Use digits on both sides of the decimal point.':'Use whole number digits.'):state.result==='unequal'?'Not quite. Try again.':'');feedback.setAttribute('role','status');feedback.tabIndex=-1;feedback.dataset.focus='feedback';if(done)feedback.className='plan50-success';root.append(feedback);
 if(done){const eq=el('p');if(forward)eq.append(frac(task.source.numerator,task.source.denominator),` = ${p.success.submitted}`);else{eq.append(task.source.decimal,' = ',frac(p.success.submitted.numerator,p.success.submitted.denominator));if(p.success.alternate)eq.append(' = ',frac(p.success.alternate.numerator,p.success.alternate.denominator));}root.append(eq);const next=el('button',nextLabel);next.type='button';next.classList.add('fraction-control','control-btn');next.onclick=onNext;root.append(next);}
 return state;
}
