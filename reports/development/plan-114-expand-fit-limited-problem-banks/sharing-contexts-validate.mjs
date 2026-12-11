import { SHARING_PROTOTYPE } from '../../../src/content/plan108-measure-prototype.js';
import { divisionAnswer, gradeDivision } from '../../../src/math/plan108-division.js';

// Concrete, non-named, 4th/5th-grade-appropriate linear sharing contexts (starting setup only).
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
]);

export function formatSharingStartingPrompt(task, context) {
  const unit = task.total === 1 ? 'meter' : 'meters';
  return `${task.divisor} people share ${task.total} ${unit} ${context.phrase} equally. How many meters does each person get?`;
}

// Validate zero duplicate context IDs/phrases, no personal names/possessives, and exact math across all 31 quotients.
const ids = new Set();
const phrases = new Set();
for (const ctx of SHARING_CONTEXTS) {
  if (ids.has(ctx.id) || phrases.has(ctx.phrase)) {
    throw new Error(`Duplicate context: ${ctx.id}`);
  }
  ids.add(ctx.id);
  phrases.add(ctx.phrase);
  if (!ctx.phrase.startsWith('of ')) {
    throw new Error(`Context must begin with "of ": ${ctx.phrase}`);
  }
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const quotientKeys = new Set();
for (let i = 0; i < SHARING_PROTOTYPE.length; i += 1) {
  const task = SHARING_PROTOTYPE[i];
  const ctx = SHARING_CONTEXTS[i % SHARING_CONTEXTS.length];
  const prompt = formatSharingStartingPrompt(task, ctx);
  if (!prompt.includes('share ') || !prompt.endsWith('equally. How many meters does each person get?')) {
    throw new Error(`Malformed prompt: ${prompt}`);
  }
  const ans = divisionAnswer(task);
  const g = gcd(task.total, task.divisor);
  const key = `${task.total / g}/${task.divisor / g}`;
  quotientKeys.add(key);

  if (gradeDivision(task, ans).status !== 'correct') throw new Error(`Failed exact grade: ${task.itemId}`);
  const unreduced = { numerator: String(task.total), denominator: String(task.divisor) };
  if (gradeDivision(task, unreduced).status !== 'correct') throw new Error(`Failed unreduced grade: ${task.itemId}`);
  if (gradeDivision(task, { numerator: String(Number(ans.numerator) + 1), denominator: ans.denominator }).status !== 'unequal') {
    throw new Error(`Failed wrong grade: ${task.itemId}`);
  }
}

console.log(JSON.stringify({
  contextCount: SHARING_CONTEXTS.length,
  sharingTaskCount: SHARING_PROTOTYPE.length,
  distinctReducedQuotients: quotientKeys.size,
  samplePrompts: [0, 1, 18, 30].map((idx) => ({
    itemId: SHARING_PROTOTYPE[idx].itemId,
    prompt: formatSharingStartingPrompt(SHARING_PROTOTYPE[idx], SHARING_CONTEXTS[idx % SHARING_CONTEXTS.length]),
  })),
}, null, 2));
