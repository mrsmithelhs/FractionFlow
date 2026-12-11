/**
 * Minimal Headless DOM Implementation for Zero-Dependency Testing
 *
 * Provides a standards-compliant subset of the DOM for testing renderers headlessly
 * without adding heavy external dependencies (such as jsdom).
 */

class MockClassList {
  constructor(element) {
    this._element = element;
    this._classes = new Set();
  }

  add(...classNames) {
    for (const name of classNames) {
      if (name) this._classes.add(name);
    }
    this._sync();
  }

  remove(...classNames) {
    for (const name of classNames) {
      this._classes.delete(name);
    }
    this._sync();
  }

  contains(className) {
    return this._classes.has(className);
  }

  toggle(className, force) {
    if (force !== undefined) {
      if (force) this.add(className);
      else this.remove(className);
      return force;
    }
    if (this.contains(className)) {
      this.remove(className);
      return false;
    }
    this.add(className);
    return true;
  }

  [Symbol.iterator]() {
    return this._classes[Symbol.iterator]();
  }

  _sync() {
    this._element._attributes.set('class', Array.from(this._classes).join(' '));
  }

  _updateFromAttribute(value) {
    this._classes.clear();
    if (value) {
      for (const name of value.split(/\s+/)) {
        if (name) this._classes.add(name);
      }
    }
  }
}

