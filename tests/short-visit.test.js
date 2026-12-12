import { afterEach, describe, expect, it } from 'vitest';
import { createFractionFlowApp } from '../src/app/app.js';
import { PRACTICE_TYPES } from '../src/app/practice-types.js';
import {
  drawShortVisit,
  isShortVisitBank,
  restoreShortVisit,
  SHORT_VISIT_BANK_IDS,
  SHORT_VISIT_MAX_ITEMS,
} from '../src/app/short-visit.js';
import { PLAN109_RECORDS } from '../src/content/plan109-decimal-task.js';
import { PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2 } from '../src/content/data/plan37-bar-to-line-bridge-records.js';
import { PLAN53_RECORDS_V2 } from '../src/content/data/plan53-two-whole-location-records.js';
import { PLAN58_RECORDS_V2 } from '../src/content/data/plan58-whole-plus-fraction-records.js';
import { SHARING_PROTOTYPE } from '../src/content/plan108-measure-prototype.js';
import { setupMockDOM, teardownMockDOM } from './fixtures/mock-dom.js';

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));
const decimalValueKey = (dec) => {
  const [w = '0', f = ''] = dec.split('.');
  const scale = 10n ** BigInt(f.length);
  const num = BigInt(w) * scale + BigInt(f || '0');
  const g = gcd(num, scale);
  return `${num / g}/${scale / g}`;
};
const fractionValueKey = ({ numerator, denominator }) => {
  const n = BigInt(numerator);
  const d = BigInt(denominator);
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
};

