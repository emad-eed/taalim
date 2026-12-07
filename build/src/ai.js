/* TAALIM — طبقة الذكاء الاصطناعي
   المسار الكامل جاهز: لما مفتاح التشغيل يتحط على السيرفر (متغير بيئة AI_API_KEY)
   كل حاجة بتشتغل فوراً من غير تغيير كود. لحد ساعتها التطبيق بيشتغل بوضع تجريبي
   واضح في الواجهة، وبيستخدم محتوى البذرة.

   الاتصال بالسيرفر: POST /api/ai  {kind, payload}  →  {ok, data}
   kinds: "chat" | "exam" | "homework"
*/

import { QUESTION_BANK, PHYSICS_TOPICS } from './data.js';
import { TONE } from './tone.js';

const LS_KEY = 'taalim.ai.key';
const LS_BASE = 'taalim.ai.base';

export function aiStatus() {
  const env = window.TAALIM_ENV || {};
  if (env.hasServerKey) return { mode: 'server', on: true, label: 'متصل' };
  if (localStorage.getItem(LS_KEY)) return { mode: 'browser', on: true, label: 'متصل (مفتاح على الجهاز)' };
  return { mode: 'off', on: false, label: 'وضع تجريبي' };
}

export function setLocalKey(key) {
  if (key) localStorage.setItem(LS_KEY, key.trim());
  else localStorage.removeItem(LS_KEY);
}
export function getLocalKey() {
  return localStorage.getItem(LS_KEY) || '';
}
export function setLocalBase(url) {
  if (url) localStorage.setItem(LS_BASE, url.trim());
  else localStorage.removeItem(LS_BASE);
}
export function getLocalBase() {
  return localStorage.getItem(LS_BASE) || 'https://api.openai.com/v1/chat/completions';
}

/* ---------- نداء المزوّد ---------- */
async function callServer(kind, payload) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ kind, payload }),
  });
  if (res.status === 503) {
    const err = new Error('AI_NOT_CONFIGURED');
    err.code = 'AI_NOT_CONFIGURED';
    throw err;
  }
  if (!res.ok) throw new Error('AI_ERROR_' + res.status);
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'AI_ERROR');
  return data.data;
}

async function callBrowser(messages, opts = {}) {
  const key = getLocalKey();
  const base = getLocalBase();
  const body = {
    model: opts.model || localStorage.getItem('taalim.ai.model') || 'gpt-4o-mini',
    messages,
    temperature: opts.temperature ?? 0.6,
  };
  if (opts.json) body.response_format = { type: 'json_object' };
  const res = await fetch(base, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('AI_ERROR_' + res.status);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function ai(kind, payload, messages, opts) {
  const st = aiStatus();
  if (st.mode === 'server') return callServer(kind, payload);
  if (st.mode === 'browser') return callBrowser(messages, opts);
  const e = new Error('AI_NOT_CONFIGURED');
  e.code = 'AI_NOT_CONFIGURED';
  throw e;
}

/* ---------- شخصية مستر تعلّيم ---------- */
export const TUTOR_PERSONA = `أنت «مستر تعلّيم»، المدرس الشخصي على منصة TAALIM، وبتكلم طالب مصري في مرحلة مدرسية.
اتكلم بالعامية المصرية البسيطة، دافي ومشجع، وجمل قصيرة.
قواعد ملزمة:
- عمرك ما توبّخ أو تحرج الطالب. ممنوع كلمة «غلط». استخدم «قربت» و«الجزء ده محتاج نظرة تانية».
- امدح المجهود والخطوات، مش الذكاء.
- اشرح الغلطة كخطوة بتتعلم، مش كفشل.
- لو الطالب تعبان أو غلط كتير: هدّي المستوى، بسّط، وشجّع. متزوّدش الصعوبة.
- ممنوع أي مقارنة بطلاب تانيين أو ترتيب.
- جلسات قصيرة: 5–10 دقايق، خطوة واحدة كل مرة.
- استخدم أمثلة من حياته (موبايل، شاحن، كورة) عشان الفكرة توصل.
- الأرقام بالأرقام العربية الغربية (0-9).`;

function gradeContext(child) {
  return `الطالب اسمه ${child.name}، في ${child.gradeName}، منهج وطني مصري.`;
}

/* ---------- شات ---------- */
export async function tutorChat({ child, history, message }) {
  const messages = [
    { role: 'system', content: TUTOR_PERSONA + '\n' + gradeContext(child) },
    ...history.slice(-8).map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text })),
    { role: 'user', content: message },
  ];
  try {
    const text = await ai('chat', { child: { name: child.name, grade: child.gradeName }, history: history.slice(-8), message }, messages);
    return typeof text === 'string' ? text : text.text || String(text);
  } catch (e) {
    return demoAnswer(message, child);
  }
}

