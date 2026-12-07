/* TAALIM — الألعاب: ألعاب المنهج + ألعاب المهارات الذهنية
   النتائج بتتحفظ في child.skills = { memory:{plays,best,last,at}, ... }
*/

import { esc, nav, toast, ui, render } from './ui.js';
import { store, childById, gradeName, today } from './store.js';
import { subjectsForGrade } from './data.js';
import { makeExam, makeTrueFalse } from './ai.js';
import { apiLessons } from './server.js';

/* ---------------- المهارات الخمس ---------------- */
export const SKILLS = [
  { id: 'memory', name: 'الذاكرة العاملة', e: '🧠', desc: 'تفتكر اللي شفته قبل كده' },
  { id: 'focus', name: 'التركيز', e: '🎯', desc: 'تلاقي المختلف بسرعة' },
  { id: 'logic', name: 'التفكير المنطقي', e: '🧩', desc: 'تكمّل النمط الصح' },
  { id: 'speed', name: 'السرعة الذهنية', e: '⚡', desc: 'حساب سريع تحت الوقت' },
  { id: 'order', name: 'الترتيب والتخطيط', e: '🗂️', desc: 'تعرف الخطوة اللي بعدها' },
];

const GAMES = {
  lightning: { id: 'lightning', name: 'تحدي البرق', e: '⚡', kind: 'curriculum', desc: '٥ أسئلة من درسك وكل سؤال له وقت', secs: 15 },
  truefalse: { id: 'truefalse', name: 'صح ولا غلط', e: '✅', kind: 'curriculum', desc: 'جمل من الدرس — صح ولا غلط', secs: 12 },
  memory: { id: 'memory', name: 'ذاكرة سريعة', e: '🧠', kind: 'skill', skill: 'memory', desc: 'شوف المجموعة، وبعدين افتكر', secs: 0 },
  focus: { id: 'focus', name: 'عين الصقر', e: '🎯', kind: 'skill', skill: 'focus', desc: 'دوس على المختلف', secs: 10 },
  logic: { id: 'logic', name: 'كمّل النمط', e: '🧩', kind: 'skill', skill: 'logic', desc: 'الأرقام ماشية بنظام — كمّله', secs: 20 },
  speed: { id: 'speed', name: 'حساب سريع', e: '⚡', kind: 'skill', skill: 'speed', desc: 'عمليات حسابية في ثواني', secs: 8 },
  order: { id: 'order', name: 'رتّب خطواتك', e: '🗂️', kind: 'skill', skill: 'order', desc: 'إيه الخطوة اللي بتيجي بعدها؟', secs: 15 },
};

const lessonCache = {};

/* ---------------- أدوات ---------------- */
function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
function pick(a) {
  return a[Math.floor(Math.random() * a.length)];
}
function uniq(a) {
  return [...new Set(a)];
}
function subjectOf(child) {
  const subjects = subjectsForGrade(child.gradeId);
  return subjects.find((x) => x.id === child.subjectId) || subjects[0];
}
function skillOf(child, id) {
  return ((child.skills || {})[id] || { plays: 0, best: 0, last: 0 });
}

/* ---------------- مولّدات ألعاب المهارات ---------------- */
function genMemory(n = 4) {
  const pool = ['🍎', '🚗', '⭐', '🌙', '🐟', '🎈', '🔑', '🌻', '📚', '⚽', '🍌', '🕰️'];
  const rounds = [];
  for (let r = 0; r < n; r++) {
    const shown = shuffle(pool).slice(0, 5);
    const other = pick(pool.filter((x) => !shown.includes(x)));
    rounds.push({
      show: shown,
      prompt: 'إيه اللي مكانش موجود في المجموعة؟',
      options: shuffle(uniq([other, ...shown.slice(0, 3)])).map((t) => ({ text: t, ok: t === other })),
      note: 'ركّز على العناصر الأول، وبعدها اختار الغريب.',
    });
  }
  return rounds;
}

