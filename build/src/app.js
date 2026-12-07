/* TAALIM — التطبيق: الدخول، لوحة ولي الأمر، إضافة الأبناء، الإعدادات */

import { $, $$, esc, nav, toast, initials, ui, parseHash, setRenderer, render, bindActions, showSheet, closeSheet } from './ui.js';
import { store, demoState, addChild, updateChildGrade, childById, gradeName, weeklyReport, BADGES, levelOf, today, daysAgo, fmtDate } from './store.js';
import { GRADES, CURRICULA, gradeById } from './data.js';
import { aiStatus, setLocalKey, getLocalKey, getLocalBase, setLocalBase } from './ai.js';
import { viewStudentHome, viewTutor, viewSession, viewHomework } from './student.js';
import { viewReport } from './report.js';

/* ---------------- الشل ---------------- */
function shell(inner, { mood = 'parent', tab = 'home', tabs = true } = {}) {
  const cls = mood === 'student' ? 'app student' : 'app';
  return `<div class="${cls}">${inner}${tabs ? tabbar(tab, mood) : ''}</div>`;
}

function tabbar(tab, mood) {
  const items = [
    { id: 'home', e: '🏠', n: mood === 'student' ? 'بيتي' : 'الرئيسية', to: mood === 'student' ? '#/child/' + store.state.activeChildId : '#/home' },
    { id: 'tutor', e: '🤖', n: 'مستر تعلّيم', to: '#/tutor/' + store.state.activeChildId },
    { id: 'report', e: '📊', n: mood === 'student' ? 'حكايتي' : 'التقارير', to: '#/report/' + store.state.activeChildId },
    { id: 'account', e: '⚙️', n: 'حسابي', to: '#/settings' },
  ];
  return `<nav class="tabbar">${items
    .map(
      (i) =>
        `<button data-act="go" data-to="${i.to}" class="${tab === i.id ? 'on' : ''}"><span class="e">${i.e}</span>${i.n}</button>`
    )
    .join('')}</nav>`;
}

/* ---------------- الدخول ---------------- */
function viewLogin() {
  const m = ui.login.mode;
  return `<div class="auth">
    <div class="auth-top">
      <div class="brand">
        <div class="brand-mark">ت</div>
        <div>
          <div class="brand-name">TAALIM</div>
          <div class="brand-ar">تعلّيم · منصة تعليمية</div>
        </div>
      </div>
      <div class="tagline">Smarter Learning. A Brighter Future.</div>
      <p class="auth-lead">ولي الأمر بيدير حسابات أولاده، و«مستر تعلّيم» بيمشي معاهم خطوة بخطوة.</p>
    </div>
    <div class="auth-card">
      <div class="auth-tabs">
        <button data-act="auth-tab" data-mode="login" class="${m === 'login' ? 'on' : ''}">دخول</button>
        <button data-act="auth-tab" data-mode="signup" class="${m === 'signup' ? 'on' : ''}">حساب جديد</button>
      </div>
      ${ui.login.error ? `<div class="auth-error">${esc(ui.login.error)}</div>` : ''}
      ${m === 'signup' ? `<div class="field"><label>اسم ولي الأمر</label><input id="f-name" placeholder="مثال: مستر أحمد" autocomplete="name"></div>` : ''}
      <div class="field"><label>البريد الإلكتروني</label><input id="f-email" type="email" inputmode="email" placeholder="you@example.com" autocomplete="email"></div>
      <div class="field"><label>كلمة المرور</label><input id="f-pass" type="password" placeholder="••••••••" autocomplete="current-password"></div>
      <button class="btn btn-primary" data-act="auth-submit">${m === 'signup' ? 'إنشاء حساب ولي الأمر' : 'دخول'}</button>
      <div class="divider"></div>
      <button class="btn btn-ghost" data-act="demo-login">دخول بالحساب التجريبي (بيانات وهمية)</button>
      <div class="auth-note">v0 تجريبي · الحسابات بتتحفظ على الجهاز ده بس · مفيش بيانات حقيقية</div>
    </div>
  </div>`;
}

