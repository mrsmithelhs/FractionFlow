import { plan101Example } from '../math/plan101-example.js';
import { resolvePlan101 } from '../content/plan101-decimal-task.js';
import { gradePlan101 } from '../math/plan101-decimal.js';
export { resolvePlan101 } from '../content/plan101-decimal-task.js';
export function createPlan101(identity) {
  const task = resolvePlan101(identity);
  return { identity: {itemId:task.itemId, revision:task.revision}, draft:{decimal:'',numerator:'',denominator:''}, help:false, linear:false, result:null, intents:[] };
}
export function applyPlan101(state, intent) {
  const task = resolvePlan101(state.identity);
  if (!intent || typeof intent !== 'object') throw new TypeError('Invalid intent');
  const keys = Object.keys(intent).sort().join(',');
  let next = {...state, draft:{...state.draft}};
  if (intent.type === 'edit' && keys === 'field,type,value' && ['decimal','numerator','denominator'].includes(intent.field) && typeof intent.value === 'string' && intent.value.length <= 128 && !state.result?.status?.includes('correct') && (task.direction === 'fraction-to-decimal' ? intent.field === 'decimal' : intent.field !== 'decimal')) {
    next.draft[intent.field] = intent.value; next.result = null;
  } else if (intent.type === 'help' && keys === 'type') next.help = !state.help;
  else if (intent.type === 'linear' && keys === 'type') next.linear = !state.linear;
  else if (intent.type === 'check' && keys === 'type' && state.result?.status !== 'correct') next.result = gradePlan101(task, state.draft);
  else throw new TypeError('Invalid Plan 101 intent');
  next.intents = [...state.intents, {...intent}];
  return next;
}
export function replayPlan101(record) {
  if (!record || record.schema !== 'fractionflow.plan101-replay/v1' || record.identity?.revision!=='1' || !Array.isArray(record.intents) || Object.keys(record).sort().join(',') !== 'identity,intents,schema') throw new TypeError('Invalid Plan 101 replay');
  return record.intents.reduce(applyPlan101, createPlan101(record.identity));
}
export function recordPlan101(state) { if(state?.identity?.revision!=='1') throw new TypeError('Invalid historical Plan 101 state'); return {schema:'fractionflow.plan101-replay/v1',identity:{...state.identity},intents:state.intents.map(i=>({...i}))}; }

// Display projections remain upstream of the renderer; historical linear intents remain replayable.
export function plan101Display(task) {
  const example = plan101Example(task);
  const source = task.direction === 'fraction-to-decimal'
    ? { count: task.source.numerator, places: task.source.denominator }
    : { count: Number(task.source.decimal.split('.')[1]), places: 10 ** task.source.decimal.split('.')[1].length };
  return { example, source };
}

