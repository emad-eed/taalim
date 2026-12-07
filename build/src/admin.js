/* TAALIM — لوحة الإدارة (super admin): كل الحسابات والأطفال وأرقام الدخول */

import { esc, nav, toast, render } from './ui.js';
import {
  getAdminToken,
  setAdminToken,
  apiAdminLogin,
  apiAdminOverview,
  apiAdminNewCode,
  apiAdminLogout,
} from './server.js';
import { gradeById, subjectById } from './data.js';

export const adminState = { loading: false, error: '', data: null, q: '' };

/* بحث فوري من غير ما نعيد رسم الشاشة (عشان المؤشر ما يطيرش) */
document.addEventListener('input', (ev) => {
  const el = ev.target.closest && ev.target.closest('#adm-q');
  if (!el) return;
  const q = el.value.trim().toLowerCase();
  document.querySelectorAll('[data-kid]').forEach((row) => {
    const hay = row.getAttribute('data-hay') || '';
    row.style.display = !q || hay.indexOf(q) >= 0 ? '' : 'none';
  });
});

function fmtDay(ts) {
  if (!ts) return '—';
  try {
    return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
  } catch (e) {
    return '—';
  }
}
function gradeShort(id) {
  try {
    return gradeById(id).short;
  } catch (e) {
    return id || '—';
  }
}
function subjectName(gradeId, subjectId) {
  try {
    return subjectById(gradeId, subjectId).name;
  } catch (e) {
    return subjectId || '—';
  }
}

/* ---------------- شاشة الدخول ---------------- */
function loginView() {
  const busy = adminState.loading;
  return `<div class="admin">
    <div class="adm-login">
      <div class="brand" style="justify-content:center;padding-top:0">
        <picture>
          <source srcset="./logo-blue.webp" type="image/webp">
          <img class="brand-logo sm" src="./logo-blue.png" alt="TAALIM" width="1400" height="320">
        </picture>
      </div>
      <h1 class="adm-h1">لوحة الإدارة</h1>
      <p class="adm-p">دخول المسؤول الأعلى: كل الحسابات، الأطفال، وأرقام الدخول في مكان واحد.</p>
      ${adminState.error ? `<div class="auth-error">${esc(adminState.error)}</div>` : ''}
      <div class="field"><label>كلمة سر الإدارة</label>
        <input id="f-admin-pass" type="password" placeholder="••••••••" autocomplete="current-password">
      </div>
      <button class="btn btn-primary" data-act="admin-login" ${busy ? 'disabled style="opacity:.6"' : ''}>${busy ? 'بندخلك…' : 'دخول'}</button>
      <div class="adm-back"><a href="#/login">رجوع لشاشة الدخول العادية</a></div>
    </div>
  </div>`;
}

/* ---------------- التحميل ---------------- */
function loadingView() {
  return `<div class="admin"><div class="adm-load">بنجيب بيانات المنصة…</div></div>`;
}

async function loadAdmin() {
  if (adminState.loading) return;
  adminState.loading = true;
  adminState.error = '';
  render();
  try {
    adminState.data = await apiAdminOverview();
  } catch (e) {
    if (e && e.status === 401) {
      setAdminToken('');
      adminState.data = null;
      adminState.error = '';
    } else {
      adminState.error = 'مش قادرين نجيب البيانات دلوقتي. جرّب تحديث.';
    }
  } finally {
    adminState.loading = false;
    render();
  }
}

