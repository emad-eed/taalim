/* TAALIM — وضع الطالب: بيته، مستر تعلّيم، الجلسة القصيرة، تصحيح الواجب */

import { $, esc, nav, toast, initials, ui, render, showSheet, closeSheet } from './ui.js';
import { store, childById, gradeName, levelOf, BADGES, addExamResult, addHomeworkResult, topicsForGrade, today } from './store.js';
import { PHYSICS_TOPICS, QUESTION_BANK } from './data.js';
import { TONE } from './tone.js';
import { aiStatus, tutorChat, makeExam, correctHomework } from './ai.js';

/* ---------------- بيت الطالب ---------------- */
export function viewStudentHome(childId) {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty"><span class="e">👋</span>مفيش حساب طالب.</div></div>` };
  const lv = levelOf(child.xp);
  const topics = topicsForGrade(child.gradeId);
  const dailyTopic = topics[Math.floor(Date.now() / 86400000) % topics.length];
  const done = child.dailyDone === today();
  const recent = (child.sessions || []).slice(0, 3);

  return {
    html: `<div class="app student">
      <div class="stu-hero">
        <div class="stu-row">
          <div class="avatar ${child.color}" style="background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35)">${esc(initials(child.name))}</div>
          <div style="flex:1">
            <h1>أهلاً ${esc(child.name)} 👋</h1>
            <div class="sub">${esc(gradeName(child.gradeId))} · جلسات قصيرة 5 دقايق</div>
          </div>
          <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="#/home">👨‍👦</button>
        </div>
        <div class="stu-stats">
          <div class="stu-stat"><b>🔥 ${child.streak}</b><span>أيام ورا بعض</span></div>
          <div class="stu-stat"><b>${child.xp}</b><span>نقطة</span></div>
          <div class="stu-stat"><b>${child.badges.length}</b><span>شارة</span></div>
        </div>
        <div class="xp-wrap">
          <div class="xp-top"><span>المستوى ${lv.level}</span><span>${lv.inLevel} / ${lv.need}</span></div>
          <div class="xp-bar"><i style="width:${lv.pct}%"></i></div>
        </div>
      </div>

      <div class="daily">
        <div class="daily-top">
          <h3>${done ? 'خلصت تحدي النهاردة ✅' : 'تحدي اليوم 🎯'}</h3>
          <span class="pill-time">5 دقايق</span>
        </div>
        <p>${done ? 'برافو عليك، نرجع بكره بتحدي جديد. تحب نلعب جولة زيادة؟' : `5 أسئلة خفيفة في «${esc(dailyTopic.name)}» — وأنا معاك في كل سؤال.`}</p>
        <button class="btn btn-primary" data-act="start-daily" data-id="${child.id}">${done ? 'جولة كمان' : 'يلا نبدأ'}</button>
      </div>

      <div class="section-head" style="padding:0 18px"><h2>موادك</h2><a class="link" href="#" data-act="go" data-to="#/tutor/${child.id}">مستر تعلّيم 🤖</a></div>
      <div class="bubbles">
        ${topics
          .slice(0, 3)
          .map(
            (t, i) =>
              `<button class="bubble b${(i % 3) + 1}" data-act="start-topic" data-id="${child.id}" data-topic="${t.id}">
                <span class="e">${i === 0 ? '⚛️' : i === 1 ? '🔌' : '💡'}</span>${esc(t.name)}
              </button>`
          )
          .join('')}
        <button class="bubble b1" data-act="go" data-to="#/tutor/${child.id}"><span class="e">🤖</span>اسأل مستر تعلّيم</button>
        <button class="bubble b2" data-act="open-hw" data-id="${child.id}"><span class="e">📸</span>صحح واجبي</button>
        <button class="bubble locked"><span class="e">➕</span>مواد تانية قريباً</button>
      </div>

      <div class="section-head" style="padding:14px 18px 6px"><h2>شاراتك</h2></div>
      <div class="badges">
        ${BADGES.map(
          (b) => `<div class="badge-item ${child.badges.includes(b.id) ? '' : 'off'}"><div class="e">${b.e}</div><div class="n">${esc(b.n)}</div></div>`
        ).join('')}
      </div>

      ${
        recent.length
          ? `<div class="section-head" style="padding:14px 18px 6px"><h2>آخر جلساتك</h2></div>
             <div class="section"><div class="list-card">${recent
               .map(
                 (s) =>
                   `<div class="list-row"><span>${s.score >= s.total * 0.7 ? '⭐' : '🌱'}</span><div class="grow">${esc(s.title)}<div class="dt">${esc(s.date)}</div></div><span class="val">${s.score}/${s.total}</span></div>`
               )
               .join('')}</div></div>`
          : ''
      }
      <div class="section"><div class="note" style="text-align:center">وضع الطالب · ${esc(child.name)} — تقدر ترجع لحساب ولي الأمر من الزرار فوق</div></div>
      ${tabbarStudent('home', child.id)}
    </div>`,
  };
}

