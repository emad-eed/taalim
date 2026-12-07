/* TAALIM — أدوات الواجهة والراوتر */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function nav(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

export function toast(msg, ms = 2200) {
  const old = $('.toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

export function initials(name) {
  return (name || '؟').trim().charAt(0);
}

export const ui = {
  route: { name: 'login', id: null },
  busy: false,
  chatTyping: false,
  exam: null,
  hw: null,
  addChild: { name: '', gradeId: null, curriculum: 'national', step: 1 },
  editChild: null,
  login: { mode: 'login', error: '' },
  sheet: null,
  lastMsg: '',
};

export function parseHash() {
  const h = (location.hash || '#/login').replace(/^#\/?/, '');
  const [name, id] = h.split('/');
  return { name: name || 'login', id: id || null };
}

let renderFn = null;
export function setRenderer(fn) {
  renderFn = fn;
}
export function render() {
  if (renderFn) renderFn();
}

export function showSheet(html) {
  ui.sheet = html;
  render();
}
export function closeSheet() {
  ui.sheet = null;
  render();
}

/* حدث واحد لكل النقرات */
export function bindActions(map) {
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    const fn = map[act];
    if (!fn) return;
    ev.preventDefault();
    fn(el, ev);
  });
}
