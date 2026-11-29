// Shared identity metadata for registered Plan 104 adapters. These definitions
// identify family reducers; they are not generic beat-based episodes.
export const PLAN104_DEFINITIONS=Object.freeze(['product','set','decimal-forward','decimal-reverse','improper','benchmark'].map(family=>Object.freeze({id:`plan104-${family}`,revision:'2',family,adapter:'plan104'})));