export class MockElement {
  constructor(tagName, namespaceURI = 'http://www.w3.org/1999/xhtml') {
    this.tagName = tagName.toUpperCase();
    this.namespaceURI = namespaceURI;
    this._attributes = new Map();
    this.children = [];
    this.parentNode = null;
    this._eventListeners = new Map();
    this.classList = new MockClassList(this);
    this.style = {
      _props: new Map(),
      setProperty(name, val) { this._props.set(name, String(val)); },
      getPropertyValue(name) { return this._props.get(name) || ''; },
    };
    this._textContent = '';
    this.disabled = false;
    this.value = '';
    const naturallyFocusable = ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'A'];
    this.tabIndex = naturallyFocusable.includes(this.tagName) ? 0 : -1;
    this.open = false;
  }

  get id() {
    return this.getAttribute('id') || '';
  }

  set id(value) {
    this.setAttribute('id', String(value));
  }

  get className() {
    return this.getAttribute('class') || '';
  }

  set className(value) {
    this.setAttribute('class', String(value));
  }

  get isConnected() {
    let curr = this;
    while (curr) {
      if (globalThis.document && curr === globalThis.document.body) return true;
      if (!curr.parentNode) return false;
      curr = curr.parentNode;
    }
    return false;
  }

  get textContent() {
    if (this.children.length === 0) return this._textContent;
    return this.children.map((c) => c.textContent).join('');
  }

  set textContent(text) {
    this.children = [];
    this._textContent = String(text ?? '');
  }

  get innerHTML() {
    if (this.children.length === 0) return this._textContent;
    return this.children.map((c) => c.outerHTML).join('');
  }

  get outerHTML() {
    const tag = this.tagName.toLowerCase();
    const attrs = [];
    for (const [name, val] of this._attributes) {
      attrs.push(`${name}="${val}"`);
    }
    const attrStr = attrs.length > 0 ? ` ${attrs.join(' ')}` : '';
    return `<${tag}${attrStr}>${this.innerHTML}</${tag}>`;
  }

  setAttribute(name, value) {
    const valStr = String(value);
    this._attributes.set(name, valStr);
    if (name === 'class') {
      this.classList._updateFromAttribute(valStr);
    }
    if (name === 'disabled') {
      this.disabled = true;
    }
    if (name === 'open') {
      this.open = true;
    }
    if (name === 'value') {
      this.value = valStr;
    }
    if (name === 'tabindex') {
      this.tabIndex = Number(valStr);
    }
  }

  getAttributeNames() {
    return Array.from(this._attributes.keys());
  }

  getAttribute(name) {
    return this._attributes.get(name) ?? null;
  }

  hasAttribute(name) {
    return this._attributes.has(name);
  }

  removeAttribute(name) {
    this._attributes.delete(name);
    if (name === 'class') {
      this.classList._updateFromAttribute('');
    }
    if (name === 'disabled') {
      this.disabled = false;
    }
    if (name === 'open') {
      this.open = false;
    }
    if (name === 'tabindex') {
      const naturallyFocusable = ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'A'];
      this.tabIndex = naturallyFocusable.includes(this.tagName) ? 0 : -1;
    }
  }

  contains(node) {
    if (!node) return false;
    let curr = node;
    while (curr) {
      if (curr === this) return true;
      curr = curr.parentNode;
    }
    return false;
  }

  get nextSibling() {
    if (!this.parentNode) return null;
    const index = this.parentNode.children.indexOf(this);
    return index >= 0 && index + 1 < this.parentNode.children.length
      ? this.parentNode.children[index + 1]
      : null;
  }

  appendChild(child) {
    if (!child) return child;
    if (child.parentNode && child.parentNode !== this) {
      const idx = child.parentNode.children.indexOf(child);
      if (idx >= 0) child.parentNode.children.splice(idx, 1);
    } else if (child.parentNode === this) {
      const idx = this.children.indexOf(child);
      if (idx >= 0) this.children.splice(idx, 1);
    }
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  insertBefore(child, referenceNode) {
    if (!child) return child;
    if (child === referenceNode) return child;
    if (child.parentNode) {
      const prevIdx = child.parentNode.children.indexOf(child);
      if (prevIdx >= 0) child.parentNode.children.splice(prevIdx, 1);
    }
    child.parentNode = this;
    if (!referenceNode) {
      this.children.push(child);
      return child;
    }
    const refIdx = this.children.indexOf(referenceNode);
    if (refIdx < 0) {
      this.children.push(child);
    } else {
      this.children.splice(refIdx, 0, child);
    }
    return child;
  }

  contains(target) {
    if (!target) return false;
    let curr = target;
    while (curr) {
      if (curr === this) return true;
      curr = curr.parentNode;
    }
    return false;
  }

  removeChild(child) {
    const index = this.children.indexOf(child);
    if (index >= 0) {
      this.children.splice(index, 1);
      child.parentNode = null;
      if (globalThis.document && child.contains(globalThis.document.activeElement)) {
        globalThis.document.activeElement = globalThis.document.body;
      }
    }
    return child;
  }

  replaceChildren(...newChildren) {
    for (const child of this.children) {
      if (globalThis.document && child.contains(globalThis.document.activeElement)) {
        globalThis.document.activeElement = globalThis.document.body;
      }
      child.parentNode = null;
    }
    this.children = [];
    this._textContent = '';
    for (const child of newChildren) {
      if (child) this.appendChild(child);
    }
  }

  addEventListener(type, listener) {
    if (!this._eventListeners.has(type)) {
      this._eventListeners.set(type, new Set());
    }
    this._eventListeners.get(type).add(listener);
  }

  removeEventListener(type, listener) {
    const set = this._eventListeners.get(type);
    if (set) set.delete(listener);
  }

  dispatchEvent(event) {
    event.target = this;
    const listeners = this._eventListeners.get(event.type);
    if (listeners) {
      for (const listener of Array.from(listeners)) {
        listener.call(this, event);
      }
    }
    return true;
  }

  click() {
    this.dispatchEvent({
      type: 'click',
      target: this,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; },
    });
  }

  focus() {
    this._isFocused = true;
    if (globalThis.document) {
      globalThis.document.activeElement = this;
    }
    this.dispatchEvent({ type: 'focus', target: this });
  }

  blur() {
    this._isFocused = false;
    if (globalThis.document && globalThis.document.activeElement === this) {
      globalThis.document.activeElement = globalThis.document.body;
    }
    this.dispatchEvent({ type: 'blur', target: this });
  }

  querySelector(selector) {
    if (selector.includes(',')) {
      for (const part of selector.split(',')) {
        const found = this.querySelector(part.trim());
        if (found) return found;
      }
      return null;
    }
    const parts = selector.trim().split(/\s+/);
    if (parts.length === 1) {
      return this._find((el) => matchesSelector(el, selector));
    }
    let current = [this];
    for (const part of parts) {
      const next = [];
      for (const el of current) {
        el._findAll((candidate) => matchesSelector(candidate, part), next);
      }
      current = next;
    }
    return current[0] || null;
  }

  querySelectorAll(selector) {
    if (selector.includes(',')) {
      const results = [];
      for (const part of selector.split(',')) {
        results.push(...this.querySelectorAll(part.trim()));
      }
      return Array.from(new Set(results));
    }
    const parts = selector.trim().split(/\s+/);
    if (parts.length === 1) {
      const results = [];
      this._findAll((el) => matchesSelector(el, selector), results);
      return results;
    }
    let current = [this];
    for (const part of parts) {
      const next = [];
      for (const el of current) {
        el._findAll((candidate) => matchesSelector(candidate, part), next);
      }
      current = next;
    }
    return Array.from(new Set(current));
  }

  _find(predicate) {
    for (const child of this.children) {
      if (predicate(child)) return child;
      const found = child._find(predicate);
      if (found) return found;
    }
    return null;
  }

  _findAll(predicate, results) {
    for (const child of this.children) {
      if (predicate(child)) results.push(child);
      child._findAll(predicate, results);
    }
  }
}

