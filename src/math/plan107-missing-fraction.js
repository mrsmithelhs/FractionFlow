export function gradePlan107(task,draft){
 const n=draft.numerator.trim(),d=draft.denominator.trim();
 if((n&&!/^\d+$/.test(n))||(d&&!/^\d+$/.test(d)))return {status:'malformed'};
 if(n.length>6||d.length>6)return {status:'range'};
 if(d&&BigInt(d)===0n)return {status:'zero-denominator'};
 if(!n||(!d&&BigInt(n)!==0n))return {status:'incomplete'};
 const value=[BigInt(n),d?BigInt(d):1n],a=[BigInt(task.first.numerator),BigInt(task.first.denominator)],b=[BigInt(task.second.numerator),BigInt(task.second.denominator)];
 const left=task.unknown==='left'?value:a,right=task.unknown==='left'?a:value;
 const sum=left[0]*right[1]+(task.relation==='add'?1n:-1n)*right[0]*left[1];
 const correct=sum*b[1]===b[0]*left[1]*right[1];
 return {status:correct?'correct':'unequal',submitted:correct?{numerator:n,denominator:d||null}:null};
}

// The chosen denominator has already passed common-denominator validation.
// Keep scale and equivalence arithmetic in the math layer.
export function plan107RenameFactors(task, chosen) {
  const denominator = BigInt(chosen);
  return Object.fromEntries(['first', 'second'].map((key) => {
    const original = BigInt(task[key].denominator);
    if (denominator <= 0n || denominator % original !== 0n) {
      throw new TypeError('Invalid common denominator for rename');
    }
    return [key, Number(denominator / original)];
  }));
}

export function plan107RenameMatches(task, chosen, key, numerator) {
  const factors = plan107RenameFactors(task, chosen);
  if (!Object.hasOwn(factors, key)) throw new TypeError('Invalid rename field');
  return numerator === BigInt(task[key].numerator) * BigInt(factors[key]);
}
