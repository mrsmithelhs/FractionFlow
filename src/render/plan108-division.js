import {projectSharingPrototype} from '../interaction/plan108-sharing-prototype.js';
import {projectMeasurePrototype} from '../interaction/plan108-measure-prototype.js';
import {projectMeasureEpisodeR2} from '../interaction/plan108-measure-r2.js';
import {projectDivision} from '../interaction/plan108-division-episode.js';
import {createSymbolicFraction} from './symbolic.js';
import {bindNumericEnterCheck} from './numeric-enter-check.js';

// This module owns its scene styles; no shared stylesheet changes are needed.
const CSS=`.p108-fields{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap}.p108-fraction{display:grid;gap:.3rem;width:8.64rem;max-width:100%}.p108-fraction label{display:flex;align-items:center;justify-content:center;gap:.5rem;width:100%;box-sizing:border-box}.p108-fraction label:first-child{border-bottom:2px solid currentColor;padding-bottom:.3rem}.p108-fraction label input{width:min(6rem,100%)}.p108-fields input{width:6rem;min-height:2.75rem;font-size:1.1em}.p108-scene button{min-height:2.75rem;margin:.4rem .5rem .4rem 0}.p108-model,.p108-continuous-model{max-width:22rem;width:100%;box-sizing:border-box;margin:1rem 0}.p108-row{margin:.7rem 0}.p108-row-label{display:block;margin-bottom:.25rem}.p108-wholes{display:flex;width:100%}.p108-whole{flex:1;min-width:0}.p108-parts{display:flex;height:1.5rem;border:1px solid #31515b}.p108-part{flex:1;min-width:0;border-right:1px solid #31515b;background:white}.p108-part:last-child{border-right:0}.p108-part.filled{background:#8bc8d0}.p108-meter-label{display:block;font-size:.875em}.p108-result{margin-top:1rem}.p108-strip{position:relative;margin:3rem 0 1rem;display:flex;width:100%;max-width:100%;box-sizing:border-box;border:1px solid #31515b;height:2rem}.p108-strip-stacked{display:none}.p108-strip-row-wrap{margin:.6rem 0}.p108-strip-row{display:flex;width:100%;max-width:100%;box-sizing:border-box;border:1px solid #31515b;height:1.75rem}.p108-cell{box-sizing:border-box;flex:1 1 0;min-width:0;border-right:1px solid #8a9ba0;background:#8bc8d0}.p108-cell.alt-group{background:#cfe6ea}.p108-cell.group-end{box-shadow:inset -3px 0 #172f3b}.p108-cell:last-of-type{border-right:0}.p108-meter-mark{position:absolute;bottom:100%;height:.6rem;border-left:2px solid #172f3b}.p108-meter-mark span{position:absolute;bottom:.6rem;white-space:nowrap;font-size:.8em;transform:translateX(-50%)}.p108-meter-mark:first-of-type span{transform:none}.p108-meter-mark:last-of-type span{transform:translateX(-100%)}.p108-key,.p108-key-stacked{font-size:.875em}.p108-key-stacked{display:none}@media (max-width:480px){.p108-continuous-model.has-stacked .p108-strip-continuous,.p108-continuous-model.has-stacked .p108-key-wide{display:none}.p108-continuous-model.has-stacked .p108-strip-stacked,.p108-continuous-model.has-stacked .p108-key-stacked{display:block}}`;
function model(task,representation,description){
 const model=document.createElement('div');model.className='p108-model';model.setAttribute('role','img');model.setAttribute('aria-label',description);
 for(let row=0;row<representation.rows;row++){
  const rowEl=document.createElement('div');rowEl.className='p108-row';
  const label=document.createElement('span');label.className='p108-row-label';label.textContent=task.mode==='share'?`Person ${row+1}`:`Meter ${row+1}`;rowEl.append(label);
  const wholes=document.createElement('div');wholes.className='p108-wholes';
  for(let whole=0;whole<representation.wholeCount;whole++){
   const unit=document.createElement('div');unit.className='p108-whole';const parts=document.createElement('div');parts.className='p108-parts';
   for(let part=0;part<representation.partsPerWhole;part++){
    const piece=document.createElement('span');piece.className='p108-part';if(whole*representation.partsPerWhole+part<representation.filledParts)piece.classList.add('filled');parts.append(piece);
   }
   unit.append(parts);if(task.mode==='share'){const meter=document.createElement('span');meter.className='p108-meter-label';meter.textContent=`${whole} to ${whole+1} m`;unit.append(meter);}wholes.append(unit);
  }
  rowEl.append(wholes);model.append(rowEl);
 }
 return model;
}
function continuousModel(projection, description, numbered = false) {
 const model=document.createElement('div');model.className='p108-continuous-model';model.setAttribute('role','img');model.setAttribute('aria-label',description);
 const useStacked=projection.cells>12 && projection.partsPerMeter>0;
 if(useStacked) model.classList.add('has-stacked');
 const key=document.createElement('p');key.className=`p108-key${useStacked?' p108-key-wide':''}`;key.textContent=numbered?'Heavy lines and alternating shades separate lengths. Numbered ticks above mark meters.':'Heavy lines and alternating shades separate lengths. Ticks above mark meters.';model.append(key);
 if(useStacked){const stackedKey=document.createElement('p');stackedKey.className='p108-key-stacked';stackedKey.textContent='Each row is 1 meter. Heavy lines and alternating shades separate lengths.';model.append(stackedKey);}
 const makeCell=(globalIdx)=>{const cell=document.createElement('span');cell.className='p108-cell';if(Math.floor((globalIdx-1)/projection.partsPerLength)%2===1)cell.classList.add('alt-group');if(projection.groupMarks.includes(globalIdx)&&globalIdx<projection.cells)cell.classList.add('group-end');return cell;};
 const strip=document.createElement('div');strip.className='p108-strip p108-strip-continuous';
 for(let i=1;i<=projection.cells;i++) strip.append(makeCell(i));
 projection.meterMarks.forEach((mark,index)=>{const tick=document.createElement('span');tick.className='p108-meter-mark';tick.style.left=`${100*mark/projection.cells}%`;const label=document.createElement('span');label.textContent=numbered?String(index):`${index} m`;if(index===0)label.style.transform='none';if(index===projection.meterMarks.length-1)label.style.transform='translateX(-100%)';tick.append(label);strip.append(tick);});
 model.append(strip);
 if(useStacked){
  const stacked=document.createElement('div');stacked.className='p108-strip-stacked';
  const totalMeters=Math.ceil(projection.cells/projection.partsPerMeter);
  for(let m=0;m<totalMeters;m++){
   const wrap=document.createElement('div');wrap.className='p108-strip-row-wrap';
   const lbl=document.createElement('span');lbl.className='p108-row-label';lbl.textContent=`${m} to ${m+1} m`;wrap.append(lbl);
   const row=document.createElement('div');row.className='p108-strip-row';
   for(let p=0;p<projection.partsPerMeter;p++){
    const globalIdx=m*projection.partsPerMeter+p+1;
    if(globalIdx<=projection.cells) row.append(makeCell(globalIdx));
   }
   wrap.append(row);stacked.append(wrap);
  }
  model.append(stacked);
 }
 return model;
}
export function mountDivision108(root,state,apply,onNext,nextLabel='Next problem'){
 const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
 const p=state.plan108sharingPrototype ? projectSharingPrototype(state) : state.plan108measurePrototype ? projectMeasurePrototype(state) : state.plan108measureR2 ? projectMeasureEpisodeR2(state) : projectDivision(state),task=p.task,done=state.status==='resolved';
 const dispatch=(intent,focus)=>{const next=apply(intent);mountDivision108(root,next,apply,onNext,nextLabel);root.querySelector(`[data-focus="${focus}"]`)?.focus();};
 root.replaceChildren();root.classList.add('p108-scene');const style=el('style',CSS);root.append(style);
 const title=el('h1',task.mode==='share'?'Share equally':'Count equal lengths');root.append(title);
 const sharePrompt=state.plan108sharingPrototype ? p.startingPrompt : `${task.divisor} people share ${task.total} ${task.total===1?'meter':'meters'} equally. How many meters does each person get?`;
 const question=el('p',task.mode==='share'?sharePrompt:`How many ${task.numerator ?? 1}/${task.divisor}-meter lengths fit in ${task.total} ${task.total===1?'meter':'meters'}?`);root.append(question);
 if(!done){
  const form=el('div'),inputs=[],composing=new Set();
  const fields=el('div');fields.className='p108-fields';const holder=el('div');holder.className=task.mode==='share'?'p108-fraction':'';
  const specs=task.mode==='share'?[['numerator','Numerator'],['denominator','Denominator']]:[['count','Lengths']];
  for(const [field,labelText] of specs){const label=el('label',labelText+' '),input=el('input');input.type='text';input.inputMode='numeric';input.maxLength=128;input.value=state.draft[field];input.setAttribute('aria-describedby','p108-feedback');input.addEventListener('compositionstart',()=>composing.add(input));input.addEventListener('compositionend',()=>composing.delete(input));input.oninput=()=>{state=apply({type:'edit',field,value:input.value});const feedback=root.querySelector('#p108-feedback');if(feedback)feedback.textContent='';};label.append(input);holder.append(label);inputs.push(input);}
  fields.append(holder);if(task.mode==='share')fields.append(el('span','meters per person'));form.append(fields);
  const help=el('button',state.help?'Close help':'Need help?');help.classList.add('fraction-control','app-secondary-button');help.type='button';help.dataset.focus='help';help.setAttribute('aria-expanded',String(state.help));help.onclick=()=>dispatch({type:'help'},'help');form.append(help);if(state.help){const section=el('section');section.setAttribute('aria-label','Help');section.append(el('p',p.help));form.append(section);}
  const check=el('button','Check');check.classList.add('fraction-control','control-btn');check.type='button';check.onclick=()=>dispatch({type:'check'},'feedback');form.append(check);root.append(form);const valid=node=>root.isConnected&&node.isConnected&&root.contains(node)&&state.status!=='resolved';for(const input of inputs)bindNumericEnterCheck(input,check,{valid,composing:()=>composing.size>0});
 }
 const feedback=el('p',state.result==='correct'?"That's right.":state.result==='incomplete'?'Finish entering your answer.':state.result==='malformed'?(task.mode==='share'?'Use positive whole-number digits for both parts.':'Use whole-number digits for the number of lengths.'):state.result==='unequal'?(task.mode==='share'?'That share does not fit yet. Try again.':'That number does not fit yet. Try again.'):'');if(done)feedback.className='plan50-success';feedback.id='p108-feedback';feedback.setAttribute('role','status');feedback.tabIndex=-1;feedback.dataset.focus='feedback';root.append(feedback);
 if(done){
  const result=el('div');result.className='p108-result';const equation=el('p');
  if(task.mode==='share'){
   equation.append(`${task.total} ÷ ${task.divisor} = `,createSymbolicFraction(p.submitted.numerator,p.submitted.denominator,{variant:'compact'}));
   if(p.showAlternate) equation.append(' = ',createSymbolicFraction(p.answer.numerator,p.answer.denominator,{variant:'compact'}));
   equation.append(' meters per person.');
  }else equation.append(`${task.total} \u00f7 `,createSymbolicFraction(task.numerator ?? 1,task.divisor,{variant:'compact'}),` = ${p.answer.count} lengths.`);
  result.append(equation);
  const desc=(state.plan108measureR2 || state.plan108measurePrototype)?p.description:task.mode==='share'?`Each of ${task.divisor} people gets ${p.answer.numerator}/${p.answer.denominator} meters. Each whole meter has the same width.`:`Each meter holds ${task.divisor} lengths of 1/${task.divisor} meter. ${task.total} ${task.total===1?'meter holds':'meters hold'} ${p.answer.count} lengths.`;
  if(state.view==='text')result.append(el('p',desc));else result.append((state.plan108measureR2 || state.plan108measurePrototype) && task.numerator>1 ? continuousModel(p.representation,desc,state.plan108measurePrototype && ['4','5'].includes(task.revision)) : model(task,(state.plan108measureR2 || state.plan108measurePrototype) ? p.unitRepresentation : p.representation,desc));root.append(result);
  const next=el('button',nextLabel);next.type='button';next.classList.add('fraction-control','control-btn');next.onclick=onNext;root.append(next);
 }
 return state;
}