function matchesSelector(element, selector) {
  selector = selector.trim();
  if (selector.startsWith('.')) {
    // Support compound classes like .fraction-bar-segment.shaded
    const classNames = selector.split('.').filter(Boolean);
    return classNames.every((cls) => element.classList.contains(cls));
  }
  if (selector.startsWith('#')) {
    return element.getAttribute('id') === selector.slice(1);
  }
  if (selector.startsWith('[') && selector.endsWith(']')) {
    const attrExpr = selector.slice(1, -1);
    if (attrExpr.includes('=')) {
      const [key, rawVal] = attrExpr.split('=');
      const val = rawVal.replace(/^['"]|['"]$/g, '');
      return element.getAttribute(key.trim()) === val;
    }
    return element.hasAttribute(attrExpr.trim());
  }
  if (selector.includes('.')) {
    const parts = selector.split('.');
    const tag = parts[0];
    const classNames = parts.slice(1).filter(Boolean);
    if (tag && element.tagName.toLowerCase() !== tag.toLowerCase()) {
      return false;
    }
    return classNames.every((cls) => element.classList.contains(cls));
  }
  return element.tagName.toLowerCase() === selector.toLowerCase();
}

export class MockDocument {
  constructor() {
    this.body = new MockElement('body');
    this._eventListeners = new Map();
    this.activeElement = this.body;
  }

  addEventListener(type, listener) {
    if (!this._eventListeners.has(type)) {
      this._eventListeners.set(type, new Set());
    }
    this._eventListeners.get(type).add(listener);
  }

  removeEventListener(type, listener) {
    const set = this._eventListeners.get(type);
    if (set) {
      set.delete(listener);
    }
  }

  dispatchEvent(event) {
    const set = this._eventListeners.get(event.type);
    if (set) {
      for (const listener of set) {
        listener(event);
      }
    }
    return true;
  }

  createElement(tagName) {
    return new MockElement(tagName, 'http://www.w3.org/1999/xhtml');
  }

  createElementNS(ns, tagName) {
    return new MockElement(tagName, ns);
  }

  querySelector(selector) {
    return this.body.querySelector(selector);
  }

  querySelectorAll(selector) {
    return this.body.querySelectorAll(selector);
  }
}

export function setupMockDOM() {
  const doc = new MockDocument();
  globalThis.document = doc;
  return doc;
}

export function teardownMockDOM() {
  delete globalThis.document;
}
