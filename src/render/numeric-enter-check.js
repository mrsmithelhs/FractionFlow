// Bind one answer field to its own existing Check button. A temporary capture
// guard prevents a held key from activating a replacement button after Check.
export function bindNumericEnterCheck(input, check, { valid, composing = () => false } = {}) {
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.repeat || event.isComposing || event.keyCode === 229
      || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || composing()
      || input.disabled || input.readOnly || check.disabled || !valid(input) || !valid(check)) return;
    for (let node = input; node; node = node.parentElement) if (node.hidden) return;
    for (let node = check; node; node = node.parentElement) if (node.hidden) return;
    const doc = input.ownerDocument;
    const win = doc.defaultView;
    const scope = input.closest('.app-episode') || input.closest('main') || input.closest('section') || check.parentElement;
    if (!scope) return;
    event.preventDefault();
    const cleanup = () => { scope.removeEventListener('keydown', guard, true); win?.removeEventListener('keyup', release, true); win?.removeEventListener('blur', cleanup); };
    const guard = e => { if (e.key === 'Enter' && e.repeat) { e.preventDefault(); e.stopImmediatePropagation(); } };
    const release = e => { if (e.key === 'Enter') cleanup(); };
    scope.addEventListener('keydown', guard, true);
    win?.addEventListener('keyup', release, true);
    win?.addEventListener('blur', cleanup);
    check.click();
  });
}
