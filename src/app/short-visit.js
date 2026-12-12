import { PLAN113_LIKE_ADDITION_RECORDS } from '../content/data/plan113-like-addition.js';
import { PLAN35_ADDITION_RECIPE_RECORDS, PLAN35_PLAN113_RECORDS } from '../content/data/plan35-addition-recipe-records.js';
import { PLAN36_SUBTRACTION_RECORDS, PLAN36_PLAN113_RECORDS } from '../content/data/plan36-like-denominator-subtraction-records.js';
import { PLAN40_SUBTRACTION_RECIPE_RECORDS } from '../content/data/plan40-reusable-subtraction-recipes-records.js';
import { PLAN45_COMPARISON_RECORDS_V2 } from '../content/data/plan45-symbolic-fraction-comparison-records.js';
import { PLAN50_REVISION_2_RECORDS } from '../content/data/plan50-number-line-collection-records.js';
import { PLAN51_REVISION_2_RECORDS } from '../content/data/plan51-distance-records.js';
import { PLAN59_REVISION_2_RECORDS } from '../content/data/plan59-directed-endpoint-records.js';
import { PLAN72_REVISION_2_RECORDS } from '../content/plan72-mixed-addition-task.js';
import { PLAN74_RECORDS_V2 } from '../content/plan74-mixed-addition-task.js';
import { PLAN78_RECORDS_V2 } from '../content/plan78-mixed-subtraction-task.js';
import { PLAN82_RECORDS_V2 } from '../content/plan82-mixed-subtraction-task.js';
import {
  PLAN104_BENCHMARK,
  PLAN104_IMPROPER,
  PLAN104_PRODUCTS,
  PLAN104_SETS,
} from '../content/plan104-banks.js';
import { PLAN107_RECORDS, PLAN107_CANDIDATE_RECORDS } from '../content/plan107-missing-fraction-task.js';
import { PLAN109_RECORDS } from '../content/plan109-decimal-task.js';
import { PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2 } from '../content/data/plan37-bar-to-line-bridge-records.js';
import { PLAN53_RECORDS_V2 } from '../content/data/plan53-two-whole-location-records.js';
import { PLAN58_RECORDS_V2 } from '../content/data/plan58-whole-plus-fraction-records.js';
import { PLAN106_RECORDS_V2 } from '../content/plan106-line-notation-task.js';
import { MEASURE_CURATED_V4, SHARING_PROTOTYPE } from '../content/plan108-measure-prototype.js';
import { deepFreeze } from '../content/schema.js';
import { relationPlan103 } from '../math/plan103-benchmark.js';

export const SHORT_VISIT_MAX_ITEMS = 6;
export const SHORT_VISIT_SCHEMA_VERSION = 'fractionflow.short-visit/v1';
export const SHORT_VISIT_POLICY_ID = 'decision-056-short-visit@1';
export const SHORT_VISIT_BANK_IDS = Object.freeze([
  'like-denominator-addition',
  'sum-under-one',
  'like-denominator-subtraction',
  'unlike-denominator-subtraction',
  'symbolic-fraction-comparison',
  'number-line-collection',
  'fraction-distance',
  'directed-number-line-endpoint',
  'mixed-number-addition-without-regrouping',
  'mixed-number-addition-with-regrouping',
  'mixed-number-subtraction-without-decomposition',
  'mixed-number-subtraction-with-decomposition',
  'plan104-product',
  'plan104-set',
  'plan104-decimal-forward',
  'plan104-decimal-reverse',
  'plan104-improper',
  'plan104-benchmark',
  'plan113-missing-fraction',
  'bar-to-line-same-amount',
  'two-whole-location',
  'whole-plus-fraction-construction',
  'plan106-line-notation',
  'division-share',
  'division-measure',
]);

const SHORT_VISIT_BANK_SET = new Set(SHORT_VISIT_BANK_IDS);
const UINT32_RANGE = 0x1_0000_0000;

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));

function reducedFractionKey(numerator, denominator) {
  const n = BigInt(numerator);
  const d = BigInt(denominator);
  const g = gcd(n < 0n ? -n : n, d);
  return `${n / g}/${d / g}`;
}

function reducedDecimalKey(decimalText) {
  const [wholePart = '0', fracPart = ''] = String(decimalText).split('.');
  const scale = 10n ** BigInt(fracPart.length);
  const numer = BigInt(wholePart) * scale + BigInt(fracPart || '0');
  return reducedFractionKey(numer, scale);
}