function tabbarStudent(tab, childId) {
  const items = [
    { id: 'home', e: '🏠', n: 'بيتي', to: '#/child/' + childId },
    { id: 'tutor', e: '🤖', n: 'مستر تعلّيم', to: '#/tutor/' + childId },
    { id: 'report', e: '📊', n: 'حكايتي', to: '#/report/' + childId },
    { id: 'account', e: '⚙️', n: 'حسابي', to: '#/settings' },
  ];
  return `<nav class="tabbar">${items
    .map((i) => `<button data-act="go" data-to="${i.to}" class="${tab === i.id ? 'on' : ''}"><span class="e">${i.e}</span>${i.n}</button>`)
    .join('')}</nav>`;
}

/* ---------------- شات مستر تعلّيم ---------------- */
export function viewTutor(childId) {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty">مفيش حساب طالب</div></div>` };
  const st = aiStatus();
  const msgs = (store.state.chat[child.id] = store.state.chat[child.id] || []);

  if (!msgs.length) {
    msgs.push({ role: 'tutor', text: TONE.hello(child.name), ts: Date.now() });
    store.save();
  }

  const body = msgs
    .map(
      (m) =>
        `<div class="msg ${m.role}">${m.role === 'tutor' ? '<div class="who">مستر تعلّيم</div>' : ''}${esc(m.text)}</div>`
    )
    .join('');

  return {
    html: `<div class="app student">
      <div class="chat-head">
        <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="#/child/${child.id}">→</button>
        <div class="tutor-ava">🤖</div>
        <div style="flex:1">
          <div class="who">مستر تعلّيم</div>
          <div class="st">${st.on ? 'معاك دلوقتي' : 'وضع تجريبي · المسار الذكي محتاج تشغيل'}</div>
        </div>
        <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="#/settings">⚙️</button>
      </div>
      ${!st.on ? `<div class="setup-banner"><span>⚡</span><div><b>مستر تعلّيم في الوضع التجريبي</b>المسار الذكي جاهز بالكامل، بس مفتاح التشغيل لسه مش متسجل. لحد ما يتحط، الردود من محتوى البذرة.</div></div>` : ''}
      <div class="chat-view">
        <div class="chat-body" id="chat-body">${body}${ui.chatTyping ? '<div class="msg tutor"><span class="typing"><i></i><i></i><i></i></span></div>' : ''}</div>
        <div class="quick-chips">
          <button data-act="chip" data-id="${child.id}" data-text="اشرحلي الدرس ببساطة">اشرحلي ببساطة</button>
          <button data-act="chip" data-id="${child.id}" data-text="اعملي تحدي سريع">تحدي سريع</button>
          <button data-act="open-hw" data-id="${child.id}">صحح واجب 📸</button>
          <button data-act="chip" data-id="${child.id}" data-text="أنا تعبان ومش فاهم حاجة">مش فاهم حاجة</button>
        </div>
        <div class="composer">
          <button class="attach-btn" data-act="open-hw" data-id="${child.id}">📎</button>
          <input id="chat-input" placeholder="اكتب سؤالك لمستر تعلّيم…">
          <button class="send-btn" data-act="send-chat" data-id="${child.id}">↑</button>
        </div>
      </div>
    </div>`,
    after() {
      const el = $('#chat-body');
      if (el) el.scrollIntoView({ block: 'end' });
      const inp = $('#chat-input');
      if (inp) {
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') sendChat(child.id, inp.value);
        });
      }
    },
  };
}

async function sendChat(childId, text) {
  const child = childById(childId);
  const msg = (text || '').trim();
  if (!msg) return;
  const hist = (store.state.chat[child.id] = store.state.chat[child.id] || []);
  hist.push({ role: 'user', text: msg, ts: Date.now() });
  ui.chatTyping = true;
  store.save();
  render();
  const reply = await tutorChat({ child, history: hist, message: msg });
  hist.push({ role: 'tutor', text: reply, ts: Date.now() });
  ui.chatTyping = false;
  store.save();
  render();
}

