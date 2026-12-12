const base = [[3,1,4],[1,1,3],[1,1,2],[2,2,3],[1,1,4],[2,1,3],[2,2,5],[2,1,2],[2,1,4],[3,3,4],[2,1,5],[3,1,2],[3,1,3],[1,1,5]];
const stress = [[3,3,5],[4,2,5],[4,4,5],[2,2,8]];
const curatedV4Rows = [
 [3,1,4],[1,1,2],[2,1,3],[2,2,3],[2,1,4],[2,2,5],[3,1,2],[3,3,4],
 [1,1,5],[1,2,6],[1,1,6],[1,2,8],[1,1,7],[2,2,4],[1,1,8],[2,2,7],
 [2,1,5],[3,3,5],[2,1,6],[3,2,6],[2,1,7],[4,2,3],[2,1,8],[4,2,4],
 [3,1,5],[4,2,5],[3,1,6],[4,4,5],[4,1,3],[4,1,4],[4,1,5],
];
const make = (rows, revision, prefix = `division-measure-probe-${revision}-`) => Object.freeze(rows.map(([total,numerator,divisor],i)=>Object.freeze({itemId:`${prefix}${String(i+1).padStart(2,'0')}`,revision,mode:'measure',total,numerator,divisor})));
export const MEASURE_TIER_14 = make(base,'3');
export const MEASURE_FIT_PROBES = make(stress,'4');
export const MEASURE_CURATED_V4 = make(curatedV4Rows,'5','division-measure-v4-');
export function resolveMeasurePrototype(identity) {
 if (!identity || Object.keys(identity).sort().join(',')!=='itemId,revision') throw new TypeError('Invalid prototype identity');
 const found=[...MEASURE_TIER_14,...MEASURE_FIT_PROBES,...MEASURE_CURATED_V4].find(x=>x.itemId===identity.itemId && x.revision===identity.revision);
 if(!found) throw new TypeError('Unknown prototype item');
 return found;
}

const sharingRows = [[1,2],[3,2],[1,3],[4,2],[1,4],[4,3],[2,2],[1,5],[5,3],[1,6],[5,4],[1,7],[6,5],[1,8],[7,4],[2,3],[7,5],[2,5],[7,6],[2,7],[3,4],[3,5],[3,7],[3,8],[4,5],[4,7],[5,6],[5,7],[5,8],[6,7],[7,8]];
export const SHARING_PROTOTYPE = Object.freeze(sharingRows.map(([total,divisor],i)=>Object.freeze({itemId:`division-share-probe-3-${String(i+1).padStart(2,'0')}`,revision:'3',mode:'share',total,divisor})));
export function resolveSharingPrototype(identity){if(!identity||Object.keys(identity).sort().join(',')!=='itemId,revision') throw new TypeError('Invalid sharing prototype identity');const task=SHARING_PROTOTYPE.find(x=>x.itemId===identity.itemId&&x.revision===identity.revision);if(!task)throw new TypeError('Unknown sharing prototype');return task;}

export const SHARING_CONTEXTS = Object.freeze([
 { id: 'wall-space', phrase: 'of wall space' },
 { id: 'big-poster', phrase: 'of a big poster' },
 { id: 'long-table', phrase: 'of a long table' },
 { id: 'ribbon', phrase: 'of ribbon' },
 { id: 'chalkboard-tray', phrase: 'of chalkboard space' },
 { id: 'garden-bed', phrase: 'of a garden bed' },
 { id: 'bulletin-board', phrase: 'of a bulletin board' },
 { id: 'craft-string', phrase: 'of craft string' },
 { id: 'sidewalk-chalk', phrase: 'of sidewalk' },
 { id: 'reading-bench', phrase: 'of a reading bench' },
 { id: 'painted-mural', phrase: 'of a painted mural' },
 { id: 'paper-banner', phrase: 'of a paper banner' },
 { id: 'wood-plank', phrase: 'of a wood plank' },
 { id: 'yarn', phrase: 'of yarn' },
 { id: 'bookshelf-space', phrase: 'of shelf space' },
].map((entry) => Object.freeze(entry)));

export function sharingContextForTask(task) {
 const idx = SHARING_PROTOTYPE.findIndex((x) => x.itemId === task?.itemId && x.revision === task?.revision);
 return SHARING_CONTEXTS[(idx >= 0 ? idx : 0) % SHARING_CONTEXTS.length];
}

export function formatSharingStartingPrompt(task, context = sharingContextForTask(task)) {
 const unit = task.total === 1 ? 'meter' : 'meters';
 return `${task.divisor} people share ${task.total} ${unit} ${context.phrase} equally. How many meters does each person get?`;
}

export const PLAN114_MEASURE_TYPE = Object.freeze({
 id: 'division-measure',
 label: 'Count equal lengths',
 family: 'division-measure',
 setId: 'division-measure-curated',
 setRevision: '5',
 episodeDefinition: Object.freeze({ id: 'plan108-measure-prototype', revision: '5' }),
 items: Object.freeze(MEASURE_CURATED_V4.map((x) => Object.freeze({
  id: x.itemId,
  revision: x.revision,
  episodeDefinitionId: 'plan108-measure-prototype',
  episodeDefinitionRevision: x.revision,
 }))),
});

export const PLAN114_SHARING_TYPE = Object.freeze({
 id: 'division-share',
 label: 'Share equally',
 family: 'division-share',
 setId: 'division-share-curated',
 setRevision: '3',
 episodeDefinition: Object.freeze({ id: 'plan108-sharing-prototype', revision: '3' }),
 items: Object.freeze(SHARING_PROTOTYPE.map((x) => Object.freeze({
  id: x.itemId,
  revision: x.revision,
  episodeDefinitionId: 'plan108-sharing-prototype',
  episodeDefinitionRevision: x.revision,
 }))),
});