const plan113LikeAddById = new Map(PLAN113_LIKE_ADDITION_RECORDS.map((r) => [r.itemId, r]));
const plan35ById = new Map([...PLAN35_ADDITION_RECIPE_RECORDS, ...PLAN35_PLAN113_RECORDS].map((r) => [r.itemId, r]));
const plan36ById = new Map([...PLAN36_SUBTRACTION_RECORDS, ...PLAN36_PLAN113_RECORDS].map((r) => [r.itemId, r]));
const plan40ById = new Map(PLAN40_SUBTRACTION_RECIPE_RECORDS.map((r) => [r.itemId, r]));
const plan45ById = new Map(PLAN45_COMPARISON_RECORDS_V2.map((r) => [r.itemId, r]));
const plan50ById = new Map(PLAN50_REVISION_2_RECORDS.map((r) => [r.itemId, r]));
const plan51ById = new Map(PLAN51_REVISION_2_RECORDS.map((r) => [r.itemId, r]));
const plan59ById = new Map(PLAN59_REVISION_2_RECORDS.map((r) => [r.itemId, r]));
const plan72ById = new Map(PLAN72_REVISION_2_RECORDS.map((r) => [r.itemId, r]));
const plan74ById = new Map(PLAN74_RECORDS_V2.map((r) => [r.itemId, r]));
const plan78ById = new Map(PLAN78_RECORDS_V2.map((r) => [r.itemId, r]));
const plan82ById = new Map(PLAN82_RECORDS_V2.map((r) => [r.itemId, r]));
const plan104ProductById = new Map(PLAN104_PRODUCTS.map((r) => [r.itemId, r]));
const plan104SetById = new Map(PLAN104_SETS.map((r) => [r.itemId, r]));
const plan104ImproperById = new Map(PLAN104_IMPROPER.map((r) => [r.itemId, r]));
const plan104BenchmarkById = new Map(PLAN104_BENCHMARK.map((r) => [r.id, r]));
const plan107ById = new Map([...PLAN107_RECORDS, ...PLAN107_CANDIDATE_RECORDS].map((r) => [r.itemId, r]));
const plan109ById = new Map(PLAN109_RECORDS.map((r) => [r.itemId, r]));
const plan37V2ById = new Map(PLAN37_BAR_TO_LINE_BRIDGE_RECORDS_V2.map((r) => [r.itemId, r]));
const plan53V2ById = new Map(PLAN53_RECORDS_V2.map((r) => [r.itemId, r]));
const plan58V2ById = new Map(PLAN58_RECORDS_V2.map((r) => [r.itemId, r]));
const plan106V2ById = new Map(PLAN106_RECORDS_V2.map((r) => [r.id, r]));
const plan114MeasureById = new Map(MEASURE_CURATED_V4.map((r) => [r.itemId, r]));
const plan114ShareById = new Map(SHARING_PROTOTYPE.map((r) => [r.itemId, r]));

function makeRandom(seed) {
  let state = seed >>> 0;
  return {
    nextUint32() {
      state = (state + 0x9e3779b9) >>> 0;
      let value = state ^ (state >>> 16);
      value = Math.imul(value, 0x21f0aaad);
      value ^= value >>> 15;
      value = Math.imul(value, 0x735a2d97);
      return (value ^ (value >>> 15)) >>> 0;
    },
    bounded(bound) {
      const cutoff = UINT32_RANGE - (UINT32_RANGE % bound);
      let value;
      do {
        value = this.nextUint32();
      } while (value >= cutoff);
      return value % bound;
    },
  };
}

