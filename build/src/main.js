/* TAALIM — نقطة الدخول */

import { mount, actions } from './app.js';
import { studentActions } from './student.js';
import { reportActions } from './report.js';
import { AI_SERVER } from './ai.js';
import { apiMe, getToken, setToken } from './server.js';
import { hydrateParent, hydrateStudent } from './store.js';

Object.assign(actions, studentActions, reportActions);

/* فحص المسار الذكي: لو فيه سيرفر /api/ai بمفتاح متسجل، التطبيق بيشتغل عليه فوراً */
async function probeAi() {
  window.TAALIM_ENV = window.TAALIM_ENV || { hasServerKey: false };
  try {
    const res = await fetch(AI_SERVER + '/api/ai?ping=1', { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.configured) window.TAALIM_ENV.hasServerKey = true;
    }
  } catch (e) {
    /* مفيش سيرفر — الوضع التجريبي */
  }
}

/* استرجاع الجلسة من السيرفر لو فيه توكن محفوظ */
async function restoreSession() {
  if (!getToken()) return;
  try {
    const d = await apiMe();
    if (d.parent) hydrateParent(d.parent, d.children || []);
    else if (d.child) hydrateStudent(d.child);
  } catch (e) {
    if (e.status === 401) setToken('');
  }
}

Promise.all([probeAi(), restoreSession()]).then(() => mount());
