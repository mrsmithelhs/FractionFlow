import { createFraction, simplifyFraction } from '../math/fraction.js';
import { PLAN104_DECIMALS } from './plan104-banks.js';
const pairs = [[3,10,'0.3'],[23,100,'0.23'],[6,100,'0.06'],[5,10,'0.5'],[50,100,'0.50']];
export const PLAN101_REVISION = '1';
export const PLAN101_RECORDS = Object.freeze(pairs.flatMap(([n,d,decimal],i) => [
  Object.freeze({ itemId:`p101-${i+1}-fd`, revision: PLAN101_REVISION, direction:'fraction-to-decimal', source:Object.freeze({numerator:n,denominator:d}), response:'decimal-value' }),
  Object.freeze({ itemId:`p101-${i+1}-df`, revision: PLAN101_REVISION, direction:'decimal-to-fraction', source:Object.freeze({decimal}), response:'fraction-value' }),
]));
export function resolvePlan101(identity) {
  if (!identity || Object.keys(identity).sort().join(',') !== 'itemId,revision' || !['1','2'].includes(identity.revision)) throw new TypeError('Unknown Plan 101 identity');
  const record = (identity.revision==='1' ? PLAN101_RECORDS : PLAN104_DECIMALS).find(r => r.itemId === identity.itemId);
  if (!record) throw new TypeError('Unknown Plan 101 item');
  return record;
}
export function plan101CapacityKeys() {
  return Array.from({length:99}, (_,i) => { const f = simplifyFraction(createFraction(BigInt(i+1),100n)); return `${f.numerator}/${f.denominator}`; });
}
