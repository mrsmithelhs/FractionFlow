import { plan100Product, plan100SetCount } from '../math/plan100-products.js';
import { PLAN104_PRODUCTS, PLAN104_SETS } from './plan104-banks.js';
const product = [[1,4,3],[3,8,2],[1,2,2],[3,5,8],[3,5,15],[2,5,7]];
const sets = [[3,5,15],[1,4,12],[2,3,18],[3,4,8],[2,5,20],[4,7,21],[5,6,12],[5,8,24],[3,5,5],[1,2,10]];
export const PLAN100_IDENTITIES = Object.freeze({product:Object.freeze({definitionId:'fraction-product-length',definitionRevision:'1',recipeVersion:'1',setId:'fraction-product-length-initial',setRevision:'1'}),set:Object.freeze({definitionId:'fraction-of-set',definitionRevision:'1',recipeVersion:'1',setId:'fraction-of-set-initial',setRevision:'1'})});
export const PLAN100_RECORDS = Object.freeze(Object.fromEntries(Object.entries({product,set:sets}).map(([kind,rows])=>[kind,Object.freeze(rows.map(([a,b,quantity],i)=>Object.freeze({itemId:`${kind}-${String(i+1).padStart(2,'0')}`,itemRevision:'1',a,b,quantity,context:kind==='product'?'length':'counters'})))])));
export function validatePlan100Record(kind,r) {
 if(!['product','set'].includes(kind) || !r || !Number.isInteger(r.a) || !Number.isInteger(r.b) || !Number.isInteger(r.quantity) || r.b<2 || r.b>8 || r.a<1 || r.a>=r.b || r.quantity<1 || (kind==='product' ? r.quantity>15 || r.context!=='length' : r.quantity>30 || r.quantity%r.b!==0 || r.context!=='counters')) throw new TypeError('invalid plan100 record');
 return kind==='product' ? plan100Product(r.a,r.b,r.quantity) : plan100SetCount(r.a,r.b,r.quantity);
}
export function resolvePlan100(kind,id) { const historical=PLAN100_RECORDS[kind]?.find(x=>x.itemId===id); const r=historical ?? (kind==='product'?PLAN104_PRODUCTS:kind==='set'?PLAN104_SETS:[])?.find(x=>x.itemId===id); if(!r) throw new RangeError('unknown plan100 item'); validatePlan100Record(kind,r); const identity=historical?PLAN100_IDENTITIES[kind]:{...PLAN100_IDENTITIES[kind],definitionRevision:'2',recipeVersion:'2',setId:`${PLAN100_IDENTITIES[kind].setId}-plan104`,setRevision:'2'}; return Object.freeze({...identity,...r}); }
