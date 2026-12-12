import { afterEach, describe, expect, it } from 'vitest';
import { createFractionFlowApp } from '../src/app/app.js';
import { getPracticeType, PRACTICE_TYPES } from '../src/app/practice-types.js';
import { selectManagedPractice } from '../src/app/magnitude-session.js';
import { PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2 } from '../src/content/data/plan37-bar-to-line-bridge-records.js';
import { resolvePlan37BarToLineBridgeContext, resolvePlan37BarToLineBridgeInstance } from '../src/content/plan37-bar-to-line-bridge-task.js';
import { PLAN53_RECORDS_V2 } from '../src/content/data/plan53-two-whole-location-records.js';
import { admitPlan53Record, resolvePlan53Context } from '../src/content/plan53-two-whole-location-task.js';
import { PLAN58_RECORDS_V2 } from '../src/content/data/plan58-whole-plus-fraction-records.js';
import { resolvePlan58Context } from '../src/content/plan58-whole-plus-fraction-task.js';
import { PLAN84_RECORDS_V2, resolvePlan84Context } from '../src/content/plan84-mixed-improper-task.js';
import { PLAN106_PRACTICE_TYPE, PLAN106_RECORDS_V2, identityPlan106, validatePlan106Record } from '../src/content/plan106-line-notation-task.js';
import {
  formatSharingStartingPrompt,
  MEASURE_CURATED_V4,
  PLAN114_MEASURE_TYPE,
  PLAN114_SHARING_TYPE,
  SHARING_CONTEXTS,
  SHARING_PROTOTYPE,
  sharingContextForTask,
} from '../src/content/plan108-measure-prototype.js';
import { applyIntent, createEpisode } from '../src/interaction/episode.js';
import { getEpisodeDefinition, PLAN37_BAR_TO_LINE_BRIDGE_REPAIR_EPISODE_DEFINITION } from '../src/interaction/episode-definition.js';
import { applyPlan106, createPlan106 } from '../src/interaction/plan106-line-notation-episode.js';
import { applyMeasurePrototype, createMeasurePrototype } from '../src/interaction/plan108-measure-prototype.js';
import { applySharingPrototype, createSharingPrototype, projectSharingPrototype } from '../src/interaction/plan108-sharing-prototype.js';
import { plan53IntentContext } from '../src/interaction/plan53-two-whole-location-episode.js';
import { plan58IntentContext } from '../src/interaction/plan58-whole-plus-fraction-episode.js';
import { plan84IntentContext } from '../src/interaction/plan84-mixed-improper-episode.js';
import { createReplayEnvelope, replayEpisode } from '../src/interaction/replay.js';
import { HIGH_SUPPORT_CONFIGURATION } from '../src/interaction/support.js';
import { divisionAnswer } from '../src/math/plan108-division.js';
import { gradePlan106 } from '../src/math/plan106-line-notation.js';
import { measurePrototypeProjection } from '../src/math/plan108-measure-prototype.js';
import { mountDivision108 } from '../src/render/plan108-division.js';
import { setupMockDOM, teardownMockDOM } from './fixtures/mock-dom.js';

function createRichMockDOM() {
  const doc = setupMockDOM();
  const enhance = (el) => {
    el.remove = () => { el.parentNode?.removeChild(el); };
    el.dataset = new Proxy({}, {
      get: (_, prop) => el.getAttribute(`data-${String(prop).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`) ?? undefined,
      set: (_, prop, val) => { el.setAttribute(`data-${String(prop).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`, String(val)); return true; },
    });
    el.append = (...nodes) => {
      for (const n of nodes) {
        if (typeof n === 'string') {
          const textNode = origCreate('span');
          textNode.textContent = n;
          el.appendChild(textNode);
        } else if (n) {
          el.appendChild(n);
        }
      }
    };
    const origClick = el.click.bind(el);
    el.click = () => {
      origClick();
      if (typeof el.onclick === 'function') el.onclick({ target: el, preventDefault() {} });
      if (el.tagName === 'BUTTON' && el.type === 'submit') {
        let p = el.parentNode;
        while (p && p.tagName !== 'FORM') p = p.parentNode;
        if (p && typeof p.onsubmit === 'function') p.onsubmit({ target: p, preventDefault() {} });
      }
    };
    return el;
  };
  const origCreate = doc.createElement.bind(doc);
  const origCreateNS = doc.createElementNS.bind(doc);
  doc.createElement = (tag) => enhance(origCreate(tag));
  doc.createElementNS = (ns, tag) => enhance(origCreateNS(ns, tag));
  return doc;
}