/* ---------------- لوحة ولي الأمر ---------------- */
function viewHome() {
  const s = store.state;
  const kids = s.children;
  const active = childById(s.activeChildId) || kids[0];
  const allExams = kids.flatMap((k) => k.exams.filter((e) => e.date >= daysAgo(7)));
  const avg = allExams.length
    ? Math.round((allExams.reduce((a, e) => a + e.score, 0) / allExams.reduce((a, e) => a + e.total, 0)) * 100)
    : 0;
  const hwCount = kids.flatMap((k) => k.homeworks.filter((h) => h.date >= daysAgo(7))).length;

  const cards = kids
    .map((k) => {
      const last = k.exams[0];
      const pct = last ? Math.round((last.score / last.total) * 100) : 0;
      const prog = k.progress.physics || 0;
      return `<div class="child-card" data-act="open-child" data-id="${k.id}">
        <div class="child-top">
          <div class="avatar ${k.color}">${esc(initials(k.name))}</div>
          <div style="flex:1">
            <h3>${esc(k.name)}</h3>
            <span class="chip">${esc(gradeName(k.gradeId))}</span>
            ${k.curriculum === 'national' ? '<span class="chip gray">وطني مصري</span>' : ''}
          </div>
          <div style="text-align:center">
            <div style="font-family:var(--font-en);font-weight:700;font-size:18px">${prog}%</div>
            <div class="note">تقدّم</div>
          </div>
        </div>
        <div class="bar"><i style="width:${prog}%"></i></div>
        <div class="child-meta">
          <span>${last ? `آخر امتحان: ${esc(last.title)}` : 'مفيش امتحانات لسه'}</span>
          <span>${last ? `<b>${last.score}/${last.total}</b> · ${pct}%` : ''}</span>
        </div>
      </div>`;
    })
    .join('');

  const picker = kids.length > 1
    ? `<div class="section" style="padding-bottom:0"><div class="note">الأزرار دي بتتنفّذ على: <b>${esc(active ? active.name : '')}</b> · <a href="#" data-act="pick-child">تغيير</a></div></div>`
    : '';

  return shell(
    `<div class="topbar">
      <div class="avatar royal">${esc(initials(s.parent.name))}</div>
      <div class="grow">
        <h1>أهلاً ${esc(s.parent.name)}</h1>
        <div class="sub">متابعة أولادك الأسبوع ده</div>
      </div>
    </div>
    <div class="kpis">
      <div class="kpi"><div class="v">${kids.length}</div><div class="l">أبناء على الحساب</div></div>
      <div class="kpi"><div class="v">${avg}%</div><div class="l">متوسط الدرجات</div></div>
      <div class="kpi"><div class="v">${hwCount}</div><div class="l">واجبات مصححة</div></div>
    </div>
    ${picker}
    <div class="action-bar">
      <button data-act="act-exam"><span class="ico">📝</span>امتحنه</button>
      <button data-act="act-homework"><span class="ico">📸</span>صحح واجب</button>
      <button data-act="act-report"><span class="ico">📊</span>تقرير الأسبوع</button>
    </div>
    <div class="section">
      <div class="section-head"><h2>أولادي</h2><a class="link" href="#" data-act="add-child">+ إضافة ابن</a></div>
      ${kids.length ? cards : `<div class="empty"><span class="e">👶</span>لسه مفيش حسابات أبناء. اضغط «إضافة ابن» واختار صفه عشان المناهج تتفتح له.</div>`}
    </div>`,
    { mood: 'parent', tab: 'home' }
  );
}

