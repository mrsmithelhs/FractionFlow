import {MEASURE_TIER_14,MEASURE_FIT_PROBES,SHARING_PROTOTYPE} from '../content/plan108-measure-prototype.js';
const mk=(id,records)=>Object.freeze({id,family:'plan114-preview',items:Object.freeze(records.map(x=>Object.freeze({id:x.itemId,revision:x.revision})))});
export const PLAN114_PREVIEW_TYPES=Object.freeze({narrow:mk('plan114-narrow',MEASURE_TIER_14),stress:mk('plan114-stress',MEASURE_FIT_PROBES),share:mk('plan114-share',SHARING_PROTOTYPE)});
export function parsePlan114Preview(params, isDev) {
 if (!isDev || ['review-plan113','review-plan112','review-plan104','review-plan109','review-plan107','review-plan108','review-plan108-measure-r2','review-wave'].some(key=>params.has(key))) return null;
 const mode=params.get('review-plan114'), sample=Number(params.get('sample') ?? '1');
 if (!Object.hasOwn(PLAN114_PREVIEW_TYPES,mode) || !Number.isInteger(sample) || sample<1 || sample>PLAN114_PREVIEW_TYPES[mode].items.length) return null;
 return {mode,sample};
}
