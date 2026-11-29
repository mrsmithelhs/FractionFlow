import { createFraction, equalFractions } from './fraction.js';
import { parsePlan101Decimal } from './plan101-decimal.js';

// Choose a worked value by exact value, not by its displayed spelling.
export function plan101Example(task) {
  const places = task.direction === 'fraction-to-decimal' ? task.source.denominator : (task.source.decimal.split('.')[1].length === 1 ? 10 : 100);
  const source = task.direction === 'fraction-to-decimal'
    ? createFraction(BigInt(task.source.numerator), BigInt(task.source.denominator))
    : parsePlan101Decimal(task.source.decimal).value;
  const count = equalFractions(source, createFraction(1n, BigInt(places))) ? 2 : 1;
  return { places, count, decimal: `0.${String(count).padStart(places === 10 ? 1 : 2, '0')}` };
}