/* ---------------- إضافة ابن ---------------- */
function viewAddChild() {
  const a = ui.addChild;
  const stageNames = { prep: 'تمهيدي', primary: 'ابتدائي', middle: 'إعدادي', secondary: 'ثانوي' };
  let gradeHtml = '';
  let lastStage = null;
  GRADES.forEach((g) => {
    if (g.stage !== lastStage) {
      gradeHtml += `<div class="stage-label">${stageNames[g.stage]}</div><div class="grade-grid">`;
      lastStage = g.stage;
    }
    gradeHtml += `<button class="grade-btn ${a.gradeId === g.id ? 'on' : ''}" data-act="pick-grade" data-id="${g.id}">${esc(g.short || g.name)}</button>`;
    const idx = GRADES.indexOf(g);
    const next = GRADES[idx + 1];
    if (!next || next.stage !== g.stage) gradeHtml += '</div>';
  });

  const curHtml = CURRICULA.map(
    (c) => `<button class="opt-row ${a.curriculum === c.id ? 'on' : ''} ${c.available ? '' : 'disabled'}" data-act="${c.available ? 'pick-curriculum' : 'noop'}" data-id="${c.id}" ${c.available ? '' : 'disabled style="opacity:.5"'}>
      <span class="grow">${esc(c.name)}${c.note ? `<small>${esc(c.note)}</small>` : '<small>الافتراضي</small>'}</span>
      <span>${a.curriculum === c.id ? '✓' : ''}</span>
    </button>`
  ).join('');

  return shell(
    `<div class="topbar">
      <button class="icon-btn" data-act="go" data-to="#/home">→</button>
      <div class="grow"><h1>حساب ابن جديد</h1><div class="sub">${a.step === 1 ? 'الخطوة 1 من 3' : a.step === 2 ? 'الخطوة 2 من 3' : 'الخطوة 3 من 3'}</div></div>
    </div>
    <div class="section">
      <div class="field"><label>اسم الطالب</label><input id="f-child-name" placeholder="مثال: يوسف" value="${esc(a.name)}"></div>
      <div class="divider"></div>
      <div class="field" style="margin:0"><label>الصف الدراسي (إجباري — منه بتتحدد المناهج)</label></div>
      ${gradeHtml}
      <div class="stage-label">المنهج</div>
      ${curHtml}
      <div class="note" style="margin-top:10px">المواد والمناهج اللي هتظهر للطالب بتتحسب من الصف ده. تقدر تعدّل الصف بعدين من حسابك، والمواد هتتغير معاه.</div>
      <div style="margin-top:16px">
        <button class="btn btn-primary" data-act="create-child">إنشاء حساب الطالب</button>
      </div>
    </div>`,
    { mood: 'parent', tab: 'home', tabs: false }
  );
}

/* ---------------- الإعدادات ---------------- */
function viewSettings() {
  const s = store.state;
  const st = aiStatus();
  const kids = s.children
    .map(
      (k) => `<div class="list-row">
        <div class="avatar ${k.color} sm">${esc(initials(k.name))}</div>
        <div class="grow"><b>${esc(k.name)}</b><div class="dt">${esc(gradeName(k.gradeId))}</div></div>
        <button class="btn btn-line btn-sm" data-act="edit-grade" data-id="${k.id}">تعديل الصف</button>
      </div>`
    )
    .join('');

  return shell(
    `<div class="topbar"><div class="grow"><h1>حسابي</h1><div class="sub">إعدادات ولي الأمر</div></div></div>
    <div class="section">
      <div class="list-card">
        <div class="list-row"><div class="grow"><div class="dt">الاسم</div><b>${esc(s.parent.name)}</b></div></div>
        <div class="list-row"><div class="grow"><div class="dt">البريد</div><b>${esc(s.parent.email)}</b></div></div>
        <div class="list-row"><div class="grow"><div class="dt">نوع الحساب</div><b>ولي أمر (root)</b></div></div>
      </div>
    </div>
    <div class="section">
      <div class="section-head"><h2>حسابات الأبناء</h2><a class="link" href="#" data-act="add-child">+ إضافة</a></div>
      <div class="list-card">${kids || '<div class="empty">مفيش أبناء</div>'}</div>
    </div>
    <div class="section">
      <div class="section-head"><h2>مستر تعلّيم — حالة التشغيل</h2></div>
      <div class="list-card">
        <div class="list-row">
          <div class="grow"><div class="dt">الحالة</div><b style="color:${st.on ? 'var(--green)' : 'var(--amber)'}">${st.on ? 'متصل ✓' : 'محتاج تشغيل'}</b></div>
          <span class="chip ${st.on ? 'green' : 'amber'}">${esc(st.label)}</span>
        </div>
        <div class="list-row" style="display:block">
          <div class="dt" style="margin-bottom:6px">${st.on ? 'المسار الذكي شغّال. الإجابات والأسئلة بتتولد لحظياً.' : 'المسار كامل وجاهز، بس مفتاح التشغيل لسه مش موجود. لحد ما يتحط، مستر تعلّيم بيرد من محتوى البذرة وبيوضّح إنه وضع تجريبي.'}</div>
          ${
            st.mode === 'server'
              ? '<div class="note">المفتاح متسجل على السيرفر كمتغير بيئة (AI_API_KEY) ومش موجود في الكود.</div>'
              : `<div class="field" style="margin:0"><label>مفتاح تجربة على الجهاز (اختياري)</label>
                  <input id="f-key" placeholder="sk-..." value="${esc(getLocalKey())}">
                  <div class="hint">للتجربة السريعة بس. في النسخة الحقيقية المفتاح بيتحط على السيرفر كمتغير بيئة.</div></div>
                 <button class="btn btn-ghost btn-sm" style="margin-top:10px" data-act="save-key">حفظ المفتاح</button>`
          }
        </div>
      </div>
    </div>
    <div class="section">
      <button class="btn btn-line" data-act="reset-demo">إرجاع البيانات التجريبية</button>
      <div style="height:8px"></div>
      <button class="btn btn-danger" data-act="logout">خروج</button>
      <div class="auth-note">TAALIM v0 · بيانات تجريبية · مفيش أي بيانات حقيقية</div>
    </div>`,
    { mood: 'parent', tab: 'account' }
  );
}

