import { PRACTICE_TYPES } from './practice-types.js';
import { PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V3 as set40, PLAN40_SUBTRACTION_RECIPE_RECORDS as records40 } from '../content/data/plan40-reusable-subtraction-recipes-records.js';
import { PLAN74_RECORDS_V2 } from '../content/plan74-mixed-addition-task.js';
import { PLAN78_RECORDS_V2 } from '../content/plan78-mixed-subtraction-task.js';
import { PLAN82_RECORDS_V2 } from '../content/plan82-mixed-subtraction-task.js';
import { PLAN104_TYPES } from '../interaction/plan104-registry.js';
import { PLAN112_STAGED_TYPES } from '../interaction/plan112-staged.js';
import { deepFreeze } from '../content/schema.js';

// Held review descriptors. The ordinary PRACTICE_TYPES and managed catalog are unchanged.
const mixed = new Map([
  ['mixed-number-addition-with-regrouping', PLAN74_RECORDS_V2],
  ['mixed-number-subtraction-without-decomposition', PLAN78_RECORDS_V2],
  ['mixed-number-subtraction-with-decomposition', PLAN82_RECORDS_V2],
]);
const oldTypes = PRACTICE_TYPES.map(base => {
  if (base.id === 'unlike-denominator-subtraction') {
    const items = set40.itemIds.map(id => {
      const r = records40.find(record => record.itemId === id);
      if (!r) throw new TypeError(`Missing Plan 40 record ${id}`);
      return {id:r.itemId,fixtureId:r.fixtureId,authoringRevision:r.authoringRevision,episodeDefinitionId:r.definitionId,episodeDefinitionRevision:r.definitionRevision,patternId:r.recipeId,patternRevision:r.patternRevision,targetDenominator:r.targetDenominator,taskDataId:r.taskDataId,taskDataRevision:r.taskDataRevision};
    });
    return {...base,setId:set40.id,setRevision:set40.revision,items};
  }
  const records = mixed.get(base.id);
  return records ? {...base,setRevision:'2',items:records.map(r=>({id:r.itemId,episodeDefinitionId:base.episodeDefinition.id,episodeDefinitionRevision:base.episodeDefinition.revision}))} : base;
});
export const PLAN112_TYPES = deepFreeze([...oldTypes,...PLAN104_TYPES.filter(t=>!t.family.startsWith('decimal-')),...PLAN112_STAGED_TYPES]);
