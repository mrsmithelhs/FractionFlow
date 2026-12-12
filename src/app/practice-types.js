import { PLAN82_RECORDS, PLAN82_RECORDS_V2 } from '../content/plan82-mixed-subtraction-task.js';
import { PLAN84_RECORDS, PLAN84_RECORDS_V2, PLAN84_IDENTITY } from '../content/plan84-mixed-improper-task.js';
import { PLAN106_PRACTICE_TYPE } from '../content/plan106-line-notation-task.js';
import { PLAN114_MEASURE_TYPE, PLAN114_SHARING_TYPE } from '../content/plan108-measure-prototype.js';
import { PLAN84_BRIDGE_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN82_SUBTRACTION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN78_RECORDS, PLAN78_RECORDS_V2 } from '../content/plan78-mixed-subtraction-task.js';
import { PLAN78_SUBTRACTION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN74_RECORDS, PLAN74_RECORDS_V2 } from '../content/plan74-mixed-addition-task.js';
import { PLAN74_ADDITION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN59_RECORDS, PLAN59_REVISION_2_RECORDS } from '../content/data/plan59-directed-endpoint-records.js';
import { PLAN59_ENDPOINT_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN58_RECORDS, PLAN58_RECORDS_V2 } from '../content/data/plan58-whole-plus-fraction-records.js';
import { PLAN58_CONSTRUCTION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN53_RECORDS, PLAN53_RECORDS_V2 } from '../content/data/plan53-two-whole-location-records.js';
import { PLAN53_LOCATION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN51_DISTANCE_RECORDS, PLAN51_REVISION_2_RECORDS } from '../content/data/plan51-distance-records.js';
import { PLAN51_DISTANCE_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN50_RECORDS, PLAN50_REVISION_2_RECORDS } from '../content/data/plan50-number-line-collection-records.js';
import { PLAN50_COLLECTION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN72_RECORDS, PLAN72_REVISION_2_RECORDS } from '../content/plan72-mixed-addition-task.js';
import { PLAN72_ADDITION_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import {
  PHASE2_REFLECTION_EPISODE_DEFINITION,
  PLAN20_LIKE_DENOMINATOR_EPISODE_DEFINITION,
  PLAN113_LIKE_ADDITION_EPISODE_DEFINITION,
  PLAN34_FULL_ADDITION_EPISODE_DEFINITION,
  PLAN18_NESTED_ADDITION_EPISODE_DEFINITION,
  PLAN35_REUSABLE_ADDITION_RECIPES_EPISODE_DEFINITION,
  PLAN36_LIKE_DENOMINATOR_SUBTRACTION_EPISODE_DEFINITION,
  PLAN40_REUSABLE_SUBTRACTION_RECIPES_EPISODE_DEFINITION,
  PLAN37_BAR_TO_LINE_BRIDGE_EPISODE_DEFINITION,
  PLAN37_BAR_TO_LINE_BRIDGE_REPAIR_EPISODE_DEFINITION,
} from '../interaction/episode-definition.js';
import { PLAN113_LIKE_ADDITION_RECORDS, PLAN113_LIKE_ADDITION_SET } from '../content/data/plan113-like-addition.js';
import { PLAN35_ADDITION_RECIPE_PRACTICE_SET, PLAN35_ADDITION_RECIPE_RECORDS, PLAN35_PLAN113_RECORDS, PLAN35_PLAN113_SET } from '../content/data/plan35-addition-recipe-records.js';
import {
  PLAN36_SUBTRACTION_PRACTICE_SET_ID,
  PLAN36_SUBTRACTION_PRACTICE_SET_REVISION,
  PLAN36_SUBTRACTION_RECORDS,
  PLAN36_PLAN113_RECORDS,
  PLAN36_PLAN113_SET,
} from '../content/data/plan36-like-denominator-subtraction-records.js';
import {
  PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V2,
  PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V3,
  PLAN40_SUBTRACTION_RECIPE_RECORDS,
} from '../content/data/plan40-reusable-subtraction-recipes-records.js';
import { deepFreeze } from '../content/schema.js';
import {
  PLAN37_BAR_TO_LINE_BRIDGE_PRACTICE_SET,
  PLAN37_BAR_TO_LINE_BRIDGE_PRACTICE_SET_V2,
  PLAN37_BAR_TO_LINE_BRIDGE_RECORDS,
  PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2,
} from '../content/data/plan37-bar-to-line-bridge-records.js';
import { PLAN45_COMPARISON_PRACTICE_SET, PLAN45_COMPARISON_PRACTICE_SET_V2 } from '../content/data/plan45-symbolic-fraction-comparison-records.js';
import { PLAN49_COMPARISON_EPISODE_DEFINITION as PLAN45_SYMBOLIC_FRACTION_COMPARISON_EPISODE_DEFINITION } from '../interaction/episode-definition.js';
import { PLAN104_TYPES } from '../interaction/plan104-registry.js';
import { PLAN112_STAGED_TYPES } from '../interaction/plan112-staged.js';
import { PLAN113_MISSING_TYPE } from '../interaction/plan113-missing-bank.js';

/**
 * Learner-reachable practice types. A type is registered only when the app can
 * build and run its complete episode; future types belong here with content.
 */
export const LEGACY_PRACTICE_TYPES_V4 = Object.freeze([
  Object.freeze({
    id: 'sum-under-one',
    label: 'Add fractions with different denominators',
    fixtureId: 'curated-relatively-prime-addition-non-least',
    setId: 'unlike-addition-vetted-set',
    setRevision: '4',
    items: Object.freeze([
      Object.freeze({
        id: 'two-thirds-plus-one-fourth',
        fixtureId: 'curated-relatively-prime-addition-non-least',
        authoringRevision: 'plan03-fixtures-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['12', '24']),
      }),
      Object.freeze({
        id: 'one-half-plus-one-third',
        fixtureId: 'curated-relatively-prime-addition-one-half-one-third',
        authoringRevision: 'plan26-fixtures-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['6', '12']),
      }),
      Object.freeze({
        id: 'one-half-plus-one-fifth',
        fixtureId: 'curated-relatively-prime-addition-one-half-one-fifth',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['10', '20']),
      }),
      Object.freeze({
        id: 'one-half-plus-two-fifths',
        fixtureId: 'curated-relatively-prime-addition-one-half-two-fifths',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['10', '20']),
      }),
      Object.freeze({
        id: 'one-third-plus-one-fourth',
        fixtureId: 'curated-relatively-prime-addition-one-third-one-fourth',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['12', '24']),
      }),
      Object.freeze({
        id: 'one-third-plus-one-fifth',
        fixtureId: 'curated-relatively-prime-addition-one-third-one-fifth',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['15', '30']),
      }),
      Object.freeze({
        id: 'one-third-plus-two-fifths',
        fixtureId: 'curated-relatively-prime-addition-one-third-two-fifths',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['15', '30']),
      }),
      Object.freeze({
        id: 'two-thirds-plus-one-fifth',
        fixtureId: 'curated-relatively-prime-addition-two-thirds-one-fifth',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['15', '30']),
      }),
      Object.freeze({
        id: 'three-fifths-plus-one-third',
        fixtureId: 'curated-relatively-prime-addition-three-fifths-one-third',
        authoringRevision: 'plan32-record-v1',
        episodeDefinitionId: 'phase-2-unlike-proper-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['15', '30']),
      }),
      Object.freeze({
        id: 'one-sixth-plus-one-fourth',
        fixtureId: 'curated-shared-factor-addition-one-sixth-one-fourth',
        authoringRevision: 'plan19-record-v1',
        episodeDefinitionId: 'phase-2-shared-factor-addition-reflection',
        episodeDefinitionRevision: '3',
        targetDenominators: Object.freeze(['12', '24']),
      }),
      Object.freeze({
        id: 'two-thirds-plus-three-fourths',
        fixtureId: 'curated-relatively-prime-addition-crossing-one-whole-two-thirds-three-fourths',
        authoringRevision: 'plan17-record-v1',
        episodeDefinitionId: 'phase-3-crossing-one-whole-addition-reflection',
        episodeDefinitionRevision: '1',
        targetDenominators: Object.freeze(['12', '24']),
      }),
    ]),
    episodeDefinition: PHASE2_REFLECTION_EPISODE_DEFINITION,
  }),
  Object.freeze({
    id: 'like-denominator-addition',
    label: 'Add fractions with the same denominator',
    setId: 'like-denominator-addition-vetted-set',
    setRevision: '1',
    items: Object.freeze([
      Object.freeze({
        id: 'two-sevenths-plus-three-sevenths',
        fixtureId: 'curated-like-denominator-addition-two-sevenths-three-sevenths',
        authoringRevision: 'plan20-record-v1',
        taskDataRevision: 'plan20-task-data-v1',
        recipe: Object.freeze({ id: 'plan20-reviewed-like-denominator-addition', revision: '1' }),
        episodeDefinitionId: PLAN20_LIKE_DENOMINATOR_EPISODE_DEFINITION.id,
        episodeDefinitionRevision: PLAN20_LIKE_DENOMINATOR_EPISODE_DEFINITION.revision,
      }),
    ]),
    episodeDefinition: PLAN20_LIKE_DENOMINATOR_EPISODE_DEFINITION,
  }),
]);

