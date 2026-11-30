import {parsePlan114Preview} from './plan114-preview.js';
import './styles.css';
import '../styles/render.css';
import { createFractionFlowApp } from './app.js';
import { createPlan92PracticeRecord } from './plan92-practice-record.js';
import { createPlan92RecordPanel } from './plan92-record-panel.js';

const root = document.querySelector('#app');
if (!root) throw new Error('FractionFlow app root is missing');

const reviewValue = import.meta.env.DEV && new URLSearchParams(location.search).get('review-wave');
const review = ['100-product','100-product-text','100-set','101-fd','101-df','102-group','102-line','103-benchmark','106-line','109-fd','109-df'].includes(reviewValue) && reviewValue;
if (import.meta.env.DEV) {
  const previewParams = new URLSearchParams(location.search);
  const sample = Number(previewParams.get('sample') ?? '1');
  const previewRoutes = { '100-product': 'p100-product', '101-df': 'p101-reverse', '106-line': 'p106-fixed' };
  const target = review ? previewRoutes[review] : (
    previewParams.get('review-plan108') === '1' && previewParams.get('mode') === 'share'
    && Number.isInteger(sample) && sample >= 1 && sample <= 6 ? 'p108-share' : null
  );
  if (previewParams.get('fraction-entry-preview') === 'wide' && target) {
    root.dataset.fractionEntryPreview = target;
    await import('./plan111-preview.css');
  }
}
if (review) {
  const { mountReviewWave } = await import('./review-wave.js');
  mountReviewWave(root, review);
} else {
const practiceRecord = createPlan92PracticeRecord();
let panel;
const params = new URLSearchParams(location.search);
const stagedDirection = import.meta.env.DEV && params.get('review-plan109') === '1' ? params.get('direction') : null;
const stagedSample = Number(params.get('sample') ?? '1');
const stagedReview = ['fd','df'].includes(stagedDirection) && Number.isInteger(stagedSample) && stagedSample>=1 && stagedSample<=(stagedDirection==='fd'?36:35) ? {direction:stagedDirection,sample:stagedSample} : null;
const missingSample = Number(params.get('sample') ?? '1');
const missingReview = import.meta.env.DEV && params.get('review-plan107') === '1' && Number.isInteger(missingSample) && missingSample >= 1 && missingSample <= 6 ? {sample:missingSample, staged:params.get('staged') === '1'} : null;
const measureR2Sample = Number(params.get('sample') ?? '1');
const measureR2Review = import.meta.env.DEV && params.get('review-plan108-measure-r2') === '1' && Number.isInteger(measureR2Sample) && measureR2Sample >= 1 && measureR2Sample <= 9 ? {sample:measureR2Sample} : null;
const divisionMode = import.meta.env.DEV && params.get('review-plan108') === '1' ? params.get('mode') : null;
const divisionSample = Number(params.get('sample') ?? '1');
const divisionReview = ['share','measure'].includes(divisionMode) && Number.isInteger(divisionSample) && divisionSample >= 1 && divisionSample <= 6 ? {mode:divisionMode,sample:divisionSample} : null;
const prototypeReview = parsePlan114Preview(params, import.meta.env.DEV);
const review113 = import.meta.env.DEV && params.get('review-plan113') === '1';
const mixedAdditionReview = review113 && params.get('review-mixed-addition') === '1';
const housePairReview = review113 && params.get('review-house-pair') === '1';
const houseMigrationReview = review113 && params.get('review-house-migration') === '1';
const longArithmeticReview = review113 && params.get('review-long-arithmetic') === '1';
const review112 = import.meta.env.DEV && params.get('review-plan112') === '1';
const review104 = import.meta.env.DEV && new URLSearchParams(location.search).get('review-plan104') === '1';
const sample = Number(new URLSearchParams(location.search).get('sample') ?? '1');
const reviewStartIndex = (review104 || review112 || review113) && Number.isInteger(sample) && sample>=1 && sample<=(review113 ? 36 : review112 ? 36 : 30) ? sample-1 : 0;
const reviewTypes = review113 ? (await import('./plan113-catalog.js')).PLAN113_TYPES : review112 ? (await import('./plan112-catalog.js')).PLAN112_TYPES : review104 ? [...(await import('./practice-types.js')).PRACTICE_TYPES,...(await import('../interaction/plan104-registry.js')).PLAN104_TYPES] : undefined;
createFractionFlowApp({ root, ...(prototypeReview ? {prototypeReview} : {}), ...(stagedReview ? {stagedReview} : {}), ...(missingReview ? {missingReview} : {}), ...(divisionReview ? {divisionReview} : {}), ...(measureR2Review ? {measureR2Review} : {}), ...(reviewTypes ? {practiceTypes:reviewTypes,reviewStartIndex,plan112Review:review112 || review113,plan113Review:review113,mixedAdditionReview,housePairReview,longArithmeticReview,houseMigrationReview} : {}), practiceRecordHooks: {
  ...practiceRecord.hooks,
  mountPracticeRecord(host, onClear) { panel = createPlan92RecordPanel({ root: host, bridge: practiceRecord.bridge, onClear }); void panel.refresh(); },
  setPracticeRecordNotice: handler => practiceRecord.setNotice(handler),
  destroyPracticeRecord() { panel?.destroy(); practiceRecord.destroy(); },
} }).mount();
}
