import {resolveMeasureR2} from '../content/plan108-division-task.js';
import {gradeMeasureR2, projectMeasureR2} from '../math/plan108-division.js';

export function createMeasureR2(identity) {
  resolveMeasureR2(identity);
  return {plan108measureR2:true, episodeDefinition:{id:'plan108-division', revision:'2'}, status:'active', identity:{...identity}, draft:{count:''}, help:false, view:'picture', result:null, submitted:null, intents:[]};
}
export function applyMeasureR2(state, intent) {
  const task = resolveMeasureR2(state.identity);
  const keys = Object.keys(intent || {}).sort().join(',');
  const done = state.status === 'resolved';
  const next = {...state, draft:{...state.draft}};
  if (intent?.type === 'view' && keys === 'type') next.view = state.view === 'picture' ? 'text' : 'picture';
  else if (intent?.type === 'help' && keys === 'type' && !done) next.help = !state.help;
  else if (intent?.type === 'edit' && keys === 'field,type,value' && !done && intent.field === 'count' && typeof intent.value === 'string' && intent.value.length <= 128) {
    next.draft.count = intent.value; next.result = null;
  } else if (intent?.type === 'check' && keys === 'type' && !done) {
    const result = gradeMeasureR2(task, state.draft); next.result = result.status;
    if (result.status === 'correct') {next.status = 'resolved'; next.submitted = result.submitted; next.help = false;}
  } else throw new TypeError('Invalid revised measuring intent');
  return {...next, intents:[...state.intents, {...intent}]};
}
export function projectMeasureEpisodeR2(state) {
  const task = resolveMeasureR2(state.identity);
  const names = {2:'halves',3:'thirds',4:'fourths',5:'fifths'};
  const help = `Count the ${names[task.divisor]} in ${task.total} ${task.total === 1 ? 'meter' : 'meters'}. Each length uses ${task.numerator} ${task.numerator === 1 ? 'part' : 'parts'}.`;
  if (state.status !== 'resolved') return {task, help, answer:null, representation:null, submitted:null};
  const grouping = projectMeasureR2(task);
  const crossing = grouping.crossings.length ? ` ${grouping.crossings.length === 1 ? 'One length crosses a meter mark.' : `${grouping.crossings.length} lengths cross meter marks.`}` : '';
  const description = `${task.total} ${task.total === 1 ? 'meter contains' : 'meters contain'} ${grouping.cells} ${names[task.divisor]}. Each length uses ${task.numerator} ${task.numerator === 1 ? 'part' : 'parts'}, making ${grouping.count} lengths.${crossing}`;
  return {task, help, answer:{count:grouping.count}, representation:grouping, unitRepresentation:{wholeCount:1, partsPerWhole:task.divisor, filledParts:task.divisor, rows:task.total}, submitted:state.submitted, description};
}
