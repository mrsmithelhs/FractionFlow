const entries = [
 ['share',3,4],['share',1,2],['share',3,2],['share',2,5],['share',4,3],['share',2,4],
 ['measure',3,4],['measure',1,2],['measure',2,3],['measure',2,4],['measure',3,2],['measure',1,5],
];
const counters={share:0,measure:0};
export const PLAN108_RECORDS=Object.freeze(entries.map(([mode,total,divisor])=>Object.freeze({
 itemId:`division-${mode}-${String(++counters[mode]).padStart(2,'0')}`,revision:'1',mode,total,divisor
})));
export const PLAN108_TYPES=Object.freeze(['share','measure'].map(mode=>Object.freeze({
 id:`plan108-${mode}`,family:'introductory-division',items:Object.freeze(PLAN108_RECORDS.filter(x=>x.mode===mode).map(x=>Object.freeze({id:x.itemId,revision:'1'})))
})));
export function resolveDivision(identity){
 if(!identity || Object.keys(identity).sort().join(',')!=='itemId,revision' || identity.revision!=='1') throw new TypeError('Invalid division identity');
 const record=PLAN108_RECORDS.find(x=>x.itemId===identity.itemId);
 if(!record) throw new TypeError('Unknown division item');
 return record;
}

const revisedMeasures = [
  [3, 1, 4], [1, 1, 2], [2, 1, 3], [2, 2, 3], [2, 1, 4],
  [2, 2, 5], [3, 1, 2], [3, 3, 4], [1, 1, 5],
];
export const PLAN108_MEASURE_R2 = Object.freeze(revisedMeasures.map(([total, numerator, divisor], index) => Object.freeze({
  itemId: `division-measure-r2-${String(index + 1).padStart(2, '0')}`,
  revision: '2', mode: 'measure', total, numerator, divisor,
})));
export const PLAN108_MEASURE_R2_TYPE = Object.freeze({
  id: 'plan108-measure-r2', family: 'introductory-division',
  items: Object.freeze(PLAN108_MEASURE_R2.map(record => Object.freeze({id: record.itemId, revision: record.revision}))),
});
export function resolveMeasureR2(identity) {
  if (!identity || Object.keys(identity).sort().join(',') !== 'itemId,revision' || identity.revision !== '2') throw new TypeError('Invalid revised measuring identity');
  const task = PLAN108_MEASURE_R2.find(record => record.itemId === identity.itemId);
  if (!task) throw new TypeError('Unknown revised measuring item');
  return task;
}