const plan34PatternByItem = Object.freeze({
  'two-thirds-plus-one-fourth': 'full-addition.construct-equivalent',
  'one-half-plus-one-third': 'full-addition.inspect-keep-repair',
  'one-third-plus-one-fourth': 'full-addition.inspect-keep-repair',
});

export const PLAN34_PRACTICE_TYPES_V5 = deepFreeze(LEGACY_PRACTICE_TYPES_V4.map((practiceType) => {
  if (practiceType.id !== 'sum-under-one') return practiceType;
  return {
    ...practiceType,
    setRevision: '5',
    items: practiceType.items.map((item) => {
      const patternId = plan34PatternByItem[item.id];
      if (!patternId) return item;
      return {
        ...item,
        episodeDefinitionId: PLAN34_FULL_ADDITION_EPISODE_DEFINITION.id,
        episodeDefinitionRevision: PLAN34_FULL_ADDITION_EPISODE_DEFINITION.revision,
        patternId,
        patternRevision: '1',
        targetDenominator: '12',
        taskDataId: 'plan34-full-addition-task-data',
        taskDataRevision: '1',
      };
    }),
    episodeDefinition: PLAN34_FULL_ADDITION_EPISODE_DEFINITION,
  };
}));

const PLAN18_NESTED_ITEMS_V6 = deepFreeze([
  { id: 'nested-one-half-plus-three-eighths', fixtureId: 'curated-nested-addition-one-half-three-eighths', authoringRevision: 'plan18-record-v1', episodeDefinitionId: PLAN18_NESTED_ADDITION_EPISODE_DEFINITION.id, episodeDefinitionRevision: PLAN18_NESTED_ADDITION_EPISODE_DEFINITION.revision, taskDataId: 'plan18-nested-renaming-task-data', taskDataRevision: '1', targetDenominator: '8' },
  { id: 'nested-three-eighths-plus-one-half', fixtureId: 'curated-nested-addition-three-eighths-one-half', authoringRevision: 'plan18-record-v1', episodeDefinitionId: PLAN18_NESTED_ADDITION_EPISODE_DEFINITION.id, episodeDefinitionRevision: PLAN18_NESTED_ADDITION_EPISODE_DEFINITION.revision, taskDataId: 'plan18-nested-renaming-task-data', taskDataRevision: '1', targetDenominator: '8' },
]);

