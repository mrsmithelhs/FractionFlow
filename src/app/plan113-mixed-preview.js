// A DEV-only review sequence. These are references, not a new content set.
export const MIXED_ADDITION_PREVIEW = Object.freeze([
  ['like-denominator-addition', 'plan113-like-add-01', 'plan113-like-addition-vetted-set', '2', 'phase-3-like-denominator-addition', '2'],
  ['sum-under-one', 'nested-one-half-plus-three-eighths', 'unlike-addition-vetted-set', '8', 'phase-3-reusable-addition-recipes', '1'],
  ['sum-under-one', 'two-thirds-plus-one-fourth', 'unlike-addition-vetted-set', '8', 'phase-3-reusable-addition-recipes', '1'],
  ['like-denominator-addition', 'plan113-like-add-19', 'plan113-like-addition-vetted-set', '2', 'phase-3-like-denominator-addition', '2'],
].map(Object.freeze));

const SETS = Object.freeze({
  'like-denominator-addition': ['plan113-like-addition-vetted-set','2','phase-3-like-denominator-addition','2'],
  'sum-under-one': ['unlike-addition-vetted-set','8','phase-3-reusable-addition-recipes','1'],
  'like-denominator-subtraction': ['like-denominator-subtraction-vetted-set','2','phase-3-like-denominator-takeaway-subtraction','1'],
  'unlike-denominator-subtraction': ['unlike-subtraction-vetted-set','3','phase-3-reusable-subtraction-recipes','1'],
});
const longRows = rows => Object.freeze(rows.map(row => Object.freeze(row)));
export const LONG_ADDITION_PREVIEW = longRows([
  ['like-denominator-addition','plan113-like-add-01','curated-plan113-like-add-01','plan113-like-add-v1'],
  ['sum-under-one','nested-one-half-plus-three-eighths','curated-nested-addition-one-half-three-eighths','plan18-record-v1'],
  ['sum-under-one','two-thirds-plus-one-fourth','curated-relatively-prime-addition-non-least','plan03-fixtures-v1'],
  ['like-denominator-addition','plan113-like-add-19','curated-plan113-like-add-19','plan113-like-add-v1'],
  ['like-denominator-addition','plan113-like-add-03','curated-plan113-like-add-03','plan113-like-add-v1'],
  ['sum-under-one','one-half-plus-one-third','curated-relatively-prime-addition-one-half-one-third','plan26-fixtures-v1'],
  ['like-denominator-addition','plan113-like-add-10','curated-plan113-like-add-10','plan113-like-add-v1'],
  ['sum-under-one','plan35-identify-half-three-tenths-10','curated-plan35-identify-one-half-three-tenths','plan35-record-v1'],
  ['sum-under-one','plan35-construct-half-fifth-10','curated-relatively-prime-addition-one-half-one-fifth','plan32-record-v1'],
  ['like-denominator-addition','plan113-like-add-05','curated-plan113-like-add-05','plan113-like-add-v1'],
  ['sum-under-one','one-third-plus-one-fourth','curated-relatively-prime-addition-one-third-one-fourth','plan32-record-v1'],
  ['like-denominator-addition','plan113-like-add-07','curated-plan113-like-add-07','plan113-like-add-v1'],
]);
export const LONG_SUBTRACTION_PREVIEW = longRows([
  ['like-denominator-subtraction','takeaway-8-5-minus-2','curated-plan36-takeaway-8-5-minus-2','plan36-record-v1'],
  ['unlike-denominator-subtraction','plan40-identify-five-sixths-one-third-6','curated-nested-subtraction-reducible','plan03-fixtures-v1'],
  ['like-denominator-subtraction','plan85-takeaway-05','curated-plan36-plan85-takeaway-05','plan36-record-v1'],
  ['unlike-denominator-subtraction','plan40-construct-half-fifth-10','curated-plan40-construct-one-half-one-fifth','plan40-record-v1'],
  ['unlike-denominator-subtraction','plan40-inspect-two-thirds-one-fourth-12','curated-plan40-inspect-two-thirds-one-fourth','plan40-record-v1'],
  ['like-denominator-subtraction','plan85-takeaway-06','curated-plan36-plan85-takeaway-06','plan36-record-v1'],
  ['unlike-denominator-subtraction','plan85-isolated-identify-three-fourths-one-half-4','isolated-plan85-identify-three-fourths-one-half-4','plan85-isolated-v1'],
  ['like-denominator-subtraction','plan85-takeaway-24','curated-plan36-plan85-takeaway-24','plan36-record-v1'],
  ['like-denominator-subtraction','plan85-takeaway-13','curated-plan36-plan85-takeaway-13','plan36-record-v1'],
  ['unlike-denominator-subtraction','plan85-isolated-construct-five-sixths-one-fourth-12','isolated-plan85-construct-five-sixths-one-fourth-12','plan85-isolated-v1'],
  ['like-denominator-subtraction','plan85-takeaway-23','curated-plan36-plan85-takeaway-23','plan36-record-v1'],
  ['unlike-denominator-subtraction','plan85-isolated-inspect-four-fifths-one-half-10','isolated-plan85-inspect-four-fifths-one-half-10','plan85-isolated-v1'],
]);

function resolve(types, rows) {
  return rows.map(([typeId, itemId, setId, revision, definitionId, definitionRevision, fixtureId, authoringRevision]) => {
    const matches = types.filter(type => type.id === typeId);
    if (matches.length !== 1) throw new TypeError('Missing or duplicate preview practice');
    const type = matches[0];
    const indices = type.items.flatMap((item, index) => item.id === itemId ? [index] : []);
    if (indices.length !== 1) throw new TypeError('Missing or duplicate preview item');
    const item = type.items[indices[0]];
    if (type.setId !== setId || type.setRevision !== revision || item.episodeDefinitionId !== definitionId || item.episodeDefinitionRevision !== definitionRevision) throw new TypeError('Unexpected preview identity');
    if (fixtureId && (item.fixtureId !== fixtureId || item.authoringRevision !== authoringRevision)) throw new TypeError('Unexpected preview fixture');
    return {type, index: indices[0]};
  });
}
export function resolveMixedAdditionPreview(types) { return resolve(types, MIXED_ADDITION_PREVIEW); }
export function resolveLongArithmeticPreview(types, operation) {
  const rows = operation === 'add' ? LONG_ADDITION_PREVIEW : operation === 'subtract' ? LONG_SUBTRACTION_PREVIEW : null;
  if (!rows) throw new TypeError('Unknown preview operation');
  return resolve(types, rows.map(([typeId,itemId,fixture,authoring]) => [typeId,itemId,...SETS[typeId],fixture,authoring]));
}
