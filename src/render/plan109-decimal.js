import { createPlan109, applyPlan109, projectPlan109 } from '../interaction/plan109-decimal-episode.js';
import { createSymbolicFraction } from './symbolic.js';

export function mountPlan109(root, identity, onNext=()=>{}) {
  let state=createPlan109(identity);
  const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
  const fraction=(n,d)=>createSymbolicFraction(n,d,{variant:'compact'});
  function send(intent,focus) {
    state=applyPlan109(state,intent);
    render();
    root.querySelector(`[data-focus="${focus}"]`)?.focus();
  }
  function button(label,focus,action) {
    const node=element('button',label);node.type='button';node.dataset.focus=focus;node.onclick=action;return node;
  }
  function model(count,parts) {
    const box=element('div');
    box.className=parts===100?'p101-grid p101-grid-100':parts===10?'p101-grid p101-grid-10':'p109-parts';
    box.setAttribute('role','img');
    box.setAttribute('aria-label',`One whole is divided into ${parts} equal parts. ${count} parts are shaded.`);
    for(let i=0;i<parts;i++){const part=element('span');if(i<count)part.className='shade';box.append(part);}
    return box;
  }
  function equation(...pieces) {
    const paragraph=element('p');paragraph.className='p109-equation';
    for(const piece of pieces)paragraph.append(typeof piece==='string'?document.createTextNode(piece):piece);
    return paragraph;
  }
  function render() {
    const projection=projectPlan109(state), {task,example,success}=projection;
    const forward=task.direction==='fraction-to-decimal',done=!!success;
    root.replaceChildren();
    const heading=element('h1',forward?'Write a decimal equal to ':'Write a fraction equal to ');
    if(forward)heading.append(fraction(task.source.numerator,task.source.denominator),'.');
    else heading.append(task.source.decimal,'.');
    root.append(heading);
    if(forward)root.append(model(task.source.numerator,task.source.denominator));
    if(!done) {
      const form=element('form');
      form.onsubmit=event=>{event.preventDefault();send({type:'check'},'feedback');};
      const fields=forward?[['decimal','Decimal']]:[['numerator','Numerator'],['denominator','Denominator']];
      const host=element('div');if(!forward)host.className='p101-fraction-entry';
      for(const [field,label] of fields) {
        const wrapper=element('label',label),input=element('input');
        input.type='text';input.inputMode=forward?'decimal':'numeric';input.maxLength=128;input.value=state.draft[field];
        input.oninput=()=>{state=applyPlan109(state,{type:'edit',field,value:input.value});const status=root.querySelector('[role=status]');if(status)status.textContent='';};
        wrapper.append(input);host.append(wrapper);
      }
      form.append(host);
      const help=button(state.help?'Close help':'Need help?','help',()=>send({type:'help'},'help'));help.classList.add('fraction-control','app-secondary-button');
      help.setAttribute('aria-expanded',String(state.help));form.append(help);
      if(state.help) {
        const section=element('section');section.setAttribute('aria-label','Help');
        const source=fraction(example.numerator,example.denominator);
        const bridge=example.bridge ? fraction(example.bridge.numerator,example.bridge.denominator) : null;
        const relation=forward ? [source,...(bridge?[' = ',bridge]:[]),` = ${example.decimal}`]
          : [`${example.decimal} = `,...(bridge?[bridge,' = ',source]:[source])];
        const unit=example.places===10?'tenths':'hundredths';
        const place=example.places===10?'first':'second';
        section.append(element('h2','A different example'),equation(...relation),
          element('p',example.bridge ? `Multiply the top and bottom by ${example.multiplier} to make ${unit}.` : `The ${place} place after the decimal counts ${unit}.`),
          model(example.numerator,example.denominator));
        form.append(section);
      }
      const check=element('button','Check');check.classList.add('fraction-control','control-btn');check.type='submit';form.append(check);root.append(form);
    }
    const messages={incomplete:'Finish entering your answer.',malformed:forward?'Enter a decimal with digits on both sides of the dot.':'Use whole numbers. The denominator must be greater than zero.',unequal:'Not quite. Try again.',correct:"That's right."};
    const message=state.result?.status==='incomplete' && forward && /^\.\d+$/.test(state.draft.decimal.trim()) ? 'Put a 0 before the decimal point.' : messages[state.result?.status]||'';
    const feedback=element('p',message);feedback.setAttribute('role','status');feedback.tabIndex=-1;feedback.dataset.focus='feedback';
    if(done)feedback.className='plan50-success';root.append(feedback);
    if(done) {
      if(forward) {
        const pieces=[fraction(task.source.numerator,task.source.denominator)];
        if(success.bridge)pieces.push(' = ',fraction(success.bridge.numerator,success.bridge.denominator));
        pieces.push(` = ${success.submitted}`);root.append(equation(...pieces));
      } else {
        root.append(model(success.gridCount,100));
        const pieces=[`${task.source.decimal} = `,fraction(success.submitted.numerator,success.submitted.denominator)];
        if(success.alternate)pieces.push(' = ',fraction(success.alternate.numerator,success.alternate.denominator));
        root.append(equation(...pieces));
      }
      const next=button('Next problem','next',onNext);next.classList.add('fraction-control','control-btn');root.append(next);root.querySelector('[data-focus=next]')?.focus();
    }
  }
  render();return {getState:()=>state};
}