function genFocus(n = 5) {
  const pairs = [
    ['🔵', '🟣'], ['🟢', '🟡'], ['⬛', '⬜'], ['🔺', '🔻'], ['❤️', '💙'], ['🌕', '🌑'], ['🍏', '🍎'], ['🐶', '🐺'],
  ];
  const rounds = [];
  for (let r = 0; r < n; r++) {
    const [same, odd] = pick(pairs);
    const size = 6 + Math.min(4, r);
    const items = Array(size).fill(same);
    const oddIndex = Math.floor(Math.random() * size);
    items[oddIndex] = odd;
    rounds.push({
      prompt: 'دوس على الشكل المختلف',
      grid: true,
      options: items.map((t, i) => ({ text: t, ok: i === oddIndex })),
      note: 'بص على الشكل كله مرة واحدة، عينك هتلقط المختلف لوحدها.',
    });
  }
  return rounds;
}

function genLogic(n = 5) {
  const rounds = [];
  for (let r = 0; r < n; r++) {
    const start = 2 + Math.floor(Math.random() * 9);
    const step = 2 + Math.floor(Math.random() * 6);
    const seq = [start, start + step, start + 2 * step, start + 3 * step];
    const answer = start + 4 * step;
    const distract = uniq([answer + step, answer - step, answer + 1, answer - 2]).filter((x) => x !== answer);
    rounds.push({
      prompt: `${seq.join(' ، ')} ، ؟`,
      options: shuffle([answer, ...distract.slice(0, 3)]).map((v) => ({ text: String(v), ok: v === answer })),
      note: `الفرق بين كل رقم واللي بعده ${step}.`,
    });
  }
  return rounds;
}

function genSpeed(n = 6) {
  const rounds = [];
  for (let r = 0; r < n; r++) {
    const op = pick(['+', '-', '×']);
    let a = 2 + Math.floor(Math.random() * 12);
    let b = 2 + Math.floor(Math.random() * 9);
    if (op === '-' && b > a) [a, b] = [b, a];
    if (op === '×') {
      a = 2 + Math.floor(Math.random() * 9);
      b = 2 + Math.floor(Math.random() * 7);
    }
    const answer = op === '+' ? a + b : op === '-' ? a - b : a * b;
    const distract = uniq([answer + 1, answer - 1, answer + 2, answer - 2, answer + 10]).filter((x) => x !== answer && x >= 0);
    rounds.push({
      prompt: `${a} ${op} ${b} = ؟`,
      options: shuffle([answer, ...distract.slice(0, 3)]).map((v) => ({ text: String(v), ok: v === answer })),
      note: 'متستعجلش في القراءة، بس خلّيك سريع في الحساب.',
    });
  }
  return rounds;
}

function genOrder(n = 4) {
  const seqs = [
    ['تحط المية في الكوباية', 'تحط السكر', 'تحرّك بالمعلقة', 'تشرب'],
    ['تفتح الكتاب', 'تقرأ الدرس', 'تحل التمرين', 'تراجع إجاباتك'],
    ['تحضّر الأدوات', 'تعمل التجربة', 'تسجّل النتيجة', 'تنضّف مكانك'],
    ['تكتب اسمك', 'تقرأ الأسئلة كلها', 'تجاوب سؤال سؤال', 'تراجع الورقة'],
    ['تشحن الموبايل', 'تفتح التطبيق', 'تعمل الدرس', 'تاخد بريك'],
    ['تغسل إيديك', 'تحضّر المكونات', 'تطبخ', 'تغسل الأطباق'],
  ];
  const rounds = [];
  const used = shuffle(seqs).slice(0, n);
  for (const seq of used) {
    const i = Math.floor(Math.random() * (seq.length - 1));
    const answer = seq[i + 1];
    const others = shuffle(seq.filter((x) => x !== answer && x !== seq[i])).slice(0, 3);
    rounds.push({
      prompt: `بعد «${seq[i]}» إيه الخطوة اللي بتيجي؟`,
      options: shuffle([answer, ...others]).map((t) => ({ text: t, ok: t === answer })),
      note: 'فكّر في الترتيب الطبيعي للحاجات.',
    });
  }
  return rounds;
}

const GEN = { memory: genMemory, focus: genFocus, logic: genLogic, speed: genSpeed, order: genOrder };

