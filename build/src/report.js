/* TAALIM — تقرير الأسبوع لولي الأمر (جدي: أرقام ودرجات) */

import { $, esc, nav, toast, initials, render } from './ui.js';
import { store, childById, gradeName, weeklyReport, fmtDate, topicsForGrade } from './store.js';
import { TONE } from './tone.js';

export function viewReport(childId) {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty">مفيش حساب طالب</div></div>` };
  const r = weeklyReport(child);
  const topics = topicsForGrade(child.gradeId);

  return {
    html: `<div class="app">
      <div class="report-head">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
          <div class="avatar" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3)">${esc(initials(child.name))}</div>
          <div style="flex:1">
            <h1>تقرير الأسبوع — ${esc(child.name)}</h1>
            <p>${esc(gradeName(child.gradeId))} · من ${esc(fmtDate(r.from))} إلى ${esc(fmtDate(r.to))}</p>
          </div>
        </div>
        <div style="display:flex;gap:8px">
          <span class="chip" style="background:rgba(255,255,255,.2);color:#fff">${r.count} امتحان</span>
          <span class="chip" style="background:rgba(255,255,255,.2);color:#fff">${r.hwCount} واجب مصحح</span>
          <span class="chip" style="background:rgba(255,255,255,.2);color:#fff">${r.physicsPct}% تقدّم</span>
        </div>
      </div>

      <div class="report-grid">
        <div class="metric"><div class="l">متوسط الدرجات</div><div class="v">${r.avg}%</div><div class="t ${r.avg >= 70 ? 'up' : 'down'}">${r.avg >= 70 ? '▲ في المستهدف' : '▼ تحت المستهدف'}</div></div>
        <div class="metric"><div class="l">الموضوعات المفتوحة</div><div class="v">${topics.length}</div><div class="t">${esc(gradeName(child.gradeId))}</div></div>
      </div>

      <div class="section" style="padding-top:16px">
        <div class="section-head"><h2>الأداء بالمادة</h2></div>
        <div class="list-card">
          ${
            r.perSubject.length
              ? r.perSubject
                  .map(
                    (s) => `<div class="list-row"><div class="grow">${esc(s.name)}<div class="bar" style="margin:8px 0 0"><i style="width:${s.pct}%"></i></div></div><span class="val">${s.pct}%</span></div>`
                  )
                  .join('')
              : '<div class="empty" style="padding:20px">مفيش نتائج مسجلة الأسبوع ده</div>'
          }
        </div>
      </div>

      <div class="section">
        <div class="section-head"><h2>آخر الامتحانات</h2></div>
        <div class="list-card">
          ${
            child.exams.length
              ? child.exams
                  .slice(0, 5)
                  .map(
                    (e) =>
                      `<div class="list-row"><div class="grow">${esc(e.title)}<div class="dt">${esc(e.subject)} · ${esc(fmtDate(e.date))}</div></div><span class="val">${e.score}/${e.total}</span></div>`
                  )
                  .join('')
              : '<div class="empty" style="padding:20px">لسه مفيش امتحانات</div>'
          }
        </div>
      </div>

      <div class="section">
        <div class="section-head"><h2>الواجبات المصححة</h2></div>
        <div class="list-card">
          ${
            child.homeworks.length
              ? child.homeworks
                  .slice(0, 5)
                  .map(
                    (h) =>
                      `<div class="list-row"><div class="grow">${esc(h.title)}<div class="dt">${esc(fmtDate(h.date))} · ${esc(h.note || '')}</div></div><span class="val">${h.score}/${h.total}</span></div>`
                  )
                  .join('')
              : '<div class="empty" style="padding:20px">مفيش واجبات مصححة</div>'
          }
        </div>
      </div>

      <div class="section">
        <div class="section-head"><h2>توصية مستر تعلّيم</h2></div>
        <div class="list-card" style="padding:14px">
          <div style="font-size:13.5px;line-height:1.8">${esc(TONE.parentReportLine(r.avg, r.count, r.hwCount))}</div>
          ${
            r.weak.length
              ? `<div class="divider"></div><div class="kv"><span class="k">محتاج تركيز</span><span class="v">${esc(r.weak.join('، '))}</span></div>`
              : ''
          }
          ${r.strong.length ? `<div class="kv"><span class="k">نقاط قوة</span><span class="v">${esc(r.strong.join('، '))}</span></div>` : ''}
        </div>
      </div>

      <div class="section">
        <div class="row-2">
          <button class="btn btn-line" data-act="copy-report" data-id="${child.id}">نسخ الملخص</button>
          <button class="btn btn-primary" data-act="act-exam">امتحنه دلوقتي</button>
        </div>
        <div class="auth-note">تقرير أسبوعي تجريبي · TAALIM v0</div>
      </div>
      ${tabbar('report', child.id)}
    </div>`,
  };
}

function tabbar(tab, childId) {
  const items = [
    { id: 'home', e: '🏠', n: 'الرئيسية', to: '#/home' },
    { id: 'tutor', e: '🤖', n: 'مستر تعلّيم', to: '#/tutor/' + childId },
    { id: 'report', e: '📊', n: 'التقارير', to: '#/report/' + childId },
    { id: 'account', e: '⚙️', n: 'حسابي', to: '#/settings' },
  ];
  return `<nav class="tabbar">${items
    .map((i) => `<button data-act="go" data-to="${i.to}" class="${tab === i.id ? 'on' : ''}"><span class="e">${i.e}</span>${i.n}</button>`)
    .join('')}</nav>`;
}

export const reportActions = {
  'copy-report'(el) {
    const child = childById(el.getAttribute('data-id'));
    const r = weeklyReport(child);
    const text = `تقرير TAALIM — ${child.name} (${gradeName(child.gradeId)})\nالفترة: ${fmtDate(r.from)} إلى ${fmtDate(r.to)}\nمتوسط الدرجات: ${r.avg}%\nعدد الامتحانات: ${r.count} · واجبات مصححة: ${r.hwCount}\n${TONE.parentReportLine(r.avg, r.count, r.hwCount)}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => toast('اتنسخ الملخص ✓')).catch(() => toast('النسخ مش متاح على المتصفح ده'));
    } else toast('النسخ مش متاح على المتصفح ده');
  },
};