/* ---------------- الراوتر ---------------- */
export function route() {
  const s = store.state;
  const r = parseHash();
  ui.route = r;

  if (!s.parent && r.name !== 'login') {
    location.hash = '#/login';
    return;
  }

  switch (r.name) {
    case 'login':
      return { html: viewLogin() };
    case 'home':
      return { html: viewHome() };
    case 'add-child':
      return { html: viewAddChild() };
    case 'settings':
      return { html: viewSettings() };
    case 'child':
      return viewStudentHome(r.id);
    case 'tutor':
      return viewTutor(r.id);
    case 'session':
    case 'exam':
      return viewSession(r.id, r.name);
    case 'homework':
      return viewHomework(r.id);
    case 'report':
      return viewReport(r.id);
    default:
      return { html: viewHome() };
  }
}

/* ---------------- التركيب ---------------- */
let afterRender = null;

export function mount() {
  store.load();
  const root = $('#root');

  setRenderer(() => {
    const view = route();
    if (!view) return;
    const sheetHtml = ui.sheet
      ? `<div class="sheet-bg" data-act="close-sheet"><div class="sheet" data-stop="1">${ui.sheet}</div></div>`
      : '';
    root.innerHTML = view.html + sheetHtml;
    if (view.after) view.after();
    window.scrollTo(0, 0);
  });

  store.listeners.push(() => {
    const view = route();
    if (!view) return;
    const sheetHtml = ui.sheet ? `<div class="sheet-bg" data-act="close-sheet"><div class="sheet" data-stop="1">${ui.sheet}</div></div>` : '';
    root.innerHTML = view.html + sheetHtml;
    if (view.after) view.after();
  });

  window.addEventListener('hashchange', () => {
    ui.sheet = null;
    const view = route();
    if (!view) return;
    const sheetHtml = '';
    root.innerHTML = view.html + sheetHtml;
    if (view.after) view.after();
    window.scrollTo(0, 0);
  });

  bindActions(actions);
  render();
}

