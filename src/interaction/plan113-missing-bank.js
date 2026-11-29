import { PLAN107_RECORDS, PLAN107_CANDIDATE_RECORDS } from '../content/plan107-missing-fraction-task.js';
import { deepFreeze } from '../content/schema.js';
import { create107StagedForTask, apply107StagedForTask, project107StagedForTask } from './plan107-staged.js';

// Local adapter only. Shared registration and replay dispatch are separate work.
export const PLAN113_MISSING_TYPE = deepFreeze({
  id: 'plan113-missing-fraction', setId: 'plan113-missing-fraction-set', setRevision: '1',
  definitionId: 'plan113-missing-fraction', definitionRevision: '1',
  items: ["p107-part-unlike", "p107-start-unlike", "p107-part-same", "p107-start-same", "p107-removed-transfer", "p107-p113-107-133", "p107-p113-107-7", "p107-p113-107-70", "p107-zero", "p107-p113-107-69", "p107-p113-107-134", "p107-p113-107-141", "p107-p113-107-8", "p107-p113-107-71", "p107-p113-107-6", "p107-p113-107-76", "p107-p113-107-135", "p107-p113-107-140", "p107-p113-107-12", "p107-p113-107-75", "p107-p113-107-13", "p107-p113-107-139", "p107-p113-107-154", "p107-p113-107-9", "p107-p113-107-72", "p107-p113-107-14", "p107-p113-107-136", "p107-p113-107-15", "p107-p113-107-27", "p107-p113-107-26"].map(id => ({ id, revision: '1' })),
});
const byId = new Map([...PLAN107_RECORDS, ...PLAN107_CANDIDATE_RECORDS].map(record => [record.itemId, record]));
export function resolvePlan113Missing(identity) {
  if (!identity || Object.keys(identity).sort().join(',') !== 'definitionId,definitionRevision,itemId,itemRevision,setId,setRevision,typeId'
    || identity.typeId !== PLAN113_MISSING_TYPE.id || identity.setId !== PLAN113_MISSING_TYPE.setId
    || identity.setRevision !== '1' || identity.definitionId !== PLAN113_MISSING_TYPE.definitionId
    || identity.definitionRevision !== '1' || identity.itemRevision !== '1'
    || !PLAN113_MISSING_TYPE.items.some(item => item.id === identity.itemId)) throw new TypeError('Invalid Plan 113 missing-fraction identity');
  const task = byId.get(identity.itemId);
  if (!task) throw new TypeError('Unknown Plan 113 missing-fraction item');
  return task;
}
export function plan113MissingIdentity(itemId) {
  const identity = {typeId:PLAN113_MISSING_TYPE.id, setId:PLAN113_MISSING_TYPE.setId, setRevision:'1',
    definitionId:PLAN113_MISSING_TYPE.definitionId, definitionRevision:'1', itemId, itemRevision:'1'};
  resolvePlan113Missing(identity); return deepFreeze(identity);
}
export function createPlan113Missing(identity) {
  const task = resolvePlan113Missing(identity);
  const { plan107staged, ...base } = create107StagedForTask(identity, task);
  return {...base, plan113Missing:true, episodeDefinition:{id:identity.definitionId,revision:identity.definitionRevision}};
}
export function applyPlan113Missing(state, intent) {
  if (state?.plan113Missing !== true) throw new TypeError('Invalid Plan 113 missing-fraction state');
  const task = resolvePlan113Missing(state.identity);
  return apply107StagedForTask(state, intent, task);
}
export function projectPlan113Missing(state) {
  if (state?.plan113Missing !== true) throw new TypeError('Invalid Plan 113 missing-fraction state');
  return project107StagedForTask(state, resolvePlan113Missing(state.identity));
}
