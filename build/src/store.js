/* TAALIM — الحالة والتخزين (v0: تخزين محلي على الجهاز، بيانات تجريبية) */

import { GRADES, gradeById, DEMO_PARENT, DEMO_CHILDREN, PHYSICS_TOPICS } from './data.js';

const LS = 'taalim.v0.state';

export const store = {
  state: null,
  listeners: [],
  load() {
    try {
      const raw = localStorage.getItem(LS);
      if (raw) {
        this.state = JSON.parse(raw);
      }
    } catch (e) {
      this.state = null;
    }
    if (!this.state) this.state = seed();
    return this.state;
  },
  save() {
    try {
      localStorage.setItem(LS, JSON.stringify(this.state));
    } catch (e) {}
  },
  reset() {
    localStorage.removeItem(LS);
    this.state = seed();
    this.save();
    this.emit();
  },
  emit() {
    this.listeners.forEach((f) => f());
  },
  set(mutator) {
    mutator(this.state);
    this.save();
    this.emit();
  },
};

export function seed() {
  return {
    version: 1,
    parent: null,
    children: [],
    activeChildId: null,
    ui: { studentMode: false },
    chat: {},
    demo: true,
  };
}

export function demoState() {
  const s = seed();
  s.parent = { name: DEMO_PARENT.name, email: DEMO_PARENT.email, createdAt: today() };
  s.children = DEMO_CHILDREN.map((c) => ({
    ...c,
    xp: c.id === 'c1' ? 1240 : 380,
    streak: c.id === 'c1' ? 5 : 2,
    badges: c.id === 'c1' ? ['first', 'streak3', 'exam10'] : ['first'],
    dailyDone: null,
    sessions: [],
  }));
  s.activeChildId = 'c1';
  s.demo = true;
  return s;
}

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysAgo(n) {
  const d = new Date(Date.now() - n * 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  const m = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return `${d.getDate()} ${m[d.getMonth()]}`;
}

/* ---------- أطفال ---------- */
export function addChild({ name, gradeId, curriculum = 'national' }) {
  const id = 'c' + Math.random().toString(36).slice(2, 8);
  const colors = ['royal', 'purple', 'sky'];
  const child = {
    id,
    name: name.trim(),
    gradeId,
    curriculum,
    color: colors[store.state.children.length % colors.length],
    progress: { physics: 0 },
    exams: [],
    homeworks: [],
    xp: 0,
    streak: 0,
    badges: [],
    dailyDone: null,
    sessions: [],
    createdAt: today(),
  };
  store.set((s) => {
    s.children.push(child);
    if (!s.activeChildId) s.activeChildId = id;
  });
  return child;
}

export function updateChildGrade(childId, gradeId) {
  store.set((s) => {
    const c = s.children.find((x) => x.id === childId);
    if (c) c.gradeId = gradeId;
  });
}

export function childById(id) {
  return store.state.children.find((c) => c.id === id);
}

export function gradeName(id) {
  return gradeById(id).name;
}

/* ---------- نتائج ---------- */
export function addExamResult(childId, { subject, title, score, total, topicId }) {
  store.set((s) => {
    const c = s.children.find((x) => x.id === childId);
    if (!c) return;
    c.exams.unshift({ id: 'e' + Date.now(), date: today(), subject, title, score, total });
    c.xp += score * 10;
    if (topicId && c.progress[topicId] !== undefined) {
      c.progress[topicId] = Math.min(100, Math.round(c.progress[topicId] + (score / total) * 12));
    }
    if (!c.dailyDone) c.dailyDone = today();
    if (!c.badges.includes('first')) c.badges.push('first');
    if (c.exams.length >= 5 && !c.badges.includes('exam5')) c.badges.push('exam5');
  });
}

export function addHomeworkResult(childId, { subject, title, score, total }) {
  store.set((s) => {
    const c = s.children.find((x) => x.id === childId);
    if (!c) return;
    c.homeworks.unshift({ id: 'h' + Date.now(), date: today(), subject, title, score, total });
    c.xp += 25;
  });
}

/* ---------- تحفيز ---------- */
export function levelOf(xp) {
  const level = Math.floor(xp / 500) + 1;
  const inLevel = xp % 500;
  return { level, inLevel, need: 500, pct: Math.round((inLevel / 500) * 100) };
}

export const BADGES = [
  { id: 'first', e: '🌱', n: 'أول خطوة' },
  { id: 'streak3', e: '🔥', n: '3 أيام ورا بعض' },
  { id: 'streak7', e: '⚡', n: 'أسبوع كامل' },
  { id: 'exam5', e: '🎯', n: '5 تحديات' },
  { id: 'hw3', e: '📸', n: '3 واجبات' },
  { id: 'perfect', e: '🏆', n: 'نتيجة كاملة' },
];

/* ---------- التقرير ---------- */
export function weeklyReport(child) {
  const since = daysAgo(7);
  const exams = child.exams.filter((e) => e.date >= since);
  const hw = child.homeworks.filter((h) => h.date >= since);
  const scored = exams.reduce((a, e) => a + e.score, 0);
  const total = exams.reduce((a, e) => a + e.total, 0);
  const avg = total ? Math.round((scored / total) * 100) : 0;
  const subjects = {};
  exams.forEach((e) => {
    subjects[e.subject] = subjects[e.subject] || { s: 0, t: 0 };
    subjects[e.subject].s += e.score;
    subjects[e.subject].t += e.total;
  });
  const perSubject = Object.entries(subjects).map(([name, v]) => ({
    name,
    pct: Math.round((v.s / v.t) * 100),
    s: v.s,
    t: v.t,
  }));
  const physicsPct = child.progress.physics || 0;
  const weak = perSubject.filter((p) => p.pct < 70).map((p) => p.name);
  return {
    from: since,
    to: today(),
    exams,
    hw,
    avg,
    count: exams.length,
    hwCount: hw.length,
    perSubject,
    physicsPct,
    weak,
    strong: perSubject.filter((p) => p.pct >= 80).map((p) => p.name),
  };
}

export function topicsForGrade(gradeId) {
  /* البذرة الحالية: فيزياء تالتة ثانوي. الهيكل بيستحمل أي صف. */
  if (gradeId === 's3') return PHYSICS_TOPICS;
  return PHYSICS_TOPICS.slice(0, 3);
}

export function gradeOptions() {
  return GRADES.map((g) => ({ id: g.id, name: g.name, stage: g.stage }));
}