describe('Stage 3 Plan 114 & Plan 106 ordinary admission', () => {
  afterEach(() => {
    teardownMockDOM();
  });

  it('admits all 31 curated 20-cell measuring items with stacked multi-row strips and v37 replay', () => {
    expect(MEASURE_CURATED_V4).toHaveLength(31);
    expect(PRACTICE_TYPES).toContain(PLAN114_MEASURE_TYPE);
    const wideNonUnit = [];

    for (const task of MEASURE_CURATED_V4) {
      const projection = measurePrototypeProjection(task);
      expect(projection.cells).toBeLessThanOrEqual(20);
      if (projection.cells > 12 && task.numerator > 1) wideNonUnit.push({ task, projection });

      let state = createMeasurePrototype({ itemId: task.itemId, revision: task.revision });
      state = applyMeasurePrototype(state, { type: 'edit', field: 'count', value: String(projection.count) });
      state = applyMeasurePrototype(state, { type: 'check' });
      expect(state.status).toBe('resolved');

      const envelope = createReplayEnvelope(state);
      expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v37');
      expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
      expect(() => replayEpisode({ ...envelope, schemaVersion: 'fractionflow.episode-replay/v34' })).toThrow();
    }

    expect(wideNonUnit.length).toBeGreaterThanOrEqual(4);
    const doc = createRichMockDOM();
    const mountRoot = doc.createElement('div');
    const sample = wideNonUnit[0].task;
    let state = createMeasurePrototype({ itemId: sample.itemId, revision: sample.revision });
    state = applyMeasurePrototype(state, { type: 'edit', field: 'count', value: String(measurePrototypeProjection(sample).count) });
    state = applyMeasurePrototype(state, { type: 'check' });
    mountDivision108(mountRoot, state, (intent) => applyMeasurePrototype(state, intent), () => {});
    expect(mountRoot.querySelector('.p108-continuous-model.has-stacked')).not.toBeNull();
    expect(mountRoot.querySelectorAll('.p108-strip-stacked .p108-strip-row')).toHaveLength(sample.total);
    expect(mountRoot.querySelectorAll('.p108-cell.alt-group').length).toBeGreaterThan(0);
  });

  it('admits all 31 sharing quotients with 15 non-named contexts in starting setup only and v38 replay', () => {
    expect(SHARING_CONTEXTS).toHaveLength(15);
    expect(new Set(SHARING_CONTEXTS.map((c) => c.id)).size).toBe(15);
    expect(new Set(SHARING_CONTEXTS.map((c) => c.phrase)).size).toBe(15);
    expect(PRACTICE_TYPES).toContain(PLAN114_SHARING_TYPE);

    const seenContextIds = new Set();
    for (const task of SHARING_PROTOTYPE) {
      const ctx = sharingContextForTask(task);
      seenContextIds.add(ctx.id);
      const prompt = formatSharingStartingPrompt(task, ctx);
      expect(prompt).toContain(ctx.phrase);
      expect(prompt).toContain('equally. How many meters does each person get?');

      let state = createSharingPrototype({ itemId: task.itemId, revision: task.revision });
      const projBefore = projectSharingPrototype(state);
      expect(projBefore.startingPrompt).toBe(prompt);
      expect(projBefore.help).toContain('meters');
      expect(projBefore.help).not.toContain(ctx.phrase);

      const ans = divisionAnswer(task);
      state = applySharingPrototype(state, { type: 'edit', field: 'numerator', value: ans.numerator });
      state = applySharingPrototype(state, { type: 'edit', field: 'denominator', value: ans.denominator });
      state = applySharingPrototype(state, { type: 'check' });
      expect(state.status).toBe('resolved');

      const envelope = createReplayEnvelope(state);
      expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v38');
      expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    }
    expect(seenContextIds.size).toBe(15);
  });

  it('admits Plan 106 v2 (16 items with 0-2 eighths/tenths cap) in the house app shell and preserves v28 replay', () => {
    expect(PLAN106_RECORDS_V2).toHaveLength(16);
    expect(PRACTICE_TYPES).toContain(PLAN106_PRACTICE_TYPE);
    for (const rec of PLAN106_RECORDS_V2) {
      validatePlan106Record(rec);
      if (rec.endpoint === 3) expect([2, 3, 4, 5]).toContain(rec.denominator);
      expect(gradePlan106(rec, String(rec.pointIndex)).status).toBe('correct');
      let state = createPlan106(identityPlan106(rec));
      state = applyPlan106(state, { type: 'help' });
      state = applyPlan106(state, { type: 'edit', value: String(rec.pointIndex) });
      state = applyPlan106(state, { type: 'check' });
      const envelope = createReplayEnvelope(state);
      expect(envelope.schemaVersion).toBe('fractionflow.episode-replay/v28');
      expect(replayEpisode(JSON.parse(JSON.stringify(envelope)))).toEqual(state);
    }
    expect(() => validatePlan106Record({ id: 'line-v2-09', revision: '2', endpoint: 3, denominator: 8, pointIndex: 10 })).toThrow();

    const doc = createRichMockDOM();
    const root = doc.createElement('div');
    doc.body.appendChild(root);
    const app = createFractionFlowApp({ root, shortVisitSelection: false, presentationMode: 'instant-test' }).mount();
    const chooser = root.querySelector('[data-entry-chooser]');
    chooser.click();
    root.querySelector('[data-practice-type="plan106-line-notation"]').click();

    expect(root.querySelector('.plan106-scene')).not.toBeNull();
    // Internal duplicate view toggle is omitted inside the house shell; top-bar viewToggle handles it
    expect(root.querySelector('.plan106-scene [data-focus="view"]')).toBeNull();
    const helpBtn = root.querySelector('.plan106-scene [data-focus="help"]');
    const checkBtn = root.querySelector('.plan106-scene form button.control-btn');
    expect(helpBtn.textContent).toBe('Need help?');
    expect(checkBtn.textContent).toBe('Check');
    helpBtn.click();
    expect(root.querySelector('.plan106-scene [data-focus="help"]').textContent).toBe('Close help');
    root.querySelector('.app-view-toggle').click();
    expect(root.querySelector('.app-linear-view .plan106-scene')).not.toBeNull();
    root.querySelector('.app-view-toggle').click();

    // Solve item 1 and advance via house shell Next problem
    const first = PLAN106_RECORDS_V2[0];
    const input = root.querySelector('.plan106-scene input');
    input.value = String(first.pointIndex);
    input.oninput();
    root.querySelector('.plan106-scene form button.control-btn').click();
    expect(root.querySelector('.plan106-scene .plan50-success').textContent).toBe("That's right.");
    root.querySelector('.plan106-scene [data-focus="next"]').click();
    expect(root.querySelector('.app-episode').getAttribute('data-current-item-id')).toBe('line-v2-02');
    root.querySelector('.app-return-button').click();
    expect(root.querySelector('.app-entry-page').hasAttribute('hidden')).toBe(false);
    expect(root.querySelector('.app-episode').hasAttribute('hidden')).toBe(true);
    app.destroy();
  });

  it('admits expanded v2 line/whole banks with historical v1 compatibility and ORQ-11 caps', () => {
    // 1. bar-to-line-same-amount: 12 items, 11 distinct reduced targets; v1 stays accessible for Plan 90
    expect(PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2).toHaveLength(12);
    const barDistinct = new Set(PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2.map((r) => {
      const n = Number(r.sourceForm.numerator);
      const d = Number(r.sourceForm.denominator);
      const g = (a, b) => (b === 0 ? a : g(b, a % b));
      const div = g(n, d);
      return `${n / div}/${d / div}`;
    }));
    expect(barDistinct.size).toBe(11);
    const sampleBridge = PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2[8];
    const bridgeInst = resolvePlan37BarToLineBridgeInstance(sampleBridge.itemId, sampleBridge.authoringRevision);
    const bridgeCtx = resolvePlan37BarToLineBridgeContext(bridgeInst, sampleBridge.itemId, {
      practiceSetRevision: '2', definitionRevision: '2', supportMode: 'partitioned',
    });
    const bridgeState = createEpisode({
      instance: bridgeInst,
      episodeDefinition: PLAN37_BAR_TO_LINE_BRIDGE_REPAIR_EPISODE_DEFINITION,
      taskContext: bridgeCtx,
      support: HIGH_SUPPORT_CONFIGURATION,
    });
    expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(bridgeState))))).toEqual(bridgeState);
    expect(selectManagedPractice(1, () => true).manifest.patternId).toBe('M1');

    // 2. two-whole-location: 14 items, capped at fourths/sixths (zero eighths in v2)
    expect(PLAN53_RECORDS_V2).toHaveLength(14);
    expect(PLAN53_RECORDS_V2.every((r) => ['2', '3', '4', '6'].includes(r.form.denominator))).toBe(true);
    expect(() => admitPlan53Record({
      itemId: 'bad-eighth', itemRevision: '1', purpose: 'bad', form: { numerator: '5', denominator: '8' },
    }, { setRevision: '2' })).toThrow();
    const p53State = createEpisode({
      episodeDefinition: getEpisodeDefinition('phase-4-two-whole-location', '1'),
      taskContext: resolvePlan53Context('seven-sixths', '2'),
    });
    const p53Done = applyIntent(applyIntent(p53State, {
      type: 'place-two-whole', context: plan53IntentContext(p53State), candidateId: 'step-7',
    }), { type: 'check-two-whole', context: plan53IntentContext(p53State), revision: 1 });
    expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(p53Done))))).toEqual(p53Done);

    // 3. whole-plus-fraction-construction: 12 items including thirds
    expect(PLAN58_RECORDS_V2).toHaveLength(12);
    expect(PLAN58_RECORDS_V2.some((r) => r.form.denominator === '3')).toBe(true);
    const p58State = createEpisode({
      episodeDefinition: getEpisodeDefinition('phase-4-whole-plus-fraction-construction', '1'),
      taskContext: resolvePlan58Context('five-thirds', '2'),
    });
    let p58Edit = applyIntent(p58State, { type: 'edit-whole-plus-fraction', context: plan58IntentContext(p58State), field: 'whole', raw: '1' });
    p58Edit = applyIntent(p58Edit, { type: 'edit-whole-plus-fraction', context: plan58IntentContext(p58Edit), field: 'pieces', raw: '2' });
    p58Edit = applyIntent(p58Edit, { type: 'check-whole-plus-fraction', context: plan58IntentContext(p58Edit), revision: p58Edit.draftRevision });
    expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(p58Edit))))).toEqual(p58Edit);

    // 4. mixed-to-improper-bridge: 6 items capped at halves/thirds/fourths (zero eighths in v2)
    expect(PLAN84_RECORDS_V2).toHaveLength(6);
    expect(PLAN84_RECORDS_V2.every((r) => ['2', '3', '4'].includes(r.mixed[2]))).toBe(true);
    expect(getPracticeType('mixed-to-improper-bridge', '1').items).toHaveLength(4);
    const p84State = createEpisode({
      episodeDefinition: getEpisodeDefinition('phase-5-mixed-to-improper-bridge', '1'),
      taskContext: resolvePlan84Context('plan84-06', '2'),
    });
    const p84Sel = applyIntent(p84State, { type: 'select-mixed-improper', context: plan84IntentContext(p84State), choice: 3 });
    const p84Done = applyIntent(p84Sel, { type: 'check-mixed-improper', context: plan84IntentContext(p84Sel), revision: p84Sel.draftRevision });
    expect(replayEpisode(JSON.parse(JSON.stringify(createReplayEnvelope(p84Done))))).toEqual(p84Done);
  });
});