function compareCodePoints(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

function describeBankItem(bankId, item) {
  switch (bankId) {
    case 'like-denominator-addition': {
      const rec = plan113LikeAddById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const d = Number(rec.left.denominator);
      const sum = Number(rec.left.numerator) + Number(rec.right.numerator);
      const outcome = sum === d ? 'exact-whole' : sum < d ? 'under-whole' : 'crossing';
      const denBand = d <= 5 ? 'small-den' : d <= 8 ? 'mid-den' : 'large-den';
      return { category: `${outcome}-${denBand}`, normalizedKey: item.id };
    }
    case 'sum-under-one': {
      const rec = plan35ById.get(item.id);
      const pattern = item.patternId || rec?.recipeId || '';
      const category = pattern.includes('identify')
        ? 'identify'
        : pattern.includes('construct')
          ? 'construct'
          : pattern.includes('inspect')
            ? 'inspect'
            : 'guided';
      return { category, normalizedKey: item.id };
    }
    case 'like-denominator-subtraction': {
      const rec = plan36ById.get(item.id);
      const den = Number(item.denominator ?? rec?.denominator ?? 0);
      const left = Number(item.leftNumerator ?? rec?.leftNumerator ?? 0);
      const right = Number(item.rightNumerator ?? rec?.rightNumerator ?? 0);
      const rem = left - right;
      const category = rem === 0 ? 'zero-left' : den <= 5 ? 'small-den' : den <= 8 ? 'mid-den' : 'large-den';
      return { category, normalizedKey: item.id };
    }
    case 'symbolic-fraction-comparison': {
      const rec = plan45ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const { first, second } = rec.sourceForms;
      const lhs = BigInt(first.numerator) * BigInt(second.denominator);
      const rhs = BigInt(second.numerator) * BigInt(first.denominator);
      const category = lhs < rhs ? 'less' : lhs === rhs ? 'equal' : 'greater';
      return { category, normalizedKey: item.id };
    }
    case 'number-line-collection': {
      const rec = plan50ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const category = `${rec.purpose === 'distinct-ordering' ? 'distinct' : 'equiv'}-L${rec.lattice}`;
      return { category, normalizedKey: item.id };
    }
    case 'fraction-distance': {
      const rec = plan51ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const first = Number(rec.sourceForms.first.numerator);
      const second = Number(rec.sourceForms.second.numerator);
      const dir = first < second ? 'asc' : 'desc';
      return { category: `${dir}-d${rec.sourceForms.first.denominator}`, normalizedKey: item.id };
    }
    case 'directed-number-line-endpoint': {
      const rec = plan59ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      return { category: `${rec.operation}-d${rec.start.denominator}`, normalizedKey: item.id };
    }
    case 'mixed-number-addition-without-regrouping': {
      const rec = plan72ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const d = Number(rec.operands[0].denominator);
      return { category: d <= 4 ? 'small-den' : d <= 6 ? 'mid-den' : 'eighths-twelfths', normalizedKey: item.id };
    }
    case 'unlike-denominator-subtraction': {
      const rec = plan40ById.get(item.id);
      const pattern = item.patternId || rec?.recipeId || '';
      const category = pattern.includes('identify')
        ? 'identify'
        : pattern.includes('construct')
          ? 'construct'
          : 'inspect';
      return { category, normalizedKey: item.id };
    }
    case 'mixed-number-addition-with-regrouping': {
      const rec = plan74ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const [a, b] = rec.operands;
      const sumNum = BigInt(a.numerator) + BigInt(b.numerator);
      const den = BigInt(a.denominator);
      return {
        category: sumNum % den === 0n ? 'exact-whole' : 'remainder',
        normalizedKey: item.id,
      };
    }
    case 'mixed-number-subtraction-without-decomposition': {
      const rec = plan78ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const [a, b] = rec.operands;
      const category = a.whole === b.whole
        ? 'whole-zero'
        : a.numerator === b.numerator
          ? 'fraction-zero'
          : 'mixed-remainder';
      return { category, normalizedKey: item.id };
    }
    case 'mixed-number-subtraction-with-decomposition': {
      const rec = plan82ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const [a, b] = rec.operands;
      const remainingWholes = BigInt(a.whole) - BigInt(b.whole) - 1n;
      return {
        category: remainingWholes === 0n ? 'no-whole-left' : 'wholes-remain',
        normalizedKey: item.id,
      };
    }
    case 'plan104-product': {
      const rec = plan104ProductById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const total = rec.a * rec.quantity;
      const category = total < rec.b ? 'proper' : total % rec.b === 0 ? 'whole' : 'mixed';
      return { category, normalizedKey: item.id };
    }
    case 'plan104-set': {
      const rec = plan104SetById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      return {
        category: rec.quantity === rec.b ? 'one-per-group' : 'multi-per-group',
        normalizedKey: item.id,
      };
    }
    case 'plan104-decimal-forward': {
      const rec = plan109ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const { numerator, denominator } = rec.source;
      const category = denominator === 10 || denominator === 100 ? 'direct' : 'rename';
      return {
        category,
        normalizedKey: reducedFractionKey(numerator, denominator),
      };
    }
    case 'plan104-decimal-reverse': {
      const rec = plan109ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const dec = rec.source.decimal;
      const fracPart = dec.split('.')[1] || '';
      let category = 'hundredths-irreducible';
      if (fracPart.length === 1) {
        category = 'tenths';
      } else {
        const numer = BigInt(fracPart);
        if (gcd(numer, 100n) > 1n) category = 'hundredths-reducible';
      }
      return {
        category,
        normalizedKey: reducedDecimalKey(dec),
      };
    }
    case 'plan104-improper': {
      const rec = plan104ImproperById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const category = rec.source.kind === 'whole'
        ? 'exact-whole'
        : rec.source.whole === 1
          ? 'one-whole'
          : 'two-whole';
      return { category, normalizedKey: item.id };
    }
    case 'plan104-benchmark': {
      const rec = plan104BenchmarkById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      return { category: relationPlan103(rec), normalizedKey: item.id };
    }
    case 'plan113-missing-fraction': {
      const rec = plan107ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const unitMode = rec.first.denominator === rec.second.denominator ? 'same' : 'unlike';
      return { category: `${rec.relation}-${rec.unknown}-${unitMode}`, normalizedKey: item.id };
    }
    case 'bar-to-line-same-amount': {
      const rec = plan37V2ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const n = Number(rec.sourceForm.numerator);
      const d = Number(rec.sourceForm.denominator);
      const halfSide = n * 2 === d ? 'half' : n * 2 < d ? 'under-half' : 'over-half';
      const denBand = d <= 4 ? 'small-den' : 'sixths-eighths';
      return { category: `${halfSide}-${denBand}`, normalizedKey: reducedFractionKey(n, d) };
    }
    case 'two-whole-location': {
      const rec = plan53V2ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const n = Number(rec.form.numerator);
      const d = Number(rec.form.denominator);
      const region = n === 0 || n === d || n === 2 * d ? 'whole-point' : n < d ? 'under-one' : 'between-one-two';
      const denBand = d <= 4 ? 'small-den' : 'sixths';
      return { category: `${region}-${denBand}`, normalizedKey: reducedFractionKey(n, d) };
    }
    case 'whole-plus-fraction-construction': {
      const rec = plan58V2ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const n = Number(rec.form.numerator);
      const d = Number(rec.form.denominator);
      const kind = n < d ? 'proper' : n % d === 0 ? 'whole' : 'mixed';
      return { category: `${kind}-d${d}`, normalizedKey: reducedFractionKey(n, d) };
    }
    case 'plan106-line-notation': {
      const rec = plan106V2ById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const tier = rec.endpoint === 3 ? 'e3-coarse' : rec.denominator >= 8 ? 'e2-dense' : 'e2-coarse';
      return { category: tier, normalizedKey: item.id };
    }
    case 'division-share': {
      const rec = plan114ShareById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const outcome = rec.total < rec.divisor ? 'under-one' : rec.total % rec.divisor === 0 ? 'exact-whole' : 'over-one';
      return { category: outcome, normalizedKey: reducedFractionKey(rec.total, rec.divisor) };
    }
    case 'division-measure': {
      const rec = plan114MeasureById.get(item.id);
      if (!rec) return { category: 'default', normalizedKey: item.id };
      const unitKind = rec.numerator === 1 ? 'unit' : 'non-unit';
      const cells = rec.total * rec.divisor;
      const span = cells > 12 ? 'wide' : 'narrow';
      return { category: `${unitKind}-${span}`, normalizedKey: item.id };
    }
    default:
      return { category: 'default', normalizedKey: item.id };
  }
}

export const SHORT_VISIT_BANK_REVISIONS = Object.freeze({
  'like-denominator-addition': '2',
  'sum-under-one': '8',
  'like-denominator-subtraction': '2',
  'unlike-denominator-subtraction': '3',
  'symbolic-fraction-comparison': '2',
  'number-line-collection': '2',
  'fraction-distance': '2',
  'directed-number-line-endpoint': '2',
  'mixed-number-addition-without-regrouping': '2',
  'mixed-number-addition-with-regrouping': '2',
  'mixed-number-subtraction-without-decomposition': '2',
  'mixed-number-subtraction-with-decomposition': '2',
  'plan104-product': '2',
  'plan104-set': '2',
  'plan104-decimal-forward': '3',
  'plan104-decimal-reverse': '3',
  'plan104-improper': '2',
  'plan104-benchmark': '2',
  'plan113-missing-fraction': '1',
  'bar-to-line-same-amount': '2',
  'two-whole-location': '2',
  'whole-plus-fraction-construction': '2',
  'plan106-line-notation': '2',
  'division-share': '3',
  'division-measure': '5',
});

export function isShortVisitBank(practiceType) {
  if (!practiceType || !SHORT_VISIT_BANK_SET.has(practiceType.id)) return false;
  const expectedRevision = SHORT_VISIT_BANK_REVISIONS[practiceType.id];
  return expectedRevision === undefined || String(practiceType.setRevision) === String(expectedRevision);
}

export function nextRandomSeed() {
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buffer);
    return buffer[0] >>> 0;
  }
  return Math.floor(Math.random() * UINT32_RANGE) >>> 0;
}

