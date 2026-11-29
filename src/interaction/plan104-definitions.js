// Shared identity metadata for registered Plan 104 adapters. These definitions
// identify family reducers; they are not generic beat-based episodes.
export const PLAN104_DEFINITIONS=Object.freeze(['product','set','decimal-forward','decimal-reverse','improper','benchmark'].map(family=>Object.freeze({id:`plan104-${family}`,revision:'2',family,adapter:'plan104'})));

// Plan 112 staged decimal definitions retain the accepted Plan 109 behavior.
export const PLAN112_DECIMAL_DEFINITIONS=Object.freeze(['decimal-forward','decimal-reverse'].map(family=>Object.freeze({id:`plan104-${family}`,revision:'3',family,adapter:'plan112-staged'})));