/* ---------------- الجلسة (تحدي/امتحان) ---------------- */
export function viewSession(childId, mode = 'session') {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty">مفيش حساب طالب</div></div>` };

  if (!ui.exam || ui.exam.childId !== child.id || ui.exam.mode !== mode) {
    return viewExamSetup(child, mode);
  }

  const ex = ui.exam;
  if (ex.loading) {
    return {
      html: `<div class="app student"><div class="center-block"><div class="spinner"></div><p>بنجهز ${mode === 'exam' ? 'الامتحان' : 'تحدي قصير'} لـ ${esc(child.name)}…</p></div></div>`,
    };
  }

  if (ex.done) return viewExamResult(child, mode);

  const q = ex.questions[ex.i];
  const sel = ex.answers[ex.i];
  const letters = ['أ', 'ب', 'ج', 'د'];

  return {
    html: `<div class="app student">
      <div class="exam-wrap">
        <div class="exam-head">
          <button class="icon-btn" data-act="exit-exam">✕</button>
          <div class="dots">${ex.questions.map((_, i) => `<i class="${i < ex.i ? 'done' : i === ex.i ? 'now' : ''}"></i>`).join('')}</div>
          <span class="chip">${ex.i + 1} / ${ex.questions.length}</span>
        </div>
        <div class="q-card">
          <div class="q-topic">${esc(ex.topic ? ex.topic.name : 'فيزياء')} · ${ex.source === 'ai' ? 'من مستر تعلّيم' : 'بنك البذرة'}</div>
          <p class="q-text">${esc(q.text)}</p>
          <div class="opts">
            ${q.options
              .map(
                (o, i) =>
                  `<button class="opt ${sel === i ? 'sel' : ''}" data-act="pick-opt" data-i="${i}"><span class="k">${letters[i] || i + 1}</span><span>${esc(o)}</span></button>`
              )
              .join('')}
          </div>
          ${ex.revealed ? `<div class="explain">${esc(q.explanation || '')}</div>` : ''}
        </div>
        <div style="margin-top:16px">
          ${
            ex.revealed
              ? `<button class="btn btn-primary" data-act="next-q">${ex.i + 1 === ex.questions.length ? 'خلصنا 🎉' : 'اللي بعده'}</button>`
              : `<button class="btn btn-primary" data-act="reveal-q" ${sel == null ? 'disabled style="opacity:.5"' : ''}>تأكيد الإجابة</button>`
          }
        </div>
        <div class="note" style="text-align:center;margin-top:10px">${mode === 'exam' ? 'امتحان ولي الأمر · النتيجة بتتسجل في التقارير' : 'جلسة قصيرة · خد وقتك'}</div>
      </div>
    </div>`,
  };
}

function viewExamSetup(child, mode) {
  const topics = topicsForGrade(child.gradeId);
  const isExam = mode === 'exam';
  return {
    html: `<div class="app ${isExam ? '' : 'student'}">
      <div class="topbar">
        <button class="icon-btn" data-act="go" data-to="${isExam ? '#/home' : '#/child/' + child.id}">→</button>
        <div class="grow"><h1>${isExam ? 'امتحان سريع' : 'تحدي قصير'}</h1><div class="sub">${esc(child.name)} · ${esc(gradeName(child.gradeId))}</div></div>
      </div>
      <div class="section">
        <div class="field"><label>الموضوع</label>
          <select id="f-topic">${topics.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>
        </div>
        <div class="field"><label>عدد الأسئلة</label>
          <select id="f-count">${(isExam ? [10, 5, 15] : [5, 3, 8]).map((n) => `<option value="${n}" ${n === (isExam ? 10 : 5) ? 'selected' : ''}>${n} أسئلة</option>`).join('')}</select>
        </div>
        <div class="field"><label>المستوى</label>
          <select id="f-diff"><option value="mixed">متنوع</option><option value="easy">أسهل شوية</option><option value="hard">أصعب شوية</option></select>
        </div>
        <button class="btn btn-primary" data-act="run-exam" data-id="${child.id}" data-mode="${mode}">${isExam ? 'ابدأ الامتحان' : 'يلا نبدأ 🚀'}</button>
        ${isExam ? '<div class="note" style="margin-top:10px">النتيجة هتتسجل تلقائي في تقرير الأسبوع لولي الأمر.</div>' : ''}
      </div>
    </div>`,
  };
}