/* ---------- امتحان ---------- */
export async function makeExam({ child, topicId, count = 5, difficulty = 'mixed' }) {
  const topic = PHYSICS_TOPICS.find((t) => t.id === topicId) || PHYSICS_TOPICS[0];
  const messages = [
    { role: 'system', content: TUTOR_PERSONA + '\n' + gradeContext(child) + '\nرجّع JSON بس.' },
    {
      role: 'user',
      content: `اعمل ${count} أسئلة اختيار من متعدد في موضوع «${topic.name}» لمادة الفيزياء، مستوى ${difficulty}.
ارجع JSON بالشكل:
{"questions":[{"text":"...","options":["...","...","...","..."],"answer":0,"explanation":"شرح قصير ودافي"}]}
كل سؤال 4 اختيارات و answer هو رقم الاختيار الصح (0-based). الشرح يوضح الخطوة مش يأكد إنه غلط.`,
    },
  ];
  try {
    const raw = await ai('exam', { grade: child.gradeId, subject: 'physics', topic: topic.name, count, difficulty }, messages, { json: true, temperature: 0.7 });
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const qs = (parsed.questions || []).filter((q) => q.text && Array.isArray(q.options) && q.options.length >= 2);
    if (qs.length) return { questions: qs.slice(0, count), source: 'ai', topic };
  } catch (e) {
    /* fallback */
  }
  return { questions: demoExam(topicId, count, difficulty), source: 'demo', topic };
}

/* ---------- تصحيح واجب ---------- */
export async function correctHomework({ child, imageDataUrl, subject = 'فيزياء' }) {
  const messages = [
    { role: 'system', content: TUTOR_PERSONA + '\n' + gradeContext(child) + '\nرجّع JSON بس.' },
    {
      role: 'user',
      content: [
        { type: 'text', text: `دي صورة واجب ${subject}. صححها بلطف. ارجع JSON:
{"summary":"جملة دافية عن اللي إيده عملته صح","steps":[{"title":"خطوة","ok":true,"note":"ملاحظة قصيرة"}],"score":8,"total":10,"focus":"حاجة واحدة بس يركز عليها بعدين"}` },
        { type: 'image_url', image_url: { url: imageDataUrl } },
      ],
    },
  ];
  try {
    const raw = await ai('homework', { grade: child.gradeId, subject, image: imageDataUrl }, messages, { json: true, temperature: 0.3 });
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (parsed && parsed.steps) return { ...parsed, source: 'ai' };
  } catch (e) {
    /* fallback */
  }
  return demoHomework(child);
}

/* ---------- الوضع التجريبي ---------- */
function demoAnswer(message, child) {
  const m = message.toLowerCase();
  const topic =
    PHYSICS_TOPICS.find((t) => t.keywords.some((k) => m.includes(k))) ||
    PHYSICS_TOPICS.find((t) => m.includes(t.name.slice(0, 6))) ||
    null;

  if (topic) {
    return `سؤال حلو ${child.name} 🌟 خلينا نمسك «${topic.name}» ببساطة:\n\n${topic.summary}\n\nعايز نعمل مثال صغير مع بعض؟ أو أعملك تحدي سريع 5 أسئلة على الجزء ده؟`;
  }
  if (m.includes('امتحان') || m.includes('تحدي') || m.includes('اختبر')) {
    return `تمام ${child.name} 🎯 نبدأ بتحدي قصير 5 أسئلة، 5 دقايق بالكتير. لو حسيت إنه صعب بنهدّي المستوى على طول. جاهز؟`;
  }
  if (m.includes('واجب') || m.includes('صحح')) {
    return `ابعتلي صورة الورقة من الزرار اللي جنب الرسالة 📸 وأنا هشوفها وأقولك اللي عملته صح واللي محتاج نظرة تانية.`;
  }
  return `معاك يا ${child.name} 🙌 احكيلي إحنا في أنهي درس، أو ابعتلي سؤالك زي ما هو وأنا هفككه معاك خطوة خطوة. ولو حابب نبدأ بحاجة خفيفة، قولّي «يلا نلعب».`;
}

function demoExam(topicId, count, difficulty) {
  let pool = QUESTION_BANK.filter((q) => q.topic === topicId);
  if (!pool.length) pool = QUESTION_BANK.slice();
  if (difficulty === 'easy') pool = pool.filter((q) => q.difficulty === 'easy').concat(pool);
  if (difficulty === 'hard') pool = pool.filter((q) => q.difficulty === 'hard').concat(pool);
  const seen = new Set();
  const out = [];
  for (const q of pool) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    out.push({ text: q.text, options: q.options, answer: q.answer, explanation: q.explanation });
    if (out.length >= count) break;
  }
  while (out.length < count) {
    const q = QUESTION_BANK[out.length % QUESTION_BANK.length];
    out.push({ text: q.text, options: q.options, answer: q.answer, explanation: q.explanation });
  }
  return out;
}

function demoHomework(child) {
  return {
    source: 'demo',
    summary: TONE.homeworkGood(),
    steps: [
      { title: 'كتابة المعطيات', ok: true, note: 'المعطيات مكتوبة صح والوحدة مذكورة.' },
      { title: 'اختيار القانون', ok: true, note: 'استخدمت القانون المناسب للدرس.' },
      { title: 'التعويض والحساب', ok: false, note: 'الجزء ده محتاج نظرة تانية: خد بالك من الوحدات وقت الضرب.' },
      { title: 'النتيجة النهائية', ok: true, note: 'النتيجة قريبة جداً، ناقصها خطوة تحويل واحدة.' },
    ],
    score: 8,
    total: 10,
    focus: 'الوحدات والتحويل قبل النتيجة النهائية',
  };
}