describe('DECISION-056 production short-visit selection and replay', () => {
  afterEach(() => {
    teardownMockDOM();
  });

  it('draws 6 unique items with category coverage across all 25 admitted banks and avoids duplicate normalized value pairs', () => {
    expect(SHORT_VISIT_MAX_ITEMS).toBe(6);
    expect(SHORT_VISIT_BANK_IDS).toHaveLength(25);

    for (const bankId of SHORT_VISIT_BANK_IDS) {
      const practiceType = PRACTICE_TYPES.find((pt) => pt.id === bankId);
      expect(isShortVisitBank(practiceType)).toBe(true);

      const seenOrders = new Set();
      for (let seed = 0; seed < 50; seed += 1) {
        const { visitType, manifest } = drawShortVisit({ practiceType, seed });
        expect(visitType.items).toHaveLength(6);
        expect(new Set(visitType.items.map((item) => item.id)).size).toBe(6);
        expect(manifest.limit).toBe(6);
        expect(manifest.bankId).toBe(bankId);
        expect(manifest.schemaVersion).toBe('fractionflow.short-visit/v1');
        seenOrders.add(visitType.items.map((item) => item.id).join(','));

        if (bankId === 'plan104-decimal-forward') {
          const values = visitType.items.map((item) => {
            const rec = PLAN109_RECORDS.find((r) => r.itemId === item.id);
            return fractionValueKey(rec.source);
          });
          expect(new Set(values).size).toBe(6);
        }
        if (bankId === 'plan104-decimal-reverse') {
          const values = visitType.items.map((item) => {
            const rec = PLAN109_RECORDS.find((r) => r.itemId === item.id);
            return decimalValueKey(rec.source.decimal);
          });
          expect(new Set(values).size).toBe(6);
        }

        if (bankId === 'division-share') {
          const values = visitType.items.map((item) => {
            const rec = SHARING_PROTOTYPE.find((r) => r.itemId === item.id);
            return fractionValueKey({ numerator: rec.total, denominator: rec.divisor });
          });
          expect(new Set(values).size).toBe(6);
        }
        if (bankId === 'bar-to-line-same-amount') {
          const values = visitType.items.map((item) => {
            const rec = PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2.find((r) => r.itemId === item.id);
            return fractionValueKey(rec.sourceForm);
          });
          expect(new Set(values).size).toBe(6);
        }
        if (bankId === 'two-whole-location') {
          const values = visitType.items.map((item) => {
            const rec = PLAN53_RECORDS_V2.find((r) => r.itemId === item.id);
            return fractionValueKey(rec.form);
          });
          expect(new Set(values).size).toBe(6);
        }
        if (bankId === 'whole-plus-fraction-construction') {
          const values = visitType.items.map((item) => {
            const rec = PLAN58_RECORDS_V2.find((r) => r.itemId === item.id);
            return fractionValueKey(rec.form);
          });
          expect(new Set(values).size).toBe(6);
        }

        const restored = restoreShortVisit(manifest, PRACTICE_TYPES);
        expect(restored.visitType.items.map((i) => i.id)).toEqual(visitType.items.map((i) => i.id));
      }
      expect(seenOrders.size).toBeGreaterThan(1);
    }

    // Specifically verify 0.4/0.40 and 2/5 vs 40/100 never co-occur over 500 seeds
    const fdBank = PRACTICE_TYPES.find((pt) => pt.id === 'plan104-decimal-forward');
    const dfBank = PRACTICE_TYPES.find((pt) => pt.id === 'plan104-decimal-reverse');
    for (let seed = 0; seed < 500; seed += 1) {
      const fdValues = drawShortVisit({ practiceType: fdBank, seed }).visitType.items.map((item) => {
        const rec = PLAN109_RECORDS.find((r) => r.itemId === item.id);
        return fractionValueKey(rec.source);
      });
      expect(new Set(fdValues).size).toBe(6);

      const dfValues = drawShortVisit({ practiceType: dfBank, seed }).visitType.items.map((item) => {
        const rec = PLAN109_RECORDS.find((r) => r.itemId === item.id);
        return decimalValueKey(rec.source.decimal);
      });
      expect(new Set(dfValues).size).toBe(6);
    }
  });

  it('handles held items gracefully (< 6 eligible) and fails closed in restoreShortVisit', () => {
    const productBank = PRACTICE_TYPES.find((pt) => pt.id === 'plan104-product');
    const heldIds = productBank.items.slice(4).map((i) => i.id);
    const { visitType, manifest } = drawShortVisit({ practiceType: productBank, seed: 42, heldItemIds: heldIds });
    expect(visitType.items).toHaveLength(4);
    expect(restoreShortVisit(manifest, PRACTICE_TYPES).visitType.items.map((i) => i.id)).toEqual(
      visitType.items.map((i) => i.id),
    );

    expect(() => restoreShortVisit({ ...manifest, schemaVersion: 'fractionflow.short-visit/v99' }, PRACTICE_TYPES)).toThrow();
    expect(() => restoreShortVisit({ ...manifest, setRevision: '999' }, PRACTICE_TYPES)).toThrow();
    const crossSet = structuredClone(manifest);
    crossSet.items[0].itemId = 'plan74-add-01';
    expect(() => restoreShortVisit(crossSet, PRACTICE_TYPES)).toThrow();
  });

  it('runs a 6-item short visit in the app shell with Retry, exhaustion, Back to start, and fresh re-entry seed', () => {
    const doc = setupMockDOM();
    const root = doc.createElement('div');
    doc.body.appendChild(root);

    let seedCounter = 10;
    const app = createFractionFlowApp({
      root,
      practiceTypes: PRACTICE_TYPES,
      presentationMode: 'instant-test',
      shortVisitSeed: () => {
        seedCounter += 1;
        return seedCounter;
      },
    }).mount();

    const chooser = root.querySelector('[data-entry-chooser]');
    if (chooser.getAttribute('aria-expanded') === 'false') chooser.click();
    root.querySelector('[data-practice-type="unlike-denominator-subtraction"]').click();

    const firstManifest = app.getActiveShortVisitManifest();
    expect(firstManifest).not.toBeNull();
    expect(firstManifest.items).toHaveLength(6);
    expect(firstManifest.seed).toBe(11);

    // Verify Retry retains the exact item identity, then solve all 6 items through Back to start
    const firstId = app.getState().taskContext.itemId;
    expect(firstId).toBe(firstManifest.items[0].itemId);
    root.querySelector('.app-restart-button').click();
    expect(app.getState().taskContext.itemId).toBe(firstId);
    expect(app.getActiveShortVisitManifest().seed).toBe(11);

    const host = () => root.querySelector('.app-visual-view');
    const activeControls = () => host().querySelector('.active-beat-controls');

    for (let index = 0; index < 6; index += 1) {
      expect(app.getState().taskContext.itemId).toBe(firstManifest.items[index].itemId);
      while (app.getState().beat !== 'resolve') {
        const s = app.getState();
        if (s.beat === 'encounter') {
          activeControls().querySelector('.control-btn').click();
        } else if (s.beat === 'decide') {
          const sideChoices = [...activeControls().querySelectorAll('.nested-side-choice')];
          if (sideChoices.length >= 2) {
            const targetSide = s.taskContext.requiredSides[0];
            sideChoices[targetSide === 'left' ? 0 : 1].click();
          } else {
            const targetDen = String(s.taskContext.targetDenominator);
            const denBtn = [...activeControls().querySelectorAll('button')].find(
              (b) => b.textContent.trim() === targetDen,
            );
            denBtn.click();
          }
        } else if (s.beat === 'transform') {
          const side = s.expectedResponse.target;
          const targetDen = BigInt(s.taskContext.targetDenominator);
          const orig = s.taskContext.sourceForms[side];
          const expectedNum = (BigInt(orig.numerator) * targetDen) / BigInt(orig.denominator);
          const keepBtn = [...activeControls().querySelectorAll('button')].find(
            (b) => (b.getAttribute('aria-label') || '').startsWith('Keep new fraction '),
          );
          if (keepBtn) {
            const expectedAria = `Keep new fraction ${expectedNum.toString()} over ${targetDen.toString()}`;
            if (keepBtn.getAttribute('aria-label') === expectedAria) {
              keepBtn.click();
            } else {
              const changeBtn = activeControls().querySelector('.inspect-change-button');
              if (changeBtn) changeBtn.click();
              const input = host().querySelector(`#transform-num-input-${side}`);
              input.value = expectedNum.toString();
              input.parentNode.parentNode.querySelector('.control-submit-btn').click();
            }
          } else {
            const input = host().querySelector(`#transform-num-input-${side}`);
            input.value = expectedNum.toString();
            input.parentNode.parentNode.querySelector('.control-submit-btn').click();
          }
        } else if (s.beat === 'operate') {
          const targetDen = BigInt(s.taskContext.targetDenominator);
          const leftNum = (BigInt(s.taskContext.sourceForms.left.numerator) * targetDen) / BigInt(s.taskContext.sourceForms.left.denominator);
          const rightNum = (BigInt(s.taskContext.sourceForms.right.numerator) * targetDen) / BigInt(s.taskContext.sourceForms.right.denominator);
          host().querySelector('#operate-fraction-numerator-input').value = (leftNum - rightNum).toString();
          host().querySelector('#operate-fraction-denominator-input').value = targetDen.toString();
          activeControls().querySelector('.control-submit-btn').click();
        } else {
          throw new Error(`Unexpected beat: ${s.beat}`);
        }
      }

      expect(app.getState().beat).toBe('resolve');
      const actionBtn = activeControls().querySelector('button');
      expect(actionBtn).not.toBeNull();
      if (index < 5) {
        expect(actionBtn.textContent).toBe('Next problem');
        actionBtn.click();
      } else {
        expect(actionBtn.textContent).toBe('Back to start');
        actionBtn.click();
      }
    }

    expect(root.querySelector('.app-entry-page').hasAttribute('hidden')).toBe(false);
    expect(app.getActiveShortVisitManifest()).toBeNull();

    // Re-entry draws a new seed and distinct sequence
    const chooserAgain = root.querySelector('[data-entry-chooser]');
    if (chooserAgain.getAttribute('aria-expanded') === 'false') chooserAgain.click();
    root.querySelector('[data-practice-type="unlike-denominator-subtraction"]').click();

    const secondManifest = app.getActiveShortVisitManifest();
    expect(secondManifest.seed).toBe(12);
    expect(secondManifest.items.map((i) => i.itemId)).not.toEqual(firstManifest.items.map((i) => i.itemId));
    app.destroy();
  });
});