function viewExamResult(child, mode) {
  const ex = ui.exam;
  const total = ex.questions.length;
  const score = ex.score;
  const pct = Math.round((score / total) * 100);
  const stars = pct >= 90 ? '⭐⭐⭐' : pct >= 70 ? '⭐⭐' : pct >= 50 ? '⭐' : '🌱';
  const xp = score * 10;
  return {
    html: `<div class="app ${mode === 'exam' ? '' : 'student'}">
      <div class="result-hero">
        <div class="big">${pct}%</div>
        <div class="stars">${stars}</div>
        <h2>${TONE.afterScore(score, total)}</h2>
        <p>${score} صح من ${total}</p>
        <div class="xp-gain">+${xp} نقطة</div>
      </div>
      <div class="section">
        <div class="list-card">
          ${ex.questions
            .map((q, i) => {
              const ok = ex.answers[i] === q.answer;
              return `<div class="list-row"><span>${ok ? '✅' : '🌱'}</span><div class="grow">${esc(q.text.slice(0, 60))}${q.text.length > 60 ? '…' : ''}<div class="dt">${esc(q.explanation || '')}</div></div></div>`;
            })
            .join('')}
        </div>
        <div style="height:12px"></div>
        <button class="btn btn-primary" data-act="go" data-to="${mode === 'exam' ? '#/home' : '#/child/' + child.id}">تمام</button>
        <div style="height:8px"></div>
        <button class="btn btn-line" data-act="again" data-id="${child.id}" data-mode="${mode}">جولة تانية</button>
      </div>
    </div>`,
  };
}

/* ---------------- الواجب ---------------- */
export function viewHomework(childId) {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty">مفيش حساب طالب</div></div>` };
  const st = aiStatus();
  const hw = ui.hw && ui.hw.childId === child.id ? ui.hw : null;

  return {
    html: `<div class="app ${store.state.ui.studentMode ? 'student' : ''}">
      <div class="topbar">
        <button class="icon-btn" data-act="go" data-to="#/home">→</button>
        <div class="grow"><h1>صحح واجب</h1><div class="sub">${esc(child.name)} · ${esc(gradeName(child.gradeId))}</div></div>
      </div>
      ${!st.on ? `<div class="setup-banner"><span>⚡</span><div><b>تصحيح تجريبي</b>مسار الصورة والتصحيح كامل، بس مفتاح التشغيل مش متسجل — النتيجة دي نموذج توضيحي.</div></div>` : ''}
      <div class="section">
        ${
          !hw
            ? `<div class="hw-drop" data-act="pick-hw">
                 <span class="e">📸</span>
                 صوّر ورقة الواجب وأنا أشوفها
                 <div class="note" style="margin-top:6px">صورة من الكاميرا أو من الاستوديو</div>
               </div>
               <input type="file" id="hw-file" accept="image/*" style="display:none">
               <div style="height:12px"></div>
               <button class="btn btn-primary" data-act="pick-hw">اختار صورة</button>`
            : hw.loading
            ? `<div class="center-block"><div class="spinner"></div><p>ببص على الورقة…</p></div>`
            : `<img class="hw-preview" src="${hw.image}" alt="صورة الواجب">
               <div class="list-card" style="padding:14px">
                 <b style="display:block;margin-bottom:6px">${esc(hw.result.summary)}</b>
                 ${hw.result.steps
                   .map(
                     (s) =>
                       `<div class="list-row" style="padding:8px 0"><span>${s.ok ? '✅' : '👀'}</span><div class="grow">${esc(s.title)}<div class="dt">${esc(s.note)}</div></div></div>`
                   )
                   .join('')}
                 <div class="divider"></div>
                 <div class="kv"><span class="k">الدرجة</span><span class="v">${hw.result.score} / ${hw.result.total}</span></div>
                 <div class="kv"><span class="k">نركز على</span><span class="v">${esc(hw.result.focus)}</span></div>
                 ${hw.result.source === 'demo' ? '<div class="note" style="margin-top:8px">تصحيح تجريبي — بيتحول لتصحيح ذكي كامل أول ما مفتاح التشغيل يتحط.</div>' : ''}
               </div>
               <div style="height:12px"></div>
               <button class="btn btn-line" data-act="open-hw" data-id="${child.id}">واجب تاني</button>`
        }
      </div>
    </div>`,
    after() {
      const inp = $('#hw-file');
      if (inp) {
        inp.addEventListener('change', () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = () => runHomework(child.id, reader.result);
          reader.readAsDataURL(f);
        });
      }
    },
  };
}

