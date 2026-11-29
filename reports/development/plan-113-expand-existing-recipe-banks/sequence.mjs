import fs from 'node:fs/promises';
let inv=JSON.parse(await fs.readFile(new URL('candidate-inventory.json',import.meta.url),'utf8')), curated=JSON.parse(await fs.readFile(new URL('provisional-curation.json',import.meta.url),'utf8')),missing=JSON.parse(await fs.readFile(new URL('plan107-isolated-evidence.json',import.meta.url),'utf8'));
function balanced(rows,category){const groups=new Map();for(const r of rows){const k=String(category(r));if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}const out=[];while([...groups.values()].some(x=>x.length))for(const [k,q] of groups)if(q.length)out.push({...q.shift(),bucket:k});return out;}
const policies={p35:r=>r.detail.pattern??'historical',p36:r=>`${r.detail.zero?'zero':'positive'}-${r.detail.denominator}`,p45:r=>`${r.detail.cue}-${r.detail.relation}`,p50:r=>`${r.detail.purpose}-${r.detail.lattice}`,p51:r=>`${r.detail.first.denominator}-${Math.sign(+r.detail.first.numerator- +r.detail.second.numerator)}`,p59:r=>`${r.detail.operation}-${r.detail.start.denominator}`};
const seq={};for(const [k,fn] of Object.entries(policies))seq[k]=balanced(inv.banks[k],fn);
const listed=new Set([2,3,4,5,6,7,8,10,12]);
seq.p20=balanced(curated.p20.proposal.filter(r=>listed.has(r.detail.d)),r=>r.detail.d).slice(0,30);
const all72=inv.banks.p72, historical72=all72.filter(r=>r.origin==='live');
const other72=all72.filter(r=>r.origin!=='live'&&r.detail.operands[0].denominator!=='8');
const eighthPool=balanced(all72.filter(r=>r.origin!=='live'&&r.detail.operands[0].denominator==='8'),r=>r.detail.operands.map(x=>x.whole).sort().join('+'));
const selected72=[...historical72,...other72,...eighthPool.slice(0,30-historical72.length-other72.length)];
let e=selected72.filter(r=>r.detail.operands[0].denominator==='8'), o=selected72.filter(r=>r.detail.operands[0].denominator!=='8');
seq.p72=[];while(e.length||o.length){if(o.length)seq.p72.push(o.shift());for(let i=0;i<2&&e.length;i++)seq.p72.push(e.shift());}

const subset=[...inv.banks.p107.filter(x=>x.origin==='live'),...missing.rows];seq.p107=balanced(subset,r=>{let t=r.detail;return `${t.relation}-${t.unknown}-${t.first.denominator===t.second.denominator?'same':'unlike'}`});
const summary={};for(const [k,rows] of Object.entries(seq)){let counts={};for(const r of rows){let category=r.bucket??(k==='p20'?String(r.detail.d):'unspecified');counts[category]=(counts[category]??0)+1;}summary[k]={rows:rows.length,keys:new Set(rows.map(r=>r.key)).size,buckets:counts};}
await fs.writeFile(new URL('proposed-sequences.json',import.meta.url),JSON.stringify({notice:'Exploratory balancing proposal. Review actual written forms, adjacency, supported representation, fit and reach before publication; no prefix or session length decision is implied.',summary,sequences:seq},null,2)+'\n');console.log(JSON.stringify(summary,null,2));