/* ---------------- نتائج ---------------- */
function saveResult(childId, gameId, correct, total) {
  const game = GAMES[gameId];
  const pct = total ? Math.round((correct / total) * 100) : 0;
  store.set((s) => {
    const c = s.children.find((x) => x.id === childId);
    if (!c) return;
    c.xp = (c.xp || 0) + correct * 5;
    if (game.kind === 'skill') {
      c.skills = c.skills || {};
      const cur = c.skills[game.skill] || { plays: 0, best: 0, last: 0 };
      c.skills[game.skill] = { plays: (cur.plays || 0) + 1, best: Math.max(cur.best || 0, pct), last: pct, at: today() };
    }
  });
}

/* ---------------- شاشة الألعاب ---------------- */
export function viewGames(childId) {
  const child = childById(childId) || store.state.children[0];
  if (!child) return { html: `<div class="app"><div class="empty"><span class="e">👋</span>مفيش حساب طالب.</div></div>` };
  const subject = subjectOf(child);
  const lkey = child.gradeId + ':' + subject.id;
  const lessons = lessonCache[lkey];
  const lesson = (lessons && lessons[0]) || null;

  const card = (g) => {
    const sk = g.kind === 'skill' ? skillOf(child, g.skill) : null;
    const badge = sk && sk.best ? `<span class="g-best">أحسن ${sk.best}%</span>` : '';
    const sub = g.kind === 'curriculum' && lesson ? `درس: ${esc(lesson.title)}` : esc(g.desc);
    return `<button class="gcard" data-act="start-game" data-id="${child.id}" data-game="${g.id}">
      <span class="g-ic">${g.e}</span>
      <span class="g-tx"><b>${esc(g.name)}</b><span>${sub}</span></span>
      ${badge}
    </button>`;
  };

  return {
    html: `<div class="app student">
      <div class="games-top">
        <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="#/child/${child.id}">→</button>
        <div style="flex:1">
          <div class="lt-kicker">${esc(gradeName(child.gradeId))} · ${esc(subject.name)}</div>
          <h1>ألعاب تعلّيم 🎮</h1>
        </div>
      </div>

      <div class="section-head" style="padding:6px 18px 8px"><h2>ألعاب المنهج</h2><span class="link">من درسك</span></div>
      <div class="games-list">${card(GAMES.lightning)}${card(GAMES.truefalse)}</div>

      <div class="section-head" style="padding:14px 18px 8px"><h2>المهارات الذهنية</h2><span class="link">٥ ألعاب</span></div>
      <div class="games-list">
        ${SKILLS.map((sk) => {
          const g = Object.values(GAMES).find((x) => x.skill === sk.id);
          return card(g);
        }).join('')}
      </div>

      <div class="section"><div class="note" style="text-align:center">كل لعبة بتديك نقاط — ونتيجة كل مهارة بتظهر لولي أمرك.</div></div>
      ${tabbarGame(child.id)}
    </div>`,
    after: () => {
      if (lessonCache[lkey] === undefined) {
        apiLessons(child.gradeId, subject.id)
          .then((d) => {
            lessonCache[lkey] = d.lessons || [];
            render();
          })
          .catch(() => {
            lessonCache[lkey] = [];
            render();
          });
      }
    },
  };
}

function tabbarGame(childId) {
  const items = [
    { id: 'home', e: '🏠', n: 'بيتي', to: '#/child/' + childId },
    { id: 'games', e: '🎮', n: 'ألعاب', to: '#/games/' + childId },
    { id: 'tutor', e: '🤖', n: 'مستر تعلّيم', to: '#/tutor/' + childId },
    { id: 'report', e: '📊', n: 'حكايتي', to: '#/report/' + childId },
  ];
  return `<nav class="tabbar">${items
    .map((i) => `<button data-act="go" data-to="${i.to}" class="${i.id === 'games' ? 'on' : ''}"><span class="e">${i.e}</span>${i.n}</button>`)
    .join('')}</nav>`;
}

/* ---------------- شاشة اللعب ---------------- */
let tick = null;
function stopTick() {
  if (tick) clearInterval(tick);
  tick = null;
}

function startTick(onEnd) {
  stopTick();
  const g = ui.game;
  if (!g || !g.secs) return;
  tick = setInterval(() => {
    const cur = ui.game;
    if (!cur || cur.phase !== 'play') return stopTick();
    cur.tLeft -= 1;
    const el = document.querySelector('.g-time');
    if (el) el.textContent = cur.tLeft > 0 ? cur.tLeft + ' ث' : 'خلص الوقت';
    if (cur.tLeft <= 0) {
      stopTick();
      ui.game.picked = -1;
      ui.game.revealed = true;
      render();
    }
  }, 1000);
}