/* ---------------- الأفعال ---------------- */
const actions = {
  go(el) {
    nav(el.getAttribute('data-to'));
  },
  'auth-tab'(el) {
    ui.login.mode = el.getAttribute('data-mode');
    ui.login.error = '';
    render();
  },
  'auth-submit'() {
    const mode = ui.login.mode;
    const email = ($('#f-email') || {}).value || '';
    const pass = ($('#f-pass') || {}).value || '';
    const name = ($('#f-name') || {}).value || '';
    if (!email.trim() || !pass.trim()) {
      ui.login.error = 'اكتب البريد وكلمة المرور.';
      return render();
    }
    if (mode === 'signup') {
      if (!name.trim()) {
        ui.login.error = 'اكتب اسم ولي الأمر.';
        return render();
      }
      store.set((s) => {
        s.parent = { name: name.trim(), email: email.trim(), createdAt: today() };
        s.children = [];
        s.activeChildId = null;
        s.demo = false;
      });
      toast('اتعمل الحساب ✓ ضيف أول ابن');
      nav('#/add-child');
    } else {
      const demo = store.state.parent;
      if (demo && email.trim() === demo.email) {
        nav('#/home');
      } else {
        /* v0: مفيش سيرفر مصادقة — بنقبل الحساب المحلي */
        store.set((s) => {
          s.parent = { name: s.parent ? s.parent.name : 'ولي أمر', email: email.trim(), createdAt: today() };
        });
        nav('#/home');
      }
    }
  },
  'demo-login'() {
    store.state = demoState();
    store.save();
    store.emit();
    toast('دخلت بالحساب التجريبي');
    nav('#/home');
  },
  'open-child'(el) {
    const id = el.getAttribute('data-id');
    store.set((s) => {
      s.activeChildId = id;
    });
    nav('#/child/' + id);
  },
  'pick-child'() {
    const s = store.state;
    showSheet(
      `<h3>الأزرار دي تتنفّذ على مين؟</h3><div class="sub">اختار الطالب</div>` +
        s.children
          .map(
            (k) => `<button class="opt-row ${s.activeChildId === k.id ? 'on' : ''}" data-act="set-active" data-id="${k.id}">
              <span class="avatar ${k.color} sm">${esc(initials(k.name))}</span>
              <span class="grow">${esc(k.name)}<small>${esc(gradeName(k.gradeId))}</small></span>
            </button>`
          )
          .join('')
    );
  },
  'set-active'(el) {
    store.set((s) => {
      s.activeChildId = el.getAttribute('data-id');
    });
    closeSheet();
  },
  'act-exam'() {
    const id = store.state.activeChildId;
    if (!id) return toast('ضيف ابن الأول');
    nav('#/exam/' + id);
  },
  'act-homework'() {
    const id = store.state.activeChildId;
    if (!id) return toast('ضيف ابن الأول');
    nav('#/homework/' + id);
  },
  'act-report'() {
    const id = store.state.activeChildId;
    if (!id) return toast('ضيف ابن الأول');
    nav('#/report/' + id);
  },
  'add-child'() {
    ui.addChild = { name: '', gradeId: null, curriculum: 'national', step: 1 };
    nav('#/add-child');
  },
  'pick-grade'(el) {
    ui.addChild.gradeId = el.getAttribute('data-id');
    const nameEl = $('#f-child-name');
    if (nameEl) ui.addChild.name = nameEl.value;
    render();
  },
  'pick-curriculum'(el) {
    ui.addChild.curriculum = el.getAttribute('data-id');
    render();
  },
  'noop'() {},
  'create-child'() {
    const nameEl = $('#f-child-name');
    const name = (nameEl ? nameEl.value : ui.addChild.name || '').trim();
    const gradeId = ui.addChild.gradeId;
    if (!name) return toast('اكتب اسم الطالب');
    if (!gradeId) return toast('اختار الصف الدراسي — إجباري');
    const c = addChild({ name, gradeId, curriculum: ui.addChild.curriculum });
    ui.addChild = { name: '', gradeId: null, curriculum: 'national', step: 1 };
    toast(`اتعمل حساب ${c.name} ✓`);
    nav('#/home');
  },
  'edit-grade'(el) {
    const id = el.getAttribute('data-id');
    const c = childById(id);
    showSheet(
      `<h3>تعديل صف ${esc(c.name)}</h3><div class="sub">المواد المفتوحة للطالب هتتغير حسب الصف الجديد.</div>
      <div class="grade-grid">${GRADES.map(
        (g) => `<button class="grade-btn ${c.gradeId === g.id ? 'on' : ''}" data-act="save-grade" data-id="${g.id}" data-child="${id}">${esc(g.short || g.name)}</button>`
      ).join('')}</div>`
    );
  },
  'save-grade'(el) {
    const childId = el.getAttribute('data-child');
    const gid = el.getAttribute('data-id');
    updateChildGrade(childId, gid);
    closeSheet();
    toast('اتحدّث الصف ✓ والمواد اتغيّرت');
  },
  'save-key'() {
    const v = ($('#f-key') || {}).value || '';
    setLocalKey(v);
    toast(v ? 'اتحفظ المفتاح على الجهاز' : 'اتشال المفتاح');
    render();
  },
  'reset-demo'() {
    store.state = demoState();
    store.save();
    store.emit();
    toast('رجعت البيانات التجريبية');
    nav('#/home');
  },
  logout() {
    store.set((s) => {
      s.parent = null;
      s.children = [];
      s.activeChildId = null;
    });
    nav('#/login');
  },
  'close-sheet'(el, ev) {
    if (ev.target.closest('[data-stop]')) return;
    closeSheet();
  },
};