export const PLAN18_PRACTICE_TYPES_V6 = deepFreeze(PLAN34_PRACTICE_TYPES_V5.map((practiceType) => practiceType.id !== 'sum-under-one'
  ? practiceType
  : { ...practiceType, setRevision: '6', items: [...practiceType.items, ...PLAN18_NESTED_ITEMS_V6] }));

const plan35RecordByItemId = new Map(PLAN35_ADDITION_RECIPE_RECORDS.map((record) => [record.itemId, record]));
const historicalItemById = new Map(PLAN18_PRACTICE_TYPES_V6.flatMap((practiceType) => practiceType.items.map((item) => [item.id, item])));
const plan35LiveItems = PLAN35_ADDITION_RECIPE_PRACTICE_SET.itemIds.map((itemId) => {
  const record = plan35RecordByItemId.get(itemId);
  if (!record) {
    const historical = historicalItemById.get(itemId);
    if (!historical) throw new TypeError(`Plan 35 live practice item has no exact task record: ${itemId}`);
    return historical;
  }
  return {
    id: record.itemId,
    fixtureId: record.fixtureId,
    authoringRevision: record.authoringRevision,
    episodeDefinitionId: record.definitionId,
    episodeDefinitionRevision: record.definitionRevision,
    patternId: record.recipeId,
    patternRevision: record.patternRevision,
    targetDenominator: record.targetDenominator,
    taskDataId: record.taskDataId,
    taskDataRevision: record.taskDataRevision,
  };
});

export const PLAN35_PRACTICE_TYPES_V7 = deepFreeze(PLAN18_PRACTICE_TYPES_V6.map((practiceType) => practiceType.id !== 'sum-under-one'
  ? practiceType
  : {
    ...practiceType,
    setRevision: PLAN35_ADDITION_RECIPE_PRACTICE_SET.revision,
    items: plan35LiveItems,
    episodeDefinition: PLAN35_REUSABLE_ADDITION_RECIPES_EPISODE_DEFINITION,
  }));