export function drawShortVisit({
  practiceType,
  seed,
  limit = SHORT_VISIT_MAX_ITEMS,
  heldItemIds = [],
} = {}) {
  if (!practiceType || !isShortVisitBank(practiceType)) {
    throw new TypeError(`Unsupported short-visit bank: ${practiceType?.id}`);
  }
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffff_ffff) {
    throw new TypeError('seed must be an unsigned 32-bit integer.');
  }
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > SHORT_VISIT_MAX_ITEMS) {
    throw new TypeError(`limit must be an integer between 1 and ${SHORT_VISIT_MAX_ITEMS}.`);
  }
  if (!Array.isArray(practiceType.items) || practiceType.items.length === 0) {
    throw new TypeError('practiceType must contain at least one item.');
  }
  const held = new Set(Array.isArray(heldItemIds) ? heldItemIds : []);
  const eligible = practiceType.items.filter((item) => item && !held.has(item.id));
  if (eligible.length === 0) {
    throw new TypeError('No eligible items remain after excluding held items.');
  }

  const permutation = eligible
    .slice()
    .sort((left, right) => (
      compareCodePoints(practiceType.setId, practiceType.setId)
      || compareCodePoints(String(practiceType.setRevision), String(practiceType.setRevision))
      || compareCodePoints(left.id, right.id)
    ));

  const random = makeRandom(seed);
  for (let index = permutation.length - 1; index > 0; index -= 1) {
    const other = random.bounded(index + 1);
    [permutation[index], permutation[other]] = [permutation[other], permutation[index]];
  }

  const described = permutation.map((item, permIndex) => ({
    item,
    permIndex,
    ...describeBankItem(practiceType.id, item),
  }));

  const categories = [];
  for (const entry of described) {
    if (!categories.includes(entry.category)) categories.push(entry.category);
  }

  const chosen = [];
  const usedKeys = new Set();

  // Phase 1: Reserve one representative per available category in permutation order.
  for (const category of categories) {
    if (chosen.length >= limit) break;
    const match = described.find(
      (entry) => entry.category === category && !usedKeys.has(entry.normalizedKey),
    );
    if (match) {
      chosen.push(match);
      usedKeys.add(match.normalizedKey);
    }
  }

  // Phase 2: Fill remaining slots from the permutation without repeating normalized keys.
  for (const entry of described) {
    if (chosen.length >= limit) break;
    if (usedKeys.has(entry.normalizedKey)) continue;
    chosen.push(entry);
    usedKeys.add(entry.normalizedKey);
  }

  // Phase 3: Restore permutation order so category slot never signals the answer.
  chosen.sort((a, b) => a.permIndex - b.permIndex);
  const selectedItems = chosen.map((entry) => entry.item);

  const manifest = {
    schemaVersion: SHORT_VISIT_SCHEMA_VERSION,
    policy: SHORT_VISIT_POLICY_ID,
    algorithmVersion: 2,
    seed,
    limit,
    bankId: practiceType.id,
    setId: practiceType.setId,
    setRevision: String(practiceType.setRevision),
    items: selectedItems.map((item) => ({
      setId: practiceType.setId,
      setRevision: String(practiceType.setRevision),
      itemId: item.id,
      episodeDefinitionId: String(
        item.episodeDefinitionId ?? practiceType.episodeDefinition?.id ?? practiceType.definitionId ?? 'staged',
      ),
      episodeDefinitionRevision: String(
        item.episodeDefinitionRevision ?? practiceType.episodeDefinition?.revision ?? practiceType.definitionRevision ?? item.revision ?? '1',
      ),
    })),
  };

  return deepFreeze({
    visitType: { ...practiceType, items: selectedItems },
    manifest,
  });
}

