import './styles.css';
import '../styles/render.css';
import { createFractionFlowApp } from './app.js';
import { createPlan92PracticeRecord } from './plan92-practice-record.js';
import { createPlan92RecordPanel } from './plan92-record-panel.js';

const root = document.querySelector('#app');
if (!root) throw new Error('FractionFlow app root is missing');

const reviewValue = import.meta.env.DEV && new URLSearchParams(location.search).get('review-wave');
const review = ['100-product','100-product-text','100-set','101-fd','101-df','102-group','102-line','103-benchmark'].includes(reviewValue) && reviewValue;
if (review) {
  const { mountReviewWave } = await import('./review-wave.js');
  mountReviewWave(root, review);
} else {
const practiceRecord = createPlan92PracticeRecord();
let panel;
createFractionFlowApp({ root, practiceRecordHooks: {
  ...practiceRecord.hooks,
  mountPracticeRecord(host) { panel = createPlan92RecordPanel({ root: host, bridge: practiceRecord.bridge }); void panel.refresh(); },
  setPracticeRecordNotice: handler => practiceRecord.setNotice(handler),
  destroyPracticeRecord() { panel?.destroy(); practiceRecord.destroy(); },
} }).mount();
}
