import { createFraction, equalFractions } from './fraction.js';
export function parsePlan101Decimal(raw) {
  const text = String(raw).trim();
  if (!text || /^\d*\.?\d*$/.test(text) && (!text.includes('.') || /^\d*\.$|^\.\d+$/.test(text))) return { status: 'incomplete' };
  if (!/^\d{1,2}\.\d{1,6}$/.test(text)) return { status: 'malformed' };
  const [whole, fractional] = text.split('.');
  return { status: 'valid', text, value: createFraction(BigInt(whole + fractional), 10n ** BigInt(fractional.length)) };
}
export function parsePlan101Fraction(numerator, denominator) {
  const n = String(numerator).trim(), d = String(denominator).trim();
  if (!n || !d) return { status: 'incomplete' };
  if (!/^\d{1,6}$/.test(n) || !/^\d{1,6}$/.test(d) || BigInt(d) === 0n) return { status: 'malformed' };
  return { status: 'valid', numerator: n, denominator: d, value: createFraction(BigInt(n), BigInt(d)) };
}
export function gradePlan101(task, draft) {
  const parsed = task.direction === 'fraction-to-decimal' ? parsePlan101Decimal(draft.decimal) : parsePlan101Fraction(draft.numerator, draft.denominator);
  if (parsed.status !== 'valid') return { status: parsed.status };
  const source = task.direction === 'fraction-to-decimal' ? createFraction(BigInt(task.source.numerator), BigInt(task.source.denominator)) : parsePlan101Decimal(task.source.decimal).value;
  return { status: equalFractions(source, parsed.value) ? 'correct' : 'unequal', submitted: task.direction === 'fraction-to-decimal' ? parsed.text : `${parsed.numerator}/${parsed.denominator}` };
}
