import { createPlan101, applyPlan101, resolvePlan101, plan101Display } from '../interaction/plan101-decimal-episode.js';
import { stackFractions } from './review-fractions.js';

export function mountPlan101(root, identity, onNext = () => {}, options = {}) {
  let state = options.initialState ?? createPlan101(identity);
  const task = resolvePlan101(identity);
  const display = plan101Display(task);
  function send(intent) {
    state = options.applyIntent ? options.applyIntent(intent) : applyPlan101(state, intent); render(); stackFractions(root);
    const label = intent.type === 'help' ? (state.help ? 'Close help' : 'Need help?') : intent.type === 'check' && state.result?.status !== 'correct' ? 'Check' : null;
    if (label) [...root.querySelectorAll('button')].find(b => b.textContent === label)?.focus();
  }
  function button(label, action) { const b=document.createElement('button'); b.type='button'; b.textContent=label; b.addEventListener('click',action); return b; }
  function grid(count, places, description) {
    const el=document.createElement('div'); el.className=`p101-grid p101-grid-${places}`; el.setAttribute('role','img'); el.setAttribute('aria-label', `${description}: ${count} of ${places} equal parts shaded.`);
    for(let i=0;i<places;i++) { const cell=document.createElement('span'); if(i<count) cell.className='shade'; el.append(cell); }
    return el;
  }
  function sourceGrid() {
    return grid(display.source.count, display.source.places, task.direction === 'fraction-to-decimal' ? 'Given fraction' : 'Given decimal');
  }
  function render() {
    root.replaceChildren();
    const h=document.createElement('h1'); h.textContent=task.direction === 'fraction-to-decimal' ? `Write a decimal equal to ${task.source.numerator}/${task.source.denominator}.` : `Write a fraction equal to ${task.source.decimal}.`; root.append(h);
    if(task.direction === 'fraction-to-decimal' || state.result?.status === 'correct') root.append(sourceGrid());
    if (state.result?.status === 'correct') {
      const relation=document.createElement('p'); relation.textContent=task.direction === 'fraction-to-decimal' ? `${task.source.numerator}/${task.source.denominator} = ${state.result.submitted}` : `${task.source.decimal} = ${state.result.submitted}`; root.append(relation);
      const status=document.createElement('p'); status.setAttribute('role','status'); status.className='plan50-success'; status.textContent="That's right."; root.append(status);
      const next=button(options.nextLabel ?? 'Next problem',onNext); next.classList.add('fraction-control','control-btn'); root.append(next); next.focus(); return;
    }
    const form=document.createElement('form'); form.addEventListener('submit',e=>{e.preventDefault();send({type:'check'});});
    const fields=task.direction === 'fraction-to-decimal' ? [['decimal','Decimal']] : [['numerator','Numerator'],['denominator','Denominator']];
    const fieldHost=document.createElement('div'); if(task.direction==='decimal-to-fraction') fieldHost.className='p101-fraction-entry';
    for (const [field,label] of fields) { const wrapper=document.createElement('label'); wrapper.textContent=label; const input=document.createElement('input'); input.type='text'; input.maxLength=128; input.inputMode=field === 'decimal' ? 'decimal' : 'numeric'; input.value=state.draft[field]; input.addEventListener('input',()=>{ const intent={type:'edit',field,value:input.value};state=options.applyIntent?options.applyIntent(intent):applyPlan101(state,intent); const status=root.querySelector('[role=status]'); if(status) status.textContent=''; }); wrapper.append(input); fieldHost.append(wrapper); } form.append(fieldHost);
    const help=button(state.help?'Close help':'Need help?',()=>send({type:'help'})); help.classList.add('fraction-control','app-secondary-button'); help.setAttribute('aria-expanded',String(state.help)); form.append(help);
    if (state.help) {
      const section=document.createElement('section'); section.setAttribute('aria-label','Help');
      const example=display.example; const unit=example.places===10?'tenths':'hundredths'; const place=example.places===10?'first':'second';
      const title=document.createElement('h2'); title.textContent='A different example'; section.append(title);
      const equation=document.createElement('p'); equation.textContent=task.direction === 'fraction-to-decimal' ? `${example.count}/${example.places} = ${example.decimal}` : `${example.decimal} = ${example.count}/${example.places}`; section.append(equation);
      const p=document.createElement('p'); p.textContent=`The ${place} place after the decimal counts ${unit}.`; section.append(p);
      section.append(grid(example.count,example.places,'Example')); form.append(section);
    }
    const check=document.createElement('button');check.classList.add('fraction-control','control-btn'); check.textContent='Check'; form.append(check); root.append(form);
    const status=document.createElement('p'); status.setAttribute('role','status'); const result=state.result;
    if(result?.status === 'incomplete') status.textContent=task.direction==='fraction-to-decimal' && /^\.\d+$/.test(state.draft.decimal.trim()) ? 'Put a 0 before the decimal point.' : 'Finish entering your answer.';
    if(result?.status === 'malformed') status.textContent=task.direction === 'fraction-to-decimal' ? 'Enter a decimal with digits on both sides of the dot.' : 'Use whole numbers. The denominator must be greater than zero.';
    if(result?.status === 'unequal') status.textContent='Not quite. Try again.';
    root.append(status);
  }
  render(); stackFractions(root); return {getState:()=>state};
}