async function runHomework(childId, dataUrl) {
  const child = childById(childId);
  ui.hw = { childId, loading: true, image: dataUrl, result: null };
  render();
  const result = await correctHomework({ child, imageDataUrl: dataUrl });
  ui.hw = { childId, loading: false, image: dataUrl, result };
  addHomeworkResult(childId, { subject: 'فيزياء', title: 'واجب مصحح بالصورة', score: result.score, total: result.total });
  render();
}

/* ---------------- أفعال وضع الطالب ---------------- */
export const studentActions = {
  'start-daily'(el) {
    startSession(el.getAttribute('data-id'), 'session');
  },
  'start-topic'(el) {
    startSession(el.getAttribute('data-id'), 'session', el.getAttribute('data-topic'));
  },
  'run-exam'(el) {
    const topic = ($('#f-topic') || {}).value;
    const count = Number(($('#f-count') || {}).value || 5);
    const diff = ($('#f-diff') || {}).value || 'mixed';
    startSession(el.getAttribute('data-id'), el.getAttribute('data-mode') || 'exam', topic, count, diff);
  },
  'pick-opt'(el) {
    if (!ui.exam || ui.exam.revealed) return;
    ui.exam.answers[ui.exam.i] = Number(el.getAttribute('data-i'));
    render();
  },
  'reveal-q'() {
    if (!ui.exam) return;
    ui.exam.revealed = true;
    render();
  },
  'next-q'() {
    if (!ui.exam) return;
    const ex = ui.exam;
    ex.revealed = false;
    if (ex.i + 1 >= ex.questions.length) {
      ex.done = true;
      ex.score = ex.questions.reduce((a, q, i) => a + (ex.answers[i] === q.answer ? 1 : 0), 0);
      addExamResult(ex.childId, {
        subject: 'فيزياء',
        title: ex.topic ? ex.topic.name : 'تحدي قصير',
        score: ex.score,
        total: ex.questions.length,
        topicId: ex.topic ? ex.topic.id : null,
      });
      const c = childById(ex.childId);
      if (c) {
        c.sessions = c.sessions || [];
        c.sessions.unshift({ date: today(), title: ex.topic ? ex.topic.name : 'تحدي', score: ex.score, total: ex.questions.length });
        store.save();
      }
    } else {
      ex.i += 1;
    }
    render();
  },
  'exit-exam'() {
    ui.exam = null;
    const id = store.state.activeChildId;
    nav('#/child/' + id);
  },
  again(el) {
    const id = el.getAttribute('data-id');
    const mode = el.getAttribute('data-mode');
    ui.exam = null;
    nav('#' + (mode === 'exam' ? '/exam/' : '/session/') + id);
    render();
  },
  'send-chat'(el) {
    const inp = $('#chat-input');
    sendChat(el.getAttribute('data-id'), inp ? inp.value : '');
  },
  chip(el) {
    sendChat(el.getAttribute('data-id'), el.getAttribute('data-text'));
  },
  'open-hw'(el) {
    const id = el.getAttribute('data-id');
    ui.hw = null;
    nav('#/homework/' + id);
  },
  'pick-hw'() {
    const inp = $('#hw-file');
    if (inp) inp.click();
  },
};

async function startSession(childId, mode, topicId, count, difficulty) {
  const child = childById(childId);
  const topics = topicsForGrade(child.gradeId);
  const topic = topics.find((t) => t.id === topicId) || topics[Math.floor(Date.now() / 86400000) % topics.length];
  const n = count || (mode === 'exam' ? 10 : 5);
  ui.exam = { childId, mode, loading: true, questions: [], answers: [], i: 0, revealed: false, topic, source: 'demo', score: 0 };
  nav('#' + (mode === 'exam' ? '/exam/' : '/session/') + childId);
  render();
  const res = await makeExam({ child, topicId: topic.id, count: n, difficulty: difficulty || 'mixed' });
  ui.exam = {
    childId,
    mode,
    loading: false,
    questions: res.questions,
    answers: [],
    i: 0,
    revealed: false,
    topic: res.topic,
    source: res.source,
    score: 0,
    done: false,
  };
  render();
}
