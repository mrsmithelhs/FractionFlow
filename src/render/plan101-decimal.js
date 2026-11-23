import { createPlan101, applyPlan101, resolvePlan101 } from '../interaction/plan101-decimal-episode.js';
import { stackFractions } from './review-fractions.js';
export function mountPlan101(root, identity, onNext = () => {}) {
  let state = createPlan101(identity);
  const task = resolvePlan101(identity);
  function send(intent) { state = applyPlan101(state,intent); render(); stackFractions(root); const label = intent.type === 'help' ? (state.help ? 'Close help' : 'Help') : intent.type === 'linear' ? (state.linear ? 'Show grid' : 'Show text only') : intent.type==='check' && state.result?.status!=='correct'?'Check':null; if (label) [...root.querySelectorAll('button')].find(b => b.textContent === label)?.focus(); }
  function button(label, action) { const b=document.createElement('button'); b.type='button'; b.textContent=label; b.addEventListener('click',action); return b; }
  function render() {
    root.replaceChildren();
    const h=document.createElement('h1'); h.textContent=task.direction === 'fraction-to-decimal' ? `Write a decimal equal to ${task.source.numerator}/${task.source.denominator}.` : `Write a fraction equal to ${task.source.decimal}.`; root.append(h);
    if (state.result?.status === 'correct') {
      const relation=document.createElement('p'); relation.textContent=task.direction === 'fraction-to-decimal' ? `${task.source.numerator}/${task.source.denominator} = ${state.result.submitted}` : `${task.source.decimal} = ${state.result.submitted}`; root.append(relation);
      const status=document.createElement('p'); status.setAttribute('role','status'); status.className='plan50-success'; status.textContent="That's right."; root.append(status);
      const next=button('Next problem',onNext); root.append(next); next.focus(); return;
    }
    const form=document.createElement('form'); form.addEventListener('submit',e=>{e.preventDefault();send({type:'check'});});
    const fields=task.direction === 'fraction-to-decimal' ? [['decimal','Decimal']] : [['numerator','Numerator'],['denominator','Denominator']];
    const fieldHost=document.createElement('div'); if(task.direction==='decimal-to-fraction') fieldHost.className='p101-fraction-entry';
    for (const [field,label] of fields) { const wrapper=document.createElement('label'); wrapper.textContent=label; const input=document.createElement('input'); input.type='text'; input.maxLength=128; input.inputMode=field === 'decimal' ? 'decimal' : 'numeric'; input.value=state.draft[field]; input.disabled=state.result?.status === 'correct'; input.addEventListener('input',()=>{ state=applyPlan101(state,{type:'edit',field,value:input.value}); const status=root.querySelector('[role=status]'); if(status) status.textContent=''; }); wrapper.append(input); fieldHost.append(wrapper); } form.append(fieldHost);
    const check=document.createElement('button'); check.textContent='Check'; check.disabled=state.result?.status === 'correct'; form.append(check); root.append(form);
    const status=document.createElement('p'); status.setAttribute('role','status'); const result=state.result;
    if(result?.status === 'incomplete') status.textContent=task.direction==='fraction-to-decimal' && /^\.\d+$/.test(state.draft.decimal.trim()) ? 'Put a 0 before the decimal point.' : 'Finish entering your answer.';
    if(result?.status === 'malformed') status.textContent=task.direction === 'fraction-to-decimal' ? 'Enter a decimal with digits on both sides of the dot.' : 'Use whole numbers. The denominator must be greater than zero.';
    if(result?.status === 'unequal') status.textContent='Not quite. Try again.';
    root.append(status);
    root.append(button(state.help?'Close help':'Help',()=>send({type:'help'})));
    if (state.help) {
      const section=document.createElement('section'); section.setAttribute('aria-label','Help');
      const places=task.direction === 'fraction-to-decimal' ? task.source.denominator : (task.source.decimal.split('.')[1].length === 1 ? 10 : 100);
      const unit=places===10?'tenths':'hundredths';
      const p=document.createElement('p'); p.textContent=`One whole has ${places} equal ${unit}.`; section.append(p);
      section.append(button(state.linear?'Show grid':'Show text only',()=>send({type:'linear'})));
      if(!state.linear) { const grid=document.createElement('div'); grid.className=`p101-grid p101-grid-${places}`; grid.setAttribute('role','img'); grid.setAttribute('aria-label',`One whole divided into ${places} equal unshaded parts.`); for(let i=0;i<places;i++){const cell=document.createElement('span'); grid.append(cell);} section.append(grid); }
      root.append(section);
    }
  }
  render(); stackFractions(root); return {getState:()=>state};
}

