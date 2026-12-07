/* TAALIM — «الباسبور»: بروفايل الطالب التراكمي (مش سنة واحدة) */

import { $, esc, render } from './ui.js';
import { store, childById, gradeName } from './store.js';
import { GRADES, subjectsForGrade } from './data.js';
import { apiPassport } from './server.js';

const cache = {};

function subjectName(id) {
  if (!id) return 'مادة';
  for (const g of GRADES) {
    const s = subjectsForGrade(g.id).find((x) => x.id === id);
    if (s) return s.name;
  }
  const fallback = { ar: 'لغة عربية', en: 'إنجليزي', math: 'رياضيات', science: 'علوم', physics: 'فيزياء', chemistry: 'كيمياء', biology: 'أحياء', social: 'دراسات اجتماعية', religion: 'تربية دينية', lang2: 'لغة تانية', ict: 'تكنولوجيا المعلومات' };
  return fallback[id] || id;
}

function monthLabel(m) {
  const [y, mo] = String(m).split('-');
  const names = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return names[Number(mo) - 1] || mo;
}

/* رسم بياني بسيط بالـSVG — بدون مكتبات */
function chart(series, { height = 90 } = {}) {
  if (!series || !series.length) return '<div class="note">مفيش بيانات كفاية لسه.</div>';
  const w = 300;
  const gap = 6;
  const bw = Math.max(10, (w - gap * (series.length - 1)) / series.length);
  const bars = series
    .map((p, i) => {
      const h = Math.max(4, Math.round((p.accuracy / 100) * (height - 22)));
      const x = i * (bw + gap);
      const color = p.accuracy >= 70 ? '#0051FA' : p.accuracy >= 50 ? '#8467F3' : '#F59E0B';
      return `<rect x="${x}" y="${height - 22 - h}" width="${bw}" height="${h}" rx="4" fill="${color}"></rect>
        <text x="${x + bw / 2}" y="${height - 8}" text-anchor="middle" font-size="9" fill="#6B7280">${esc(monthLabel(p.m))}</text>
        <text x="${x + bw / 2}" y="${height - 26 - h}" text-anchor="middle" font-size="9" fill="#111827">${p.accuracy}%</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${height}" width="100%" height="${height}" role="img">${bars}</svg>`;
}

function ring(pct, label) {
  const v = pct == null ? 0 : pct;
  const color = v >= 70 ? '#0051FA' : v >= 50 ? '#8467F3' : '#F59E0B';
  return `<div class="pp-ring" style="--pct:${v};--ring:${color}">
    <div class="pp-ring-in"><b>${pct == null ? '—' : pct + '%'}</b><span>${esc(label)}</span></div>
  </div>`;
}

function reportText(data, child) {
  const t = data.totals;
  if (!t.total) return `لسه مفيش إجابات متسجلة لـ${child.name}. أول ما يحل أسئلة في «امتحني» أو التحدي، الباسبور هيتكوّن لوحده.`;
  const lines = [];
  lines.push(`حل ${child.name} ${t.total} سؤال على المنصة، وصح منهم ${t.correct} (${t.accuracy}%)، على مدى ${t.days} يوم.`);
  const best = data.subjects.filter((s) => s.total >= 5).sort((a, b) => b.accuracy - a.accuracy)[0];
  const worst = data.subjects.filter((s) => s.total >= 5).sort((a, b) => a.accuracy - b.accuracy)[0];
  if (best) lines.push(`أقوى مادة عنده دلوقتي: ${subjectName(best.subjectId)} بنسبة ${best.accuracy}%.`);
  if (worst && worst.subjectId !== (best && best.subjectId)) lines.push(`أضعف مادة: ${subjectName(worst.subjectId)} بنسبة ${worst.accuracy}% — محتاجة وقت أكتر.`);
  if (data.strengths.length) lines.push(`مواضيع بيفهمها كويس: ${data.strengths.slice(0, 3).map((s) => s.topic).join('، ')}.`);
  if (data.weaknesses.length) lines.push(`مواضيع محتاجة مراجعة: ${data.weaknesses.slice(0, 3).map((s) => s.topic).join('، ')}.`);
  if (data.improved.length) lines.push(`فيه تحسن واضح في: ${data.improved.slice(0, 2).map((s) => `${s.topic} (من ${s.from}% لـ ${s.to}%)`).join('، ')}.`);
  if (t.explains || t.simplifys) lines.push(`استخدم «اشرحلي» ${t.explains} مرة و«بسّطلي» ${t.simplifys} مرة.`);
  return lines.join(' ');
}

function body(data, child, isParent) {
  const t = data.totals;
  const years = data.byYear.slice().sort((a, b) => String(a.gradeId).localeCompare(String(b.gradeId)));

  const empty = `
    <div class="section" style="text-align:center;padding:22px 18px">
      <div style="font-size:40px">🎫</div>
      <h2 style="margin:8px 0 6px">الباسبور بدأ يتكوّن</h2>
      <p class="note" style="line-height:1.9">من دلوقتي بنسجّل كل إجابة: المادة، الدرس، صح ولا غلط، والوقت.<br>
      أول ما يحل ${child.name} ١٠ أسئلة، هتلاقي هنا مستواه في كل سنة وكل مادة، ورسم بياني للتطور، ونقاط القوة والضعف.</p>
      <div class="pp-kpi"><div><b>${t.total}</b><span>إجابة متسجلة</span></div><div><b>${t.explains + t.simplifys}</b><span>مرة شرح</span></div></div>
    </div>`;

  const yearsCard = years.length
    ? `<div class="section"><div class="section-head"><h2>مستواه في كل سنة دراسية</h2></div>
        <div class="pp-list">${years
          .map(
            (y) => `<div class="pp-row"><div class="grow"><b>${esc(gradeName(y.gradeId))}</b><div class="note">${y.total} سؤال · ${y.subjects} مادة</div></div><div class="pp-badge">${y.accuracy}%</div></div>`
          )
          .join('')}</div></div>`
    : '';

  const overallCard = `<div class="section"><div class="section-head"><h2>المستوى العام من الأول لحد دلوقتي</h2></div>
    ${chart(data.totals.series)}
    <div class="note" style="margin-top:6px">كل عمود شهر: نسبة الإجابات الصح في الشهر ده.</div></div>`;

  const subjectCards = data.subjects.length
    ? `<div class="section"><div class="section-head"><h2>المستوى في كل مادة</h2></div>
        ${data.subjects
          .map(
            (s) => `<div class="pp-sub"><div class="pp-sub-head"><b>${esc(subjectName(s.subjectId))}</b><span class="pp-badge">${s.accuracy}% · ${s.total} سؤال</span></div>
            ${chart(s.series, { height: 76 })}</div>`
          )
          .join('')}</div>`
    : '';

  const list = (arr, cls, fmt) =>
    arr.length
      ? `<div class="pp-chips">${arr.map((x) => `<span class="pp-chip ${cls}">${esc(fmt(x))}</span>`).join('')}</div>`
      : '<div class="note">لسه مش واضح — محتاج بيانات أكتر.</div>';

  const points = `<div class="section"><div class="section-head"><h2>نقاط القوة والضعف</h2></div>
    <div class="pp-block"><div class="pp-h">💪 بيفهمها كويس</div>${list(data.strengths, 'ok', (x) => `${x.topic} · ${x.accuracy}%`)}</div>
    <div class="pp-block"><div class="pp-h">🎯 محتاجة شغل</div>${list(data.weaknesses, 'warn', (x) => `${x.topic} · ${x.accuracy}%`)}</div>
    <div class="pp-block"><div class="pp-h">📈 اتحسنت</div>${list(data.improved, 'up', (x) => `${x.topic} +${x.delta}%`)}</div>
  </div>`;

  const parentCard = `<div class="section pp-report"><div class="pp-h">📋 ${isParent ? 'تقرير ولي الأمر' : 'ملخص بيتكلم عنك'}</div>
    <p>${esc(reportText(data, child))}</p>
    <div class="note">الأرقام دي من إجاباته الفعلية على المنصة — مفيش أي رقم متخمّن.</div></div>`;

  return `<div class="app student">
    <div class="pp-head">
      <div class="pp-ava">🎫</div>
      <div class="grow"><h1>باسبور ${esc(child.name)}</h1><div class="sub">${esc(gradeName(child.gradeId))} · بروفايل تراكمي</div></div>
      <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="${isParent ? '#/home' : '#/child/' + child.id}">→</button>
    </div>
    <div class="pp-kpis">
      ${ring(t.accuracy, 'إجابات صح')}
      <div class="pp-kpi"><div><b>${t.total}</b><span>سؤال محلول</span></div><div><b>${t.days}</b><span>يوم نشاط</span></div><div><b>${t.explains + t.simplifys}</b><span>مرة شرح</span></div></div>
    </div>
    ${data.ready ? overallCard + yearsCard + subjectCards + points + parentCard : empty + parentCard}
  </div>`;
}

export function viewPassport(childId) {
  const child = childById(childId) || (store.state && store.state.children && store.state.children[0]);
  if (!child) return { html: `<div class="app"><div class="empty">مفيش حساب طالب</div></div>` };
  const isParent = Boolean(store.state && store.state.parent);
  const key = child.id + (isParent ? ':p' : ':c');
  const data = cache[key];

  const html = data ? body(data, child, isParent) : `<div class="app student"><div class="pp-head"><div class="pp-ava">🎫</div><div class="grow"><h1>باسبور ${esc(child.name)}</h1><div class="sub">بنجهّز الأرقام…</div></div></div><div class="section" style="text-align:center;padding:30px"><div style="font-size:32px">⏳</div><p class="note">ثانية واحدة…</p></div></div>`;

  return {
    html,
    after() {
      if (cache[key]) return;
      apiPassport(child.id).then((d) => {
        if (d && d.ok) {
          cache[key] = d;
          render();
        } else {
          cache[key] = { totals: { total: 0, correct: 0, accuracy: null, explains: 0, simplifys: 0, days: 0, series: [] }, byYear: [], subjects: [], strengths: [], weaknesses: [], improved: [], ready: false };
          render();
        }
      });
    },
  };
}

export function clearPassportCache() {
  for (const k of Object.keys(cache)) delete cache[k];
}

/* ربط الأزرار لو حبيت أضيفها لاحقًا */
export function passportLink(childId, label = 'الباسبور 🎫') {
  return `<a class="link" href="#/passport/${esc(childId)}">${esc(label)}</a>`;
}

export { $ };