export const PLAN36_SUBTRACTION_PRACTICE_TYPE = deepFreeze({
  id: 'like-denominator-subtraction',
  label: 'Subtract fractions with the same denominator',
  setId: PLAN36_SUBTRACTION_PRACTICE_SET_ID,
  setRevision: PLAN36_SUBTRACTION_PRACTICE_SET_REVISION,
  items: PLAN36_SUBTRACTION_RECORDS.map((record) => ({
    id: record.itemId,
    fixtureId: record.fixtureId,
    authoringRevision: record.authoringRevision,
    episodeDefinitionId: PLAN36_LIKE_DENOMINATOR_SUBTRACTION_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: PLAN36_LIKE_DENOMINATOR_SUBTRACTION_EPISODE_DEFINITION.revision,
    recipe: {
      id: record.recipe.id,
      revision: record.recipe.revision,
    },
    taskData: {
      id: record.taskData.id,
      revision: record.taskData.revision,
    },
    taskDataRevision: record.taskData.revision,
    leftNumerator: record.leftNumerator,
    rightNumerator: record.rightNumerator,
    denominator: record.denominator,
  })),
  episodeDefinition: PLAN36_LIKE_DENOMINATOR_SUBTRACTION_EPISODE_DEFINITION,
});

export const PLAN38_PRACTICE_TYPES_V8 = deepFreeze([
  ...PLAN35_PRACTICE_TYPES_V7,
  PLAN36_SUBTRACTION_PRACTICE_TYPE,
]);

const plan40RecordByItemId = new Map(PLAN40_SUBTRACTION_RECIPE_RECORDS.map((record) => [record.itemId, record]));
const plan40LiveItems = PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V2.itemIds.map((itemId) => {
  const record = plan40RecordByItemId.get(itemId);
  if (!record) {
    throw new TypeError(`Plan 40 live practice item has no exact task record: ${itemId}`);
  }
  return {
    id: record.itemId,
    fixtureId: record.fixtureId,
    authoringRevision: record.authoringRevision,
    episodeDefinitionId: record.definitionId,
    episodeDefinitionRevision: record.definitionRevision,
    patternId: record.recipeId,
    patternRevision: record.patternRevision,
    targetDenominator: record.targetDenominator,
    taskDataId: record.taskDataId,
    taskDataRevision: record.taskDataRevision,
  };
});

const plan40LiveItemsV3 = PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V3.itemIds.map((itemId) => {
  const record = plan40RecordByItemId.get(itemId);
  if (!record) {
    throw new TypeError(`Plan 40 v3 practice item has no exact task record: ${itemId}`);
  }
  return {
    id: record.itemId,
    fixtureId: record.fixtureId,
    authoringRevision: record.authoringRevision,
    episodeDefinitionId: record.definitionId,
    episodeDefinitionRevision: record.definitionRevision,
    patternId: record.recipeId,
    patternRevision: record.patternRevision,
    targetDenominator: record.targetDenominator,
    taskDataId: record.taskDataId,
    taskDataRevision: record.taskDataRevision,
  };
});

export const PLAN40_UNLIKE_SUBTRACTION_PRACTICE_TYPE = deepFreeze({
  id: 'unlike-denominator-subtraction',
  label: 'Subtract fractions with different denominators',
  setId: PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V2.id,
  setRevision: PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V2.revision,
  items: plan40LiveItems,
  episodeDefinition: PLAN40_REUSABLE_SUBTRACTION_RECIPES_EPISODE_DEFINITION,
});

export const PLAN40_UNLIKE_SUBTRACTION_PRACTICE_TYPE_V3 = deepFreeze({
  id: 'unlike-denominator-subtraction',
  label: 'Subtract fractions with different denominators',
  setId: PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V3.id,
  setRevision: PLAN40_SUBTRACTION_RECIPE_PRACTICE_SET_V3.revision,
  items: plan40LiveItemsV3,
  episodeDefinition: PLAN40_REUSABLE_SUBTRACTION_RECIPES_EPISODE_DEFINITION,
});

export const PLAN40_PRACTICE_TYPES_V9 = deepFreeze([
  ...PLAN38_PRACTICE_TYPES_V8,
  PLAN40_UNLIKE_SUBTRACTION_PRACTICE_TYPE,
]);