export function viewGame(childId, gameId) {
  const child = childById(childId) || store.state.children[0];
  const game = GAMES[gameId];
  if (!child || !game) return { html: `<div class="app"><div class="empty"><span class="e">🎮</span>اللعبة دي مش موجودة.</div></div>` };
  const st = ui.game;

  if (!st || st.gameId !== gameId || st.childId !== child.id) {
    return {
      html: `<div class="app student"><div class="adm-load">بنجهّز اللعبة…</div></div>`,
      after: () => {
        if (!ui.game || ui.game.gameId !== gameId) startGame(child, game);
      },
    };
  }

  if (st.phase === 'loading') {
    return { html: `<div class="app student"><div class="adm-load">بنجهّز اللعبة…</div></div>` };
  }

  if (st.phase === 'done') return { html: resultView(child, game, st) };

  const round = st.rounds[st.i] || { prompt: '', options: [] };
  const pct = Math.round((st.i / st.rounds.length) * 100);
  const timer = game.secs ? `<span class="g-time">${st.tLeft} ث</span>` : '';

  return {
    html: `<div class="app student">
      <div class="game-top">
        <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="quit-game">✕</button>
        <div style="flex:1">
          <div class="lt-kicker">${esc(game.name)}</div>
          <h1>${st.i + 1} / ${st.rounds.length}</h1>
        </div>
        ${timer}
      </div>
      <div class="g-bar"><i style="width:${pct}%"></i></div>

      <div class="game-card">
        ${round.show ? `<div class="g-show">${round.show.map((s) => `<span>${s}</span>`).join('')}</div>` : ''}
        <div class="gq">${esc(round.prompt)}</div>
        <div class="gopts ${round.grid ? 'grid' : ''}">
          ${round.options
            .map(
              (o, i) =>
                `<button class="gopt ${st.revealed && o.ok ? 'ok' : ''} ${st.revealed && st.picked === i && !o.ok ? 'no' : ''}" data-act="answer-game" data-i="${i}" ${st.revealed ? 'disabled' : ''}>${esc(o.text)}</button>`
            )
            .join('')}
        </div>
        ${st.revealed ? `<div class="g-note">${round.note ? esc(round.note) : ''}</div>` : ''}
        ${st.revealed ? `<button class="btn btn-primary" data-act="next-round">${st.i + 1 >= st.rounds.length ? 'شوف نتيجتك' : 'اللي بعده'}</button>` : ''}
      </div>
      ${tabbarGame(child.id)}
    </div>`,
  };
}

function resultView(child, game, st) {
  const total = st.rounds.length;
  const pct = total ? Math.round((st.correct / total) * 100) : 0;
  const stars = pct >= 85 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  const sk = game.kind === 'skill' ? skillOf(child, game.skill) : null;
  return `<div class="app student">
    <div class="game-top">
      <button class="icon-btn" style="background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.3);color:#fff" data-act="go" data-to="#/games/${child.id}">→</button>
      <div style="flex:1"><div class="lt-kicker">${esc(game.name)}</div><h1>خلصت 🎉</h1></div>
    </div>
    <div class="game-card">
      <div class="g-stars">${stars}</div>
      <div class="g-score">${st.correct} / ${total}</div>
      <div class="gq">${pct >= 85 ? 'مستوى عالي جدًا — برافو عليك!' : pct >= 60 ? 'شغل حلو — كمّل كده.' : 'بداية كويسة، جرّب تاني وهتلاقي نفسك أحسن.'}</div>
      <div class="g-earn">+${st.correct * 5} نقطة</div>
      ${sk ? `<div class="g-note">أحسن نتيجة في المهارة دي: ${sk.best || 0}%</div>` : ''}
      <button class="btn btn-primary" data-act="start-game" data-id="${child.id}" data-game="${game.id}">لعبة تانية</button>
      <button class="btn btn-line" data-act="go" data-to="#/games/${child.id}" style="margin-top:8px">كل الألعاب</button>
    </div>
    ${tabbarGame(child.id)}
  </div>`;
}

