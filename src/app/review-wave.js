import { PLAN109_RECORDS } from '../content/plan109-decimal-task.js';
import { mountPlan109 } from '../render/plan109-decimal.js';
// Explicit, isolated review entry. It is not part of the learner catalog.
import { PLAN100_RECORDS } from '../content/plan100-products.js';
import { PLAN101_RECORDS } from '../content/plan101-decimal-task.js';
import { mountPlan100 } from '../render/plan100-products.js';
import { mountPlan101 } from '../render/plan101-decimal.js';
import { PLAN102_RECORDS, identityPlan102 } from '../content/plan102-construct-improper.js';
import { mountPlan102 } from '../render/plan102-construct-improper.js';
import { PLAN103_RECORDS } from '../content/plan103-benchmark.js';
import { mountPlan103 } from '../render/plan103-benchmark.js';
import { PLAN106_RECORDS,identityPlan106 } from '../content/plan106-line-notation-task.js';
import { mountPlan106 } from '../render/plan106-line-notation.js';

export function mountReviewWave(root, route) {
  const entries = {
    '100-product': PLAN100_RECORDS.product,
    '100-product-text': PLAN100_RECORDS.product,
    '100-set': PLAN100_RECORDS.set,
    '101-fd': PLAN101_RECORDS.filter(r => r.direction === 'fraction-to-decimal'),
    '101-df': PLAN101_RECORDS.filter(r => r.direction === 'decimal-to-fraction'),
    '102-group': PLAN102_RECORDS,
    '102-line': PLAN102_RECORDS,
    '103-benchmark': PLAN103_RECORDS,
    '106-line': PLAN106_RECORDS,
    '109-fd': PLAN109_RECORDS.filter(r=>r.direction==='fraction-to-decimal'),
    '109-df': PLAN109_RECORDS.filter(r=>r.direction==='decimal-to-fraction'),
  };
  const records = entries[route];
  if (!records) throw new TypeError('Unknown review route');
  root.className = 'fractionflow-app';
  const main = document.createElement('main');
  main.className = 'app-episode review-wave';
  const episode = document.createElement('div');
  episode.className = 'review-wave-episode';
  main.append(episode); root.replaceChildren(main);
  const sample = Number(new URLSearchParams(location.search).get('sample') ?? '1');
  let index = route.startsWith('109-') && Number.isInteger(sample) && sample>=1 && sample<=records.length ? sample-1 : 0;
  function show() {
    const record = records[index];
    const next = () => { index = (index + 1) % records.length; show(); episode.querySelector('h1')?.focus(); };
    if (route.startsWith('100-')) mountPlan100(episode, {kind:route==='100-set'?'set':'product', record, onNext:next});
    else if (route.startsWith('101-')) mountPlan101(episode, {itemId:record.itemId, revision:record.revision}, next);
    else if (route.startsWith('102-')) mountPlan102(episode, identityPlan102(record), next, {visual:route==='102-line'?'line':'group'});
    else if (route.startsWith('109-')) mountPlan109(episode, {itemId:record.itemId,revision:record.revision}, next);
    else if (route==='106-line') mountPlan106(episode,identityPlan106(record),next);
    else mountPlan103(episode, {id:record.id,schemaVersion:record.schemaVersion}, next);
    episode.querySelector('h1')?.setAttribute('tabindex','-1');
  }
  show();
}