function plan39PracticeType(episodeDefinition, records = PLAN37_BAR_TO_LINE_BRIDGE_RECORDS, practiceSet = PLAN37_BAR_TO_LINE_BRIDGE_PRACTICE_SET) {
  return deepFreeze({
    id: 'bar-to-line-same-amount',
    label: 'Place fractions on a number line',
    setId: practiceSet.id,
    setRevision: practiceSet.revision,
    items: records.map((record) => ({
      id: record.itemId,
      fixtureId: record.fixtureId,
      authoringRevision: record.authoringRevision,
      episodeDefinitionId: episodeDefinition.id,
      episodeDefinitionRevision: episodeDefinition.revision,
    })),
    episodeDefinition,
  });
}

export const PLAN39_BAR_TO_LINE_V1_HISTORICAL_PRACTICE_TYPE = plan39PracticeType(PLAN37_BAR_TO_LINE_BRIDGE_EPISODE_DEFINITION);
export const PLAN39_BAR_TO_LINE_PRACTICE_TYPE = plan39PracticeType(PLAN37_BAR_TO_LINE_BRIDGE_REPAIR_EPISODE_DEFINITION);
export const PLAN39_BAR_TO_LINE_PRACTICE_TYPE_V2 = plan39PracticeType(
  PLAN37_BAR_TO_LINE_BRIDGE_REPAIR_EPISODE_DEFINITION,
  PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2,
  PLAN37_BAR_TO_LINE_BRIDGE_PRACTICE_SET_V2,
);

export const PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE = deepFreeze({
  id: 'symbolic-fraction-comparison',
  label: 'Compare fractions',
  setId: PLAN45_COMPARISON_PRACTICE_SET.id,
  setRevision: PLAN45_COMPARISON_PRACTICE_SET.revision,
  items: PLAN45_COMPARISON_PRACTICE_SET.itemIds.map((itemId) => ({
    id: itemId,
    episodeDefinitionId: PLAN45_SYMBOLIC_FRACTION_COMPARISON_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: PLAN45_SYMBOLIC_FRACTION_COMPARISON_EPISODE_DEFINITION.revision,
  })),
  episodeDefinition: PLAN45_SYMBOLIC_FRACTION_COMPARISON_EPISODE_DEFINITION,
});

export const PLAN50_COLLECTION_PRACTICE_TYPE = deepFreeze({id:'number-line-collection',label:'Place fractions together on a number line',setId:'number-line-collection',setRevision:'1',items:PLAN50_RECORDS.map(r=>({id:r.itemId,episodeDefinitionId:PLAN50_COLLECTION_EPISODE_DEFINITION.id,episodeDefinitionRevision:'1'})),episodeDefinition:PLAN50_COLLECTION_EPISODE_DEFINITION});

export const PLAN51_DISTANCE_PRACTICE_TYPE = deepFreeze({
  id: 'fraction-distance', label: 'Find the distance between fractions', setId: 'fraction-distance', setRevision: '1',
  items: PLAN51_DISTANCE_RECORDS.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN51_DISTANCE_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN51_DISTANCE_EPISODE_DEFINITION,
});

export const PLAN53_LOCATION_PRACTICE_TYPE = deepFreeze({
  id: 'two-whole-location', label: 'Place fractions on a two-whole number line',
  setId: 'two-whole-location', setRevision: '1',
  items: PLAN53_RECORDS.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN53_LOCATION_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN53_LOCATION_EPISODE_DEFINITION,
});

export const PLAN53_LOCATION_PRACTICE_TYPE_V2 = deepFreeze({
  id: 'two-whole-location', label: 'Place fractions on a two-whole number line',
  setId: 'two-whole-location', setRevision: '2',
  items: PLAN53_RECORDS_V2.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN53_LOCATION_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN53_LOCATION_EPISODE_DEFINITION,
});

export const PLAN58_CONSTRUCTION_PRACTICE_TYPE = deepFreeze({
  id: 'whole-plus-fraction-construction', label: 'Make wholes and remaining pieces',
  setId: 'whole-plus-fraction-construction', setRevision: '1',
  items: PLAN58_RECORDS.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN58_CONSTRUCTION_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN58_CONSTRUCTION_EPISODE_DEFINITION,
});

export const PLAN58_CONSTRUCTION_PRACTICE_TYPE_V2 = deepFreeze({
  id: 'whole-plus-fraction-construction', label: 'Make wholes and remaining pieces',
  setId: 'whole-plus-fraction-construction', setRevision: '2',
  items: PLAN58_RECORDS_V2.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN58_CONSTRUCTION_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN58_CONSTRUCTION_EPISODE_DEFINITION,
});

