import { deepFreeze } from '../schema.js';

// Stable item IDs are authored explicitly; ordering never generates identity.
const rows = [
  ['plan113-like-add-01', '2', '3', '7'],
  ['plan113-like-add-02', '1', '1', '3'],
  ['plan113-like-add-03', '1', '2', '4'],
  ['plan113-like-add-04', '1', '1', '5'],
  ['plan113-like-add-05', '1', '4', '6'],
  ['plan113-like-add-06', '1', '2', '8'],
  ['plan113-like-add-07', '1', '2', '10'],
  ['plan113-like-add-08', '1', '4', '12'],
  ['plan113-like-add-09', '1', '1', '7'],
  ['plan113-like-add-10', '1', '2', '5'],
  ['plan113-like-add-11', '2', '3', '6'],
  ['plan113-like-add-12', '1', '4', '8'],
  ['plan113-like-add-13', '1', '6', '10'],
  ['plan113-like-add-14', '1', '6', '12'],
  ['plan113-like-add-15', '1', '2', '7'],
  ['plan113-like-add-16', '1', '3', '5'],
  ['plan113-like-add-17', '1', '6', '8'],
  ['plan113-like-add-18', '1', '8', '10'],
  ['plan113-like-add-19', '1', '10', '12'],
  ['plan113-like-add-20', '1', '3', '7'],
  ['plan113-like-add-21', '2', '2', '5'],
  ['plan113-like-add-22', '2', '3', '8'],
  ['plan113-like-add-23', '2', '5', '10'],
  ['plan113-like-add-24', '2', '3', '12'],
  ['plan113-like-add-25', '1', '4', '7'],
  ['plan113-like-add-26', '2', '5', '8'],
  ['plan113-like-add-27', '2', '7', '10'],
  ['plan113-like-add-28', '2', '5', '12'],
  ['plan113-like-add-29', '1', '5', '7'],
  ['plan113-like-add-30', '3', '4', '8'],
];
export const PLAN113_LIKE_ADDITION_RECORDS = deepFreeze(rows.map(([itemId, left, right, denominator]) => ({
  itemId, fixtureId: `curated-${itemId}`, authoringRevision: 'plan113-like-add-v1',
  left: {kind:'fraction', numerator:left, denominator},
  right: {kind:'fraction', numerator:right, denominator},
})));
export const PLAN113_LIKE_ADDITION_SET = deepFreeze({id:'plan113-like-addition-vetted-set',revision:'2',itemIds:PLAN113_LIKE_ADDITION_RECORDS.map(r=>r.itemId)});