/* ---------------- اللوحة ---------------- */
function dashView() {
  const d = adminState.data || {};
  const st = d.stats || {};
  const kids = d.children || [];
  const parents = d.parents || [];

  const kpi = (v, l) => `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`;
  const chips = (arr, label) =>
    arr && arr.length
      ? `<div class="adm-chips">${arr
          .map((x) => `<span class="adm-chip">${esc(label(x.key))} <b>${x.count}</b></span>`)
          .join('')}</div>`
      : `<div class="adm-empty">مفيش بيانات لسه</div>`;

  const kidRows = kids.length
    ? kids
        .map((c) => {
          const hay = [c.name, c.parentEmail, c.code, c.gradeId, c.subjectId].join(' ').toLowerCase();
          return `<div class="list-row" data-kid="1" data-hay="${esc(hay)}">
            <div class="grow">
              <div class="adm-name">${esc(c.name)} <span class="adm-code">${esc(c.code)}</span></div>
              <div class="dt">${esc(gradeShort(c.gradeId))} · ${esc(subjectName(c.gradeId, c.subjectId))} · ${esc(c.parentEmail)}</div>
              <div class="dt">XP <b>${c.xp}</b> · سلسلة ${c.streak} · امتحانات ${c.exams} · واجبات ${c.homeworks} · آخر نشاط ${fmtDay(c.updatedAt)}</div>
            </div>
            <button class="btn btn-sm btn-line" data-act="admin-code" data-id="${esc(c.id)}">كود جديد</button>
          </div>`;
        })
        .join('')
    : `<div class="adm-empty">مفيش أطفال مسجلين لسه</div>`;

  const parentRows = parents.length
    ? parents
        .map(
          (p) => `<div class="list-row">
            <div class="grow">
              <div class="adm-name">${esc(p.name)}</div>
              <div class="dt">${esc(p.email)} · ${p.childCount} ${p.childCount === 1 ? 'طفل' : 'أطفال'} · انضم ${fmtDay(p.createdAt)}</div>
            </div>
          </div>`
        )
        .join('')
    : `<div class="adm-empty">مفيش أولياء أمور لسه</div>`;

  return `<div class="admin">
    <header class="admin-head">
      <div class="adm-id">
        <img class="brand-logo sm" src="./logo-blue.png" alt="TAALIM" width="1400" height="320">
        <div>
          <div class="admin-title">لوحة الإدارة</div>
          <div class="admin-sub">TAALIM · SUPER ADMIN</div>
        </div>
      </div>
      <div class="adm-acts">
        <button class="btn btn-sm btn-line" data-act="admin-refresh">تحديث</button>
        <button class="btn btn-sm btn-line" data-act="admin-logout">خروج</button>
      </div>
    </header>

    <div class="adm-wrap">
      ${adminState.error ? `<div class="auth-error">${esc(adminState.error)}</div>` : ''}

      <div class="adm-kpis">
        ${kpi(st.parents || 0, 'ولي أمر')}
        ${kpi(st.children || 0, 'طالب')}
        ${kpi(st.active24 || 0, 'نشِط آخر ٢٤ ساعة')}
        ${kpi(st.sessions || 0, 'جلسات مفتوحة')}
      </div>

      <section class="adm-sec">
        <h3>توزيع المواد</h3>
        ${chips(d.subjects, (k) => subjectName('s3', k))}
      </section>

      <section class="adm-sec">
        <h3>توزيع الصفوف</h3>
        ${chips(d.grades, gradeShort)}
      </section>

      <section class="adm-sec">
        <div class="section-head"><h2>الطلاب (${kids.length})</h2><span class="link">${st.curriculumSets || 0} ملف منهج</span></div>
        <div class="field adm-search"><input id="adm-q" placeholder="دوّر باسم الطالب أو الإيميل أو الكود"></div>
        <div class="list-card">${kidRows}</div>
      </section>

      <section class="adm-sec">
        <div class="section-head"><h2>أولياء الأمور (${parents.length})</h2></div>
        <div class="list-card">${parentRows}</div>
      </section>

      <div class="adm-foot">آخر تحديث ${new Date(d.generatedAt || Date.now()).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
    </div>
  </div>`;
}

export function viewAdmin() {
  if (!getAdminToken()) return { html: loginView() };
  if (!adminState.data) return { html: loadingView(), after: () => loadAdmin() };
  return { html: dashView() };
}

export const adminActions = {
  async 'admin-login'() {
    if (adminState.loading) return;
    const el = document.getElementById('f-admin-pass');
    const pass = (el && el.value) || '';
    if (!pass) {
      adminState.error = 'اكتب كلمة سر الإدارة';
      render();
      return;
    }
    adminState.loading = true;
    adminState.error = '';
    render();
    try {
      const d = await apiAdminLogin(pass);
      setAdminToken(d.token);
      adminState.data = null;
      adminState.loading = false;
      await loadAdmin();
    } catch (e) {
      adminState.loading = false;
      adminState.error = e && e.status === 401 ? 'كلمة السر مش مظبوطة' : 'مش قادرين ندخل دلوقتي';
      render();
    }
  },
  async 'admin-logout'() {
    await apiAdminLogout();
    setAdminToken('');
    adminState.data = null;
    adminState.error = '';
    nav('#/login');
  },
  async 'admin-refresh'() {
    adminState.data = null;
    await loadAdmin();
  },
  async 'admin-code'(el) {
    const id = el.getAttribute('data-id');
    if (!id) return;
    const old = el.textContent;
    el.disabled = true;
    el.textContent = '…';
    try {
      const d = await apiAdminNewCode(id);
      toast('الكود الجديد: ' + d.code, 4000);
      adminState.data = null;
      await loadAdmin();
    } catch (e) {
      el.disabled = false;
      el.textContent = old;
      toast('معرفناش نغيّر الكود');
    }
  },
};