export const PLAN59_ENDPOINT_PRACTICE_TYPE = deepFreeze({
  id: 'directed-number-line-endpoint', label: 'Find the end on a number line',
  setId: 'directed-number-line-endpoint', setRevision: '1',
  items: PLAN59_RECORDS.map(record => ({ id: record.itemId, episodeDefinitionId: PLAN59_ENDPOINT_EPISODE_DEFINITION.id, episodeDefinitionRevision: '1' })),
  episodeDefinition: PLAN59_ENDPOINT_EPISODE_DEFINITION,
});

export const PLAN72_ADDITION_PRACTICE_TYPE = deepFreeze({ id:'mixed-number-addition-without-regrouping', label:'Add mixed numbers', setId:'mixed-number-addition-without-regrouping', setRevision:'1', items:PLAN72_RECORDS.map(record => ({id:record.itemId, episodeDefinitionId:PLAN72_ADDITION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN72_ADDITION_EPISODE_DEFINITION });
export const PLAN74_ADDITION_PRACTICE_TYPE = deepFreeze({ id:'mixed-number-addition-with-regrouping', label:'Add mixed numbers: make a whole', setId:'mixed-number-addition-with-regrouping', setRevision:'1', items:PLAN74_RECORDS.map(record => ({id:record.itemId, episodeDefinitionId:PLAN74_ADDITION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN74_ADDITION_EPISODE_DEFINITION });
export const PLAN74_ADDITION_PRACTICE_TYPE_V2 = deepFreeze({ id:'mixed-number-addition-with-regrouping', label:'Add mixed numbers: make a whole', setId:'mixed-number-addition-with-regrouping', setRevision:'2', items:PLAN74_RECORDS_V2.map(record => ({id:record.itemId, episodeDefinitionId:PLAN74_ADDITION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN74_ADDITION_EPISODE_DEFINITION });
export const PLAN78_SUBTRACTION_PRACTICE_TYPE = deepFreeze({ id:'mixed-number-subtraction-without-decomposition', label:'Subtract mixed numbers', setId:'mixed-number-subtraction-without-decomposition', setRevision:'1', items:PLAN78_RECORDS.map(record => ({id:record.itemId, episodeDefinitionId:PLAN78_SUBTRACTION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN78_SUBTRACTION_EPISODE_DEFINITION });
export const PLAN78_SUBTRACTION_PRACTICE_TYPE_V2 = deepFreeze({ id:'mixed-number-subtraction-without-decomposition', label:'Subtract mixed numbers', setId:'mixed-number-subtraction-without-decomposition', setRevision:'2', items:PLAN78_RECORDS_V2.map(record => ({id:record.itemId, episodeDefinitionId:PLAN78_SUBTRACTION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN78_SUBTRACTION_EPISODE_DEFINITION });
export const PLAN82_SUBTRACTION_PRACTICE_TYPE = deepFreeze({ id:'mixed-number-subtraction-with-decomposition', label:'Subtract mixed numbers: rename a whole', setId:'mixed-number-subtraction-with-decomposition', setRevision:'1', items:PLAN82_RECORDS.map(record => ({id:record.itemId, episodeDefinitionId:PLAN82_SUBTRACTION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN82_SUBTRACTION_EPISODE_DEFINITION });
export const PLAN82_SUBTRACTION_PRACTICE_TYPE_V2 = deepFreeze({ id:'mixed-number-subtraction-with-decomposition', label:'Subtract mixed numbers: rename a whole', setId:'mixed-number-subtraction-with-decomposition', setRevision:'2', items:PLAN82_RECORDS_V2.map(record => ({id:record.itemId, episodeDefinitionId:PLAN82_SUBTRACTION_EPISODE_DEFINITION.id, episodeDefinitionRevision:'1'})), episodeDefinition:PLAN82_SUBTRACTION_EPISODE_DEFINITION });
export const PLAN84_BRIDGE_PRACTICE_TYPE = deepFreeze({id:'mixed-to-improper-bridge',label:'Name mixed numbers as fractions',setId:PLAN84_IDENTITY.setId,setRevision:PLAN84_IDENTITY.setRevision,items:PLAN84_RECORDS.map(record=>({id:record.itemId,episodeDefinitionId:PLAN84_BRIDGE_EPISODE_DEFINITION.id,episodeDefinitionRevision:'1'})),episodeDefinition:PLAN84_BRIDGE_EPISODE_DEFINITION});
export const PLAN84_BRIDGE_PRACTICE_TYPE_V2 = deepFreeze({id:'mixed-to-improper-bridge',label:'Name mixed numbers as fractions',setId:PLAN84_IDENTITY.setId,setRevision:'2',items:PLAN84_RECORDS_V2.map(record=>({id:record.itemId,episodeDefinitionId:PLAN84_BRIDGE_EPISODE_DEFINITION.id,episodeDefinitionRevision:'1'})),episodeDefinition:PLAN84_BRIDGE_EPISODE_DEFINITION});

const plan113BaseLikeAddition = PLAN38_PRACTICE_TYPES_V8.find((t) => t.id === 'like-denominator-addition');
export const PLAN113_LIKE_ADDITION_PRACTICE_TYPE = deepFreeze({
  ...plan113BaseLikeAddition,
  setId: PLAN113_LIKE_ADDITION_SET.id,
  setRevision: PLAN113_LIKE_ADDITION_SET.revision,
  episodeDefinition: PLAN113_LIKE_ADDITION_EPISODE_DEFINITION,
  items: PLAN113_LIKE_ADDITION_RECORDS.map((r) => ({
    id: r.itemId,
    fixtureId: r.fixtureId,
    authoringRevision: r.authoringRevision,
    episodeDefinitionId: PLAN113_LIKE_ADDITION_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: '2',
  })),
});

const plan113BaseSumUnderOne = PLAN38_PRACTICE_TYPES_V8.find((t) => t.id === 'sum-under-one');
const plan113SumUnderOnePrior = new Map(plan113BaseSumUnderOne.items.map((item) => [item.id, item]));
const plan113SumUnderOneCandidates = new Map(PLAN35_PLAN113_RECORDS.map((record) => [record.itemId, record]));
export const PLAN35_PLAN113_PRACTICE_TYPE = deepFreeze({
  ...plan113BaseSumUnderOne,
  setRevision: '8',
  items: PLAN35_PLAN113_SET.itemIds.map((id) => {
    if (plan113SumUnderOnePrior.has(id)) return plan113SumUnderOnePrior.get(id);
    const r = plan113SumUnderOneCandidates.get(id);
    if (!r) throw new TypeError(`Missing Plan 35 item: ${id}`);
    return {
      id: r.itemId,
      fixtureId: r.fixtureId,
      authoringRevision: r.authoringRevision,
      episodeDefinitionId: r.definitionId,
      episodeDefinitionRevision: r.definitionRevision,
      patternId: r.recipeId,
      patternRevision: r.patternRevision,
      targetDenominator: r.targetDenominator,
      taskDataId: r.taskDataId,
      taskDataRevision: r.taskDataRevision,
    };
  }),
});

const plan113LikeSubPrior = new Map(PLAN36_SUBTRACTION_PRACTICE_TYPE.items.map((item) => [item.id, item]));
const plan113LikeSubCandidates = new Map(PLAN36_PLAN113_RECORDS.map((record) => [record.itemId, record]));
export const PLAN36_PLAN113_PRACTICE_TYPE = deepFreeze({
  ...PLAN36_SUBTRACTION_PRACTICE_TYPE,
  setRevision: '2',
  items: PLAN36_PLAN113_SET.itemIds.map((id) => {
    if (plan113LikeSubPrior.has(id)) return plan113LikeSubPrior.get(id);
    const r = plan113LikeSubCandidates.get(id);
    if (!r) throw new TypeError(`Missing Plan 36 item: ${id}`);
    return {
      id: r.itemId,
      fixtureId: r.fixtureId,
      authoringRevision: r.authoringRevision,
      episodeDefinitionId: PLAN36_SUBTRACTION_PRACTICE_TYPE.episodeDefinition.id,
      episodeDefinitionRevision: PLAN36_SUBTRACTION_PRACTICE_TYPE.episodeDefinition.revision,
      recipe: r.recipe,
      taskData: r.taskData,
      taskDataRevision: r.taskData.revision,
      leftNumerator: r.leftNumerator,
      rightNumerator: r.rightNumerator,
      denominator: r.denominator,
    };
  }),
});

export const PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE_V2 = deepFreeze({
  ...PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE,
  setId: PLAN45_COMPARISON_PRACTICE_SET_V2.id,
  setRevision: '2',
  items: PLAN45_COMPARISON_PRACTICE_SET_V2.itemIds.map((id) => ({
    id,
    episodeDefinitionId: PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE.episodeDefinition.id,
    episodeDefinitionRevision: PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE.episodeDefinition.revision,
  })),
});

export const PLAN50_COLLECTION_PRACTICE_TYPE_V2 = deepFreeze({
  ...PLAN50_COLLECTION_PRACTICE_TYPE,
  setRevision: '2',
  items: PLAN50_REVISION_2_RECORDS.map((r) => ({
    id: r.itemId,
    episodeDefinitionId: PLAN50_COLLECTION_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: '1',
  })),
});

export const PLAN51_DISTANCE_PRACTICE_TYPE_V2 = deepFreeze({
  ...PLAN51_DISTANCE_PRACTICE_TYPE,
  setRevision: '2',
  items: PLAN51_REVISION_2_RECORDS.map((r) => ({
    id: r.itemId,
    episodeDefinitionId: PLAN51_DISTANCE_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: '1',
  })),
});

export const PLAN59_ENDPOINT_PRACTICE_TYPE_V2 = deepFreeze({
  ...PLAN59_ENDPOINT_PRACTICE_TYPE,
  setRevision: '2',
  items: PLAN59_REVISION_2_RECORDS.map((r) => ({
    id: r.itemId,
    episodeDefinitionId: PLAN59_ENDPOINT_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: '1',
  })),
});

export const PLAN72_ADDITION_PRACTICE_TYPE_V2 = deepFreeze({
  ...PLAN72_ADDITION_PRACTICE_TYPE,
  setRevision: '2',
  items: PLAN72_REVISION_2_RECORDS.map((r) => ({
    id: r.itemId,
    episodeDefinitionId: PLAN72_ADDITION_EPISODE_DEFINITION.id,
    episodeDefinitionRevision: '1',
  })),
});

export const PLAN113_MISSING_PRACTICE_TYPE = deepFreeze({
  ...PLAN113_MISSING_TYPE,
  label: 'Find the missing fraction',
  family: 'missing-fraction',
});

export const PRACTICE_TYPES = deepFreeze([
  PLAN35_PLAN113_PRACTICE_TYPE,
  PLAN113_LIKE_ADDITION_PRACTICE_TYPE,
  PLAN36_PLAN113_PRACTICE_TYPE,
  PLAN40_UNLIKE_SUBTRACTION_PRACTICE_TYPE_V3,
  PLAN39_BAR_TO_LINE_PRACTICE_TYPE_V2,
  PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE_V2,
  PLAN50_COLLECTION_PRACTICE_TYPE_V2,
  PLAN51_DISTANCE_PRACTICE_TYPE_V2,
  PLAN53_LOCATION_PRACTICE_TYPE_V2,
  PLAN58_CONSTRUCTION_PRACTICE_TYPE_V2,
  PLAN59_ENDPOINT_PRACTICE_TYPE_V2,
  PLAN72_ADDITION_PRACTICE_TYPE_V2,
  PLAN74_ADDITION_PRACTICE_TYPE_V2,
  PLAN78_SUBTRACTION_PRACTICE_TYPE_V2,
  PLAN82_SUBTRACTION_PRACTICE_TYPE_V2,
  PLAN84_BRIDGE_PRACTICE_TYPE_V2,
  PLAN106_PRACTICE_TYPE,
  ...PLAN104_TYPES.filter((type) => !type.family.startsWith('decimal-')),
  ...PLAN112_STAGED_TYPES,
  PLAN113_MISSING_PRACTICE_TYPE,
  PLAN114_SHARING_TYPE,
  PLAN114_MEASURE_TYPE,
]);

const HISTORICAL_PRACTICE_TYPES = [
  ...PLAN40_PRACTICE_TYPES_V9,
  PLAN39_BAR_TO_LINE_PRACTICE_TYPE,
  PLAN39_BAR_TO_LINE_V1_HISTORICAL_PRACTICE_TYPE,
  PLAN45_SYMBOLIC_COMPARISON_PRACTICE_TYPE,
  PLAN50_COLLECTION_PRACTICE_TYPE,
  PLAN51_DISTANCE_PRACTICE_TYPE,
  PLAN53_LOCATION_PRACTICE_TYPE,
  PLAN58_CONSTRUCTION_PRACTICE_TYPE,
  PLAN59_ENDPOINT_PRACTICE_TYPE,
  PLAN72_ADDITION_PRACTICE_TYPE,
  PLAN74_ADDITION_PRACTICE_TYPE,
  PLAN78_SUBTRACTION_PRACTICE_TYPE,
  PLAN82_SUBTRACTION_PRACTICE_TYPE,
  PLAN84_BRIDGE_PRACTICE_TYPE,
];

export function getPracticeType(id, setRevision = null) {
  const live = PRACTICE_TYPES.find((practiceType) => practiceType.id === id) ?? null;
  if (setRevision === null) return live;
  if (live && String(live.setRevision) === String(setRevision)) return live;
  return HISTORICAL_PRACTICE_TYPES.find(
    (practiceType) => practiceType.id === id && String(practiceType.setRevision) === String(setRevision),
  ) ?? null;
}
