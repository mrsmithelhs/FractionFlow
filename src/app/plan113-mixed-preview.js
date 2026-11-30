// A DEV-only review sequence. These are references, not a new content set.
export const MIXED_ADDITION_PREVIEW = Object.freeze([
  ['like-denominator-addition', 'plan113-like-add-01', 'plan113-like-addition-vetted-set', '2', 'phase-3-like-denominator-addition', '2'],
  ['sum-under-one', 'nested-one-half-plus-three-eighths', 'unlike-addition-vetted-set', '8', 'phase-3-reusable-addition-recipes', '1'],
  ['sum-under-one', 'two-thirds-plus-one-fourth', 'unlike-addition-vetted-set', '8', 'phase-3-reusable-addition-recipes', '1'],
  ['like-denominator-addition', 'plan113-like-add-19', 'plan113-like-addition-vetted-set', '2', 'phase-3-like-denominator-addition', '2'],
].map(Object.freeze));

export function resolveMixedAdditionPreview(types) {
  return MIXED_ADDITION_PREVIEW.map(([typeId, itemId, setId, revision, definitionId, definitionRevision]) => {
    const matches = types.filter(type => type.id === typeId);
    if (matches.length !== 1) throw new TypeError('Missing or duplicate preview practice');
    const type = matches[0];
    const indices = type.items.flatMap((item, index) => item.id === itemId ? [index] : []);
    if (indices.length !== 1) throw new TypeError('Missing or duplicate preview item');
    const item = type.items[indices[0]];
    if (type.setId !== setId || type.setRevision !== revision || item.episodeDefinitionId !== definitionId || item.episodeDefinitionRevision !== definitionRevision) throw new TypeError('Unexpected preview identity');
    return {type, index: indices[0]};
  });
}
