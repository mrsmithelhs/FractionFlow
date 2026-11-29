const base = [[3,1,4],[1,1,3],[1,1,2],[2,2,3],[1,1,4],[2,1,3],[2,2,5],[2,1,2],[2,1,4],[3,3,4],[2,1,5],[3,1,2],[3,1,3],[1,1,5]];
const stress = [[3,3,5],[4,2,5],[4,4,5],[2,2,8]];
const make = (rows, revision) => Object.freeze(rows.map(([total,numerator,divisor],i)=>Object.freeze({itemId:`division-measure-probe-${revision}-${String(i+1).padStart(2,'0')}`,revision,mode:'measure',total,numerator,divisor})));
export const MEASURE_TIER_14 = make(base,'3');
export const MEASURE_FIT_PROBES = make(stress,'4');
export function resolveMeasurePrototype(identity) {
 if (!identity || Object.keys(identity).sort().join(',')!=='itemId,revision') throw new TypeError('Invalid prototype identity');
 const found=[...MEASURE_TIER_14,...MEASURE_FIT_PROBES].find(x=>x.itemId===identity.itemId && x.revision===identity.revision);
 if(!found) throw new TypeError('Unknown prototype item');
 return found;
}

const sharingRows = [[1,2],[3,2],[1,3],[4,2],[1,4],[4,3],[2,2],[1,5],[5,3],[1,6],[5,4],[1,7],[6,5],[1,8],[7,4],[2,3],[7,5],[2,5],[7,6],[2,7],[3,4],[3,5],[3,7],[3,8],[4,5],[4,7],[5,6],[5,7],[5,8],[6,7],[7,8]];
export const SHARING_PROTOTYPE = Object.freeze(sharingRows.map(([total,divisor],i)=>Object.freeze({itemId:`division-share-probe-3-${String(i+1).padStart(2,'0')}`,revision:'3',mode:'share',total,divisor})));
export function resolveSharingPrototype(identity){if(!identity||Object.keys(identity).sort().join(',')!=='itemId,revision') throw new TypeError('Invalid sharing prototype identity');const task=SHARING_PROTOTYPE.find(x=>x.itemId===identity.itemId&&x.revision===identity.revision);if(!task)throw new TypeError('Unknown sharing prototype');return task;}