const EXPECTED_MANIFEST_KEYS = [
  'algorithmVersion',
  'bankId',
  'items',
  'limit',
  'policy',
  'schemaVersion',
  'seed',
  'setId',
  'setRevision',
].join(',');

const EXPECTED_MANIFEST_ITEM_KEYS = [
  'episodeDefinitionId',
  'episodeDefinitionRevision',
  'itemId',
  'setId',
  'setRevision',
].join(',');

export function restoreShortVisit(manifest, catalog) {
  if (
    !manifest
    || typeof manifest !== 'object'
    || Array.isArray(manifest)
    || Object.keys(manifest).sort().join(',') !== EXPECTED_MANIFEST_KEYS
  ) {
    throw new TypeError('Invalid short-visit manifest shape.');
  }
  if (manifest.schemaVersion !== SHORT_VISIT_SCHEMA_VERSION) {
    throw new TypeError(`Unsupported short-visit manifest schema: ${manifest.schemaVersion}`);
  }
  if (manifest.policy !== SHORT_VISIT_POLICY_ID || manifest.algorithmVersion !== 2) {
    throw new TypeError('Unsupported short-visit manifest policy or algorithmVersion.');
  }
  if (!Number.isInteger(manifest.seed) || manifest.seed < 0 || manifest.seed > 0xffff_ffff) {
    throw new TypeError('Invalid short-visit manifest seed.');
  }
  if (!Number.isSafeInteger(manifest.limit) || manifest.limit < 1 || manifest.limit > SHORT_VISIT_MAX_ITEMS) {
    throw new TypeError('Invalid short-visit manifest limit.');
  }
  if (!Array.isArray(catalog)) {
    throw new TypeError('Catalog must be an array of practice types.');
  }
  const bank = catalog.find(
    (entry) => (
      entry?.id === manifest.bankId
      && entry.setId === manifest.setId
      && String(entry.setRevision) === String(manifest.setRevision)
    ),
  );
  if (!bank) {
    throw new TypeError(`Unknown or mismatched short-visit bank: ${manifest.bankId}`);
  }
  if (!Array.isArray(manifest.items) || manifest.items.length === 0 || manifest.items.length > manifest.limit) {
    throw new TypeError('Invalid short-visit manifest items count.');
  }

  const seenItemIds = new Set();
  const resolvedItems = manifest.items.map((entry) => {
    if (
      !entry
      || typeof entry !== 'object'
      || Array.isArray(entry)
      || Object.keys(entry).sort().join(',') !== EXPECTED_MANIFEST_ITEM_KEYS
    ) {
      throw new TypeError('Invalid short-visit manifest item entry.');
    }
    if (entry.setId !== bank.setId || String(entry.setRevision) !== String(bank.setRevision)) {
      throw new TypeError(`Cross-set short-visit item mismatch: ${entry.itemId}`);
    }
    if (seenItemIds.has(entry.itemId)) {
      throw new TypeError(`Duplicate itemId in short-visit manifest: ${entry.itemId}`);
    }
    seenItemIds.add(entry.itemId);
    const registered = bank.items.find(
      (candidate) => {
        const candDefId = String(
          candidate.episodeDefinitionId ?? bank.episodeDefinition?.id ?? bank.definitionId ?? 'staged',
        );
        const candDefRev = String(
          candidate.episodeDefinitionRevision ?? bank.episodeDefinition?.revision ?? bank.definitionRevision ?? candidate.revision ?? '1',
        );
        return (
          candidate.id === entry.itemId
          && candDefId === entry.episodeDefinitionId
          && candDefRev === String(entry.episodeDefinitionRevision)
        );
      },
    );
    if (!registered) {
      throw new TypeError(`Unknown or mismatched short-visit item identity: ${entry.itemId}`);
    }
    return registered;
  });

  return deepFreeze({
    visitType: { ...bank, items: resolvedItems },
    manifest: structuredClone(manifest),
  });
}
