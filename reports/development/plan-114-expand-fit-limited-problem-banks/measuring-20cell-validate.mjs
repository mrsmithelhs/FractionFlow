import { gradeMeasurePrototype, measurePrototypeProjection } from '../../../src/math/plan108-measure-prototype.js';
import { PLAN108_MEASURE_R2 } from '../../../src/content/plan108-division-task.js';

// Enumerate all exact-whole-count measuring tasks within ORQ-05 bounds:
// 1 <= total <= 4, 2 <= divisor <= 8, 1 <= numerator < divisor, total * divisor <= 20,
// and (total * divisor) % numerator === 0.
const candidates = [];
for (let total = 1; total <= 4; total += 1) {
  for (let divisor = 2; divisor <= 8; divisor += 1) {
    if (total * divisor > 20) continue;
    for (let numerator = 1; numerator < divisor; numerator += 1) {
      if ((total * divisor) % numerator !== 0) continue;
      const projection = measurePrototypeProjection({ total, numerator, divisor, revision: '4' });
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const g = gcd(numerator, divisor);
      const reducedKey = `${total} / (${numerator / g}/${divisor / g})`;
      const exactKey = `${total} / (${numerator}/${divisor})`;
      candidates.push({
        total,
        numerator,
        divisor,
        cells: projection.cells,
        count: projection.count,
        crossings: projection.crossings.length,
        isUnit: numerator === 1,
        reducedKey,
        exactKey,
      });
    }
  }
}

// Verify all 9 historical v34 items are present in the enumeration.
const exactMap = new Map(candidates.map((c) => [c.exactKey, c]));
for (const r2 of PLAN108_MEASURE_R2) {
  const key = `${r2.total} / (${r2.numerator}/${r2.divisor})`;
  if (!exactMap.has(key)) throw new Error(`Missing v34 item: ${key}`);
}

// Deduplicate by reduced mathematical pair (total / reduced-length) preferring non-unit
// or lower-density forms when two written fractions represent the same value, while
// retaining all 9 historical v34 items verbatim.
const byReduced = new Map();
for (const c of candidates) {
  const existing = byReduced.get(c.reducedKey);
  if (!existing) {
    byReduced.set(c.reducedKey, c);
  }
}

// Interleave unit and non-unit tasks and avoid monotone ascending runs.
const v34ExactKeys = new Set(
  PLAN108_MEASURE_R2.map((r) => `${r.total} / (${r.numerator}/${r.divisor})`),
);

const chosen = [];
const usedReduced = new Set();

// Keep all 9 accepted v34 tasks first (interleaved as in Plan 108 R2),
// marking their reduced keys used.
for (const r2 of PLAN108_MEASURE_R2) {
  const item = exactMap.get(`${r2.total} / (${r2.numerator}/${r2.divisor})`);
  chosen.push({ ...item, tier: 'v34-accepted' });
  usedReduced.add(item.reducedKey);
}

// Gather remaining distinct reduced pairs (prioritizing non-unit tasks alongside unit tasks).
const remaining = candidates.filter((c) => !usedReduced.has(c.reducedKey));
const remainingDistinct = [];
const seenRem = new Set();
// Prefer non-unit representation when a remaining reduced key has multiple spellings (e.g. 2/4 vs 1/2 if not already taken).
for (const c of remaining.slice().sort((a, b) => Number(b.isUnit) - Number(a.isUnit) ? (a.isUnit === b.isUnit ? 0 : (a.isUnit ? 1 : -1)) : 0)) {
  if (seenRem.has(c.reducedKey)) continue;
  seenRem.add(c.reducedKey);
  remainingDistinct.push(c);
}

const unitPool = remainingDistinct.filter((c) => c.isUnit);
const nonUnitPool = remainingDistinct.filter((c) => !c.isUnit);

// Interleave non-unit and unit additions deterministically.
let ui = 0;
let ni = 0;
while (ui < unitPool.length || ni < nonUnitPool.length) {
  if (ni < nonUnitPool.length) {
    chosen.push({ ...nonUnitPool[ni], tier: nonUnitPool[ni].cells <= 12 ? 'narrow-14' : 'wide-20' });
    ni += 1;
  }
  if (ui < unitPool.length) {
    chosen.push({ ...unitPool[ui], tier: unitPool[ui].cells <= 12 ? 'narrow-14' : 'wide-20' });
    ui += 1;
  }
}

// Validate every curated record via gradeMeasurePrototype (correct, wrong, incomplete, malformed)
for (const item of chosen) {
  const task = { ...item, revision: '4' };
  if (gradeMeasurePrototype(task, String(item.count)) !== 'correct') {
    throw new Error(`Expected correct for ${item.exactKey}`);
  }
  if (gradeMeasurePrototype(task, String(item.count + 1)) !== 'unequal') {
    throw new Error(`Expected unequal for ${item.exactKey}`);
  }
  if (gradeMeasurePrototype(task, '') !== 'incomplete') {
    throw new Error('Expected incomplete');
  }
  if (gradeMeasurePrototype(task, 'abc') !== 'malformed') {
    throw new Error('Expected malformed');
  }
}

// Negative checks: > 20 cells or non-whole count must throw.
for (const bad of [
  { total: 4, numerator: 1, divisor: 6, revision: '4' }, // 24 cells
  { total: 3, numerator: 2, divisor: 5, revision: '4' }, // 15 / 2 not whole
  { total: 4, numerator: 3, divisor: 5, revision: '4' }, // 20 / 3 not whole
]) {
  let threw = false;
  try {
    measurePrototypeProjection(bad);
  } catch {
    threw = true;
  }
  if (!threw) throw new Error(`Invalid task should have thrown: ${JSON.stringify(bad)}`);
}

console.log(JSON.stringify({
  allArithmeticallyValidFormPairs: candidates.length,
  distinctReducedPairs: chosen.length,
  v34PreservedCount: chosen.filter((c) => c.tier === 'v34-accepted').length,
  within12CellsCount: chosen.filter((c) => c.cells <= 12).length,
  wide13To20CellsCount: chosen.filter((c) => c.cells > 12).length,
  unitNumeratorCount: chosen.filter((c) => c.isUnit).length,
  nonUnitNumeratorCount: chosen.filter((c) => !c.isUnit).length,
  withMeterCrossingsCount: chosen.filter((c) => c.crossings > 0).length,
  curated: chosen.map((c, idx) => ({
    index: idx + 1,
    itemId: `division-measure-v4-${String(idx + 1).padStart(2, '0')}`,
    ...c,
  })),
}, null, 2));
