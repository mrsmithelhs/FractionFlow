// Present written fractions visually while exposing one spoken label.
export function stackFractions(root) {
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) if(/\b\d+\/\d+\b/.test(walker.currentNode.data)) nodes.push(walker.currentNode);
  for(const node of nodes) {
    const fragment=document.createDocumentFragment(); let start=0;
    for(const match of node.data.matchAll(/\b(\d+)\/(\d+)\b/g)) {
      fragment.append(node.data.slice(start,match.index));
      const fraction=document.createElement('span'); fraction.className='symbolic-fraction symbolic-fraction-compact'; fraction.setAttribute('aria-label',`${match[1]} over ${match[2]}`);
      const numerator=document.createElement('span'); numerator.className='symbolic-numerator'; numerator.textContent=match[1]; numerator.setAttribute('aria-hidden','true');
      const bar=document.createElement('span'); bar.className='symbolic-bar'; bar.setAttribute('aria-hidden','true');
      const denominator=document.createElement('span'); denominator.className='symbolic-denominator'; denominator.textContent=match[2]; denominator.setAttribute('aria-hidden','true');
      fraction.append(numerator,bar,denominator); fragment.append(fraction); start=match.index+match[0].length;
    }
    fragment.append(node.data.slice(start)); node.replaceWith(fragment);
  }
  root.querySelectorAll('button:not(.app-secondary-button):not(.control-btn)').forEach(button=>button.classList.add('control-btn'));
}
