/* TAALIM — طبقة الاتصال بالسيرفر: حسابات، أبناء، مزامنة */

import { AI_SERVER } from './ai.js';

const TOKEN_KEY = 'taalim.v0.token';

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch (e) {
    return '';
  }
}
export function setToken(t) {
  try {
    if (t) localStorage.setItem(TOKEN_KEY, t);
    else localStorage.removeItem(TOKEN_KEY);
  } catch (e) {}
}

async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'content-type': 'application/json' };
  const t = getToken();
  if (auth && t) headers.authorization = 'Bearer ' + t;
  let res;
  try {
    res = await fetch(AI_SERVER + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    const err = new Error('NETWORK');
    err.code = 'NETWORK';
    throw err;
  }
  let data = null;
  try {
    data = await res.json();
  } catch (e) {}
  if (!res.ok) {
    const err = new Error((data && data.error) || 'HTTP_' + res.status);
    err.status = res.status;
    err.code = (data && data.error) || '';
    throw err;
  }
  return data;
}

export const apiSignup = (b) => api('/api/auth/signup', { method: 'POST', body: b, auth: false });
export const apiLogin = (b) => api('/api/auth/login', { method: 'POST', body: b, auth: false });
export const apiChildLogin = (b) => api('/api/auth/child-login', { method: 'POST', body: b, auth: false });
export const apiMe = () => api('/api/me');
export const apiAddChild = (b) => api('/api/children', { method: 'POST', body: b });
export const apiLogout = () => api('/api/auth/logout', { method: 'POST', body: {} }).catch(() => null);

export function apiSaveChild(child) {
  const body = {
    name: child.name,
    gradeId: child.gradeId,
    curriculum: child.curriculum,
    subjectId: child.subjectId,
    color: child.color,
    progress: child.progress,
    exams: child.exams,
    homeworks: child.homeworks,
    xp: child.xp,
    streak: child.streak,
    badges: child.badges,
    dailyDone: child.dailyDone,
    sessions: child.sessions,
    chat: child.chat,
  };
  return api('/api/child/' + encodeURIComponent(child.id), { method: 'PUT', body }).catch(() => null);
}
