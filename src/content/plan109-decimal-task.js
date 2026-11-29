import { PLAN104_DECIMALS } from './plan104-banks.js';
const order=['O1','O10','O11','O2','R1','O12','O13','O4','O3','O14','O15','O6','R2','O16','O17','O8','O5','O18','O19','R3','O20','O21','O7','O22','O23','R4','O24','O25','O9','O26','O27','R5','O28','O29','R6','O30'];
const additions={R1:[2,5,'0.4'],R2:[3,4,'0.75'],R3:[7,20,'0.35'],R4:[9,25,'0.36'],R5:[1,20,'0.05'],R6:[1,4,'0.25']};
function make(direction) {
 const codes=direction==='fraction-to-decimal'?order:order.filter(code=>code!=='R5');
 return codes.map((code,i)=>{
  const old=code[0]==='O' && PLAN104_DECIMALS.find(r=>r.itemId===`p104-decimal-${code.slice(1)}-${direction==='fraction-to-decimal'?'fd':'df'}`);
  const add=additions[code];
  const source=old ? {...old.source} : direction==='fraction-to-decimal'?{numerator:add[0],denominator:add[1]}:{decimal:add[2]};
  return Object.freeze({itemId:`p109-${direction==='fraction-to-decimal'?'fd':'df'}-${String(i+1).padStart(2,'0')}`,revision:'1',direction,source:Object.freeze(source),response:direction==='fraction-to-decimal'?'decimal-value':'fraction-value',code});
 });
}
export const PLAN109_RECORDS=Object.freeze([...make('fraction-to-decimal'),...make('decimal-to-fraction')]);
export function resolvePlan109(identity){if(!identity||Object.keys(identity).sort().join(',')!=='itemId,revision'||identity.revision!=='1')throw new TypeError('Invalid Plan 109 identity');const task=PLAN109_RECORDS.find(r=>r.itemId===identity.itemId);if(!task)throw new TypeError('Unknown Plan 109 item');return task;}
