import { createFraction } from '../math/fraction.js';
import { plan100Equivalent } from '../math/plan100-products.js';
import { validatePlan100Record, resolvePlan100 } from '../content/plan100-products.js';
export { plan100Explanation } from '../math/plan100-products.js';
const digits = s => /^\d+$/.test(s);
function parseInteger(s) { if(!digits(s)) return {error:'invalid'}; const n=BigInt(s); return n>9999n ? {error:'bound'} : {value:n}; }
export function parsePlan100Response(kind,form,fields) {
 if(kind==='product' && form==='structured') {
   const {whole,numerator,denominator}=fields;
   if([whole,numerator,denominator].some(v=>typeof v!=='string')) return {error:'invalid'};
   if(whole==='') return {error:'empty'};
   if((numerator==='') !== (denominator==='')) return {error:'empty'};
   const w=parseInteger(whole); if(w.error) return w;
   if(numerator==='' && denominator==='') return {value:createFraction(w.value,1n)};
   const n=parseInteger(numerator), d=parseInteger(denominator);
   if(n.error || d.error) return {error:n.error || d.error};
   if(d.value===0n) return {error:'invalid'};
   return {value:createFraction(w.value*d.value+n.value,d.value)};
 }
 const raw=kind==='set' ? [fields.count] : form==='whole' ? [fields.whole] : form==='fraction' ? [fields.numerator,fields.denominator] : form==='mixed' ? [fields.whole,fields.numerator,fields.denominator] : form==='text' ? [fields.text] : [];
 if(!raw.length || raw.some(x=>typeof x!=='string')) return {error:'invalid'};
 if(raw.some(x=>x.trim()==='')) return {error:'empty'};
 if(form==='text' && kind==='product') {
   const m=raw[0].trim().match(/^(?:(\d+)\s+)?(\d+)(?:\/(\d+))?$/); if(!m || (m[1] && !m[3])) return {error:'invalid'};
   if(m[1]) return parsePlan100Response(kind,'mixed',{whole:m[1],numerator:m[2],denominator:m[3]});
   if(m[3]) return parsePlan100Response(kind,'fraction',{numerator:m[2],denominator:m[3]});
   return parsePlan100Response(kind,'whole',{whole:m[2]});
 }
 const parts=raw.map(parseInteger); if(parts.some(p=>p.error)) return {error:parts.find(p=>p.error).error};
 const v=parts.map(p=>p.value); if(kind==='set') return {count:v[0]};
 if(form==='whole') return {value:createFraction(v[0],1n)};
 if(form==='fraction') return v[1]===0n ? {error:'invalid'} : {value:createFraction(v[0],v[1])};
 if(v[0]===0n || v[2]===0n || v[1]===0n || v[1]>=v[2]) return {error:'mixed'};
 return {value:createFraction(v[0]*v[2]+v[1],v[2])};
}
export function checkPlan100(kind,record,form,fields) {
 const target=validatePlan100Record(kind,record), parsed=parsePlan100Response(kind,form,fields);
 if(parsed.error) return {status:parsed.error};
 return {status:(kind==='set' ? parsed.count===target : plan100Equivalent(parsed.value.numerator,parsed.value.denominator,target))?'accepted':'incorrect'};
}
export function createPlan100Episode(kind,record,mode='legacy') { validatePlan100Record(kind,record); if(!['legacy','structured','grouping'].includes(mode) || (mode==='structured' && kind!=='product') || (mode==='grouping' && kind!=='set')) throw new TypeError('Unknown Plan 100 mode'); const pinned=resolvePlan100(kind,record.itemId); for(const key of ['itemRevision','a','b','quantity','context']) if(pinned[key]!==record[key]) throw new TypeError('Unknown Plan 100 revision'); const state={kind,record:pinned,status:'active',feedback:'',help:false,view:'visual',form:kind==='set'?'count':mode==='structured'?'structured':'',fields:{count:'',whole:mode==='structured'?'0':'',numerator:'',denominator:'',text:''},intents:[]}; if(mode!=='legacy') state.mode=mode; if(mode==='grouping') state.grouped=false; return state; }
export function plan100GroupingProjection(state) {
 if(state.mode!=='grouping' || state.kind!=='set') throw new TypeError('Grouping unavailable');
 const {b,quantity}=state.record; const perGroup=quantity/b;
 return {grouped:state.grouped, groups:Array.from({length:b},(_,group)=>Array.from({length:perGroup},(_,index)=>group*perGroup+index)), summary:`${b} equal groups, ${perGroup} ${perGroup===1?'counter':'counters'} in each group.`};
}
export function updatePlan100Episode(state,action) {
 if(!action || typeof action!=='object') throw new TypeError('Invalid action');
 const keys=Object.keys(action).sort().join(',');
 if(state.status==='accepted' && action.type!=='view') throw new TypeError('Episode already accepted');
 const withIntent = next => ({...next,intents:[...state.intents,{...action}]});
 if(action.type==='group' && keys==='type' && state.mode==='grouping') return withIntent({...state,grouped:!state.grouped});
 if(action.type==='edit' && keys==='name,type,value' && (state.mode==='structured'?['whole','numerator','denominator']:['count','whole','numerator','denominator','text']).includes(action.name) && typeof action.value==='string' && action.value.length<=128) return withIntent({...state,fields:{...state.fields,[action.name]:action.value},feedback:''});
 if(action.type==='form' && keys==='form,type' && state.kind==='product' && state.mode!=='structured' && ['whole','fraction','mixed','text'].includes(action.form)) return withIntent({...state,form:action.form,feedback:''});
 if(action.type==='view' && keys==='type,view' && ['visual','linear'].includes(action.view)) return withIntent({...state,view:action.view});
 if(action.type==='help' && keys==='type') return withIntent({...state,help:!state.help});
 if(action.type==='check' && keys==='type') { const result=state.form ? checkPlan100(state.kind,state.record,state.form,state.fields) : {status:'choose-form'}; return withIntent({...state,status:result.status==='accepted'?'accepted':'active',feedback:result.status}); }
 throw new TypeError('unknown action');
}