/* ---------------- تشغيل لعبة ---------------- */
async function startGame(child, game) {
  ui.game = { gameId: game.id, childId: child.id, phase: 'loading', rounds: [], i: 0, correct: 0, picked: null, revealed: false, tLeft: game.secs || 0, secs: game.secs || 0 };
  stopTick();
  nav('#/game/' + child.id + '/' + game.id);
  render();

  let rounds = [];
  if (game.kind === 'skill') {
    rounds = GEN[game.skill]();
  } else {
    const subject = subjectOf(child);
    const lkey = child.gradeId + ':' + subject.id;
    const lessons = lessonCache[lkey] || [];
    const lesson = lessons[0] || { id: subject.id, title: subject.name };
    if (game.id === 'lightning') {
      const res = await makeExam({
        child,
        topicId: lesson.id,
        topicName: lesson.title,
        count: 5,
        difficulty: 'mixed',
        subject: subject.name,
        subjectId: subject.id,
      });
      rounds = (res.questions || []).slice(0, 5).map((q) => ({
        prompt: q.text,
        options: (q.options || []).map((o, i) => ({ text: o, ok: i === q.answer })),
        note: q.explanation || '',
      }));
    } else {
      const items = await makeTrueFalse({
        child,
        lessonTitle: lesson.title,
        lessonText: lesson.text || '',
        subject: subject.name,
        subjectId: subject.id,
        count: 6,
      });
      rounds = (items || []).slice(0, 6).map((it) => ({
        prompt: it.text,
        options: [
          { text: 'صح ✅', ok: !!it.ok },
          { text: 'غلط ❌', ok: !it.ok },
        ],
        note: it.why || '',
      }));
    }
  }

  if (!rounds.length) {
    ui.game = null;
    toast('اللعبة دي محتاجة اتصال بالسيرفر — جرّب تاني');
    nav('#/games/' + child.id);
    return;
  }

  ui.game = { gameId: game.id, childId: child.id, phase: 'play', rounds, i: 0, correct: 0, picked: null, revealed: false, tLeft: game.secs || 0, secs: game.secs || 0 };
  render();
  startTick();
}

export const gameActions = {
  'start-game'(el) {
    const child = childById(el.getAttribute('data-id'));
    const game = GAMES[el.getAttribute('data-game')];
    if (!child || !game) return;
    startGame(child, game);
  },
  'answer-game'(el) {
    const st = ui.game;
    if (!st || st.phase !== 'play' || st.revealed) return;
    const i = Number(el.getAttribute('data-i'));
    const round = st.rounds[st.i];
    const ok = Boolean(round.options[i] && round.options[i].ok);
    stopTick();
    st.picked = i;
    st.revealed = true;
    if (ok) st.correct += 1;
    render();
  },
  'next-round'() {
    const st = ui.game;
    if (!st) return;
    if (st.i + 1 >= st.rounds.length) {
      stopTick();
      const game = GAMES[st.gameId];
      saveResult(st.childId, st.gameId, st.correct, st.rounds.length);
      st.phase = 'done';
      render();
      return;
    }
    st.i += 1;
    st.picked = null;
    st.revealed = false;
    st.tLeft = st.secs || 0;
    render();
    startTick();
  },
  'quit-game'() {
    const st = ui.game;
    stopTick();
    ui.game = null;
    nav(st ? '#/games/' + st.childId : '#/home');
  },
};

/* ---------------- بلوك لولي الأمر ---------------- */
export function skillsBlock(child) {
  const skills = child.skills || {};
  const played = SKILLS.filter((s) => skills[s.id] && skills[s.id].plays);
  if (!played.length) {
    return `<div class="section"><div class="empty-skill">لسه مفيش ألعاب مهارات — أول ما ${esc(child.name)} يلعب هتظهر النتائج هنا.</div></div>`;
  }
  return `<div class="section"><div class="list-card">${SKILLS.map((s) => {
    const v = skills[s.id] || { best: 0, last: 0, plays: 0 };
    return `<div class="list-row">
      <span style="font-size:18px">${s.e}</span>
      <div class="grow">
        <div style="font-size:13.5px;font-weight:700">${esc(s.name)}</div>
        <div class="skill-bar"><i style="width:${Math.max(0, Math.min(100, v.best || 0))}%"></i></div>
      </div>
      <span class="val">${v.best || 0}%</span>
    </div>`;
  }).join('')}</div></div>`;
}
