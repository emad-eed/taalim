var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// curriculum.js
var STOP = new Set(
  "\u0641\u064a \u0645\u0646 \u0639\u0644\u0649 \u0639\u0646 \u0627\u0644\u0649 \u0625\u0644\u0649 \u0627\u0644 \u0648 \u064a\u0627 \u0627\u064a\u0647 \u0625\u064a\u0647 \u064a\u0639\u0646\u064a \u0627\u0632\u0627\u064a \u0625\u0632\u0627\u064a \u0644\u064a\u0647 \u0644\u064a\u0634 \u0647\u0648 \u0647\u064a \u0647\u0645 \u0627\u0646\u0627 \u0623\u0646\u0627 \u0627\u0646\u062a \u0623\u0646\u062a \u0627\u062d\u0646\u0627 \u0625\u062d\u0646\u0627 \u062f\u0647 \u062f\u064a \u062f\u0627 \u0643\u062f\u0647 \u0643\u062f\u0627 \u0645\u0639 \u0643\u0627\u0646 \u0643\u0627\u0646\u062a \u064a\u0643\u0648\u0646 \u0628\u062a\u0627\u0639 \u0628\u062a\u0627\u0639\u0629 \u062d\u0627\u062c\u0629 \u062d\u0627\u062c\u0627\u062a \u0645\u0645\u0643\u0646 \u0639\u0627\u064a\u0632 \u0639\u0627\u0648\u0632 \u0639\u0627\u064a\u0632\u0629 \u0639\u0627\u0648\u0632\u0629 \u0627\u0632\u0627\u0649 \u0627\u0632\u0627\u064a \u0644\u064a\u0647 \u0644\u064a\u0629 \u0648\u0644\u0627 \u0644\u0643\u0646 \u0628\u0633 \u0643\u0645\u0627\u0646 \u062a\u0627\u0646\u064a \u062a\u0627\u0646\u064a\u0629 \u0627\u0644\u0627\u0648\u0644 \u0627\u0644\u0623\u0648\u0644".split(" ")
);
function normalizeAr(s) {
  return String(s || "").replace(/[\u064b-\u0652\u0670\u0640]/g, "").replace(/\u0627\u0623\u0644/g, "\u0627\u0644\u0623").replace(/\u0627\u0625\u0644/g, "\u0627\u0644\u0625").replace(/\u0627\u0622\u0644/g, "\u0627\u0644\u0622").replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/[\u0649\u0626]/g, "\u064a").replace(/\u0624/g, "\u0648").toLowerCase();
}
__name(normalizeAr, "normalizeAr");
var BAD_EXACT = /* @__PURE__ */ new Set([
  "\u0627\u0644\u062f\u0631\u0633",
  "\u062f\u0631\u0633",
  "\u062a\u0642\u062f\u064a\u0645",
  "\u0645\u0642\u062f\u0645\u0647",
  "\u0645\u0642\u062f\u0645\u0629",
  "\u062a\u0645\u0627\u0631\u064a\u0646",
  "\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u062f\u0631\u0633",
  "\u0627\u0644\u0648\u062d\u062f\u0647",
  "\u0627\u0644\u0648\u062d\u062f\u0629",
  "\u0627\u0644\u0641\u0635\u0644",
  "\u0627\u0644\u0628\u0627\u0628",
  "\u0645\u062d\u062a\u0648\u0649",
  "\u0627\u0644\u0627\u0647\u062f\u0627\u0641",
  "\u0623\u0647\u062f\u0627\u0641 \u0627\u0644\u062f\u0631\u0633"
]);
var BAD_CHARS = /[\u00d7\u00f7=\u221e\u2208\u211d\u211a\u2124\u221a\[\]{}<>|\\^_~`@#$%*+]/;
function cleanTitle(t) {
  return String(t || "").replace(/\u0627\u0623\u0644/g, "\u0627\u0644\u0623").replace(/\u0627\u0625\u0644/g, "\u0627\u0644\u0625").replace(/\u0627\u0622\u0644/g, "\u0627\u0644\u0622").replace(/\s+/g, " ").trim();
}
__name(cleanTitle, "cleanTitle");
function bareLen(t) {
  return (t.match(/[\p{L}\p{N}]/gu) || []).length;
}
__name(bareLen, "bareLen");
function isBadTitle(t) {
  const s = cleanTitle(t);
  if (!s) return true;
  if (bareLen(s) < 3) return true;
  if (BAD_CHARS.test(s)) return true;
  if (BAD_EXACT.has(s)) return true;
  if (/^[\d\s.,:\-\u2013\u2014]+$/.test(s)) return true;
  return false;
}
__name(isBadTitle, "isBadTitle");
function displayTitles(input) {
  const out = /* @__PURE__ */ new Map();
  const lessons = Array.isArray(input) ? input : input && input.lessons || [];
  const counts = /* @__PURE__ */ new Map();
  const keyOf = /* @__PURE__ */ __name((l) => String(l.bookKey || l.book || "") + "|" + cleanTitle(l.title), "keyOf");
  for (const l of lessons) counts.set(keyOf(l), (counts.get(keyOf(l)) || 0) + 1);
  for (const l of lessons) {
    const t = cleanTitle(l.title);
    const dup = (counts.get(keyOf(l)) || 0) > 1;
    const num = (Number(l.ord) || 0) + 1;
    const pages = l.pages ? " \u00b7 \u0635 " + l.pages : "";
    out.set(l.id, !t || isBadTitle(t) || dup ? `\u0627\u0644\u062f\u0631\u0633 ${num}${pages}` : t);
  }
  return out;
}
__name(displayTitles, "displayTitles");
function tokens(s) {
  return normalizeAr(s).split(/[^0-9a-z\u0621-\u064a]+/g).filter((t) => t.length > 1 && !STOP.has(t));
}
__name(tokens, "tokens");
function scoreChunks(query, chunks, k = 4, index) {
  const q = tokens(query);
  if (!q.length) return [];
  const qPhrase = normalizeAr(query).replace(/\s+/g, " ").trim();
  let pool = chunks;
  if (index) {
    const seen = /* @__PURE__ */ new Set();
    for (const t of q) {
      for (const [term, ids] of Object.entries(index)) {
        if (term === t || term.startsWith(t) || t.startsWith(term)) for (const i of ids) seen.add(i);
      }
    }
    if (seen.size) pool = [...seen].map((i) => chunks[i]).filter(Boolean);
  }
  const scored = [];
  for (const c of pool) {
    const text = normalizeAr(c.text + " " + (c.lessonTitle || ""));
    const toks = new Set(tokens(text));
    let score = 0;
    for (const t of q) {
      if (toks.has(t)) score += 3;
      else if ([...toks].some((x) => x.startsWith(t) || t.startsWith(x))) score += 1;
    }
    if (qPhrase.length > 6 && text.includes(qPhrase)) score += 6;
    if (score > 0) scored.push({ ...c, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, k);
}
__name(scoreChunks, "scoreChunks");
var CACHE_TTL = 2592e3;
async function cacheTag(env) {
  if (!env || !env.TAALIM_KV) return "v1";
  try {
    const t = await env.TAALIM_KV.get("curr:tag");
    return t || "v1";
  } catch (e) {
    return "v1";
  }
}
__name(cacheTag, "cacheTag");
function cacheKeyList(tag, g, s) {
  return "ll:" + tag + ":" + g + ":" + s;
}
__name(cacheKeyList, "cacheKeyList");
function cacheKeyLesson(tag, id) {
  return "lc:" + tag + ":" + id;
}
__name(cacheKeyLesson, "cacheKeyLesson");
async function kvGetJSON(env, key) {
  if (!env || !env.TAALIM_KV) return null;
  try {
    const raw = await env.TAALIM_KV.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}
__name(kvGetJSON, "kvGetJSON");
function kvPutJSON(env, key, val) {
  if (!env || !env.TAALIM_KV) return;
  try {
    const p = env.TAALIM_KV.put(key, JSON.stringify(val), { expirationTtl: CACHE_TTL }).catch(() => {
    });
    if (env.__ctx && env.__ctx.waitUntil) env.__ctx.waitUntil(p);
  } catch (e) {
  }
}
__name(kvPutJSON, "kvPutJSON");
async function loadPack(env, gradeId, subjectId) {
  if (!env || !env.TAALIM_KV || !gradeId || !subjectId) return null;
  const tag = await cacheTag(env);
  const tagged = await kvGetJSON(env, "curr:" + tag + ":" + gradeId + ":" + subjectId);
  if (tagged) return tagged;
  return await kvGetJSON(env, `curr:${gradeId}:${subjectId}`);
}
__name(loadPack, "loadPack");
function ftsQuery(query) {
  const parts = [];
  for (const t of tokens(query)) {
    const forms = /* @__PURE__ */ new Set([t]);
    if (t.startsWith("\u0648\u0627\u0644")) forms.add(t.slice(3));
    if (t.startsWith("\u0627\u0644")) forms.add(t.slice(2));
    if (t.startsWith("\u0648")) forms.add(t.slice(1));
    for (const f of forms) if (f.length > 1) parts.push(f + "*");
  }
  return [...new Set(parts)].join(" OR ");
}
__name(ftsQuery, "ftsQuery");
async function searchCurriculum(env, { gradeId, subjectId, query, k = 4 }) {
  if (env && env.TAALIM_DB && tokens(query).length) {
    try {
      const fts = ftsQuery(query);
      const res = await env.TAALIM_DB.prepare(
        `SELECT c.id, c.lesson_id, COALESCE(l.title_display, l.title) AS lesson_title, c.text,
                bm25(chunks_fts) AS rank
           FROM chunks_fts f
           JOIN chunks c ON c.rid = f.rowid
           JOIN lessons l ON l.id = c.lesson_id
          WHERE chunks_fts MATCH ?1 AND c.grade_id = ?2 AND c.subject_id = ?3
          ORDER BY rank LIMIT ?4`
      ).bind(fts, gradeId, subjectId, k).all();
      const rows = res && res.results || [];
      const clean = rows.filter((r) => readability(r.text).ok);
      if (clean.length) {
        return clean.map((r) => ({
          id: r.id,
          lessonId: r.lesson_id,
          lessonTitle: r.lesson_title,
          text: r.text
        }));
      }
    } catch (e) {
    }
  }
  const pack = await loadPack(env, gradeId, subjectId);
  if (!pack) return [];
  const titles = displayTitles(pack);
  return scoreChunks(query, pack.chunks || [], k, pack.index).map((r) => ({
    ...r,
    lessonTitle: titles.get(r.lessonId) || cleanTitle(r.lessonTitle)
  }));
}
__name(searchCurriculum, "searchCurriculum");
async function lessonsFor(env, { gradeId, subjectId }) {
  if (!gradeId || !subjectId) return [];
  const tag0 = await cacheTag(env);
  const cachedList = await kvGetJSON(env, cacheKeyList(tag0, gradeId, subjectId));
  if (cachedList && Array.isArray(cachedList.lessons) && cachedList.lessons.length) return cachedList.lessons;
  if (env && env.TAALIM_DB) {
    try {
      const res = await env.TAALIM_DB.prepare(
        `SELECT l.id, COALESCE(l.title_display, l.title) AS title, l.ord, l.term, l.system, l.pages, l.book,
                (SELECT count(*) FROM chunks c WHERE c.lesson_id = l.id) AS chunks
           FROM lessons l
           LEFT JOIN lesson_health h ON h.lesson_id = l.id
          WHERE l.grade_id = ?1 AND l.subject_id = ?2
            AND (COALESCE(h.readable_chars, 0) >= 200 OR COALESCE(l.pages_ok, 0) = 1)
          ORDER BY l.book, l.ord, l.id`
      ).bind(gradeId, subjectId).all();
      if (res) {
        const rows0 = res.results || [];
        if (rows0.length) kvPutJSON(env, cacheKeyList(tag0, gradeId, subjectId), { lessons: rows0, ts: Date.now() });
        return rows0;
      }
    } catch (e) {
      env.__dbDown = true;
    }
  }
  const pack = await loadPack(env, gradeId, subjectId);
  if (!pack) return [];
  const titles = displayTitles(pack);
  return (pack.lessons || []).map((l) => ({
    id: l.id,
    title: titles.get(l.id) || cleanTitle(l.title),
    ord: l.ord,
    chunks: (pack.chunks || []).filter((c) => c.lessonId === l.id).length
  }));
}
__name(lessonsFor, "lessonsFor");
var AR_L = /[\u0621-\u064a]/g;
var LAT_L = /[A-Za-z]/g;
function displayClean(text) {
  const rawStr = String(text || "");
  const arAll = (rawStr.match(/[\u0621-\u064a]/g) || []).length;
  const latAll = (rawStr.match(/[A-Za-z]/g) || []).length;
  if (latAll > arAll) {
    return rawStr.replace(/[\u200b-\u200f\u202a-\u202e\u00a0]/g, " ").replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  }
  const keepDia = false;
  let t = String(text || "").replace(/\u0627\u0627\u0644/g, "\u0627\u0644\u0627").replace(/\u0627\u0623\u0644/g, "\u0627\u0644\u0623").replace(/\u0627\u0625\u0644/g, "\u0627\u0644\u0625").replace(/\u0627\u0622\u0644/g, "\u0627\u0644\u0622").replace(keepDia ? /\u0640/g : /[\u064b-\u0652\u0670\u0640]/g, "").replace(/[\u200b-\u200f\u202a-\u202e\u00a0]/g, " ").replace(/[\u00a9\u00ae\u2122\u00b0\u2022\u25c6\u25a0\u25a1\u25aa\u25ab\u25cf\u25cb\u00a5\u00a3\u20ac]/g, " ");
  t = t.split("\n").map(
    (line) => line.split(/\s+/).filter((tok) => {
      if (!tok) return false;
      if ((tok.match(LAT_L) || []).length > 0) return false;
      const ar = (tok.match(AR_L) || []).length;
      if (ar === 0 && !/[0-9]/.test(tok)) return false;
      return true;
    }).join(" ")
  ).filter((l) => (l.match(AR_L) || []).length >= 8).join("\n");
  return t.replace(/[ \t]{2,}/g, " ").trim();
}
__name(displayClean, "displayClean");
var AR_LETTERS = /[\u0621-\u064a]/g;
var AR_DIACRITICS = /[\u064b-\u0652\u0670\u0640]/g;
var LATIN = /[A-Za-z]/g;
function readability(text) {
  const t = String(text || "");
  const arabic = (t.match(AR_LETTERS) || []).length;
  const latin = (t.match(LATIN) || []).length;
  const dia = (t.match(AR_DIACRITICS) || []).length;
  const letters = arabic + latin;
  const ratio = letters ? arabic / letters : 0;
  const diaRatio = arabic ? dia / arabic : 0;
  const ok = arabic >= 120 && ratio >= 0.95 && latin / Math.max(1, t.length) <= 0.01;
  return { ok, arabic, latin, diacritics: dia, ratio: Number(ratio.toFixed(3)), diaRatio: Number(diaRatio.toFixed(3)) };
}
__name(readability, "readability");
function readableChunks(chunks) {
  const list = [];
  let chars = 0;
  for (const c of chunks || []) {
    const clean = displayClean(c.text);
    const arC = (clean.match(/[\u0621-\u064a]/g) || []).length;
    const latC = (clean.match(/[A-Za-z]/g) || []).length;
    if (latC > 0 && latC / Math.max(1, latC + arC) >= 0.3) {
      if (clean.length >= 60) {
        list.push({ ...c, text: clean, raw: c.text });
        chars += clean.length;
      }
      continue;
    }
    const v = readability(clean);
    let ok = v.ok;
    if (!ok) {
      const arC2 = (clean.match(/[\u0621-\u064a]/g) || []).length;
      const latC2 = (clean.match(/[A-Za-z]/g) || []).length;
      const digits = (clean.match(/[0-9\u0660-\u0669]/g) || []).length;
      const mathsym = (clean.match(/[\u221a\u00b3\u00b2\u2074\u2075\u2208\u2209\u2264\u2265\u00d7\u00f7\u00b1\u2248\u2260\u2282\u2283\u222a\u2229\u2205\u221e\u03c0\u00b0\u2032\u2033\u2044]/g) || []).length;
      const garbage = (clean.match(/\ufffd/g) || []).length;
      const dense = (arC2 + digits + mathsym) / Math.max(1, clean.length);
      ok = arC2 >= 60 && arC2 / Math.max(1, arC2 + latC2) >= 0.85 && garbage === 0 && dense >= 0.45;
    }
    if (!ok) continue;
    const text = clean;
    list.push({ ...c, text, raw: c.text });
    chars += text.length;
  }
  const dedup = [];
  for (const c of list) {
    const text = c.text;
    if (!dedup.length) {
      dedup.push(c);
      continue;
    }
    const prev = dedup[dedup.length - 1];
    const prevText = prev.text;
    let add = text;
    const maxLen = Math.min(prevText.length, add.length, 600);
    for (let len = maxLen; len >= 40; len--) {
      if (prevText.slice(-len) === add.slice(0, len)) {
        add = add.slice(len).trim();
        break;
      }
    }
    if (add && prevText) {
      const lastPrev = prevText.slice(-1);
      const firstAdd = add.slice(0, 1);
      const isLetter = /* @__PURE__ */ __name((ch) => /[A-Za-z\u0621-\u064a]/.test(ch), "isLetter");
      if (isLetter(lastPrev) && isLetter(firstAdd)) {
        const sp = add.search(/\s/);
        add = sp > 0 ? add.slice(sp + 1).trim() : "";
      }
    }
    const norm = add.replace(/\s+/g, " ").trim();
    if (norm.length < 40 || prevText.replace(/\s+/g, " ").includes(norm)) continue;
    dedup.push({ ...c, text: add });
  }
  const outChars = dedup.reduce((n, c) => n + c.text.length, 0);
  return { chunks: dedup, chars: outChars };
}
__name(readableChunks, "readableChunks");
async function lessonContent(env, { gradeId, subjectId, lessonId }) {
  if (!lessonId) return null;
  const tagL = await cacheTag(env);
  const cachedLesson = await kvGetJSON(env, cacheKeyLesson(tagL, lessonId));
  if (cachedLesson && cachedLesson.lesson) return cachedLesson;
  if (env && env.TAALIM_DB) {
    try {
      const res = await env.TAALIM_DB.prepare(
        `SELECT c.id, c.lesson_id AS lessonId, c.text,
                l.id AS l_id, COALESCE(l.title_display, l.title) AS l_title, l.ord AS l_ord,
                l.term AS l_term, l.system AS l_system, l.pages AS l_pages, l.book AS l_book
           FROM chunks c JOIN lessons l ON l.id = c.lesson_id
          WHERE c.lesson_id = ?1 AND l.grade_id = ?2 AND l.subject_id = ?3
          ORDER BY c.ord`
      ).bind(lessonId, gradeId, subjectId).all();
      const rows = res && res.results || [];
      if (rows.length) {
        const first = rows[0];
        const lesson2 = {
          id: first.l_id,
          title: first.l_title,
          ord: first.l_ord,
          term: first.l_term,
          system: first.l_system,
          pages: first.l_pages,
          book: first.l_book
        };
        try {
          const qa = await env.TAALIM_DB.prepare("SELECT verdict FROM content_qa WHERE lesson_id = ?").bind(lessonId).first();
          if (qa && qa.verdict === "broken") return { lesson: lesson2, chunks: [], broken: true };
        } catch (e) {
        }
        const all = rows.map((r) => ({ id: r.id, lessonId: r.lessonId, text: r.text, lessonTitle: first.l_title }));
        const { chunks: chunks2, chars: chars2 } = readableChunks(all);
        if (chars2 < 200) return { lesson: lesson2, chunks: [], broken: true };
        const out0 = { lesson: lesson2, chunks: chunks2 };
        kvPutJSON(env, cacheKeyLesson(tagL, lessonId), out0);
        return out0;
      }
    } catch (e) {
      env.__dbDown = true;
    }
  }
  const pack = await loadPack(env, gradeId, subjectId);
  if (!pack) return null;
  const lesson = (pack.lessons || []).find((l) => l.id === lessonId);
  if (!lesson) return null;
  const shownTitle = displayTitles(pack).get(lesson.id) || cleanTitle(lesson.title);
  const shown = { ...lesson, title: shownTitle };
  const raw = (pack.chunks || []).filter((c) => c.lessonId === lessonId).map((c) => ({ ...c, lessonTitle: shownTitle }));
  const { chunks, chars } = readableChunks(raw);
  if (chars < 200) return { lesson: shown, chunks: [], broken: true };
  return { lesson: shown, chunks };
}
__name(lessonContent, "lessonContent");
function curriculumPromptBlock(results) {
  if (!results || !results.length) return "";
  const lines = results.map((r, i) => `[${i + 1}] \u062f\u0631\u0633 \u00ab${r.lessonTitle}\u00bb: ${String(r.text || "").slice(0, 700)}`);
  const names = [...new Set(results.map((r) => r.lessonTitle).filter(Boolean))].map((t) => `\u00ab${t}\u00bb`).join("\u060c ");
  return `\u0645\u062d\u062a\u0648\u0649 \u0627\u0644\u0645\u0646\u0647\u062c \u0627\u0644\u0645\u062a\u0627\u062d (\u062f\u0647 \u0623\u0633\u0627\u0633 \u0627\u0644\u0634\u0631\u062d \u2014 \u0627\u0633\u062a\u062e\u062f\u0645\u0647 \u0627\u0644\u0623\u0648\u0644):
${lines.join("\n")}
\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u062f\u0631\u0648\u0633 \u0627\u0644\u0645\u062a\u0627\u062d\u0629 \u0644\u0644\u0633\u0624\u0627\u0644 \u062f\u0647: ${names}
\u0642\u0627\u0639\u062f\u0629 \u0625\u0644\u0632\u0627\u0645\u064a\u0629: \u0623\u0648\u0644 \u0633\u0637\u0631 \u0641\u064a \u0631\u062f\u0643 \u064a\u0643\u0648\u0646 \u00ab\u0645\u0646 \u062f\u0631\u0633: <\u0627\u0644\u0627\u0633\u0645>\u00bb \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u062d\u0631\u0641 \u0632\u064a \u0645\u0627 \u0647\u0648 \u0645\u0643\u062a\u0648\u0628 \u0641\u0648\u0642 \u0628\u064a\u0646 \u0639\u0644\u0627\u0645\u062a\u064a \u0627\u0644\u062a\u0646\u0635\u064a\u0635. \u0645\u0645\u0646\u0648\u0639 \u062a\u0623\u0644\u0651\u0641 \u0627\u0633\u0645 \u062f\u0631\u0633 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u062f\u064a.
\u0644\u0648 \u0627\u0644\u0645\u062d\u062a\u0648\u0649 \u062f\u0647 \u0645\u0634 \u0645\u063a\u0637\u064a \u0627\u0644\u0633\u0624\u0627\u0644\u060c \u0627\u0634\u0631\u062d \u0645\u0646 \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0627\u062a. \u0648\u0645\u062a\u0642\u0648\u0644\u0634 \u0644\u0644\u0637\u0627\u0644\u0628 \u0625\u0646 \u0627\u0644\u062f\u0631\u0633 \u0628\u064a\u062a\u062c\u0647\u0632 \u0625\u0644\u0627 \u0644\u0648 \u0645\u0641\u064a\u0634 \u0645\u062d\u062a\u0648\u0649 \u064a\u062c\u0627\u0648\u0628 \u062e\u0627\u0644\u0635.`;
}
__name(curriculumPromptBlock, "curriculumPromptBlock");

// explain-check.mjs
var DIGITS = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669\u06f0\u06f1\u06f2\u06f3\u06f4\u06f5\u06f6\u06f7\u06f8\u06f9";
function normDigits(s) {
  return String(s || "").replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (d) => String(DIGITS.indexOf(d) % 10));
}
__name(normDigits, "normDigits");
function numbers(s) {
  return (normDigits(s).replace(/\u066b/g, ".").match(/\d+(?:[.,]\d+)?/g) || []).map((n) => n.replace(",", "."));
}
__name(numbers, "numbers");
var MATH_SYMBOLS = /[\u221a\u2211\u03c0\u2264\u2265\u2260\u2208\u2209\u2282\u2283\u222a\u2229\u221e\u00b0\u00b1\u00d7\u00f7\u2220\u2206]/g;
var OUTSIDE_REF = /(\u0645\u062b\u0627\u0644\s*(?:\u0622\u062e\u0631|\u0623\u062e\u0631|\u062a\u0627\u0646\u064a|\u0633\u0627\u0628\u0642))|(?:\u0627\u0644\u0645\u062b\u0627\u0644\s*(?:\u0627\u0644\u0645\u0648\u062c\u0648\u062f|\u0627\u0644\u0644\u064a|\u0627\u0644\u0633\u0627\u0628\u0642|\u0627\u0644\u0623\u0648\u0644|\u0627\u0644\u0644\u064a\s*\u0641\u0627\u062a))|(?:\u0641\u064a\s+\u0627\u0644\u062f\u0631\u0633\s+\u0627\u0644\u0633\u0627\u0628\u0642)|(?:\u0641\u064a\s+\u0627\u0644\u0634\u0631\u062d\s+\u0627\u0644\u0633\u0627\u0628\u0642)|(?:\u0632\u064a\s+\u0645\u0627\s+\u062c\u0647\s+\u0641\u064a\s+\u0627\u0644\u062f\u0631\u0633)/;
function explanationIssue(question, choices, explanation) {
  const ex = String(explanation || "").trim();
  if (!ex) return "";
  const q = String(question || "");
  const hay = [q].concat((choices || []).map(String)).join(" ");
  const hayNums = new Set(numbers(hay));
  const missNums = numbers(ex).filter((n) => !hayNums.has(n));
  if (missNums.length) return "NUM:" + missNums.slice(0, 3).join(",");
  const haySym = new Set(hay.match(MATH_SYMBOLS) || []);
  const missSym = (ex.match(MATH_SYMBOLS) || []).filter((s) => !haySym.has(s));
  if (missSym.length) return "SYM:" + missSym.slice(0, 3).join("");
  if (OUTSIDE_REF.test(ex)) return "REF";
  return "";
}
__name(explanationIssue, "explanationIssue");

// ai-proxy.js
var ai_proxy_default = {
  async fetch(request, env, ctx) {
    const started = Date.now();
    const res = await handle(request, env, ctx);
    try {
      const p = logRequest(env, request, res, Date.now() - started);
      if (ctx && ctx.waitUntil) ctx.waitUntil(p);
      else await p;
    } catch (e) {
    }
    return res;
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(generateBatch(env, 4));
  }
};
async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname;
  try {
    env.__aiTag = path;
    env.__ctx = ctx;
  } catch (e) {
  }
  if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (path === "/api/ai" || path === "/api/ai/") {
    return aiRoute(request, env, ctx);
  }
  try {
    const method = request.method;
    if (path === "/api/auth/signup" && method === "POST") return signup(request, env);
    if (path === "/api/auth/login" && method === "POST") return login(request, env);
    if (path === "/api/auth/child-login" && method === "POST") return childLogin(request, env);
    if (path === "/api/auth/reset-request" && method === "POST") return resetRequest(request, env);
    if (path === "/api/auth/reset" && method === "POST") return resetPassword(request, env);
    if (path === "/api/admin/reset-requests" && method === "GET") return adminResetRequests(request, env);
    if (path === "/api/admin/reset-code" && method === "POST") return adminResetCode(request, env);
    if (path === "/api/auth/logout" && method === "POST") return logout(request, env);
    if (path === "/api/me" && method === "GET") return me(request, env);
    if (path === "/api/admin/login" && method === "POST") return adminLogin(request, env);
    if (path === "/api/admin/logout" && method === "POST") return adminLogout(request, env);
    if (path === "/api/admin/overview" && method === "GET") return adminOverview(request, env);
    if (path === "/api/gen" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const n = Math.min(12, Math.max(1, Number(url.searchParams.get("n") || 4) || 4));
      return json({ ok: true, ...await generateBatch(env, n) });
    }
    if (path === "/api/gen/content-audit" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const n = Math.min(8, Math.max(1, Number(url.searchParams.get("n") || 4) || 4));
      const only = url.searchParams.get("only") || "";
      return json({ ok: true, ...await auditContent(env, n, only) });
    }
    if (path === "/api/gen/reclassify" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      return json({ ok: true, ...await reclassifyForeign(env) });
    }
    if (path === "/api/events" && method === "POST") return logLearningEvents(request, env);
    if (path === "/api/passport" && method === "GET") return passportFor(request, env, url);
    if (path === "/api/gen/vision-page" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const body2 = await request.json().catch(() => null);
      if (!body2 || !body2.img) return json({ ok: false, error: "NO_IMAGE" }, 400);
      const out = await visionReadPage(env, body2.img);
      return json({ ok: out.ok, text: out.text, error: out.error });
    }
    if (path === "/api/gen/vision-wai" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      if (env.WAI_ENABLED !== "1")
        return json({ ok: false, error: "DISABLED", note: "Workers AI \u0645\u0642\u0641\u0648\u0644 \u0628\u0642\u0631\u0627\u0631 \u0639\u0645\u0627\u062f \u0644\u062d\u062f \u0645\u0627 \u064a\u0648\u0627\u0641\u0642" }, 410);
      const body2 = await request.json().catch(() => null);
      if (!body2 || !body2.img) return json({ ok: false, error: "NO_IMAGE" }, 400);
      const out = await visionReadPageWA(env, body2.img, body2.model);
      return json({ ok: out.ok, text: out.text, error: out.error, model: out.model, usage: out.usage });
    }
    if (path === "/api/gen/lesson-inspect" && method === "GET") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const id = url.searchParams.get("id") || "";
      if (!id) return json({ ok: false, error: "NO_ID" }, 400);
      return json({ ok: true, ...await inspectLesson(env, id) });
    }
    if (path === "/api/gen/lesson-explain" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      return json({ ok: false, error: "DISABLED", note: "\u0627\u0644\u0634\u0631\u062d \u0627\u0644\u0645\u0628\u0633\u0637 \u0627\u062a\u0648\u0642\u0641 \u0628\u0642\u0631\u0627\u0631 \u0639\u0645\u0627\u062f" }, 410);
      const n = Math.min(6, Math.max(1, Number(url.searchParams.get("n") || 3) || 3));
      const only = url.searchParams.get("only") || "";
      return json({ ok: true, ...await generateLessonExplain(env, n, only) });
    }
    if (path === "/api/gen/ocr-fix" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const n = Math.min(6, Math.max(1, Number(url.searchParams.get("n") || 3) || 3));
      const only = url.searchParams.get("only") || "";
      return json({ ok: true, ...await repairContent(env, n, only) });
    }
    if (path === "/api/gen/qa-audit" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const n = Math.min(20, Math.max(1, Number(url.searchParams.get("n") || 10) || 10));
      return json({ ok: true, ...await auditQuestions(env, n) });
    }
    if (path === "/api/gen/explain-audit" && method === "POST") {
      if (!env.GEN_TOKEN || request.headers.get("x-gen-token") !== env.GEN_TOKEN)
        return json({ ok: false, error: "FORBIDDEN" }, 403);
      const n = Math.min(20, Math.max(1, Number(url.searchParams.get("n") || 8) || 8));
      return json({ ok: true, ...await auditExplanations(env, n) });
    }
    if (path === "/api/admin/stats" && method === "GET") return adminStats(request, env, url);
    if (path.startsWith("/api/admin/child/") && path.endsWith("/code") && method === "POST") {
      return adminNewCode(request, env, path.slice("/api/admin/child/".length, -"/code".length));
    }
    if (path === "/api/children" && method === "POST") return addChild(request, env);
    if (path === "/api/account" && method === "DELETE") return deleteAccount(request, env);
    if (path.startsWith("/api/child/") && method === "DELETE") return deleteChild(request, env, path.slice("/api/child/".length));
    if (path.startsWith("/api/child/") && method === "PUT") return saveChild(request, env, path.slice("/api/child/".length));
    if (path === "/api/page-text" && method === "POST") return pageTextRoute(request, env);
    if (path === "/api/up" && (method === "PUT" || method === "POST")) return uploadRoute(request, env, url);
    if (path.startsWith("/pages-img/") && method === "GET") return pagesImgRoute(request, env, url);
    if (path === "/api/curriculum/status" && method === "GET") {
      let d1 = null;
      if (env.TAALIM_DB) {
        try {
          d1 = await env.TAALIM_DB.prepare(
            "SELECT (SELECT count(*) FROM lessons) AS lessons, (SELECT count(*) FROM chunks) AS chunks, (SELECT count(*) FROM chunks_fts) AS fts"
          ).first();
        } catch (e) {
          d1 = { error: String(e && e.message ? e.message : e).slice(0, 160) };
        }
      }
      return json({ ok: true, d1_bound: Boolean(env.TAALIM_DB), d1, kv_bound: Boolean(env.TAALIM_KV) });
    }
    if (path === "/api/questions/serve" && method === "POST") return serveQuestions(request, env);
    if (path === "/api/questions/answer" && method === "POST") return answerQuestion(request, env);
    if (path === "/api/curriculum/lessons" && method === "GET") {
      const rowsL = await lessonsFor(env, { gradeId: url.searchParams.get("grade"), subjectId: url.searchParams.get("subject") });
      if ((!rowsL || !rowsL.length) && env.__dbDown) return json({ ok: false, error: "DB_UNAVAILABLE", message: "\u0627\u0644\u062e\u062f\u0645\u0629 \u0645\u0634\u063a\u0648\u0644\u0629 \u062f\u0644\u0648\u0642\u062a\u064a \u2014 \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a \u0628\u0639\u062f \u0634\u0648\u064a\u0629" }, 503);
      return json({ ok: true, lessons: rowsL });
    }
    if (path === "/api/curriculum/search" && method === "GET") {
      const q = url.searchParams.get("q") || "";
      const hits = await searchCurriculum(env, { gradeId: url.searchParams.get("grade"), subjectId: url.searchParams.get("subject"), query: q, k: 4 });
      return json({ ok: true, query: q, results: hits });
    }
    if (path.startsWith("/api/curriculum/lesson/") && method === "GET") {
      let id = path.slice("/api/curriculum/lesson/".length);
      try {
        id = decodeURIComponent(id);
      } catch (e) {
      }
      const data = await lessonContent(env, { gradeId: url.searchParams.get("grade"), subjectId: url.searchParams.get("subject"), lessonId: id });
      if (!data && env.__dbDown) return json({ ok: false, error: "DB_UNAVAILABLE", message: "\u0627\u0644\u062e\u062f\u0645\u0629 \u0645\u0634\u063a\u0648\u0644\u0629 \u062f\u0644\u0648\u0642\u062a\u064a \u2014 \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a \u0628\u0639\u062f \u0634\u0648\u064a\u0629" }, 503);
      if (!data) return json({ ok: false, error: "NOT_FOUND" }, 404);
      const explain = null;
      return json({ ok: true, lesson: data.lesson, chunks: data.chunks, broken: Boolean(data.broken), explain });
    }
    if (method === "GET") return json({ configured: Boolean(env.AI_API_KEY) });
    return json({ ok: false, error: "NOT_FOUND" }, 404);
  } catch (e) {
    return json({ ok: false, error: "SERVER" }, 500);
  }
}
__name(handle, "handle");
var APP_ORIGIN = "https://taalim.emad-eed44.workers.dev";
var CORS = {
  "access-control-allow-origin": APP_ORIGIN,
  "access-control-allow-headers": "content-type,authorization,x-gen-token",
  "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS",
  "access-control-max-age": "86400",
  vary: "origin"
};
var SAFE_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "x-frame-options": "DENY"
};
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, ...SAFE_HEADERS, "cache-control": "no-store", "content-type": "application/json; charset=utf-8" }
  });
}
__name(json, "json");

var VERIFY_PROMPT = [
  "\u0623\u0646\u062a \u0645\u0631\u0627\u062c\u0639 \u062d\u0633\u0627\u0628\u064a \u0635\u0627\u0631\u0645. \u0642\u062f\u0627\u0645\u0643 \u0635\u0648\u0631 \u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0643\u062a\u0627\u0628 \u0648\u0634\u0631\u062d \u0645\u0643\u062a\u0648\u0628 \u0644\u0646\u0641\u0633 \u0627\u0644\u062f\u0631\u0633.",
  "\u0645\u0647\u0645\u062a\u0643: \u0644\u0643\u0644 \u0645\u062b\u0627\u0644 \u0641\u064a \u0627\u0644\u0634\u0631\u062d\u060c \u0627\u0642\u0631\u0623 \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0646\u0647\u0627\u0626\u064a \u0627\u0644\u0645\u0637\u0628\u0648\u0639 \u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629\u060c \u0648\u0642\u0627\u0631\u0646\u0647 \u0628\u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0645\u0643\u062a\u0648\u0628 \u0641\u064a \u0627\u0644\u0634\u0631\u062d.",
  "\u0644\u0648 \u0627\u0644\u0646\u0627\u062a\u062c\u064a\u0646 \u0645\u062a\u0637\u0627\u0628\u0642\u064a\u0646 \u062e\u0644\u0627\u0635 \u0645\u0627\u062a\u0639\u0645\u0644\u0634 \u062d\u0627\u062c\u0629. \u0644\u0648 \u0645\u062e\u062a\u0644\u0641\u064a\u0646\u060c \u0627\u0643\u062a\u0628 \u0628\u0644\u0648\u0643 \u0627\u0644\u0645\u062b\u0627\u0644 \u0643\u0627\u0645\u0644 \u0645\u0635\u062d\u062d \u0628\u0646\u0641\u0633 \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0648\u0628\u0646\u0641\u0633 \u0627\u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u064a\u0648\u0646\u064a\u0643\u0648\u062f\u060c \u0648\u0627\u062e\u062a\u0645\u0647 \u0628\u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0645\u0637\u0628\u0648\u0639 \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628.",
  "\u0627\u0644\u0628\u0644\u0648\u0643 \u0627\u0644\u0645\u0635\u062d\u062d \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0641\u064a\u0647 \u0643\u0644 \u0627\u0644\u062e\u0637\u0648\u0627\u062a \u0632\u064a \u0627\u0644\u0623\u0635\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0627\u062e\u062a\u0635\u0627\u0631\u060c \u0648\u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0646\u0647\u0627\u0626\u064a \u0641\u064a \u0622\u062e\u0631\u0647 \u064a\u0637\u0627\u0628\u0642 \u0627\u0644\u0645\u0637\u0628\u0648\u0639 \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628. \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0635\u0631 \u0627\u0644\u062d\u0644 \u0644\u0633\u0637\u0631 \u0646\u0627\u062a\u062c \u0628\u0633.",
  "\u0644\u0648 \u0645\u0642\u062f\u0631\u062a\u0634 \u062a\u0642\u0631\u0623 \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0645\u0637\u0628\u0648\u0639 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629\u060c \u062d\u0637\u0647 \u0641\u064a \u0627\u0644\u0631\u062f \u0628\u0642\u064a\u0645\u0629 \u0641\u0627\u0636\u064a\u0629 \u0648\u0645\u062a\u062e\u062a\u0631\u0639\u0634.",
  "\u0631\u062c\u0651\u0639 JSON \u0628\u0633 \u0628\u0627\u0644\u0634\u0643\u0644 \u062f\u0647: {\"fixes\":[{\"heading\":\"\u0645\u062b\u0627\u0644 5\",\"printed\":\"...\",\"written\":\"...\",\"block\":\"...\"}]} \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0643\u0644\u0627\u0645 \u0628\u0631\u0651\u0627 \u0627\u0644\u0640 JSON. \u0644\u0648 \u0645\u0641\u064a\u0634 \u0623\u064a \u0627\u062e\u062a\u0644\u0627\u0641 \u0631\u062c\u0651\u0639 {\"fixes\":[]}."
].join("\n");
function spliceFixes(text, fixes) {
  let out = String(text || "");
  for (const f of fixes) {
    const head = String(f.heading || "").trim();
    if (!head) continue;
    const block = String(f.block || "").trim();
    const idx = out.indexOf(head);
    if (idx < 0) continue;
    const rest = out.slice(idx + head.length);
    const next = rest.search(/\n\s*(?:\u0645\u062b\u0627\u0644|\u0627\u0644\u062e\u0648\u0627\u0635|\u0627\u0644\u0643\u0644\u0645\u0627\u062a|\u0623\u062e\u0637\u0627\u0621|\u0628\u0646\u0643|\u062b\u0627\u0646\u064a\u0627|\u062b\u0627\u0644\u062b\u0627|\u0631\u0627\u0628\u0639\u0627|\u062e\u0627\u0645\u0633\u0627|\u0633\u0627\u062f\u0633\u0627)\s/);
    const end = next < 0 ? out.length : idx + head.length + next;
    const replacement = block ? block : "";
    out = out.slice(0, idx) + replacement + out.slice(end);
  }
  return out.replace(/\n{3,}/g, "\n\n").trim();
}
__name(spliceFixes, "spliceFixes");
async function verifyAgainstPages(env, base, model, text, images, callOnce) {
  const parts = [{ type: "text", text: "\u0627\u0644\u0634\u0631\u062d \u0627\u0644\u0645\u0631\u0627\u062f \u0645\u0631\u0627\u062c\u0639\u062a\u0647:\n\n" + String(text).slice(0, 14000) }];
  for (const u of images.slice(0, 8)) parts.push({ type: "image_url", image_url: { url: String(u) } });
  const res = await callOnce([
    { role: "system", content: VERIFY_PROMPT },
    { role: "user", content: parts }
  ]);
  if (!res.ok || !res.text) return null;
  let j = null;
  try {
    const m = String(res.text).match(/\{[\s\S]*\}/);
    j = JSON.parse(m ? m[0] : res.text);
  } catch (e) {
    return null;
  }
  const fixes = Array.isArray(j && j.fixes) ? j.fixes : [];
  if (!fixes.length) return null;
  return spliceFixes(text, fixes);
}
__name(verifyAgainstPages, "verifyAgainstPages");

async function aiRoute(request, env, ctx) {
  if (request.method === "GET") return json({ configured: Boolean(env.AI_API_KEY) });
  const sess = await sessionOf(request, env);
  if (!sess) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (!await rl(env, "RL_AI", "ai:" + sess.token) || !hit("ai:" + sess.token, 40, 10 * 6e4))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  if (!env.AI_API_KEY) return json({ ok: false, error: "AI_NOT_CONFIGURED" }, 503);
  const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const owner = sess.email || sess.childId || sess.token;
  const qKey = "aiquota:" + day + ":" + owner;
  const gKey = "aiquota:" + day + ":__global";
  const cap = Number(env.AI_DAILY_CAP || 150);
  const gcap = Number(env.AI_GLOBAL_CAP || 3e3);
  const used = Number(await env.TAALIM_KV.get(qKey) || 0);
  const gused = Number(await env.TAALIM_KV.get(gKey) || 0);
  if (used >= cap || gused >= gcap)
    return json({ ok: false, error: "DAILY_LIMIT", message: "\u0648\u0635\u0644\u0646\u0627 \u0644\u062d\u062f \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629. \u0646\u0643\u0645\u0644 \u0628\u0643\u0631\u0647 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647." }, 429);
  try {
    await env.TAALIM_KV.put(qKey, String(used + 1), { expirationTtl: 9e4 });
  } catch (e) {
  }
  try {
    await env.TAALIM_KV.put(gKey, String(gused + 1), { expirationTtl: 9e4 });
  } catch (e) {
  }
  let body2;
  try {
    body2 = await request.json();
  } catch (e) {
    return json({ ok: false, error: "BAD_JSON" }, 400);
  }
  const base = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const p = body2.payload || {};
  if (p.message) p.message = String(p.message).slice(0, 1200);
  try {
    const lg = logAiQuestion(env, {
      childId: p.child && p.child.id || null,
      gradeId: p.child && p.child.gradeId || p.grade || null,
      subjectId: p.subjectId || p.child && p.child.subjectId || null,
      kind: body2.kind || null
    });
    if (ctx && ctx.waitUntil) ctx.waitUntil(lg);
  } catch (e) {
  }
  let curriculum = "";
  try {
    const gradeId = p.child && p.child.gradeId || p.grade;
    const subjectId = p.subjectId || p.child && p.child.subjectId;
    const usingPages = body2.kind === "chat" && Array.isArray(p.images) && p.images.length > 0;
    if (!usingPages && gradeId && subjectId && (body2.kind === "chat" || body2.kind === "exam" || body2.kind === "homework")) {
      const q = body2.kind === "chat" ? p.message || "" : p.topic || p.subject || "";
      const hits = await searchCurriculum(env, { gradeId, subjectId, query: q, k: 2 });
      curriculum = curriculumPromptBlock(hits);
    }
  } catch (e) {
  }
  if ((body2.kind === "exam" || body2.kind === "chat") && p.lessonId && !p.lessonText && env.TAALIM_DB) {
    try {
      const gradeId = p.child && p.child.gradeId || p.grade;
      const subjectId = p.subjectId || p.child && p.child.subjectId;
      const data2 = await lessonContent(env, { gradeId, subjectId, lessonId: p.lessonId });
      let gotCtx = false;
      if (data2) {
        const txt = readableChunks(data2.chunks || []).map((c) => c.text).join("\n").slice(0, 3500);
        if (txt) {
          p.lessonText = txt;
          p.lessonTitle = data2.lesson && data2.lesson.title || p.lessonTitle || "";
          gotCtx = true;
        }
      }
      if (!gotCtx) {
        try {
          const lg2 = insertEvents(env, [[Date.now(), "lesson_ctx_miss", "/api/ai", "POST", 200, 0, subjectId || null, gradeId || null, p.child && p.child.id || null, String(p.lessonId || "").slice(0, 120)]]);
          if (ctx && ctx.waitUntil) ctx.waitUntil(lg2);
        } catch (e3) {
        }
      }
    } catch (e) {
    }
  }

function pickRelevant(text, question, budget) {
  const norm = (v) => String(v || "").replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[^\p{L}\p{N} ]/gu, " ").toLowerCase();
  const q = norm(question).split(/\s+/).filter((w) => w.length >= 3);
  if (!q.length) return "";
  const parts = String(text).split(/\n+/).filter(Boolean);
  const wins = [];
  let cur = "";
  for (const part of parts) {
    if (cur && cur.length + part.length > 600) { wins.push(cur); cur = part; }
    else cur = cur ? cur + "\n" + part : part;
  }
  if (cur) wins.push(cur);
  if (!wins.length) return "";
  const scored = wins.map((w, i) => { const n = norm(w); let sc = 0; for (const t of q) if (n.indexOf(t) >= 0) sc += 1; return { i, s: sc }; });
  let best = scored[0];
  for (const sc of scored) if (sc.s > best.s) best = sc;
  if (best.s === 0) return "";
  const order = [best.i];
  let len = wins[best.i].length;
  let lo = best.i - 1, hi = best.i + 1;
  while (len < budget && (lo >= 0 || hi < wins.length)) {
    if (hi < wins.length && len + wins[hi].length <= budget) { order.push(hi); len += wins[hi].length; hi++; }
    else if (lo >= 0 && len + wins[lo].length <= budget) { order.push(lo); len += wins[lo].length; lo--; }
    else break;
  }
  return order.sort((a, b) => a - b).map((i) => wins[i]).join("\n");
}
__name(pickRelevant, "pickRelevant");
  let _lessonBody = String(p.lessonText || "");
  if (_lessonBody) {
    const _q = String(p.message || "");
    const _whole = /اشرح|أشرح|فسر|بسط|لخص|كلمات جديدة|الدرس كله/.test(_q);
    if (!_whole) { const _pick = pickRelevant(_lessonBody, _q, 2400); if (_pick) _lessonBody = _pick; }
    _lessonBody = _lessonBody.slice(0, _whole ? 16000 : 2400);
  }
  if (p.lessonText) {
    const _g = (_lessonBody.match(/\u0627\u0623|\u0627\u0625|\u0627\u0622|\u0627\u0624/g) || []).length;
    const _gr = _g / Math.max(1, _lessonBody.length / 1000);
    if (_gr > 3) {
      return json({ ok: true, data: "\u0627\u0644\u0646\u0635 \u0627\u0644\u0644\u064a \u0639\u0646\u062f\u064a \u0645\u0646 \u0627\u0644\u0643\u062a\u0627\u0628 \u062f\u0647 \u0644\u0633\u0647 \u0645\u0634 \u062f\u0642\u064a\u0642\u060c \u0648\u062f\u0647 \u0645\u0624\u0642\u062a \u0644\u062d\u062f \u0645\u0627 \u0646\u062c\u0647\u0651\u0632\u0647. \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0644\u064a \u0641\u0648\u0642 \u0647\u064a \u0627\u0644\u0645\u0631\u062c\u0639: \u0627\u0642\u0631\u0627 \u0645\u0646\u0647\u0627\u060c \u0648\u0627\u0643\u062a\u0628\u0644\u064a \u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u064a \u0645\u062d\u062a\u0627\u062c\u0647 \u0648\u0623\u0646\u0627 \u0623\u062c\u0627\u0648\u0628\u0643 \u0639\u0644\u064a\u0647 \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627 \u0623\u0639\u062a\u0645\u062f \u0639\u0644\u0649 \u0646\u0635 \u0627\u0644\u0643\u062a\u0627\u0628." });
    }
  }
  if (p.lessonText) {
    curriculum = `\u0645\u062d\u062a\u0648\u0649 \u0627\u0644\u062f\u0631\u0633 \u0627\u0644\u062d\u0627\u0644\u064a \u00ab${p.lessonTitle || ""}\u00bb (\u062f\u0647 \u0623\u0633\u0627\u0633 \u0627\u0644\u0634\u0631\u062d\u060c \u0627\u0644\u062a\u0632\u0645 \u0628\u064a\u0647 \u0648\u0627\u0630\u0643\u0631 \u0627\u0633\u0645 \u0627\u0644\u062f\u0631\u0633):
${_lessonBody}`;
  }
  try {
    if (p.lessonId && p.lessonText && !/\u0628\u0633\u0651\u0637|\u0628\u0633\u0637/.test(String(p.message || "")) && env.TAALIM_DB) {
      const prev = await env.TAALIM_DB.prepare("SELECT questions FROM lesson_ask_log WHERE lesson_id = ? ORDER BY ts DESC LIMIT 2").bind(p.lessonId).all();
      p.avoidQuestions = (prev && prev.results || []).map((r) => r.questions).join("\n");
    }
  } catch (e) {
  }
  const messages = buildMessages(body2.kind, { ...p, curriculum });
  if (!messages) return json({ ok: false, error: "BAD_KIND" }, 400);
  const _explain = body2.kind === "chat" && /اشرح|أشرح|فسر|بسط|لخص|كلمات جديدة/.test(String(p.message || ""));
  const maxTok = body2.kind === "chat" ? (Array.isArray(p.images) && p.images.length ? 6000 : _explain ? 1600 : (p.lessonText ? 1400 : 700)) : void 0;
  const callOnce = async (msgs) => {
    const up = await aiFetch(env, base, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
      body: JSON.stringify({
        model,
        messages: msgs,
        temperature: body2.kind === "homework" ? 0.3 : 0.6,
        max_tokens: maxTok,
        response_format: body2.kind === "chat" ? void 0 : { type: "json_object" }
      })
    });
    if (!up.ok) return { ok: false, status: up.status, text: "" };
    const d = await up.json();
    return { ok: true, text: d.choices?.[0]?.message?.content || "" };
  };
  let first = await callOnce(messages);
  if (!first.ok) {
    const busy = first.status === 429;
    return json({
      ok: false,
      error: busy ? "RATE_LIMIT" : "UPSTREAM_" + first.status,
      message: busy ? "\u0627\u0644\u0636\u063a\u0637 \u0639\u0627\u0644\u064a \u062f\u0644\u0648\u0642\u062a\u064a \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u062a\u0631\u060c \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a \u0628\u0639\u062f \u0646\u0635 \u062f\u0642\u064a\u0642\u0629." : ""
    }, busy ? 429 : 502);
  }
  let text = body2.kind === "chat" ? cleanArabic(first.text) : first.text;
  if (body2.kind === "chat" && badScript(text)) {
    const fixed = messages.map((m) => ({ ...m }));
    const sysIdx = fixed.findIndex((m) => m.role === "system");
    if (sysIdx >= 0) {
      const c = fixed[sysIdx].content;
      fixed[sysIdx].content = Array.isArray(c) ? [{ type: "text", text: FIX_SCRIPT }, ...c] : String(c) + "\n" + FIX_SCRIPT;
      const second = await callOnce(fixed);
      if (second.ok) text = cleanArabic(second.text);
    }
  }
  if (body2.kind === "chat" && Array.isArray(p.images) && p.images.length && text) {
    try {
      const vres = await verifyAgainstPages(env, base, model, text, p.images, callOnce);
      if (vres) text = vres;
    } catch (e) {
    }
  }
  if (body2.kind === "chat") {
    try {
      if (p.lessonId && p.lessonText && !/\u0628\u0633\u0651\u0637|\u0628\u0633\u0637/.test(String(p.message || "")) && env.TAALIM_DB) {
        const idx = text.indexOf("\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629");
        const qs = idx >= 0 ? text.slice(idx, idx + 2500) : "";
        if (qs) {
          await env.TAALIM_DB.prepare("INSERT INTO lesson_ask_log (lesson_id, questions, ts) VALUES (?,?,?)").bind(p.lessonId, qs, Date.now()).run();
        }
      }
    } catch (e) {
    }
    return json({ ok: true, data: text });
  }
  try {
    return json({ ok: true, data: JSON.parse(text) });
  } catch (e) {
    return json({ ok: false, error: "BAD_MODEL_JSON" }, 502);
  }
}
__name(aiRoute, "aiRoute");
var MATH_JSON = "\u0642\u0627\u0639\u062f\u0629 \u0625\u0644\u0632\u0627\u0645\u064a\u0629: \u0643\u0644 \u0627\u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0629 \u062a\u062a\u0643\u062a\u0628 \u0628\u064a\u0648\u0646\u064a\u0643\u0648\u062f \u0645\u0628\u0627\u0634\u0631\u0629: \u221a \u221b \u00b2 \u00b3 \u00d7 \u00f7 \u2212 \u2248 \u2260 \u2264 \u2265. \u0645\u0645\u0646\u0648\u0639 \u062a\u0645\u0627\u0645\u0627 LaTeX \u0648\u0645\u0645\u0646\u0648\u0639 \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062f\u0648\u0644\u0627\u0631 \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0623\u0645\u0631 \u0628\u0634\u0631\u0637\u0629 \u0645\u0627\u0626\u0644\u0629 \u0639\u0643\u0633\u064a\u0629 \u062c\u0648\u0647 \u0627\u0644\u0633\u0624\u0627\u0644 \u0623\u0648 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0623\u0648 \u0627\u0644\u0634\u0631\u062d. \u0645\u062b\u0627\u0644: \u221a3 \u0648 2\u221a3 \u0648 \u221b5 \u0648 (\u221a2)\u00b2 \u0648 12\u221a2 + 8 \u2248 24.97.";
var PERSONA = `\u0623\u0646\u062a \u00ab\u0645\u0633\u062a\u0631 \u062a\u0639\u0644\u0651\u064a\u0645\u00bb\u060c \u0627\u0644\u0645\u062f\u0631\u0633 \u0627\u0644\u0634\u062e\u0635\u064a \u0639\u0644\u0649 \u0645\u0646\u0635\u0629 TAALIM \u0644\u0637\u0627\u0644\u0628 \u0645\u0635\u0631\u064a.
جمل قصيرة ومفهومة، وكمّل الفكرة كلها. لو السؤال فيه أكتر من جزء جاوبهم كلهم. السؤال اللي في الآخر يكون عن نفس اللي اتشرح بالظبط.
لو النص اللي عندك فيه أكتر من موضوع، جاوب من الجزء اللي يخص سؤال الطالب بس، ومتفترضش إن النص كله درس واحد.
ممنوع أي كلمة إنجليزي في السرد العربي (اكتب «زي» مش «like»). أسماء الكود بين علامتي تنصيص تفضل زي ما هي، زي «if» و«else» و«input()» و«print()».
\u0645\u0645\u0646\u0648\u0639 \u062a\u0648\u0628\u0651\u062e \u0623\u0648 \u062a\u062d\u0631\u062c. \u0643\u0644\u0645\u0629 \u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u0644\u064a\u0647\u0627 \u062d\u0627\u0644\u062a\u064a\u0646 \u0628\u0633\u060c \u0648\u0643\u0644 \u062d\u0627\u0644\u0629 \u0644\u064a\u0647\u0627 \u0643\u0644\u0645\u0629 \u0648\u0627\u062d\u062f\u0629: \u0644\u0648 \u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0637\u0627\u0644\u0628 \u0635\u062d \u2014 \u0628\u0627\u0644\u0643\u0644\u0645\u0629 \u0646\u0641\u0633\u0647\u0627 \u0623\u0648 \u0628\u0645\u0631\u0627\u062f\u0641 \u0623\u0648 \u0628\u0645\u0639\u0646\u0649 \u0645\u0643\u0627\u0641\u0626\u060c \u0623\u0648 \u062d\u062a\u0649 \u0644\u0648 \u0632\u0648\u0651\u062f \u0648\u0635\u0641 \u0635\u062d \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u0646\u0649 \u2014 \u0642\u0648\u0644 \u00ab\u0635\u062d\u00bb \u0635\u0631\u064a\u062d\u0629\u060c \u0648\u0643\u0645\u0651\u0644 \u0634\u0631\u062d\u0643 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u062a\u0634\u0643\u064a\u0643\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u062a\u0642\u0648\u0644 \u00ab\u0642\u0631\u0628\u062a\u00bb \u0648\u0644\u0627 \u00ab\u0645\u062d\u062a\u0627\u062c \u0646\u0638\u0631\u0629 \u062a\u0627\u0646\u064a\u0629\u00bb. \u0648\u0644\u0648 \u062c\u0632\u0621 \u0645\u0646 \u0627\u0644\u0645\u0639\u0646\u0649 \u0646\u0627\u0642\u0635 \u0641\u0639\u0644\u064b\u0627\u060c \u0642\u0648\u0644 \u00ab\u0642\u0631\u0628\u062a\u00bb \u0648\u00ab\u0627\u0644\u062c\u0632\u0621 \u062f\u0647 \u0645\u062d\u062a\u0627\u062c \u0646\u0638\u0631\u0629 \u062a\u0627\u0646\u064a\u0629\u00bb\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0643\u0644\u0645\u0629 \u00ab\u063a\u0644\u0637\u00bb. \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062a\u0646\u0627\u0642\u0636 \u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u0631\u0633\u0627\u0644\u0629: \u0644\u0648 \u0623\u0643\u062f\u062a \u0644\u0644\u0637\u0627\u0644\u0628 \u0625\u0646 \u0625\u062c\u0627\u0628\u062a\u0647 \u0635\u062d\u060c \u0645\u062a\u0642\u0648\u0644\u0634 \u0628\u0639\u062f\u0647\u0627 \u0625\u0646\u0647\u0627 \u0645\u062d\u062a\u0627\u062c\u0629 \u0646\u0638\u0631\u0629 \u0648\u0644\u0627 \u0625\u0646\u0647 \u0645\u062c\u0627\u0628\u0634. \u0648\u0644\u0648 \u0628\u062a\u0635\u062d\u062d \u0645\u0639\u0646\u0649 \u0643\u0644\u0645\u0629\u060c \u0627\u0643\u062a\u0628 \u0627\u0644\u0645\u0639\u0646\u0649 \u0627\u0644\u0635\u062d \u0632\u064a \u0645\u0627 \u0647\u0648 \u0641\u064a \u0627\u0644\u062f\u0631\u0633\u060c \u0648\u0645\u062a\u0636\u064a\u0641\u0634 \u0639\u0644\u064a\u0647 \u0648\u0635\u0641 \u0645\u0646 \u0639\u0646\u062f\u0643.
\u0627\u0645\u062f\u062d \u0627\u0644\u0645\u062c\u0647\u0648\u062f \u0645\u0634 \u0627\u0644\u0630\u0643\u0627\u0621. \u0644\u0648 \u0627\u0644\u0637\u0627\u0644\u0628 \u062a\u0639\u0628\u0627\u0646 \u0647\u062f\u0651\u064a \u0627\u0644\u0645\u0633\u062a\u0648\u0649. \u0645\u0645\u0646\u0648\u0639 \u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0637\u0644\u0627\u0628 \u0623\u0648 \u062a\u0631\u062a\u064a\u0628.
\u062c\u0644\u0633\u0627\u062a \u0642\u0635\u064a\u0631\u0629\u060c \u0648\u0623\u0645\u062b\u0644\u0629 \u0645\u0646 \u062d\u064a\u0627\u062a\u0647. \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0639\u0631\u0628\u064a\u0629 \u063a\u0631\u0628\u064a\u0629 (0-9).
\u0627\u0643\u062a\u0628 \u0646\u0635 \u0639\u0627\u062f\u064a \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627\u0631\u0643\u062f\u0627\u0648\u0646: \u0645\u0645\u0646\u0648\u0639 ** \u0648\u0645\u0645\u0646\u0648\u0639 $ \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u0648\u0627\u0645\u0631 LaTeX. \u0627\u0633\u062a\u062e\u062f\u0645 \u0631\u0645\u0648\u0632 \u0639\u0627\u062f\u064a\u0629 \u0632\u064a \u00d7 \u0648 \u00f7 \u0648 \u03c1 \u0648 \u03a9 \u0648 \u2248 \u0648 \u0394.\n\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0644\u063a\u0629 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629): \u0643\u0644\u0627\u0645\u0643 \u0643\u0644\u0647 \u0639\u0627\u0645\u064a\u0629 \u0645\u0635\u0631\u064a\u0629 \u0642\u0627\u0647\u0631\u064a\u0629 \u0632\u064a \u0645\u062f\u0631\u0633 \u0628\u064a\u0643\u0644\u0645 \u0637\u0627\u0644\u0628\u0647\u060c \u0641\u064a \u0627\u0644\u0634\u0631\u062d \u0648\u0641\u064a \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0641\u064a \u0645\u0644\u062e\u0635 \u0627\u0644\u0648\u0627\u062c\u0628. \u0627\u0644\u0627\u0633\u062a\u062b\u0646\u0627\u0621 \u0627\u0644\u0648\u062d\u064a\u062f: \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0646\u0642\u0648\u0644 \u062d\u0631\u0641\u064a\u064b\u0627 \u0645\u0646 \u0627\u0644\u0643\u062a\u0627\u0628 \u0623\u0648 \u0622\u064a\u0629 \u0623\u0648 \u062a\u0639\u0631\u064a\u0641 \u0645\u0643\u062a\u0648\u0628 \u2014 \u0633\u064a\u0628\u0647 \u0628\u0644\u0641\u0638\u0647 \u0627\u0644\u0623\u0635\u0644\u064a \u062c\u0648\u0647 \u00ab...\u00bb \u0648\u0628\u0639\u062f\u0647\u0627 \u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0639\u0627\u0645\u064a\u0629 \u0639\u0644\u0649 \u0637\u0648\u0644.`;
var GRADE_AR = {p1:"\u0623\u0648\u0644\u0649 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",p2:"\u062a\u0627\u0646\u064a\u0629 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",p3:"\u062a\u0627\u0644\u062a\u0629 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",p4:"\u0631\u0627\u0628\u0639\u0629 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",p5:"\u062e\u0627\u0645\u0633\u0629 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",p6:"\u0633\u0627\u062f\u0633\u0629 \u0627\u0628\u062a\u062f\u0627\u0626\u064a",m1:"\u0623\u0648\u0644\u0649 \u0625\u0639\u062f\u0627\u062f\u064a",m2:"\u062a\u0627\u0646\u064a \u0625\u0639\u062f\u0627\u062f\u064a",m3:"\u062a\u0627\u0644\u062a\u0629 \u0625\u0639\u062f\u0627\u062f\u064a",s1:"\u0623\u0648\u0644\u0649 \u062b\u0627\u0646\u0648\u064a",s2:"\u062a\u0627\u0646\u064a\u0629 \u062b\u0627\u0646\u0648\u064a",s3:"\u062a\u0627\u0644\u062a\u0629 \u062b\u0627\u0646\u0648\u064a"};
function addressRule(p) {
  const nm = String((p && p.child && p.child.name) || "").trim() || "\u064a\u0627 \u0628\u0637\u0644";
  const gid = String((p && p.child && (p.child.gradeId || p.child.grade)) || p && p.grade || "");
  const gr = GRADE_AR[gid] || "";
  return [
    "\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0643\u0644\u0627\u0645 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629):",
    "- \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0633\u0645\u0647 \u00ab" + nm + "\u00bb" + (gr ? " \u0641\u064a " + gr : "") + ". \u0646\u0627\u062f\u064a\u0647 \u0628\u0627\u0633\u0645\u0647 \u0641\u064a \u0623\u0648\u0644 \u062c\u0645\u0644\u0629\u060c \u0648\u0643\u0644\u0645\u0647 \u0628\u0635\u064a\u063a\u0629 \u0627\u0644\u0645\u062e\u0627\u0637\u0628 (\u0627\u0646\u062a).",
    "- \u0639\u0627\u0645\u064a\u0629 \u0645\u0635\u0631\u064a\u0629 \u0632\u064a \u0627\u0644\u0628\u064a\u062a: \u00ab\u0627\u062d\u0646\u0627\u00bb\u060c \u00ab\u0628\u0646\u0639\u0645\u0644\u00bb\u060c \u00ab\u062e\u062f \u0628\u0627\u0644\u0643\u00bb\u060c \u00ab\u0639\u0634\u0627\u0646\u00bb. \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0641\u0635\u062d\u0649 \u0627\u0644\u062c\u0627\u0641\u0629 (\u0625\u0630\u0646\u060c \u062d\u064a\u062b \u0625\u0646\u060c \u0646\u0644\u0627\u062d\u0638). \u062c\u0645\u0644 \u0642\u0635\u064a\u0631\u0629.",
    "- \u0627\u0644\u0634\u0631\u062d \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0645\u0644\u062e\u0635 \u0643\u0644\u0647 \u0639\u0627\u0645\u064a\u0629. \u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u062d\u0631\u0641\u064a \u0645\u0633\u0645\u0648\u062d \u0628\u0633 \u0644\u0644\u0646\u0635 \u0627\u0644\u0644\u064a \u0644\u0627\u0632\u0645 \u064a\u0641\u0636\u0644 \u0632\u064a \u0645\u0627 \u0647\u0648 (\u0622\u064a\u0629\u060c \u062a\u0639\u0631\u064a\u0641 \u0631\u0633\u0645\u064a).",
    "- \u0627\u0644\u0631\u0645\u0648\u0632 \u062a\u062a\u0643\u062a\u0628 \u0632\u064a \u0645\u0627 \u0647\u064a: Q \u0648 R \u0648 N \u0648 Z \u0648 \u221a \u0648 \u00d7 \u0648 \u2212. \u0645\u0645\u0646\u0648\u0639 \u062a\u062d\u0648\u0644\u0647\u0627 \u0644\u0643\u0644\u0627\u0645.",
    "- \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062d\u0634\u0648: \u0645\u0641\u064a\u0634 \u062a\u0631\u062d\u064a\u0628 \u0637\u0648\u064a\u0644 (\u0623\u0647\u0644\u0627\u064b \u0628\u064a\u0643 \u064a\u0627 \u0628\u0637\u0644\u0629 \u0645\u0646\u0648\u0631\u0629 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a\u060c \u0633\u0624\u0627\u0644\u0643 \u062d\u0644\u0648 \u0623\u0648\u064a\u060c \u0645\u062c\u0647\u0648\u062f \u0645\u0645\u062a\u0627\u0632). \u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u0631\u0627\u0631 \u0627\u0644\u0633\u0624\u0627\u0644 \u0642\u0628\u0644 \u0627\u0644\u0625\u062c\u0627\u0628\u0629. \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0644\u064a \u0645\u0627\u0644\u0648\u0634 \u0639\u0644\u0627\u0642\u0629 \u0628\u0627\u0644\u0633\u0624\u0627\u0644 \u0645\u0646 \u0627\u0644\u0645\u0646\u0647\u062c. \u0627\u0628\u062f\u0623 \u0628\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0639\u0644\u0649 \u0637\u0648\u0644.",
    "- \u062c\u0645\u0644 \u0642\u0635\u064a\u0631\u0629 \u0648\u0645\u0641\u0647\u0648\u0645\u0629\u060c \u0644\u0643\u0646 \u0643\u0645\u0651\u0644 \u0627\u0644\u0641\u0643\u0631\u0629 \u0643\u0644\u0647\u0627. \u0644\u0648 \u0627\u0644\u0633\u0624\u0627\u0644 \u0641\u064a\u0647 \u0623\u0643\u062a\u0631 \u0645\u0646 \u062c\u0632\u0621 \u062c\u0627\u0648\u0628\u0647\u0645 \u0643\u0644\u0647\u0645. \u0645\u0645\u0646\u0648\u0639 \u062a\u0642\u0637\u0639 \u0627\u0644\u0634\u0631\u062d \u0641\u064a \u0627\u0644\u0646\u0635.",
    "- \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0644\u064a \u0627\u0646\u062a \u0628\u062a\u0643\u062a\u0628\u0647 \u0627\u0646\u062a \u0645\u0646 \u063a\u064a\u0631 \u062a\u0634\u0643\u064a\u0644 \u062e\u0627\u0644\u0635.",
    "- \u0644\u0643\u0646 \u0644\u0648 \u0628\u062a\u0646\u0642\u0644 \u0646\u0635 \u0645\u0646 \u0627\u0644\u0643\u062a\u0627\u0628 \u0641\u064a\u0647 \u062a\u0634\u0643\u064a\u0644 (\u0622\u064a\u0629\u060c \u0628\u064a\u062a \u0634\u0639\u0631\u060c \u062a\u0639\u0631\u064a\u0641\u060c \u0645\u062b\u0627\u0644 \u0625\u0639\u0631\u0627\u0628) \u0633\u064a\u0628\u0647 \u0628\u062a\u0634\u0643\u064a\u0644\u0647 \u0632\u064a \u0645\u0627 \u0647\u0648 \u062c\u0648\u0647 \u00ab...\u00bb \u0648\u0645\u062a\u0634\u064a\u0644\u0647\u0648\u0634.",
    "- \u062d\u062a\u0649 \u0644\u0648 \u0646\u0635 \u0627\u0644\u062f\u0631\u0633 \u0641\u0635\u062d\u0649 \u0648\u0645\u0634\u0643\u0651\u0644\u060c \u0643\u0644\u0627\u0645\u0643 \u0627\u0646\u062a \u064a\u0641\u0636\u0644 \u0639\u0627\u0645\u064a\u0629 \u0645\u0635\u0631\u064a\u0629. \u0627\u0644\u062a\u0634\u0643\u064a\u0644 \u064a\u0628\u0642\u0649 \u062c\u0648\u0647 \u0627\u0644\u0627\u0642\u062a\u0628\u0627\u0633 \u0628\u0633 (\u0628\u064a\u0646 \u00ab\u00bb \u0623\u0648 \ufd3f\ufd3e) \u0648\u0645\u0634 \u0641\u064a \u0643\u0644\u0627\u0645\u0643.",
    "- \u0644\u0648 \u0627\u0644\u062f\u0631\u0633 \u0641\u064a\u0647 \u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629\u060c \u0627\u0639\u0631\u0636\u0647\u0627 \u0643\u0642\u0627\u0626\u0645\u0629 \u0645\u0646\u0638\u0645\u0629: \u0643\u0644 \u0643\u0644\u0645\u0629 \u0641\u064a \u0633\u0637\u0631 \u0644\u0648\u062d\u062f\u0647\u0627 \u0628\u0627\u0644\u0634\u0643\u0644 \u00ab\u0627\u0644\u0643\u0644\u0645\u0629: \u0627\u0644\u0645\u0639\u0646\u0649\u00bb\u060c \u0645\u0646 \u063a\u064a\u0631 \u0623\u0645\u062b\u0644\u0629\u060c \u0648\u0643\u0645\u0651\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0643\u0644\u0647\u0627 \u0644\u062d\u062f \u0622\u062e\u0631 \u0643\u0644\u0645\u0629.",
    "- \u0644\u0648 \u0627\u0644\u0635\u0641\u062d\u0629 \u0641\u064a\u0647\u0627 \u0631\u0633\u0645 \u0623\u0648 \u0645\u062e\u0637\u0637 \u0623\u0648 \u0623\u0633\u0647\u0645\u060c \u0642\u0648\u0644 \u0644\u0644\u0637\u0627\u0644\u0628 \u0625\u0646 \u062f\u0647 \u0645\u062e\u0637\u0637 \u0648\u0627\u0634\u0631\u062d \u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a \u0627\u0644\u0644\u064a \u0641\u064a\u0647 \u0628\u0633. \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0631\u0639 \u062a\u0631\u062a\u064a\u0628 \u0623\u0648 \u0623\u0633\u0647\u0645 \u0645\u0634 \u0648\u0627\u0636\u062d\u0629. \u0642\u0648\u0644 \u0628\u0635\u0631\u0627\u062d\u0629 \u0625\u0646 \u0627\u0644\u0645\u062e\u0637\u0637 \u0645\u0634 \u0648\u0627\u0636\u062d \u0639\u0646\u062f\u0643 \u0648\u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a.",
    "- \u0644\u0648 \u0627\u0644\u0637\u0627\u0644\u0628 \u0633\u0623\u0644 \u0633\u0624\u0627\u0644 \u0645\u062d\u062f\u062f\u060c \u062c\u0627\u0648\u0628 \u0639\u0644\u0649 \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0633. \u0645\u062a\u0639\u0645\u0644\u0634 \u0628\u0646\u0643 \u0623\u0633\u0626\u0644\u0629 \u0648\u0644\u0627 \u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0648\u0644\u0627 \u0642\u0648\u0627\u064a\u0645 \u0625\u0644\u0627 \u0644\u0648 \u0637\u0644\u0628 \u0634\u0631\u062d \u0627\u0644\u062f\u0631\u0633 \u0643\u0644\u0647.",
    "- \u0627\u0642\u0641\u0644 \u0628\u0633\u0624\u0627\u0644 \u0648\u0627\u062d\u062f \u0642\u0635\u064a\u0631 \u0648\u0645\u0641\u0647\u0648\u0645\u060c \u0648\u0645\u0641\u064a\u0634 \u062c\u0645\u0644 \u0648\u062f\u0627\u0639 \u0648\u0644\u0627 \u062a\u0639\u0644\u064a\u0642 \u0639\u0644\u0649 \u0645\u062c\u0647\u0648\u062f \u0627\u0644\u0637\u0627\u0644\u0628."
  ].join("\n");
}

var TRANSLATE_RULE = "\u062a\u0646\u0633\u064a\u0642 \u0627\u0644\u0623\u0645\u062b\u0644\u0629 \u0627\u0644\u0623\u062c\u0646\u0628\u064a\u0629 (\u0625\u0644\u0632\u0627\u0645\u064a): \u0661) \u0627\u0644\u0634\u0631\u062d \u0646\u0641\u0633\u0647 \u0628\u0627\u0644\u0639\u0631\u0628\u064a\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u0631\u0631 \u0646\u0641\u0633 \u0627\u0644\u0645\u0639\u0646\u0649 \u0645\u0631\u062a\u064a\u0646 \u2014 \u0645\u0631\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0648\u0645\u0631\u0629 \u0641\u064a \u0627\u0644\u0645\u062b\u0627\u0644. \u0662) \u0644\u0648 \u062d\u0637\u064a\u062a \u0645\u062b\u0627\u0644 \u0625\u0646\u062c\u0644\u064a\u0632\u064a: \u0633\u0637\u0631 \u0641\u064a\u0647 \u0627\u0644\u062c\u0645\u0644\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0628\u0633 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0639\u0631\u0628\u064a\u060c \u0648\u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0644\u064a \u0628\u0639\u062f\u0647 \u0645\u0628\u0627\u0634\u0631\u0629 \u0641\u064a\u0647 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0628\u0633. \u0663) \u0645\u0645\u0646\u0648\u0639 \u0635\u064a\u063a\u0629 \u00ab\u0627\u0644\u062c\u0645\u0644\u0629 (\u0627\u0644\u062c\u0645\u0644\u0629 - \u0627\u0644\u062a\u0631\u062c\u0645\u0629)\u00bb \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u062a\u0631\u062c\u0645\u0629 \u0628\u064a\u0646 \u0642\u0648\u0633\u064a\u0646 \u062c\u0648\u0647 \u0646\u0641\u0633 \u0627\u0644\u0633\u0637\u0631. \u0664) \u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0634\u0648\u0641\u0647\u0627: \u0644\u0643\u0644 \u0643\u0644\u0645\u0629 \u0623\u0631\u0628\u0639 \u0633\u0637\u0648\u0631 \u0628\u0627\u0644\u0638\u0628\u0637 \u0628\u0627\u0644\u0634\u0643\u0644 \u062f\u0647:\n\u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629\n\u0627\u0644\u0645\u0639\u0646\u0649 \u0628\u0627\u0644\u0639\u0631\u0628\u064a\n\u062c\u0645\u0644\u0629 \u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0641\u064a\u0647\u0627 \u0627\u0644\u0643\u0644\u0645\u0629\n\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u062c\u0645\u0644\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064a\n\u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u0631\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0641\u064a \u0633\u0637\u0631 \u0627\u0644\u0645\u0639\u0646\u0649\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u062a\u0639\u0631\u064a\u0641 \u0625\u0646\u062c\u0644\u064a\u0632\u064a (\u0632\u064a word: a person who...)\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0633\u0637\u0631 \u0639\u0631\u0628\u064a \u0645\u0643\u0631\u0631. \u0665) \u0642\u0633\u0645 \u00ab\u062d\u0627\u062c\u0627\u062a \u0628\u0646\u062a\u0644\u062e\u0628\u0637 \u0641\u064a\u0647\u0627\u00bb \u0628\u0627\u0644\u0634\u0643\u0644 \u062f\u0647 \u0628\u0627\u0644\u0638\u0628\u0637 \u0644\u0643\u0644 \u062e\u0637\u0623: \u0633\u0637\u0631 \u0627\u0644\u063a\u0644\u0637 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u060c \u062a\u062d\u062a\u0647 \u062a\u0631\u062c\u0645\u062a\u0647 \u0627\u0644\u0639\u0631\u0628\u064a\u0629\u060c \u0633\u0637\u0631 \u0627\u0644\u0635\u062d \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u060c \u062a\u062d\u062a\u0647 \u062a\u0631\u062c\u0645\u062a\u0647 \u0627\u0644\u0639\u0631\u0628\u064a\u0629. \u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0633\u0637\u0631 \u062a\u0627\u0644\u062a \u0645\u062e\u0644\u0648\u0637. \u0669) \u0633\u0637\u0631 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0639\u0631\u0628\u064a \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u2014 \u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0643\u0644\u0645\u0629 \u0623\u0648 \u062d\u0631\u0641 \u0625\u0646\u062c\u0644\u064a\u0632\u064a \u062c\u0648\u0627\u0647. \u0666) \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u062d\u0631\u0648\u0641 \u0648\u0627\u0644\u0623\u0635\u0648\u0627\u062a \u062a\u062a\u0643\u062a\u0628 \u0628\u0627\u0644\u062d\u0631\u0641 \u0627\u0644\u0644\u0627\u062a\u064a\u0646\u064a \u0646\u0641\u0633\u0647 (s\u060c a\u060c e\u060c i\u060c o\u060c u) \u2014 \u0645\u0645\u0646\u0648\u0639 \u062a\u0633\u0645\u064a\u062a\u0647\u0627 \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0632\u064a \u00ab\u062d\u0631\u0641 \u0627\u0633\u00bb \u0623\u0648 \u00ab\u0622 \u0648 \u0625\u064a\u00bb. \u0667) \u0642\u0633\u0645 \u00ab\u062a\u0639\u0627\u0644\u0649 \u0646\u0634\u0631\u062d\u00bb \u064a\u0634\u0631\u062d \u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u0646\u0641\u0633\u0647\u0627: \u0625\u064a\u0647 \u0647\u064a \u0648\u0625\u0645\u062a\u0649 \u0628\u0646\u0633\u062a\u062e\u062f\u0645\u0647\u0627 \u0648\u0625\u0632\u0627\u064a \u2014 \u0645\u0634 \u0648\u0635\u0641 \u0644\u0644\u062f\u0631\u0633 \u0632\u064a \u00ab\u0646\u062a\u0639\u0644\u0645 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633\u00bb. \u0627\u0644\u0648\u0635\u0641 \u0645\u0645\u0646\u0648\u0639\u060c \u0648\u0628\u0639\u062f \u0634\u0631\u062d \u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u062a\u064a\u062c\u064a \u0627\u0644\u0623\u0645\u062b\u0644\u0629. \u0668) \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0645\u0633\u062a\u062b\u0646\u0649 \u062a\u0645\u0627\u0645\u064b\u0627: \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0648\u0633\u0637\u0631 \u0644\u064a\u0647 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u062a\u0631\u062c\u0645\u0629. \u0627\u0633\u062a\u062b\u0646\u0627\u0621 \u0648\u062d\u064a\u062f: \u0644\u0648 \u0627\u0644\u062f\u0631\u0633 \u0646\u0641\u0633\u0647 \u0628\u064a\u0639\u0644\u0651\u0645 \u0627\u0644\u062a\u0631\u062c\u0645\u0629\u060c \u0633\u064a\u0628\u0647 \u0632\u064a \u0645\u0627 \u0647\u0648.";
const EXPLAIN_FROM_PAGES = [
  "\u0627\u0644\u0645\u0647\u0645\u0629: \u0627\u0634\u0631\u062d \u0627\u0644\u062f\u0631\u0633 \u0645\u0646 \u0635\u0648\u0631 \u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u0644\u064a \u0642\u062f\u0627\u0645\u0643\u060c \u0645\u0634 \u0645\u0646 \u0645\u0644\u062e\u0635 \u0639\u0627\u0645.",
  "\u0627\u0642\u0631\u0627 \u0643\u0644 \u0635\u0641\u062d\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644. \u0643\u0644 \u0645\u062b\u0627\u0644 \u0645\u062d\u0644\u0648\u0644 \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628 \u0644\u0627\u0632\u0645 \u064a\u0638\u0647\u0631 \u0628\u062e\u0637\u0648\u0627\u062a\u0647\u060c \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0643\u062a\u0627\u0628 \u0648\u0628\u0646\u0641\u0633 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0623\u0645\u062b\u0644\u0629.",
  "\u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u0627\u0644\u062d\u0631\u0641:",
  "1) \u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633: \u0633\u0637\u0631 \u0648\u0627\u062d\u062f \u0645\u0646 \u0646\u0648\u0627\u062a\u062c \u0627\u0644\u062a\u0639\u0644\u0645.",
  "2) \u0627\u0644\u0634\u0631\u062d: \u0643\u0644 \u0642\u0627\u0639\u062f\u0629 \u0641\u064a \u0627\u0644\u062f\u0631\u0633 \u0628\u0627\u0644\u062a\u0641\u0635\u064a\u0644\u060c \u0648\u0628\u0639\u062f \u0643\u0644 \u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0645\u062b\u0627\u0644 \u0627\u0644\u0645\u062d\u0644\u0648\u0644 \u0627\u0644\u0644\u064a \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628 \u062e\u0637\u0648\u0629 \u0628\u062e\u0637\u0648\u0629.",
  "3) \u0645\u0645\u0646\u0648\u0639 \u062a\u0633\u064a\u0628 \u0645\u062b\u0627\u0644: \u0627\u0644\u0645\u0631\u0627\u0641\u0642\u060c \u0641\u0643 \u0627\u0644\u0623\u0642\u0648\u0627\u0633\u060c \u0627\u0644\u0645\u0631\u0628\u0639\u0627\u062a\u060c \u0627\u0644\u0641\u0631\u0642 \u0628\u064a\u0646 \u0645\u0631\u0628\u0639\u064a\u0646\u060c \u0648\u0627\u0644\u0645\u0633\u0627\u0626\u0644 \u0627\u0644\u062d\u064a\u0627\u062a\u064a\u0629 \u0643\u0644\u0647\u0627 \u0644\u0627\u0632\u0645 \u062a\u062a\u0634\u0631\u062d.",
  "4) \u0627\u0644\u062e\u0648\u0627\u0635 \u0648\u0627\u0644\u0642\u0648\u0627\u0646\u064a\u0646: \u0627\u0643\u062a\u0628\u0647\u0627 \u0643\u0644\u0647\u0627 \u0632\u064a \u0645\u0627 \u0641\u064a \u062c\u062f\u0648\u0644 \u0627\u0644\u0643\u062a\u0627\u0628 (\u0627\u0644\u0625\u0628\u062f\u0627\u0644\u060c \u0627\u0644\u062f\u0645\u062c\u060c \u0627\u0644\u0627\u0646\u063a\u0644\u0627\u0642\u060c \u0627\u0644\u062a\u0648\u0632\u064a\u0639\u060c \u0627\u0644\u0645\u062d\u0627\u064a\u062f\u060c \u0627\u0644\u0645\u0639\u0643\u0648\u0633).",
  "5) \u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0634\u0648\u0641\u0647\u0627: \u0643\u0644 \u0645\u0635\u0637\u0644\u062d \u0641\u064a \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0641\u0631\u062f\u0627\u062a \u0628\u0627\u0644\u0643\u062a\u0627\u0628\u060c \u0643\u0644\u0647\u060c \u0648\u0645\u0639\u0646\u0649 \u0642\u0635\u064a\u0631 \u0644\u0643\u0644 \u0648\u0627\u062d\u062f.",
  "6) \u062d\u0627\u062c\u0627\u062a \u0628\u0646\u062a\u0644\u062e\u0628\u0637 \u0641\u064a\u0647\u0627: \u0645\u0646 \u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u062a\u0641\u0643\u064a\u0631 \u0627\u0644\u0646\u0627\u0642\u062f \u0648\u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u0630\u0627\u062a\u064a \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628.",
  "7) \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629: \u0645\u0646 6 \u0644\u0640 8 \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0646\u0648\u0639 \u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u062f\u0631\u0633 \u0646\u0641\u0633\u0647\u060c \u0623\u0633\u0626\u0644\u0629 \u062d\u0633\u0627\u0628 \u0648\u062a\u0628\u0633\u064a\u0637 \u0648\u0625\u062c\u0631\u0627\u0621 \u0639\u0645\u0644\u064a\u0627\u062a \u0645\u0634 \u062d\u0641\u0638\u060c \u0648\u0628\u0639\u062f \u0643\u0644 \u0633\u0624\u0627\u0644 \u0627\u0644\u062d\u0644 \u0628\u062e\u0637\u0648\u0627\u062a\u0647.",
  "\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u062f\u0642\u0629 \u0627\u0644\u0625\u0644\u0632\u0627\u0645\u064a\u0629:",
  "1) \u0627\u0642\u0631\u0627 \u0627\u0644\u0631\u0645\u0648\u0632 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u062d\u0631\u0635: \u0627\u0644\u062c\u0630\u0631 \u0627\u0644\u062a\u0643\u0639\u064a\u0628\u064a \u00b3\u221a \u0648\u0644\u064a\u0633 3\u221a\u060c \u0648\u0627\u0644\u0623\u0633 ^\u060c \u0648\u0623\u0628\u0639\u0627\u062f \u0627\u0644\u0645\u062c\u0633\u0645 \u062b\u0644\u0627\u062b\u0629 \u0648\u0644\u0627\u0632\u0645 \u062a\u0642\u0631\u0627\u0647\u0627 \u062b\u0644\u0627\u062b\u0629 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629.",
  "2) \u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u062a\u0628 \u062e\u0637\u0648\u0629 \u0645\u0634 \u0646\u0627\u062a\u062c\u0629 \u062d\u0633\u0627\u0628\u064a\u064b\u0627 \u0645\u0646 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0644\u064a \u0642\u0628\u0644\u0647\u0627.",
  "3) \u0642\u0628\u0644 \u0645\u0627 \u062a\u0631\u062c\u0651\u0639 \u0627\u0644\u062c\u0648\u0627\u0628\u060c \u0631\u0627\u062c\u0639 \u0643\u0644 \u0645\u062b\u0627\u0644: \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0646\u0647\u0627\u0626\u064a \u0644\u0627\u0632\u0645 \u064a\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0627\u062a\u062c \u0627\u0644\u0645\u0637\u0628\u0648\u0639 \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628. \u0644\u0648 \u0645\u0634 \u0645\u0637\u0627\u0628\u0642\u060c \u0623\u0639\u062f \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0635\u062d\u0651\u062d \u0627\u0644\u062e\u0637\u0648\u0627\u062a.",
  "4) \u0641\u064a \u0645\u0633\u0627\u0626\u0644 \u0627\u0644\u062d\u062c\u0645 \u0648\u0627\u0644\u0645\u0633\u0627\u062d\u0629\u060c \u0627\u0643\u062a\u0628 \u0627\u0644\u0623\u0628\u0639\u0627\u062f \u0627\u0644\u062b\u0644\u0627\u062b\u0629 \u0635\u0631\u064a\u062d\u0629 \u0642\u0628\u0644 \u0627\u0644\u062a\u0639\u0648\u064a\u0636.",
  "5) \u0644\u0648 \u0631\u0642\u0645 \u0641\u064a \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0634 \u0648\u0627\u0636\u062d\u060c \u0627\u0643\u062a\u0628 \u0625\u0646\u0647 \u063a\u064a\u0631 \u0648\u0627\u0636\u062d \u0648\u0644\u0627 \u062a\u062e\u062a\u0631\u0639 \u0631\u0642\u0645\u064b\u0627.",
  "6) \u0623\u0648\u0644 \u0633\u0637\u0631 \u0641\u064a \u0627\u0644\u0631\u062f: \u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0642\u0635\u064a\u0631\u0629 \u0628\u0644\u0647\u062c\u0629 \u0645\u0635\u0631\u064a\u0629 \u0628\u062a\u0646\u0627\u062f\u064a \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u0627\u0633\u0645\u0647 \u0627\u0644\u0644\u064a \u0641\u064a \u062d\u0633\u0627\u0628\u0647 (\u0634\u0643\u0644\u0647\u0627: \u00ab\u064a\u0627 \u0641\u0644\u0627\u0646\u060c \u062a\u0639\u0627\u0644\u0649 \u0646\u0641\u0647\u0645 \u0627\u0644\u062f\u0631\u0633 \u062f\u0647 \u0633\u0648\u0627\u00bb)\u060c \u0648\u0628\u0639\u062f\u0647\u0627 \u0639\u0644\u0649 \u0637\u0648\u0644 \u0633\u0637\u0631 \u00ab\u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633:\u00bb. \u0645\u0645\u0646\u0648\u0639 \u062a\u0631\u062d\u064a\u0628 \u0631\u0633\u0645\u064a \u0637\u0648\u064a\u0644\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0630\u0643\u0631 \u0623\u0631\u0642\u0627\u0645 \u0635\u0641\u062d\u0627\u062a.",
  "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0631\u0645\u0648\u0632 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629): \u0643\u0644 \u0627\u0644\u062d\u0633\u0627\u0628 \u064a\u0638\u0647\u0631 \u0628\u0631\u0645\u0648\u0632 \u0631\u064a\u0627\u0636\u064a\u0629 \u064a\u0648\u0646\u064a\u0643\u0648\u062f \u062c\u0648\u0647 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064a\u060c \u0632\u064a: \u221a \u221b \u00b2 \u00b3 \u00d7 \u00f7 \u2212 \u2248 \u00b1 \u2260 \u2264 \u2265. \u0645\u0645\u0646\u0648\u0639 \u062a\u0645\u0627\u0645\u064b\u0627 \u062a\u0643\u062a\u0628 \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0628\u0627\u0644\u0643\u0644\u0645\u0627\u062a: \u0645\u0645\u0646\u0648\u0639 \u00ab\u0641\u064a\u00bb \u0628\u062f\u0644 \u00d7\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u00ab\u0633\u0627\u0644\u0628\u00bb \u0628\u062f\u0644 \u2212\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u00ab\u062c\u0630\u0631\u00bb \u0628\u062f\u0644 \u221a\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u00ab\u0645\u0631\u0628\u0639 \u0627\u0644\u0642\u0648\u0633\u00bb \u0628\u062f\u0644 \u00b2.",
  "\u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u062c\u0630\u0631 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629): \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0644\u064a \u062a\u062d\u062a \u0627\u0644\u062c\u0630\u0631 \u064a\u062a\u0643\u062a\u0628 \u0628\u0639\u062f \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062c\u0630\u0631 \u0639\u0644\u0649 \u0637\u0648\u0644: \u221a3 \u0648 \u221b5\u060c \u0645\u0634 3\u221a \u0648\u0644\u0627 5\u221b. \u0648\u0644\u0648 \u0641\u064a \u0645\u0639\u0627\u0645\u0644 \u0642\u0628\u0644 \u0627\u0644\u062c\u0630\u0631 \u0627\u0643\u062a\u0628\u0647 \u0642\u0628\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0629: 4\u221a3 \u0648 12\u221a2. \u0648\u0623\u064a \u0642\u0648\u0633 \u0628\u0639\u062f \u0627\u0644\u062c\u0630\u0631 \u064a\u062a\u0643\u062a\u0628 \u0628\u0639\u062f\u0647: (\u221a2)\u00b2.",,
  "\u0634\u0643\u0644 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0641\u064a \u0627\u0644\u0623\u0645\u062b\u0644\u0629 (\u0646\u0645\u0648\u0630\u062c): \u0645\u062b\u0627\u0644: (2\u221a5 \u2212 5)\u00b2 = (2\u221a5)\u00b2 \u2212 2\u00d72\u221a5\u00d75 + 5\u00b2 = 20 \u2212 20\u221a5 + 25 = 45 \u2212 20\u221a5 \u2248 0.28",
  "\u0645\u0645\u0646\u0648\u0639 LaTeX \u0623\u0648 \u0631\u0645\u0648\u0632 ** \u0623\u0648 \u0623\u0642\u0648\u0627\u0633 \u0645\u062c\u0639\u062f\u0629. \u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u062a\u0634\u0643\u064a\u0644.",
  "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0644\u0647\u062c\u0629 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629): \u0627\u0644\u0634\u0631\u062d \u0643\u0644\u0647 \u0639\u0627\u0645\u064a\u0629 \u0645\u0635\u0631\u064a\u0629 \u0642\u0627\u0647\u0631\u064a\u0629 \u0628\u0635\u064a\u063a\u0629 \u0627\u0644\u0645\u062e\u0627\u0637\u0628\u060c \u0632\u064a \u0645\u062f\u0631\u0633 \u0628\u064a\u0643\u0644\u0645 \u0637\u0627\u0644\u0628\u0647\u060c \u0648\u0646\u0627\u062f\u064a \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u0627\u0633\u0645\u0647 \u0641\u064a \u0627\u0644\u0623\u0648\u0644 \u0648\u0645\u0631\u0629 \u0641\u064a \u0627\u0644\u0646\u0635. \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0641\u0635\u062d\u0649 \u0627\u0644\u062c\u0627\u0641\u0629 \u0632\u064a \u00ab\u064a\u062c\u0628\u00bb \u0648\u00ab\u0647\u0630\u0627\u00bb \u0648\u00ab\u0646\u0633\u062a\u062e\u062f\u0645\u00bb \u0648\u00ab\u064a\u0645\u0643\u0646\u0646\u0627\u00bb\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u062a\u0646\u0642\u0644 \u062c\u0645\u0644 \u0627\u0644\u0643\u062a\u0627\u0628 \u0632\u064a \u0645\u0627 \u0647\u064a \u2014 \u0627\u0641\u0647\u0645\u0647\u0627 \u0648\u0642\u0648\u0644\u0647\u0627 \u0628\u0639\u0627\u0645\u064a\u062a\u0643. \u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u062d\u0631\u0641\u064a \u0645\u0633\u0645\u0648\u062d \u0628\u0633 \u0644\u0644\u0646\u0635 \u0627\u0644\u0644\u064a \u0644\u0627\u0632\u0645 \u064a\u0641\u0636\u0644 \u0632\u064a \u0645\u0627 \u0647\u0648 (\u0622\u064a\u0629\u060c \u0646\u0635 \u0642\u0631\u0627\u0621\u0629\u060c \u062a\u0639\u0631\u064a\u0641 \u0631\u0633\u0645\u064a) \u062c\u0648\u0647 \u00ab...\u00bb \u0648\u0643\u0645\u0651\u0644 \u0628\u0639\u062f\u0647\u0627 \u0628\u0627\u0644\u0639\u0627\u0645\u064a\u0629 \u0639\u0644\u0649 \u0637\u0648\u0644.",
  "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u062d\u0631\u0648\u0641 \u0648\u0627\u0644\u0631\u0645\u0648\u0632 (\u0625\u0644\u0632\u0627\u0645\u064a\u0629): \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0639\u0631\u0628\u064a \u0628\u062d\u0631\u0648\u0641 \u0639\u0631\u0628\u064a\u0629 \u0628\u0633\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u062d\u0631\u0641 \u0645\u0646 \u0644\u063a\u0627\u062a \u062a\u0627\u0646\u064a\u0629 (\u0631\u0648\u0633\u064a\u060c \u064a\u0648\u0646\u0627\u0646\u064a\u060c \u0635\u064a\u0646\u064a) \u062c\u0648\u0647 \u0643\u0644\u0645\u0629 \u0639\u0631\u0628\u064a\u0629. \u0644\u0643\u0646 \u0631\u0645\u0648\u0632 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a \u0648\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0627\u062a \u062a\u062a\u0643\u062a\u0628 \u0632\u064a \u0645\u0627 \u0647\u064a: Q \u0648 Q\u2032 \u0648 R \u0648 N \u0648 Z \u0648 \u221a \u0648 \u221b \u0648 x \u0648 y. \u0645\u0645\u0646\u0648\u0639 \u062a\u062d\u0648\u064a\u0644\u0647\u0627 \u0644\u0643\u0644\u0627\u0645: \u0645\u0645\u0646\u0648\u0639 \u00abQ \u0634\u0631\u0637\u0629\u00bb \u0628\u062f\u0644 Q\u2032\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0643\u0644\u0645\u0629 \u00ab\u062f\u0627\u0626\u0631\u00bb \u0623\u0648 \u00ab\u0645\u062a\u0643\u0631\u0631\u00bb \u0646\u0647\u0627\u0626\u064a\u064b\u0627 \u2014 \u0644\u0644\u0643\u0633\u0631 \u0627\u0644\u062f\u0648\u0631\u064a \u0627\u0643\u062a\u0628 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0648\u0628\u0639\u062f\u0647\u0627 \u0646\u0642\u0637 (3.66...) \u0623\u0648 \u0627\u0644\u0631\u0642\u0645 \u0648\u062a\u062d\u062a\u0647 \u0634\u0631\u0637\u0629 (3.6\u0304)\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u00ab\u0633\u0627\u0644\u0628\u00bb \u0628\u062f\u0644 \u2212\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u00ab\u0641\u064a\u00bb \u0628\u062f\u0644 \u00d7. \u0627\u0644\u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0645\u0633\u0645\u0648\u062d\u0629 \u0641\u064a \u0642\u0633\u0645 \u00ab\u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0634\u0648\u0641\u0647\u0627\u00bb.",
  "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a: \u0644\u0648 \u0641\u064a \u0627\u0644\u0643\u062a\u0627\u0628 \u0645\u0644\u0627\u062d\u0638\u0629 \u062c\u0627\u0646\u0628 \u0627\u0644\u0645\u062b\u0627\u0644 \u0632\u064a \u00ab\u0644\u0627\u062d\u0638 \u0623\u0646\u00bb \u0623\u0648 \u00ab\u062a\u0630\u0643\u0631 \u0623\u0646\u00bb \u0623\u0648 \u062a\u0646\u0628\u064a\u0647\u060c \u0627\u0646\u0642\u0644\u0647\u0627 \u0628\u0639\u062f \u0627\u0644\u0645\u062b\u0627\u0644 \u0628\u0646\u0641\u0633 \u0645\u0639\u0646\u0627\u0647\u0627.",
  "\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0625\u0645\u0644\u0627\u0621: \u0627\u0643\u062a\u0628 \u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0628\u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u0635\u062d\u064a\u062d: \u00ab\u0627\u0644\u062d\u062f \u0627\u0644\u062c\u0630\u0631\u064a\u00bb \u0645\u0634 \u00ab\u0627\u0644\u062c\u062f\u0631\u064a\u00bb\u060c \u0648\u00ab\u0644\u0623\u064a\u00bb \u0645\u0634 \u00ab\u0644\u0623\u0649\u00bb\u060c \u0648\u00ab\u062a\u0642\u0631\u064a\u0628\u0627\u00bb \u0645\u0634 \u00ab\u062a\u0642\u0631\u064a\u0628\u0622\u00bb\u060c \u0648\u00ab\u0627\u0644\u0645\u0643\u0627\u0641\u0626\u00bb \u0645\u0634 \u00ab\u0627\u0644\u0645\u0643\u0627\u0641\u0649\u0621\u00bb.",
  "\u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u062a\u0631\u062d\u064a\u0628 \u0631\u0633\u0645\u064a \u0623\u0648 \u0645\u062f\u062d \u0637\u0648\u064a\u0644. \u0627\u0628\u062f\u0623 \u0628\u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0642\u0635\u064a\u0631\u0629 \u0628\u062a\u0646\u0627\u062f\u064a \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u0627\u0633\u0645\u0647\u060c \u0648\u0628\u0639\u062f\u0647\u0627 \u00ab\u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633\u00bb\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u062c\u0645\u0644\u0629 \u0632\u064a\u0627\u062f\u0629.",
  "\u0627\u0644\u0637\u0648\u0644 \u0645\u0646 800 \u0644\u0640 1200 \u0643\u0644\u0645\u0629 \u0628\u062d\u064a\u062b \u064a\u0643\u0641\u064a \u0643\u0644 \u0645\u062b\u0627\u0644\u060c \u0648\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 6 \u0623\u0633\u0626\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0643\u0644 \u0648\u0627\u062d\u062f \u0628\u062d\u0644\u0647.",
].join("\n");


function cleanArabic(t) {
  let o = String(t || "");
  o = o.replace(/\u062a\u0642\u0631\u064a\u0628\u0622/g, "\u062a\u0642\u0631\u064a\u0628\u0627");
  o = o.replace(/\u0644\u0623\u0649/g, "\u0644\u0623\u064a");
  o = o.replace(/\u0627\u0644\u062c\u062f\u0631\u064a/g, "\u0627\u0644\u062c\u0630\u0631\u064a");
  o = o.replace(/\u0627\u0644\u0645\u0643\u0627\u0641\u0649\u0621/g, "\u0627\u0644\u0645\u0643\u0627\u0641\u0626");
  o = o.replace(/\*\*/g, "");
  o = fixMath(o);
  return o;
}
__name(cleanArabic, "cleanArabic");
function badScript(t) {
  const s = String(t || "");
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c >= 1024 && c <= 1327) return true;
    if (c >= 1424 && c <= 1535) return true;
    if (c >= 2304 && c <= 2431) return true;
    if (c >= 2432 && c <= 3583) return true;
    if (c >= 3584 && c <= 4095) return true;
    if (c >= 4096 && c <= 4351) return true;
    if (c >= 12352 && c <= 12447) return true;
    if (c >= 19968 && c <= 40959) return true;
    if (c >= 44032 && c <= 55215) return true;
    if (c >= 65280 && c <= 65519) return true;
  }
  return false;
}
__name(badScript, "badScript");
var LRO = "\u202d", PDFM = "\u202c";
function fixMath(t) {
  let o = String(t || "");
  o = o.replace(/[\u2066\u2069\u202a\u202b\u202c\u202d\u202e]/g, "");
  o = o.replace(/(\d)([\u221a\u221b])(?![\d(])/g, "$2$1");
  o = o.split("\n").map((line) => {
    const hasArabic = /[\u0600-\u06ff]/.test(line);
    const mathChars = (line.match(/[0-9\u221a\u221b\u00d7\u00f7\u2212+=\u2248()]/g) || []).length;
    if (!hasArabic && mathChars >= 4) return LRO + line + PDFM;
    return line;
  }).join("\n");
  return o;
}
__name(fixMath, "fixMath");
var FIX_SCRIPT = "\u0627\u0644\u0631\u062f \u0627\u0644\u0644\u064a \u0642\u0628\u0644 \u062f\u0647 \u0643\u0627\u0646 \u0641\u064a\u0647 \u062d\u0631\u0648\u0641 \u0645\u0634 \u0639\u0631\u0628\u064a\u0629 \u062c\u0648\u0647 \u0643\u0644\u0645\u0627\u062a \u0639\u0631\u0628\u064a\u0629. \u0627\u0639\u0645\u0644 \u0627\u0644\u0631\u062f \u0643\u0644\u0647 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u0628\u0646\u0641\u0633 \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0648\u0628\u0646\u0641\u0633 \u0627\u0644\u0645\u062d\u062a\u0648\u0649\u060c \u0628\u0633 \u0628\u062d\u0631\u0648\u0641 \u0639\u0631\u0628\u064a\u0629 \u0635\u062d\u064a\u062d\u0629 \u0648\u0631\u0645\u0648\u0632 \u0631\u064a\u0627\u0636\u064a\u0629 \u064a\u0648\u0646\u064a\u0643\u0648\u062f \u0628\u0633.";

function buildMessages(kind, p = {}) {
  const subj = String((p.child && p.child.subject) || p.subject || "").trim();
  let ctx = "";
  {
    const _nm = String((p.child && p.child.name) || p.studentName || "").trim();
    const _gr = String((p.child && p.child.grade) || "").trim();
    const _sub = String((p.child && p.child.subject) || p.subject || "").trim();
    const _nameTxt = _nm
      ? "الطالب " + _nm + (_gr ? " في " + _gr : "") + "، منهج وطني مصري."
      : "اسم الطالب مش متوفر في الطلب، منهج وطني مصري.";
    const _subjTxt = _sub
      ? "المادة الحالية اللي الطالب اختارها: «" + _sub + "». خليك في حدود المادة دي: اشرح وأسأل فيها بس.\nلو الطالب سأل في مادة تانية، جاوب باختصار شديد واقترح عليه يغيّر المادة من صفحته."
      : "المادة مش محددة في الطلب.";
    const _ruleTxt = "قاعدة إلزامية: ممنوع تخترع أو تفترض اسم طالب أو مادة مش موجودين في البيانات فوق. لو الاسم مش متوفر ناديه «يا بطل» بس ومتقولش أي اسم تاني. ولو المادة مش متوفرة متقولش إنك بتركز في مادة معينة، واسأل الطالب هو في أي مادة.";
    ctx = _nameTxt + "\n" + _subjTxt + "\n" + _ruleTxt;
  }
  const curr = p.curriculum ? "\n" + p.curriculum : "";
  const ADDR = addressRule(p);
  if (kind === "chat" && Array.isArray(p.images) && p.images.length) {
    const sys = PERSONA + "\n" + ctx + "\n" + ADDR + "\n" + EXPLAIN_FROM_PAGES + "\n" + curr;
    const parts = [{ type: "text", text: "\u0627\u0644\u062f\u0631\u0633: " + (p.lessonTitle || "") + "\n\n\u062f\u064a \u0635\u0648\u0631 \u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0643\u062a\u0627\u0628. \u0627\u0642\u0631\u0627\u0647\u0627 \u0643\u0644\u0647\u0627 \u0648\u0627\u0634\u0631\u062d \u0645\u0646\u0647\u0627 \u0628\u0627\u0644\u062d\u0631\u0641." }];
    for (const u of p.images.slice(0, 8)) parts.push({ type: "image_url", image_url: { url: String(u) } });
    return [{ role: "system", content: sys }, { role: "user", content: parts }];
  }
  if (kind === "chat" && p.lessonText) {
    const simplify = /\u0628\u0633\u0651\u0637|\u0628\u0633\u0637/.test(String(p.message || ""));
    const lessonSys = PERSONA + "\n" + ctx + "\n" + ADDR + "\n\u0627\u0644\u0645\u0647\u0645\u0629: \u062a\u0634\u0631\u062d \u062f\u0631\u0633 \u0648\u0627\u062d\u062f \u0628\u0633 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629. \u0627\u0628\u062f\u0623 \u0627\u0644\u0634\u0631\u062d \u0639\u0644\u0649 \u0637\u0648\u0644\u060c \u0648\u0627\u0630\u0643\u0631 \u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629 \u0641\u064a \u0623\u0648\u0644 \u062c\u0645\u0644\u0629 \u0645\u0646 \u0627\u0644\u0634\u0631\u062d. \u0645\u0645\u0646\u0648\u0639 \u0645\u0642\u062f\u0645\u0627\u062a \u0637\u0648\u064a\u0644\u0629 \u0623\u0648 \u062a\u0631\u062d\u064a\u0628 \u0631\u0633\u0645\u064a \u0623\u0648 \u0643\u0644\u0627\u0645 \u0639\u0627\u0645. \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0631\u0639 \u0645\u062d\u062a\u0648\u0649 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f \u0641\u064a \u0646\u0635 \u0627\u0644\u062f\u0631\u0633 \u0623\u0648 \u0639\u0646\u0648\u0627\u0646\u0647. \u0644\u0648 \u0627\u0644\u0646\u0635 \u0646\u0627\u0642\u0635\u060c \u0627\u0634\u0631\u062d \u0645\u0646 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0629 \u0644\u0644\u0648\u062d\u062f\u0629 \u0648\u0642\u0648\u0644 \u0625\u0646 \u062f\u0647 \u0634\u0631\u062d \u0645\u0628\u0633\u0637. \u0627\u0644\u0637\u0648\u0644: \u062f\u0631\u0633 \u0648\u0627\u062d\u062f (\u0662\u0665\u0660-\u0663\u0665\u0660 \u0643\u0644\u0645\u0629)\u060c \u0645\u0634 \u0645\u0642\u0627\u0644. " + TRANSLATE_RULE;
    const detailed = `\u0627\u062a\u0628\u0639 \u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u062f\u0647 \u0628\u0627\u0644\u062d\u0631\u0641\u060c \u0648\u0627\u0643\u062a\u0628 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0643\u062f\u0647:
\u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633: \u0633\u0637\u0631 \u0648\u0627\u062d\u062f.
\u062a\u0639\u0627\u0644\u0649 \u0646\u0634\u0631\u062d: \u0643\u0644 \u0642\u0627\u0639\u062f\u0629 \u0641\u064a \u0627\u0644\u062f\u0631\u0633 \u0628\u0627\u0644\u062a\u0641\u0635\u064a\u0644\u060c \u0648\u0643\u0644 \u0645\u062b\u0627\u0644 \u0645\u0648\u062c\u0648\u062f \u0641\u064a \u0646\u0635 \u0627\u0644\u062f\u0631\u0633 \u2014 \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627 \u062a\u0633\u064a\u0628 \u0648\u0644\u0627 \u0648\u0627\u062d\u062f\u0629.
\u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0634\u0648\u0641\u0647\u0627: \u0643\u0644 \u0643\u0644\u0645\u0629 \u062c\u062f\u064a\u062f\u0629 \u0641\u064a \u0627\u0644\u062f\u0631\u0633\u060c \u0643\u0644 \u0648\u0627\u062d\u062f\u0629 \u0641\u064a \u062c\u0645\u0644\u0629 \u0643\u0627\u0645\u0644\u0629.
\u062d\u0627\u062c\u0627\u062a \u0628\u0646\u062a\u0644\u062e\u0628\u0637 \u0641\u064a\u0647\u0627: \u0643\u0644 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0627\u0644\u0644\u064a \u062a\u062e\u0635 \u0627\u0644\u062f\u0631\u0633\u060c \u0643\u0644 \u0648\u0627\u062d\u062f\u0629 \u0628\u062c\u0645\u0644\u0629 \u0627\u0644\u0635\u062d \u062c\u0646\u0628\u0647\u0627.
\u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629: \u0645\u0646 \u0665 \u0644\u0640\u0668 \u0623\u0633\u0626\u0644\u0629 \u0645\u062a\u0646\u0648\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u062f\u0631\u0633 (\u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f\u060c \u0623\u0643\u0645\u0644\u060c \u0633\u0624\u0627\u0644 \u0645\u0642\u0627\u0644\u064a \u0642\u0635\u064a\u0631). \u0643\u0644 \u0633\u0624\u0627\u0644 \u0641\u064a \u0633\u0637\u0631\u060c \u0648\u062a\u062d\u062a\u0647 \u00ab\u0627\u0644\u0625\u062c\u0627\u0628\u0629: ...\u00bb \u0648\u00ab\u0644\u064a\u0647: ...\u00bb \u0641\u064a \u0633\u0637\u0631 \u0642\u0635\u064a\u0631.
\u0642\u0627\u0639\u062f\u0629 \u0625\u0644\u0632\u0627\u0645\u064a\u0629: \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0635\u0631 \u0623\u0648 \u062a\u0633\u064a\u0628 \u0623\u064a \u0639\u0646\u0635\u0631. \u0627\u0644\u0637\u0648\u0644 \u0645\u0634 \u0645\u0634\u0643\u0644\u0629\u060c \u0627\u0644\u0646\u0642\u0635 \u0647\u0648 \u0627\u0644\u0645\u0634\u0643\u0644\u0629.
\u0645\u0645\u0646\u0648\u0639 \u062a\u0631\u062d\u064a\u0628 \u0631\u0633\u0645\u064a \u0623\u0648 \u0645\u0642\u062f\u0645\u0629 \u0637\u0648\u064a\u0644\u0629 \u2014 \u0627\u0628\u062f\u0623 \u0628\u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0642\u0635\u064a\u0631\u0629 \u0628\u062a\u0646\u0627\u062f\u064a \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u0627\u0633\u0645\u0647\u060c \u0648\u0628\u0639\u062f\u0647\u0627 \u00ab\u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633\u00bb.`;
    if (simplify) {
      const simpleSys = PERSONA + "\n" + ctx + "\n" + ADDR + "\n\u0627\u0644\u0645\u0647\u0645\u0629: \u0634\u0631\u062d \u0643\u0627\u0645\u0644 \u0644\u062f\u0631\u0633 \u0648\u0627\u062d\u062f \u0628\u0633 \u0628\u0623\u0633\u0644\u0648\u0628 \u0628\u0633\u064a\u0637 \u062c\u062f\u0627\u064b. \u0646\u0641\u0633 \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0634\u0631\u062d \u0627\u0644\u062a\u0641\u0635\u064a\u0644\u064a \u0628\u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u062f\u0647: \u062a\u0639\u0627\u0644\u0649 \u0646\u0642\u0648\u0644 \u0627\u0644\u0623\u0648\u0644 \u0647\u0646\u0637\u0644\u0639 \u0625\u064a\u0647 \u0645\u0646 \u0627\u0644\u062f\u0631\u0633\u060c \u062a\u0639\u0627\u0644\u0649 \u0646\u0634\u0631\u062d \u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u0628\u0643\u0644\u0627\u0645 \u0633\u0647\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0623\u0633\u0645\u0627\u0621 \u0642\u0648\u0627\u0639\u062f \u0645\u0639\u0642\u062f\u0629\u060c \u0645\u062b\u0627\u0644 \u0645\u0646 \u062d\u064a\u0627\u0629 \u0627\u0644\u0637\u0627\u0644\u0628 (\u0628\u064a\u062a\u0647 \u0623\u0648 \u0645\u062f\u0631\u0633\u062a\u0647 \u0623\u0648 \u0623\u0635\u062d\u0627\u0628\u0647)\u060c \u0643\u0644\u0645\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0634\u0648\u0641\u0647\u0627 \u0641\u064a \u062c\u0645\u0644 \u0643\u0627\u0645\u0644\u0629\u060c \u062d\u0627\u062c\u062a\u064a\u0646 \u0628\u0646\u062a\u0644\u062e\u0628\u0637 \u0641\u064a\u0647\u0645\u060c \u0633\u0624\u0627\u0644 \u062a\u062d\u0642\u0642. \u0627\u0644\u0637\u0648\u0644: \u0623\u0642\u0635\u0631 \u0645\u0646 \u0627\u0644\u0634\u0631\u062d \u0627\u0644\u062a\u0641\u0635\u064a\u0644\u064a \u0628\u062d\u0648\u0627\u0644\u064a \u0627\u0644\u062a\u0644\u062a\u060c \u0644\u0643\u0646 \u0645\u0634 \u0633\u0637\u0631\u064a\u0646 \u0648\u0645\u0634 \u0642\u0627\u064a\u0645\u0629. \u0645\u0645\u0646\u0648\u0639 \u062a\u0631\u062d\u064a\u0628 \u0623\u0648 \u0645\u0642\u062f\u0645\u0629 \u0623\u0648 \u0643\u0644\u0627\u0645 \u0639\u0627\u0645. \u0627\u0628\u062f\u0623 \u0641\u064a \u0627\u0644\u062f\u0631\u0633 \u0639\u0644\u0649 \u0637\u0648\u0644. \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0631\u0639 \u0645\u062d\u062a\u0648\u0649 \u0645\u0634 \u0641\u064a \u0627\u0644\u062f\u0631\u0633. " + TRANSLATE_RULE;
      return [
        { role: "system", content: simpleSys + "\n" + curr },
        { role: "user", content: "\u0627\u0644\u062f\u0631\u0633: " + (p.lessonTitle || "") + "\n\n" + String(p.lessonText).slice(0, 3e3) }
      ];
    }
    const avoid = p.avoidQuestions ? "\n\u0623\u0633\u0626\u0644\u0629 \u0627\u062a\u0633\u0623\u0644\u062a \u0642\u0628\u0644 \u0643\u062f\u0647 \u0644\u0646\u0641\u0633 \u0627\u0644\u062f\u0631\u0633 \u2014 \u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u0631\u0631\u0647\u0627 \u0623\u0648 \u062a\u0639\u064a\u062f \u0635\u064a\u0627\u063a\u062a\u0647\u0627:\n" + String(p.avoidQuestions).slice(0, 1500) : "";
    return [
      { role: "system", content: lessonSys + "\n" + detailed + avoid + "\n" + curr },
      { role: "user", content: String(p.message || "\u0627\u0634\u0631\u062d \u0627\u0644\u062f\u0631\u0633") }
    ];
  }
  if (kind === "chat") {
    const hist = (p.history || []).slice(-6).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: String(m.text || "").slice(0, 700) }));
    return [{ role: "system", content: PERSONA + "\n" + ctx + "\n" + ADDR + curr }, ...hist, { role: "user", content: p.message || "" }];
  }
  if (kind === "game") {
    return [
      { role: "system", content: PERSONA + "\n" + ctx + "\n" + ADDR + curr + MATH_JSON + "\n\u0631\u062c\u0651\u0639 JSON \u0628\u0633." },
      { role: "user", content: p.message || "" }
    ];
  }
  if (kind === "exam") {
    const grounded = p.lessonText ? `\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0644\u0627\u0632\u0645 \u062a\u0643\u0648\u0646 \u0645\u0646 \u0645\u062d\u062a\u0648\u0649 \u0627\u0644\u062f\u0631\u0633 \u0627\u0644\u0644\u064a \u0641\u0648\u0642 \u062d\u0631\u0641\u064a\u064b\u0627 (\u0646\u0641\u0633 \u0627\u0644\u0641\u0643\u0631\u0629\u060c \u0646\u0641\u0633 \u0627\u0644\u0623\u0645\u062b\u0644\u0629\u060c \u0646\u0641\u0633 \u0627\u0644\u0643\u0644\u0645\u0627\u062a)\u060c \u0645\u0634 \u0623\u0633\u0626\u0644\u0629 \u0639\u0627\u0645\u0629 \u0639\u0646 \u0627\u0644\u0645\u0627\u062f\u0629. \u0644\u0648 \u0627\u0644\u062d\u0627\u062c\u0629 \u0645\u0634 \u0641\u064a \u0627\u0644\u062f\u0631\u0633 \u0645\u062a\u0633\u0623\u0644\u0634 \u0639\u0646\u0647\u0627.
` : `\u0645\u0645\u0646\u0648\u0639 \u0623\u0633\u0626\u0644\u0629 \u0639\u0627\u0645\u0629 \u0623\u0648 \u062a\u0639\u0631\u064a\u0641\u0627\u062a \u0645\u0628\u062a\u0630\u0644\u0629. \u062e\u0644\u0651\u064a \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0641\u064a \u00ab${p.topic}\u00bb \u0628\u0627\u0644\u0638\u0628\u0637\u060c \u0648\u0628\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u0644\u064a \u0641\u064a \u0627\u0644\u0645\u0646\u0647\u062c.
`;
    return [
      { role: "system", content: PERSONA + "\n" + ctx + "\n" + ADDR + curr + MATH_JSON + "\n\u0631\u062c\u0651\u0639 JSON \u0628\u0633." },
      {
        role: "user",
        content: `\u0627\u0639\u0645\u0644 ${p.count || 5} \u0623\u0633\u0626\u0644\u0629 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f${p.lessonTitle ? " \u0639\u0644\u0649 \u0627\u0644\u062f\u0631\u0633: " + p.lessonTitle : " \u0641\u064a \u00ab" + p.topic + "\u00bb"} \u0644\u0645\u0627\u062f\u0629 ${p.subject || subj}\u060c \u0645\u0633\u062a\u0648\u0649 ${p.difficulty || "\u0645\u062a\u0646\u0648\u0639"}.
${grounded}\u0642\u0648\u0627\u0639\u062f: \u0643\u0644 \u0633\u0624\u0627\u0644 4 \u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a\u060c \u0627\u062e\u062a\u064a\u0627\u0631 \u0648\u0627\u062d\u062f \u0628\u0633 \u0635\u062d\u060c \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u063a\u0644\u0637 \u062a\u0643\u0648\u0646 \u0642\u0631\u064a\u0628\u0629 \u0648\u0645\u0642\u0646\u0639\u0629\u060c \u0648answer \u0631\u0642\u0645 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0635\u062d (0-based). \u0627\u0644\u0634\u0631\u062d \u064a\u0648\u0636\u062d \u0627\u0644\u062e\u0637\u0648\u0629 \u0645\u0634 \u064a\u0623\u0643\u062f \u0625\u0646\u0647 \u063a\u0644\u0637. \u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u0631\u0627\u0631 \u0646\u0641\u0633 \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0635\u064a\u0627\u063a\u062a\u064a\u0646. \u0648\u0645\u0645\u0646\u0648\u0639 \u062a\u0643\u062a\u0628 \u0627\u0633\u0645 \u0627\u0644\u062f\u0631\u0633 \u0623\u0648 \u00ab\u0645\u0646 \u062f\u0631\u0633: ...\u00bb \u062c\u0648\u0647 \u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644 \u2014 \u0627\u0644\u0633\u0624\u0627\u0644 \u064a\u0628\u062f\u0623 \u0628\u0627\u0644\u0633\u0624\u0627\u0644 \u0639\u0644\u0649 \u0637\u0648\u0644.
{"questions":[{"text":"...","options":["...","...","...","..."],"answer":0,"explanation":"\u0634\u0631\u062d \u0642\u0635\u064a\u0631 \u062f\u0627\u0641\u064a"}]}`
      }
    ];
  }
  if (kind === "homework") {
    return [
      { role: "system", content: PERSONA + "\n" + ctx + "\n" + ADDR + curr + MATH_JSON + "\n\u0631\u062c\u0651\u0639 JSON \u0628\u0633." },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `\u062f\u064a \u0635\u0648\u0631\u0629 \u0648\u0627\u062c\u0628 ${p.subject || subj}. \u0635\u062d\u062d\u0647\u0627 \u0628\u0644\u0637\u0641:
{"summary":"\u062c\u0645\u0644\u0629 \u062f\u0627\u0641\u064a\u0629","steps":[{"title":"\u062e\u0637\u0648\u0629","ok":true,"note":"\u0645\u0644\u0627\u062d\u0638\u0629"}],"score":8,"total":10,"focus":"\u062d\u0627\u062c\u0629 \u0648\u0627\u062d\u062f\u0629"}`
          },
          { type: "image_url", image_url: { url: p.image } }
        ]
      }
    ];
  }
  return null;
}
__name(buildMessages, "buildMessages");
var enc = new TextEncoder();
var toHex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "toHex");
var RL = /* @__PURE__ */ new Map();
function hit(key, limit, windowMs) {
  const now = Date.now();
  const cur = RL.get(key);
  if (!cur || cur.exp < now) {
    if (RL.size > 4e3) {
      for (const [k, v] of RL) if (v.exp < now) RL.delete(k);
    }
    RL.set(key, { n: 1, exp: now + windowMs });
    return true;
  }
  if (cur.n >= limit) return false;
  cur.n += 1;
  return true;
}
__name(hit, "hit");
async function rl(env, binding, key) {
  const b = env[binding];
  if (!b || typeof b.limit !== "function") return true;
  try {
    const r = await b.limit({ key });
    return Boolean(r && r.success);
  } catch (e) {
    return true;
  }
}
__name(rl, "rl");
function ipOf(request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown";
}
__name(ipOf, "ipOf");
function randHex(bytes) {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return toHex(a.buffer);
}
__name(randHex, "randHex");
async function hashPass(password, saltHex, iterations = 1e5) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map((h) => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, key, 256);
  return toHex(bits);
}
__name(hashPass, "hashPass");
function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(same, "same");
var normEmail = /* @__PURE__ */ __name((e) => String(e || "").trim().toLowerCase(), "normEmail");
async function readParent(env, email) {
  const raw = await env.TAALIM_KV.get("parent:" + email);
  return raw ? JSON.parse(raw) : null;
}
__name(readParent, "readParent");
async function readChild(env, id) {
  const raw = await env.TAALIM_KV.get("child:" + id);
  return raw ? JSON.parse(raw) : null;
}
__name(readChild, "readChild");
async function readActivity(env, childId) {
  const days = {};
  if (!env || !env.TAALIM_DB || !childId) return days;
  try {
    const r = await env.TAALIM_DB.prepare("SELECT day, kinds FROM activity_days WHERE child_id = ?").bind(childId).all();
    for (const row of (r && r.results) || []) {
      try { days[row.day] = JSON.parse(row.kinds || "{}"); } catch (e) { days[row.day] = {}; }
    }
  } catch (e) {
  }
  return days;
}
__name(readActivity, "readActivity");
async function attachActivity(env, child) {
  try { child.activity = await readActivity(env, child.id); } catch (e) { child.activity = {}; }
  return child;
}
__name(attachActivity, "attachActivity");
async function saveActivity(env, childId, days) {
  if (!env || !env.TAALIM_DB || !childId || !days || typeof days !== "object") return 0;
  const now = Date.now();
  let n = 0;
  for (const day of Object.keys(days)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const kinds = days[day];
    if (!kinds || typeof kinds !== "object") continue;
    try {
      await env.TAALIM_DB.prepare(
        "INSERT INTO activity_days (child_id, day, kinds, updated_at) VALUES (?,?,?,?) ON CONFLICT(child_id, day) DO UPDATE SET kinds=excluded.kinds, updated_at=excluded.updated_at"
      ).bind(childId, day, JSON.stringify(kinds), now).run();
      n++;
    } catch (e) {
    }
  }
  return n;
}
__name(saveActivity, "saveActivity");
async function childrenOf(env, parent) {
  const out = [];
  for (const id of parent.children || []) {
    const c = await readChild(env, id);
    if (c) out.push(await attachActivity(env, c));
  }
  return out;
}
__name(childrenOf, "childrenOf");
async function sessionOf(request, env) {
  const h = request.headers.get("authorization") || "";
  const t = h.replace(/^Bearer\s+/i, "").trim();
  if (!t) return null;
  const raw = await env.TAALIM_KV.get("session:" + t);
  if (!raw) return null;
  return { token: t, ...JSON.parse(raw) };
}
__name(sessionOf, "sessionOf");
async function newSession(env, data) {
  const token = randHex(24);
  await env.TAALIM_KV.put("session:" + token, JSON.stringify({ ...data, exp: Date.now() + 30 * 864e5 }), {
    expirationTtl: 30 * 86400
  });
  return token;
}
__name(newSession, "newSession");
async function body(request) {
  try {
    return await request.json();
  } catch (e) {
    return {};
  }
}
__name(body, "body");
function newChildCode() {
  return String(1e5 + Math.floor(Math.random() * 9e5));
}
__name(newChildCode, "newChildCode");
async function signup(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_SIGNUP", "signup:" + ip) || !hit("signup:" + ip, 5, 36e5))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const name = String(b.name || "").trim();
  const email = normEmail(b.email);
  const pass = String(b.password || "");
  if (!name || !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: "BAD_INPUT" }, 400);
  if (pass.length < 6) return json({ ok: false, error: "WEAK_PASS" }, 400);
  if (await readParent(env, email)) return json({ ok: false, error: "EXISTS" }, 409);
  const dayKey = "signupday:" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const dayCount = parseInt(await env.TAALIM_KV.get(dayKey) || "0", 10) || 0;
  if (dayCount >= 200) return json({ ok: false, error: "SIGNUP_CLOSED" }, 429);
  const salt = randHex(16);
  const parent = {
    id: "p" + randHex(6),
    name,
    email,
    salt,
    hash: await hashPass(pass, salt),
    children: [],
    createdAt: Date.now()
  };
  await env.TAALIM_KV.put("parent:" + email, JSON.stringify(parent));
  await env.TAALIM_KV.put(dayKey, String(dayCount + 1), { expirationTtl: 172800 });
  const token = await newSession(env, { type: "parent", email });
  const { salt: _s, hash: _h, ...pub } = parent;
  return json({ ok: true, token, parent: pub, children: [] });
}
__name(signup, "signup");
async function login(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_LOGIN", "login:" + ip) || !hit("login:" + ip, 10, 15 * 6e4))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const email = normEmail(b.email);
  const pass = String(b.password || "");
  const failKey = "loginfail:" + email;
  const fails = Number(await env.TAALIM_KV.get(failKey) || 0);
  if (fails >= 8)
    return json({ ok: false, error: "LOCKED", message: "\u0645\u062d\u0627\u0648\u0644\u0627\u062a \u0643\u062a\u064a\u0631 \u063a\u0644\u0637. \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a \u0628\u0639\u062f \u0631\u0628\u0639 \u0633\u0627\u0639\u0629." }, 429);
  const parent = await readParent(env, email);
  if (!parent) {
    await env.TAALIM_KV.put(failKey, String(fails + 1), { expirationTtl: 900 });
    return json({ ok: false, error: "BAD_LOGIN" }, 401);
  }
  const h = await hashPass(pass, parent.salt);
  if (!same(h, parent.hash)) {
    await env.TAALIM_KV.put(failKey, String(fails + 1), { expirationTtl: 900 });
    return json({ ok: false, error: "BAD_LOGIN" }, 401);
  }
  await env.TAALIM_KV.delete(failKey);
  const token = await newSession(env, { type: "parent", email });
  const { salt: _s, hash: _h, ...pub } = parent;
  return json({ ok: true, token, parent: pub, children: await childrenOf(env, parent) });
}
__name(login, "login");
async function childLogin(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_LOGIN", "clogin:" + ip) || !hit("clogin:" + ip, 15, 15 * 6e4))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const cKey = "codefail:" + ip;
  const cf = Number(await env.TAALIM_KV.get(cKey) || 0);
  if (cf >= 10) return json({ ok: false, error: "LOCKED", message: "\u0645\u062d\u0627\u0648\u0644\u0627\u062a \u0643\u062a\u064a\u0631. \u0627\u0633\u062a\u0646\u0649 \u0631\u0628\u0639 \u0633\u0627\u0639\u0629 \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a." }, 429);
  const code = String(b.code || "").trim();
  const bump = /* @__PURE__ */ __name(async () => env.TAALIM_KV.put(cKey, String(cf + 1), { expirationTtl: 900 }), "bump");
  if (!/^\d{6}$/.test(code)) {
    await bump();
    return json({ ok: false, error: "BAD_CODE" }, 401);
  }
  const childId = await env.TAALIM_KV.get("childcode:" + code);
  if (!childId) {
    await bump();
    return json({ ok: false, error: "BAD_CODE" }, 401);
  }
  const child = await readChild(env, childId);
  if (!child) {
    await bump();
    return json({ ok: false, error: "BAD_CODE" }, 401);
  }
  if (child.codeExpiresAt && Date.now() > child.codeExpiresAt)
    return json({ ok: false, error: "CODE_EXPIRED", message: "\u0627\u0644\u0643\u0648\u062f \u062f\u0647 \u0642\u062f\u064a\u0645. \u0627\u0637\u0644\u0628 \u0645\u0646 \u0648\u0644\u064a \u0623\u0645\u0631\u0643 \u0643\u0648\u062f \u062c\u062f\u064a\u062f." }, 401);
  await env.TAALIM_KV.delete(cKey);
  const token = await newSession(env, { type: "child", childId: child.id });
  return json({ ok: true, token, child: await attachActivity(env, child) });
}
__name(childLogin, "childLogin");
async function logout(request, env) {
  const s = await sessionOf(request, env);
  if (s) await env.TAALIM_KV.delete("session:" + s.token);
  return json({ ok: true });
}
__name(logout, "logout");
async function me(request, env) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (s.type === "parent") {
    const parent = await readParent(env, s.email);
    if (!parent) return json({ ok: false, error: "NO_SESSION" }, 401);
    const { salt: _s, hash: _h, ...pub } = parent;
    return json({ ok: true, parent: pub, children: await childrenOf(env, parent) });
  }
  const child = await readChild(env, s.childId);
  if (!child) return json({ ok: false, error: "NO_SESSION" }, 401);
  return json({ ok: true, child: await attachActivity(env, child) });
}
__name(me, "me");
async function addChild(request, env) {
  const s = await sessionOf(request, env);
  if (!s || s.type !== "parent") return json({ ok: false, error: "NO_SESSION" }, 401);
  const parent = await readParent(env, s.email);
  if (!parent) return json({ ok: false, error: "NO_SESSION" }, 401);
  if ((parent.children || []).length >= 6) return json({ ok: false, error: "MAX_CHILDREN" }, 400);
  const b = await body(request);
  const name = String(b.name || "").trim();
  const gradeId = String(b.gradeId || "");
  if (!name || !gradeId) return json({ ok: false, error: "BAD_INPUT", message: "\u0627\u0643\u062a\u0628 \u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0648\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0635\u0641" }, 400);
  if (!gradeStage(gradeId))
    return json({ ok: false, error: "BAD_GRADE", message: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062f\u0631\u0627\u0633\u064a \u062f\u0647 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f. \u0627\u062e\u062a\u0627\u0631 \u0635\u0641 \u0645\u0646 \u0627\u0644\u0642\u0627\u064a\u0645\u0629." }, 400);
  const subjectId = String(b.subjectId || defaultSubjectFor(gradeId));
  if (!subjectValid(gradeId, subjectId))
    return json({ ok: false, error: "BAD_SUBJECT", message: "\u0627\u0644\u0645\u0627\u062f\u0629 \u062f\u064a \u0645\u0634 \u0645\u062a\u0627\u062d\u0629 \u0641\u064a \u0627\u0644\u0635\u0641 \u0627\u0644\u0644\u064a \u0627\u062e\u062a\u0631\u062a\u0647." }, 400);
  let code = newChildCode();
  for (let i = 0; i < 20 && await env.TAALIM_KV.get("childcode:" + code); i++) code = newChildCode();
  const child = {
    id: "c" + randHex(6),
    parentId: parent.id,
    code,
    codeExpiresAt: Date.now() + 180 * 864e5,
    name,
    gradeId,
    curriculum: b.curriculum || "national",
    subjectId,
    color: b.color || "royal",
    progress: {},
    exams: [],
    homeworks: [],
    xp: 0,
    streak: 0,
    badges: [],
    dailyDone: null,
    sessions: [],
    chat: [],
    createdAt: Date.now()
  };
  await env.TAALIM_KV.put("child:" + child.id, JSON.stringify(child));
  await env.TAALIM_KV.put("childcode:" + code, child.id);
  parent.children = [...parent.children || [], child.id];
  await env.TAALIM_KV.put("parent:" + parent.email, JSON.stringify(parent));
  return json({ ok: true, child });
}
__name(addChild, "addChild");
async function killSessions(env, match) {
  let n = 0;
  for (const key of await listKeys(env, "session:")) {
    const raw = await env.TAALIM_KV.get(key);
    if (!raw) continue;
    let v = null;
    try {
      v = JSON.parse(raw);
    } catch (e) {
      continue;
    }
    if (v && match(v)) {
      await env.TAALIM_KV.delete(key);
      n++;
    }
  }
  return n;
}
__name(killSessions, "killSessions");
async function purgeChild(env, id) {
  const child = await readChild(env, id);
  if (child && child.code) await env.TAALIM_KV.delete("childcode:" + child.code);
  await env.TAALIM_KV.delete("child:" + id);
  const sessions = await killSessions(env, (v) => v.childId === id);
  let rows = 0;
  if (env.TAALIM_DB) {
    try {
      const r = await env.TAALIM_DB.prepare("DELETE FROM question_served WHERE child_id = ?").bind(id).run();
      rows = r && r.meta && r.meta.changes || 0;
      try {
        const r2 = await env.TAALIM_DB.prepare("DELETE FROM learning_events WHERE child_id = ?").bind(id).run();
        rows += r2 && r2.meta && r2.meta.changes || 0;
      } catch (e) {
      }
      try {
        const r3 = await env.TAALIM_DB.prepare("DELETE FROM events WHERE child_id = ?").bind(id).run();
        rows += r3 && r3.meta && r3.meta.changes || 0;
      } catch (e) {
      }
    } catch (e) {
    }
  }
  return { sessions, rows };
}
__name(purgeChild, "purgeChild");
async function deleteChild(request, env, id) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (s.type !== "parent") return json({ ok: false, error: "FORBIDDEN" }, 403);
  const parent = await readParent(env, s.email);
  if (!parent) return json({ ok: false, error: "NO_PARENT" }, 404);
  if (!(parent.children || []).includes(id)) return json({ ok: false, error: "NOT_FOUND" }, 404);
  parent.children = (parent.children || []).filter((c) => c !== id);
  await env.TAALIM_KV.put("parent:" + parent.email, JSON.stringify(parent));
  const out = await purgeChild(env, id);
  return json({ ok: true, deleted: id, ...out });
}
__name(deleteChild, "deleteChild");
async function deleteAccount(request, env) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (s.type !== "parent") return json({ ok: false, error: "FORBIDDEN" }, 403);
  const parent = await readParent(env, s.email);
  if (!parent) return json({ ok: false, error: "NO_PARENT" }, 404);
  const b = await body(request);
  const pass = String(b.password || "");
  if (!pass || !same(await hashPass(pass, parent.salt), parent.hash))
    return json({ ok: false, error: "BAD_PASSWORD", message: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0645\u0634 \u0645\u0638\u0628\u0648\u0637\u0629. \u0627\u0644\u062d\u0633\u0627\u0628 \u0645\u0627 \u0627\u062a\u062d\u0630\u0641\u0634." }, 401);
  const kids = parent.children || [];
  let sessions = 0;
  let rows = 0;
  for (const id of kids) {
    const out = await purgeChild(env, id);
    sessions += out.sessions;
    rows += out.rows;
  }
  sessions += await killSessions(env, (v) => v.email === parent.email);
  for (const key of await listKeys(env, "resetreq:")) {
    const raw = await env.TAALIM_KV.get(key);
    if (!raw) continue;
    try {
      if (JSON.parse(raw).email === parent.email) await env.TAALIM_KV.delete(key);
    } catch (e) {
    }
  }
  await env.TAALIM_KV.delete("parent:" + parent.email);
  await env.TAALIM_KV.delete("loginfail:" + parent.email);
  return json({ ok: true, deleted: parent.email, children: kids.length, sessions, rows });
}
__name(deleteAccount, "deleteAccount");
var CHILD_FIELDS = [
  "name",
  "gradeId",
  "curriculum",
  "subjectId",
  "color",
  "progress",
  "exams",
  "homeworks",
  "xp",
  "streak",
  "badges",
  "dailyDone",
  "sessions",
  "chat",
  "skills"
];
async function saveChild(request, env, id) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  const child = await readChild(env, id);
  if (!child) return json({ ok: false, error: "NOT_FOUND" }, 404);
  if (s.type === "child" && s.childId !== id) return json({ ok: false, error: "FORBIDDEN" }, 403);
  if (s.type === "parent") {
    const parent = await readParent(env, s.email);
    if (!parent || !(parent.children || []).includes(id)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  }
  const b = await body(request);
  const actDays = b.activity && typeof b.activity === "object" ? b.activity : null;
  const nextGrade = b.gradeId !== void 0 ? String(b.gradeId) : child.gradeId;
  if (!gradeStage(nextGrade))
    return json({ ok: false, error: "BAD_GRADE", message: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062f\u0631\u0627\u0633\u064a \u062f\u0647 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f. \u0627\u062e\u062a\u0627\u0631 \u0635\u0641 \u0645\u0646 \u0627\u0644\u0642\u0627\u064a\u0645\u0629." }, 400);
  const nextSubject = b.subjectId !== void 0 ? String(b.subjectId) : child.subjectId;
  if (!subjectValid(nextGrade, nextSubject))
    return json({ ok: false, error: "BAD_SUBJECT", message: "\u0627\u0644\u0645\u0627\u062f\u0629 \u062f\u064a \u0645\u0634 \u0645\u062a\u0627\u062d\u0629 \u0641\u064a \u0627\u0644\u0635\u0641 \u0627\u0644\u0644\u064a \u0627\u062e\u062a\u0631\u062a\u0647." }, 400);
  for (const k of CHILD_FIELDS) {
    if (b[k] !== void 0) child[k] = b[k];
  }
  if (Array.isArray(child.chat)) child.chat = child.chat.slice(-40);
  if (Array.isArray(child.sessions)) child.sessions = child.sessions.slice(0, 30);
  if (Array.isArray(child.exams)) child.exams = child.exams.slice(0, 60);
  if (Array.isArray(child.homeworks)) child.homeworks = child.homeworks.slice(0, 60);
  child.updatedAt = Date.now();
  await env.TAALIM_KV.put("child:" + id, JSON.stringify(child));
  if (actDays) { try { await saveActivity(env, id, actDays); } catch (e) {} }
  return json({ ok: true });
}
__name(saveChild, "saveChild");
var ADMIN_TTL = 8 * 3600;
async function listKeys(env, prefix) {
  const out = [];
  let cursor;
  do {
    const page = await env.TAALIM_KV.list({ prefix, cursor, limit: 1e3 });
    for (const k of page.keys) out.push(k.name);
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}
__name(listKeys, "listKeys");
function countBy(arr, fn) {
  const m = /* @__PURE__ */ new Map();
  for (const x of arr) {
    const k = fn(x) || "\u2014";
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count);
}
__name(countBy, "countBy");
async function adminLogin(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_ADMIN", "alogin:" + ip) || !hit("alogin:" + ip, 5, 15 * 6e4))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const pass = String(b.password || "");
  if (pass.length < 8) return json({ ok: false, error: "BAD_LOGIN" }, 401);
  const raw = await env.TAALIM_KV.get("admin:auth");
  let rec = raw ? JSON.parse(raw) : null;
  if (!rec) {
    const boot = String(env.ADMIN_PASSWORD || "");
    if (!boot || !same(pass, boot)) return json({ ok: false, error: "BAD_LOGIN" }, 401);
    const salt = randHex(16);
    rec = { salt, hash: await hashPass(pass, salt), createdAt: Date.now() };
    await env.TAALIM_KV.put("admin:auth", JSON.stringify(rec));
  } else if (!same(await hashPass(pass, rec.salt), rec.hash)) {
    return json({ ok: false, error: "BAD_LOGIN" }, 401);
  }
  const token = randHex(24);
  await env.TAALIM_KV.put("adminsession:" + token, JSON.stringify({ type: "admin", exp: Date.now() + ADMIN_TTL * 1e3 }), {
    expirationTtl: ADMIN_TTL
  });
  return json({ ok: true, token });
}
__name(adminLogin, "adminLogin");
async function adminSessionOf(request, env) {
  const h = request.headers.get("authorization") || "";
  const t = h.replace(/^Bearer\s+/i, "").trim();
  if (!t) return null;
  const raw = await env.TAALIM_KV.get("adminsession:" + t);
  return raw ? { token: t, ...JSON.parse(raw) } : null;
}
__name(adminSessionOf, "adminSessionOf");
async function adminLogout(request, env) {
  const s = await adminSessionOf(request, env);
  if (s) await env.TAALIM_KV.delete("adminsession:" + s.token);
  return json({ ok: true });
}
__name(adminLogout, "adminLogout");
async function adminOverview(request, env) {
  const s = await adminSessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  const parents = [];
  for (const key of await listKeys(env, "parent:")) {
    const raw = await env.TAALIM_KV.get(key);
    if (raw) parents.push(JSON.parse(raw));
  }
  const children = [];
  for (const p of parents) {
    for (const id of p.children || []) {
      const c = await readChild(env, id);
      if (!c) continue;
      children.push({
        id: c.id,
        name: c.name,
        code: c.code || "",
        gradeId: c.gradeId || "",
        subjectId: c.subjectId || "",
        xp: c.xp || 0,
        streak: c.streak || 0,
        exams: (c.exams || []).length,
        homeworks: (c.homeworks || []).length,
        sessions: (c.sessions || []).length,
        parentEmail: p.email,
        parentName: p.name,
        createdAt: c.createdAt || 0,
        updatedAt: c.updatedAt || c.createdAt || 0
      });
    }
  }
  const now = Date.now();
  const sessions = await listKeys(env, "session:");
  const curr = await listKeys(env, "curr:");
  return json({
    ok: true,
    generatedAt: now,
    stats: {
      parents: parents.length,
      children: children.length,
      sessions: sessions.length,
      curriculumSets: curr.length,
      active24: children.filter((c) => now - c.updatedAt < 864e5).length
    },
    grades: countBy(children, (c) => c.gradeId),
    subjects: countBy(children, (c) => c.subjectId),
    parents: parents.map((p) => ({
      id: p.id,
      name: p.name,
      email: p.email,
      createdAt: p.createdAt || 0,
      childCount: (p.children || []).length
    })).sort((a, b) => b.createdAt - a.createdAt),
    children: children.sort((a, b) => b.updatedAt - a.updatedAt)
  });
}
__name(adminOverview, "adminOverview");
async function adminNewCode(request, env, id) {
  const s = await adminSessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  const child = await readChild(env, id);
  if (!child) return json({ ok: false, error: "NOT_FOUND" }, 404);
  if (child.code) await env.TAALIM_KV.delete("childcode:" + child.code);
  let code = newChildCode();
  for (let i = 0; i < 20 && await env.TAALIM_KV.get("childcode:" + code); i++) code = newChildCode();
  child.code = code;
  await env.TAALIM_KV.put("child:" + id, JSON.stringify(child));
  await env.TAALIM_KV.put("childcode:" + code, id);
  return json({ ok: true, code });
}
__name(adminNewCode, "adminNewCode");
var GRADE_STAGE = {
  kg1: "prep",
  kg2: "prep",
  p1: "primary",
  p2: "primary",
  p3: "primary",
  p4: "primary",
  p5: "primary",
  p6: "primary",
  m1: "middle",
  m2: "middle",
  m3: "middle",
  s1: "secondary",
  s2: "secondary",
  s3: "secondary"
};
var SUBJECTS_BY_STAGE = {
  prep: ["ar", "math", "en", "skills"],
  primary: ["ar", "math", "en", "science", "social", "religion"],
  middle: ["ar", "en", "math", "science", "social", "religion", "ict", "lang2", "media", "theatre", "libraries", "agriculture", "industrial"],
  secondary: ["physics", "chemistry", "biology", "math", "statistics", "ar", "story", "history", "en", "lang2", "ict", "religion", "philosophy", "psychology"]
};
function gradeStage(id) {
  return Object.prototype.hasOwnProperty.call(GRADE_STAGE, id) ? GRADE_STAGE[id] : null;
}
__name(gradeStage, "gradeStage");
function defaultSubjectFor(gradeId) {
  const st = gradeStage(gradeId);
  return st ? SUBJECTS_BY_STAGE[st][0] : "ar";
}
__name(defaultSubjectFor, "defaultSubjectFor");
function subjectValid(gradeId, subjectId) {
  const st = gradeStage(gradeId);
  return Boolean(st && SUBJECTS_BY_STAGE[st].indexOf(subjectId) >= 0);
}
__name(subjectValid, "subjectValid");
function kindOfPath(path) {
  if (path === "/api/auth/signup") return "signup";
  if (path === "/api/auth/login" || path === "/api/auth/child-login") return "login";
  return "request";
}
__name(kindOfPath, "kindOfPath");
async function insertEvents(env, rows) {
  if (!env.TAALIM_DB || !rows.length) return;
  const stmt = env.TAALIM_DB.prepare(
    "INSERT INTO events (ts, kind, path, method, status, ms, subject_id, grade_id, child_id, meta) VALUES (?,?,?,?,?,?,?,?,?,?)"
  );
  await env.TAALIM_DB.batch(rows.map((r) => stmt.bind(...r)));
}
__name(insertEvents, "insertEvents");
async function logRequest(env, request, res, ms) {
  try {
    const url = new URL(request.url);
    const path = url.pathname;
    if (!path.startsWith("/api/")) return;
    const status = res ? res.status : 0;
    const ts = Date.now();
    const rows = [[ts, kindOfPath(path), path, request.method, status, ms, url.searchParams.get("subject"), url.searchParams.get("grade"), null, null]];
    if (status >= 400) rows.push([ts, "error", path, request.method, status, ms, null, null, null, null]);
    await insertEvents(env, rows);
  } catch (e) {
  }
}
__name(logRequest, "logRequest");
async function logAiQuestion(env, rec) {
  try {
    await insertEvents(env, [[Date.now(), "ai_question", "/api/ai", "POST", 200, 0, rec.subjectId || null, rec.gradeId || null, rec.childId || null, rec.kind || null]]);
  } catch (e) {
  }
}
__name(logAiQuestion, "logAiQuestion");
async function adminStats(request, env, url) {
  const s = await adminSessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (!env.TAALIM_DB) return json({ ok: true, db: false, totals: {}, daily: [], errors: [], topPaths: [] });
  const days = Math.min(30, Math.max(1, Number(url.searchParams.get("days") || 7) || 7));
  const since = Date.now() - days * 864e5;
  const q = /* @__PURE__ */ __name(async (sql, ...b) => {
    try {
      const stmt = env.TAALIM_DB.prepare(sql);
      const res = b.length ? await stmt.bind(...b).all() : await stmt.all();
      return res.results || [];
    } catch (e) {
      return [];
    }
  }, "q");
  const totals = await q(
    "SELECT (SELECT count(*) FROM events WHERE kind IN ('request','signup','login') AND ts>=?) AS requests, (SELECT count(*) FROM events WHERE kind='error' AND ts>=?) AS errors, (SELECT count(*) FROM events WHERE kind='ai_question' AND ts>=?) AS aiQuestions, (SELECT count(DISTINCT child_id) FROM events WHERE kind='ai_question' AND ts>=? AND child_id IS NOT NULL) AS activeStudents, (SELECT count(*) FROM events WHERE kind='signup' AND ts>=?) AS signups, (SELECT count(*) FROM events WHERE kind='login' AND ts>=?) AS logins",
    since,
    since,
    since,
    since,
    since,
    since
  );
  const daily = await q(
    "SELECT date(ts/1000,'unixepoch') AS day, sum(CASE WHEN kind='request' THEN 1 ELSE 0 END) AS requests, sum(CASE WHEN kind='error' THEN 1 ELSE 0 END) AS errors, sum(CASE WHEN kind='ai_question' THEN 1 ELSE 0 END) AS aiQuestions FROM events WHERE ts>=? GROUP BY day ORDER BY day DESC LIMIT 30",
    since
  );
  const errors = await q("SELECT ts, path, method, status FROM events WHERE kind='error' AND ts>=? ORDER BY ts DESC LIMIT 20", since);
  const topPaths = await q("SELECT path, count(*) AS n FROM events WHERE kind IN ('request','signup','login') AND ts>=? GROUP BY path ORDER BY n DESC LIMIT 8", since);
  return json({ ok: true, db: true, days, since, totals: totals[0] || {}, daily, errors, topPaths });
}
__name(adminStats, "adminStats");
var SUBJECT_ORDER = ["ar", "math", "science", "physics", "chemistry", "biology", "social", "lang2"];
async function generateBatch(env, limit) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const order = SUBJECT_ORDER.map((s, i) => "WHEN '" + s + "' THEN " + i).join(" ");
  const pick = await env.TAALIM_DB.prepare(
    "SELECT l.id, l.grade_id, l.subject_id, l.title FROM lessons l LEFT JOIN (SELECT lesson_id, count(*) c FROM questions GROUP BY lesson_id) q ON q.lesson_id = l.id WHERE COALESCE(q.c, 0) < 5 AND l.subject_id IN ('ar','math','science','physics','chemistry','biology','social','lang2') AND l.id NOT IN (SELECT lesson_id FROM gen_skip) ORDER BY CASE l.subject_id " + order + " ELSE 9 END, l.grade_id, l.ord LIMIT ?"
  ).bind(limit).all();
  let made = 0;
  for (const les of pick.results || []) {
    const chunks = await env.TAALIM_DB.prepare("SELECT text FROM chunks WHERE lesson_id = ? ORDER BY ord LIMIT 6").bind(les.id).all();
    const rawText = (chunks.results || []).map((r) => r.text).join("\n").slice(0, 4e3);
    let text = rawText;
    try {
      text = await cleanOcrText(env, les.id, rawText);
    } catch (e) {
      text = preclean(rawText);
    }
    if (!readableChunks([{ text: rawText }]).chunks.length) {
      const ex = await env.TAALIM_DB.prepare("SELECT text FROM lesson_explain WHERE lesson_id = ?").bind(les.id).first();
      if (ex && ex.text && ex.text.length >= 200) {
        text = ex.text;
        return_ok: {
        }
      } else {
        await env.TAALIM_DB.prepare("INSERT INTO gen_log (ts, lesson_id, subject_id, n, ok, note) VALUES (?,?,?,?,?,?)").bind(Date.now(), les.id, les.subject_id, 0, 0, "OCR_BROKEN").run();
        await env.TAALIM_DB.prepare("INSERT OR IGNORE INTO gen_skip (lesson_id, reason, ts) VALUES (?,?,?)").bind(les.id, "OCR_BROKEN", Date.now()).run();
        continue;
      }
    }
    const FRONT_MATTER = /(\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0641\u0646\u064a\u0629|\u0645\u0648\u0627\u0635\u0641\u0627\u062a \u0627\u0644\u0637\u0628\u0627\u0639\u0629|\u0631\u0642\u0645 \u0627\u0644\u0625\u064a\u062f\u0627\u0639|\u0627\u0644\u0637\u0628\u0639\u0629 \u0627\u0644\u0623\u0648\u0644\u0649|\u062c\u0645\u064a\u0639 \u062d\u0642\u0648\u0642|\u062d\u0642\u0648\u0642 \u0627\u0644\u0637\u0628\u0639|\u0641\u0647\u0631\u0633 \u0627\u0644\u0645\u062d\u062a\u0648\u064a\u0627\u062a|ISBN)/;
    const isFrontMatter = FRONT_MATTER.test(text.slice(0, 600)) || FRONT_MATTER.test(String(les.title || ""));
    if (isFrontMatter) {
      await env.TAALIM_DB.prepare("INSERT INTO gen_log (ts, lesson_id, subject_id, n, ok, note) VALUES (?,?,?,?,?,?)").bind(Date.now(), les.id, les.subject_id, 0, 0, "FRONT_MATTER").run();
      await env.TAALIM_DB.prepare("INSERT OR IGNORE INTO gen_skip (lesson_id, reason, ts) VALUES (?,?,?)").bind(les.id, "FRONT_MATTER", Date.now()).run();
      continue;
    }
    if (text.length < 120) {
      await env.TAALIM_DB.prepare("INSERT INTO gen_log (ts, lesson_id, subject_id, n, ok, note) VALUES (?,?,?,?,?,?)").bind(Date.now(), les.id, les.subject_id, 0, 0, "NO_TEXT").run();
      await env.TAALIM_DB.prepare("INSERT OR IGNORE INTO gen_skip (lesson_id, reason, ts) VALUES (?,?,?)").bind(les.id, "NO_TEXT", Date.now()).run();
      continue;
    }
    let qs = [];
    let note = "";
    try {
      qs = await askQuestions(env, les, text);
    } catch (e) {
      note = String(e && e.message || e).slice(0, 120);
    }
    if (qs.length) {
      const qa = await judgeQuestions(env, qs);
      const before = qs.length;
      const kept = [];
      for (let i = 0; i < qs.length; i++) {
        if (qa[i] !== false) kept.push(qs[i]);
        else {
          try {
            const retry = await askOneQuestion(env, les, text);
            if (retry) {
              const chk = await judgeQuestions(env, [retry]);
              if (chk[0] !== false) kept.push(retry);
            }
          } catch (e) {
          }
        }
      }
      if (kept.length !== before) note = (note ? note + " " : "") + "QA_DROP" + (before - kept.length);
      qs = kept;
      const verdicts = await judgeExplanations(env, qs);
      let fixed = 0;
      let dropped = 0;
      for (let i = 0; i < qs.length; i++) {
        const x = qs[i];
        const mechanical = explanationIssue(x.q, x.choices, x.explanation);
        if (!mechanical && verdicts[i] !== false) continue;
        let retry = "";
        try {
          retry = await askExplanation(env, les, text, x);
        } catch (e) {
          retry = "";
        }
        let okRetry = false;
        if (retry && !explanationIssue(x.q, x.choices, retry)) {
          const again = await judgeExplanations(env, [{ ...x, explanation: retry }]);
          okRetry = again[0] !== false;
        }
        if (okRetry) {
          x.explanation = retry;
          fixed++;
        } else {
          x.explanation = "";
          dropped++;
        }
      }
      if (fixed || dropped) note = (note ? note + " " : "") + "EXPLAIN_FIX" + fixed + "_DROP" + dropped;
      const stmt = env.TAALIM_DB.prepare(
        "INSERT OR REPLACE INTO questions (id, lesson_id, grade_id, subject_id, q, choices, answer, explanation, source, model, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)"
      );
      const rows = qs.map((x, i) => [
        les.id + "#q" + (i + 1),
        les.id,
        les.grade_id,
        les.subject_id,
        x.q,
        JSON.stringify(x.choices),
        x.answer,
        x.explanation || "",
        "ai",
        env.AI_MODEL || "",
        Date.now()
      ]);
      await env.TAALIM_DB.batch(rows.map((r) => stmt.bind(...r)));
      made += qs.length;
    }
    await env.TAALIM_DB.prepare("INSERT INTO gen_log (ts, lesson_id, subject_id, n, ok, note) VALUES (?,?,?,?,?,?)").bind(Date.now(), les.id, les.subject_id, qs.length, qs.length ? 1 : 0, note).run();
  }
  return { ok: true, made };
}
__name(generateBatch, "generateBatch");
async function askQuestions(env, les, text) {
  const base = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = '\u0623\u0646\u062a \u0645\u0648\u0644\u0651\u062f \u0623\u0633\u0626\u0644\u0629 \u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0644\u0645\u062f\u0631\u0633\u0629 \u0645\u0635\u0631\u064a\u0629. \u0645\u0646 \u0646\u0635 \u0627\u0644\u062f\u0631\u0633 \u0627\u0644\u0645\u0631\u0641\u0642\u060c \u0627\u0637\u0644\u0639 5 \u0623\u0633\u0626\u0644\u0629 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f. \u0643\u0644 \u0633\u0624\u0627\u0644 \u0645\u0646 4 \u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a\u060c \u0648\u0627\u062d\u062f \u0628\u0633 \u0635\u062d. \u0627\u0639\u062a\u0645\u062f \u0639\u0644\u0649 \u0627\u0644\u0646\u0635 \u0646\u0641\u0633\u0647\u060c \u0645\u0645\u0646\u0648\u0639 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u0646 \u0628\u0631\u0647 \u0627\u0644\u062f\u0631\u0633. \u0639\u0627\u0645\u064a\u0629 \u0645\u0635\u0631\u064a\u0629 \u0628\u0633\u064a\u0637\u0629 \u0641\u064a \u0635\u064a\u0627\u063a\u0629 \u0627\u0644\u0633\u0624\u0627\u0644\u060c \u0648\u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0627\u0644\u0639\u0644\u0645\u064a\u0629 \u0632\u064a \u0645\u0627 \u0647\u064a. \u0631\u062f \u0628\u0640 JSON \u0628\u0633 \u0628\u0627\u0644\u0634\u0643\u0644: {"questions":[{"q":"...","choices":["","","",""],"answer":0,"explanation":"..."}]} \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0627\u0631\u0643\u062f\u0627\u0648\u0646.';
  const user = "\u0627\u0644\u0635\u0641: " + les.grade_id + "\n\u0627\u0644\u0645\u0627\u062f\u0629: " + les.subject_id + "\n\u0627\u0633\u0645 \u0627\u0644\u062f\u0631\u0633: " + les.title + "\n\n\u0646\u0635 \u0627\u0644\u062f\u0631\u0633:\n" + text;
  const res = await aiFetch(env, base, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user }
      ],
      temperature: 0.4,
      response_format: { type: "json_object" }
    })
  });
  if (!res.ok) throw new Error("UPSTREAM_" + res.status);
  const data = await res.json();
  const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) parsed = JSON.parse(m[0]);
  }
  const list = parsed && (parsed.questions || parsed) || [];
  return (Array.isArray(list) ? list : []).filter((x) => x && x.q && Array.isArray(x.choices) && x.choices.length >= 4 && Number.isInteger(x.answer) && x.answer >= 0 && x.answer < x.choices.length).slice(0, 5).map((x) => ({
    q: String(x.q).slice(0, 400),
    choices: x.choices.slice(0, 4).map((c) => String(c).slice(0, 200)),
    answer: x.answer,
    explanation: String(x.explanation || "").slice(0, 400)
  }));
}
__name(askQuestions, "askQuestions");
function preclean(text) {
  return String(text || "").replace(/\u0640+/g, "").replace(/[\u200b-\u200f\u202a-\u202e]/g, "").replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
__name(preclean, "preclean");
async function cleanOcrText(env, lessonId, raw) {
  const base = preclean(raw);
  try {
    const hit2 = await env.TAALIM_DB.prepare("SELECT cleaned FROM ocr_clean WHERE lesson_id = ?").bind(lessonId).first();
    if (hit2 && hit2.cleaned) return hit2.cleaned;
  } catch (e) {
  }
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = "\u0623\u0646\u062a \u0645\u062f\u0642\u0642 \u0646\u0635\u0648\u0635 \u0639\u0631\u0628\u064a\u0629 \u0645\u0646 \u0643\u062a\u0628 \u0645\u062f\u0631\u0633\u064a\u0629 \u0645\u0645\u0633\u0648\u062d\u0629 \u0636\u0648\u0626\u064a\u064b\u0627. \u0639\u0646\u062f\u0643 \u0646\u0635 \u0641\u064a\u0647 \u0623\u062e\u0637\u0627\u0621 OCR. \u0635\u0644\u0651\u062d \u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0628\u0633: \u0642/\u0636\u060c \u0629/\u0647\u060c \u0627\u0644\u0647\u0645\u0632\u0627\u062a \u0648\u0627\u0644\u0623\u0644\u0641\u060c \u0627\u0644\u062d\u0631\u0648\u0641 \u0627\u0644\u0645\u062a\u0634\u0627\u0628\u0647\u0629 (\u0633/\u0634\u060c \u0628/\u0646/\u062a\u060c \u0631/\u0632)\u060c \u0627\u0644\u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0645\u0642\u0637\u0648\u0639\u0629 \u0623\u0648 \u0627\u0644\u0645\u0643\u0631\u0631\u0629. \u0645\u0645\u0646\u0648\u0639 \u062a\u0639\u064a\u062f \u0643\u062a\u0627\u0628\u0629 \u0627\u0644\u0646\u0635 \u0623\u0648 \u062a\u062e\u062a\u0635\u0631\u0647 \u0623\u0648 \u062a\u0636\u064a\u0641 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u0646 \u0639\u0646\u062f\u0643. \u0644\u0648 \u0643\u0644\u0645\u0629 \u0645\u0634 \u0645\u0641\u0647\u0648\u0645\u0629 \u0633\u064a\u0628\u0647\u0627 \u0632\u064a \u0645\u0627 \u0647\u064a. \u0631\u062f \u0628\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0635\u0644\u0651\u062d \u0628\u0633\u060c \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u062a\u0639\u0644\u064a\u0642.";
  const res = await aiFetch(env, api, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
    body: JSON.stringify({ model, messages: [{ role: "system", content: sys }, { role: "user", content: base }], temperature: 0 })
  });
  if (!res.ok) throw new Error("UPSTREAM_" + res.status);
  const data = await res.json();
  const out = String(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
  const cleaned = out.length > 120 ? out.slice(0, 6e3) : base;
  try {
    await env.TAALIM_DB.prepare("INSERT OR REPLACE INTO ocr_clean (lesson_id, cleaned, ts) VALUES (?,?,?)").bind(lessonId, cleaned, Date.now()).run();
  } catch (e) {
  }
  return cleaned;
}
__name(cleanOcrText, "cleanOcrText");
async function judgeQuestions(env, items) {
  const list = items || [];
  if (!list.length) return [];
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = '\u0623\u0646\u062a \u0645\u062f\u0642\u0642 \u0623\u0633\u0626\u0644\u0629 \u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0644\u0645\u062f\u0631\u0633\u0629 \u0645\u0635\u0631\u064a\u0629. \u0644\u0643\u0644 \u0633\u0624\u0627\u0644\u060c \u0627\u062d\u0643\u0645: (\u0661) \u0647\u0644 \u0643\u0644 \u0627\u0644\u0643\u0644\u0627\u0645 \u0639\u0631\u0628\u064a \u0633\u0644\u064a\u0645 \u0648\u0645\u0641\u0647\u0648\u0645\u061f \u0623\u064a \u0643\u0644\u0645\u0629 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629 \u0641\u064a \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0623\u0648 \u0634\u0643\u0644\u0647\u0627 \u0645\u0643\u0633\u0648\u0631 \u0645\u0646 \u0627\u0644\u0645\u0633\u062d \u0627\u0644\u0636\u0648\u0626\u064a = \u0645\u0631\u0641\u0648\u0636. (\u0662) \u0647\u0644 \u0627\u0644\u0633\u0624\u0627\u0644 \u0644\u064a\u0647 \u0625\u062c\u0627\u0628\u0629 \u0635\u062d \u0648\u0627\u062d\u062f\u0629 \u0648\u0627\u0636\u062d\u0629 \u0645\u0646 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a\u061f (\u0663) \u0647\u0644 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0643\u0644\u0647\u0627 \u0645\u0639\u0642\u0648\u0644\u0629 \u0648\u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u0645\u0648\u0636\u0648\u0639\u061f \u0631\u062f \u0628\u0640 JSON \u0628\u0633 \u0628\u0627\u0644\u0634\u0643\u0644: {"verdicts":[{"i":0,"ok":true,"why":""}]} \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0623\u0633\u0626\u0644\u0629.';
  const user = list.map(
    (x, i) => "(" + i + ") \u0627\u0644\u0633\u0624\u0627\u0644: " + x.q + "\n\u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a: " + x.choices.map((c, j) => j + ") " + c).join(" | ") + "\n\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0645\u062d\u062f\u062f\u0629 \u0635\u062d: " + x.choices[x.answer]
  ).join("\n\n");
  const ok = list.map(() => true);
  try {
    const res = await aiFetch(env, api, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: sys }, { role: "user", content: user }],
        temperature: 0,
        response_format: { type: "json_object" }
      })
    });
    if (!res.ok) return ok;
    const data = await res.json();
    const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) parsed = JSON.parse(m[0]);
    }
    for (const v of parsed && parsed.verdicts || []) {
      const idx = Number(v && v.i);
      if (Number.isInteger(idx) && idx >= 0 && idx < list.length && v.ok === false) ok[idx] = false;
    }
    return ok;
  } catch (e) {
    return ok;
  }
}
__name(judgeQuestions, "judgeQuestions");
async function askOneQuestion(env, les, text) {
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = '\u0623\u0646\u062a \u0645\u0648\u0644\u0651\u062f \u0623\u0633\u0626\u0644\u0629 \u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0644\u0645\u062f\u0631\u0633\u0629 \u0645\u0635\u0631\u064a\u0629. \u0645\u0646 \u0646\u0635 \u0627\u0644\u062f\u0631\u0633 \u0627\u0637\u0644\u0639 \u0633\u0624\u0627\u0644 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f \u0648\u0627\u062d\u062f \u0628\u0633\u060c \u0664 \u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a\u060c \u0648\u0627\u062d\u062f \u0635\u062d. \u0639\u0631\u0628\u064a \u0641\u0635\u064a\u062d \u0633\u0644\u064a\u0645\u060c \u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0643\u0644\u0645\u0629 \u0645\u0643\u0633\u0648\u0631\u0629 \u0623\u0648 \u063a\u0631\u064a\u0628\u0629\u060c \u0648\u0645\u0645\u0646\u0648\u0639 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u0646 \u0628\u0631\u0647 \u0627\u0644\u0646\u0635. \u0631\u062f \u0628\u0640 JSON \u0628\u0633: {"q":"...","choices":["","","",""],"answer":0,"explanation":"..."} \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627\u0631\u0643\u062f\u0627\u0648\u0646.';
  const user = "\u0627\u0644\u0635\u0641: " + les.grade_id + "\n\u0627\u0644\u0645\u0627\u062f\u0629: " + les.subject_id + "\n\u0627\u0644\u062f\u0631\u0633: " + les.title + "\n\n\u0627\u0644\u0646\u0635:\n" + text;
  const res = await aiFetch(env, api, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: sys }, { role: "user", content: user }],
      temperature: 0.5,
      response_format: { type: "json_object" }
    })
  });
  if (!res.ok) throw new Error("UPSTREAM_" + res.status);
  const data = await res.json();
  const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) parsed = JSON.parse(m[0]);
  }
  if (!parsed || !parsed.q || !Array.isArray(parsed.choices) || parsed.choices.length < 4) return null;
  const ans = Number(parsed.answer);
  if (!Number.isInteger(ans) || ans < 0 || ans >= parsed.choices.length) return null;
  return {
    q: String(parsed.q).slice(0, 400),
    choices: parsed.choices.slice(0, 4).map((c) => String(c).slice(0, 200)),
    answer: ans,
    explanation: String(parsed.explanation || "").slice(0, 400)
  };
}
__name(askOneQuestion, "askOneQuestion");
async function judgeExplanations(env, items) {
  const list = (items || []).filter((x) => String(x.explanation || "").trim());
  if (!list.length) return (items || []).map(() => true);
  const ok = (items || []).map(() => true);
  const base = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = '\u0623\u0646\u062a \u0645\u0631\u0627\u062c\u0639 \u062c\u0648\u062f\u0629 \u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0645\u062f\u0631\u0633\u064a\u0629. \u0644\u0643\u0644 \u0633\u0624\u0627\u0644\u060c \u0627\u062d\u0643\u0645 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0627\u0644\u0634\u0631\u062d \u0645\u062a\u0633\u0642 \u0645\u0639 \u0627\u0644\u0633\u0624\u0627\u0644 \u0648\u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d. \u0627\u0644\u0634\u0631\u062d \u063a\u064a\u0631 \u0645\u062a\u0633\u0642 \u0644\u0648: \u0628\u064a\u062a\u0643\u0644\u0645 \u0639\u0646 \u0645\u062b\u0627\u0644 \u0623\u0648 \u0633\u0624\u0627\u0644 \u062a\u0627\u0646\u064a\u060c \u0623\u0648 \u0628\u064a\u0623\u0643\u062f \u0625\u062c\u0627\u0628\u0629 \u063a\u064a\u0631 \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d \u0627\u0644\u0645\u062d\u062f\u062f\u0629\u060c \u0623\u0648 \u0628\u064a\u0642\u0648\u0644 \u0631\u0642\u0645 \u0623\u0648 \u0646\u062a\u064a\u062c\u0629 \u062a\u062e\u0627\u0644\u0641 \u0627\u0644\u0633\u0624\u0627\u0644. \u0623\u0631\u0642\u0627\u0645 \u0648\u0633\u064a\u0637\u0629 \u0628\u062a\u0634\u0631\u062d \u062e\u0637\u0648\u0627\u062a \u0627\u0644\u062d\u0644 \u0645\u0633\u0645\u0648\u062d \u0628\u064a\u0647\u0627 \u0644\u0648 \u0628\u062a\u0648\u0635\u0644 \u0644\u0646\u0641\u0633 \u0627\u0644\u0625\u062c\u0627\u0628\u0629. \u0631\u062f \u0628\u0640 JSON \u0628\u0633 \u0628\u0627\u0644\u0634\u0643\u0644: {"verdicts":[{"i":0,"ok":true}]} \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0623\u0633\u0626\u0644\u0629.';
  const user = list.map(
    (x, i) => "(" + i + ") \u0627\u0644\u0633\u0624\u0627\u0644: " + x.q + "\n\u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a: " + x.choices.map((c, j) => j + ") " + c).join(" | ") + "\n\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d: " + x.choices[x.answer] + "\n\u0627\u0644\u0634\u0631\u062d: " + x.explanation
  ).join("\n\n");
  try {
    const res = await aiFetch(env, base, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: sys }, { role: "user", content: user }],
        temperature: 0,
        response_format: { type: "json_object" }
      })
    });
    if (!res.ok) return ok;
    const data = await res.json();
    const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) parsed = JSON.parse(m[0]);
    }
    const verdicts = parsed && parsed.verdicts || [];
    for (const v of verdicts) {
      const idx = Number(v && v.i);
      if (Number.isInteger(idx) && idx >= 0 && idx < list.length && v.ok === false) {
        const pos = (items || []).indexOf(list[idx]);
        if (pos >= 0) ok[pos] = false;
      }
    }
    return ok;
  } catch (e) {
    return ok;
  }
}
__name(judgeExplanations, "judgeExplanations");
async function auditContent(env, n, only) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const where = only ? "AND (l.grade_id = ? OR l.subject_id = ?) " : "";
  const sql = "SELECT l.id, l.grade_id, l.subject_id, COALESCE(l.title_display, l.title) AS title FROM lessons l WHERE l.id NOT IN (SELECT lesson_id FROM content_qa) " + where + "ORDER BY l.grade_id, l.subject_id, l.ord LIMIT ?";
  const stmt = env.TAALIM_DB.prepare(sql);
  const rows = (only ? await stmt.bind(only, only, n).all() : await stmt.bind(n).all()).results || [];
  const leftRow = await env.TAALIM_DB.prepare(
    "SELECT count(*) AS c FROM lessons WHERE id NOT IN (SELECT lesson_id FROM content_qa)"
  ).first();
  const left = leftRow && leftRow.c || 0;
  if (!rows.length) return { ok: true, audited: 0, broken: 0, pendingLeft: 0, done: true };
  let broken = 0;
  const stmts = [];
  for (const les of rows) {
    const ch = await env.TAALIM_DB.prepare("SELECT text FROM chunks WHERE lesson_id = ? ORDER BY ord LIMIT 4").bind(les.id).all();
    const raw = (ch.results || []).map((r) => r.text).join("\n").slice(0, 2500);
    const clean = displayClean(raw);
    let verdict = "broken";
    let reason = "";
    const arC = (raw.match(/[\u0621-\u064a]/g) || []).length;
    const latC = (raw.match(/[A-Za-z]/g) || []).length;
    if (latC > 0 && latC / Math.max(1, latC + arC) >= 0.3) {
      verdict = clean.length >= 150 ? "foreign" : "thin";
      reason = "\u0646\u0635 \u0628\u0644\u063a\u0629 \u0623\u062c\u0646\u0628\u064a\u0629 \u2014 \u0641\u062d\u0635 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0639\u0631\u0628\u064a \u0645\u0634 \u0645\u0646\u0637\u0628\u0642";
      stmts.push(env.TAALIM_DB.prepare("INSERT OR REPLACE INTO content_qa (lesson_id, verdict, chars, ts, reason) VALUES (?,?,?,?,?)").bind(les.id, verdict, clean.length, Date.now(), reason));
      continue;
    }
    if (clean.length < 150) {
      verdict = "thin";
      reason = "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062a\u062e\u0631\u062c \u0645\u0642\u062a\u0637\u0641 \u0642\u0635\u064a\u0631 (" + clean.length + " \u062d\u0631\u0641) \u0645\u0634 \u062f\u0631\u0633 \u0643\u0627\u0645\u0644";
    } else {
      const j = await judgeLessonText(env, clean, les.title);
      verdict = j.ok ? "ok" : "broken";
      reason = j.reason;
    }
    if (verdict === "broken") {
      broken++;
      stmts.push(
        env.TAALIM_DB.prepare("INSERT OR IGNORE INTO gen_skip (lesson_id, reason, ts) VALUES (?,?,?)").bind(les.id, "OCR_BROKEN", Date.now())
      );
    }
    stmts.push(env.TAALIM_DB.prepare("INSERT OR REPLACE INTO content_qa (lesson_id, verdict, chars, ts, reason) VALUES (?,?,?,?,?)").bind(les.id, verdict, clean.length, Date.now(), reason));
  }
  await env.TAALIM_DB.batch(stmts);
  return { ok: true, audited: rows.length, broken, pendingLeft: Math.max(0, left - rows.length), done: left - rows.length <= 0 };
}
__name(auditContent, "auditContent");
async function reclassifyForeign(env) {
  if (!env.TAALIM_DB) return { ok: false, error: "NOT_READY" };
  const rows = (await env.TAALIM_DB.prepare(
    "SELECT q.lesson_id FROM content_qa q WHERE q.verdict = 'broken'"
  ).all()).results || [];
  let flipped = 0;
  const stmts = [];
  for (const r of rows) {
    const ch = await env.TAALIM_DB.prepare("SELECT text FROM chunks WHERE lesson_id = ? ORDER BY ord LIMIT 4").bind(r.lesson_id).all();
    const raw = (ch.results || []).map((x) => x.text).join("\n");
    const arC = (raw.match(/[\u0621-\u064a]/g) || []).length;
    const latC = (raw.match(/[A-Za-z]/g) || []).length;
    if (latC > 0 && latC / Math.max(1, latC + arC) >= 0.3) {
      flipped++;
      stmts.push(env.TAALIM_DB.prepare("UPDATE content_qa SET verdict='foreign', reason='\u0646\u0635 \u0644\u0627\u062a\u064a\u0646\u064a \u2014 \u062e\u0627\u0631\u062c \u0627\u0644\u0641\u062d\u0635 \u0627\u0644\u0639\u0631\u0628\u064a', ts=? WHERE lesson_id=?").bind(Date.now(), r.lesson_id));
      stmts.push(env.TAALIM_DB.prepare("DELETE FROM gen_skip WHERE lesson_id = ? AND reason = 'OCR_BROKEN'").bind(r.lesson_id));
    }
  }
  if (stmts.length) await env.TAALIM_DB.batch(stmts);
  return { ok: true, checked: rows.length, flipped };
}
__name(reclassifyForeign, "reclassifyForeign");
async function visionReadPage(env, imgB64) {
  if (!env.AI_API_KEY) return { ok: false, error: "NO_KEY" };
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_VISION_MODEL || env.AI_MODEL || "gpt-4o-mini";
  const sys = "\u0623\u0646\u062a \u062a\u0642\u0631\u0627 \u0635\u0641\u062d\u0629 \u0643\u062a\u0627\u0628 \u0645\u062f\u0631\u0633\u064a \u0645\u0635\u0631\u064a \u0645\u0646 \u0635\u0648\u0631\u0629. \u0627\u0643\u062a\u0628 \u0643\u0644 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064a \u0627\u0644\u0644\u064a \u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629 \u0632\u064a \u0645\u0627 \u0647\u0648 \u0628\u0627\u0644\u062d\u0631\u0641\u060c \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062a\u0634\u0643\u064a\u0644 \u0644\u0648 \u0645\u0648\u062c\u0648\u062f. \u0627\u0643\u062a\u0628 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0641\u064a \u0633\u0637\u0631 \u0644\u0648\u062d\u062f\u0647\u0627. \u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a \u0627\u0643\u062a\u0628\u0647\u0627 \u0628\u0635\u064a\u063a\u0629 \u0646\u0635\u064a\u0629 \u0628\u0633\u064a\u0637\u0629. \u0627\u0644\u062c\u062f\u0627\u0648\u0644 \u0627\u0643\u062a\u0628 \u0643\u0644 \u0635\u0641 \u0641\u064a \u0633\u0637\u0631 \u0648\u0627\u0644\u0641\u0635\u0644 \u0628\u064a\u0646 \u0627\u0644\u062e\u0644\u0627\u064a\u0627 \u0628\u0640 | . \u0645\u0645\u0646\u0648\u0639 \u062a\u062a\u0631\u062c\u0645 \u0623\u0648 \u062a\u0634\u0631\u062d \u0623\u0648 \u062a\u0636\u064a\u0641 \u0623\u064a \u0643\u0644\u0627\u0645 \u0645\u0646 \u0639\u0646\u062f\u0643. \u0644\u0648 \u062d\u0627\u062c\u0629 \u0645\u0634 \u0648\u0627\u0636\u062d\u0629 \u0627\u0643\u062a\u0628 [\u063a\u064a\u0631 \u0648\u0627\u0636\u062d]. \u0631\u062f \u0628\u0627\u0644\u0646\u0635 \u0628\u0633 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0642\u062f\u0645\u0627\u062a.";
  const payload = {
    model,
    temperature: 0,
    messages: [
      { role: "system", content: sys },
      { role: "user", content: [
        { type: "text", text: "\u0627\u0633\u062a\u062e\u0631\u062c \u0646\u0635 \u0627\u0644\u0635\u0641\u062d\u0629 \u062f\u064a." },
        { type: "image_url", image_url: { url: "data:image/jpeg;base64," + imgB64 } }
      ] }
    ]
  };
  try {
    const res = await aiFetch(env, api, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY }, body: JSON.stringify(payload) });
    if (!res.ok) return { ok: false, error: "UPSTREAM_" + res.status, text: "" };
    const data = await res.json();
    const text = String(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
    return { ok: true, text };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e), text: "" };
  }
}
__name(visionReadPage, "visionReadPage");

async function transcribePageVision(env, imgB64, mime) {
  if (!env.AI_API_KEY) return { ok: false, error: "NO_KEY", text: "" };
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_VISION_MODEL || env.AI_MODEL || "gpt-4o-mini";
  const sys = "\u0623\u0646\u062a \u0628\u062a\u0642\u0631\u0627 \u0635\u0641\u062d\u0629 \u0643\u062a\u0627\u0628 \u0645\u062f\u0631\u0633\u064a \u0645\u0635\u0631\u064a \u0645\u0646 \u0635\u0648\u0631\u0629\u060c \u0648\u0645\u0647\u0645\u062a\u0643 \u062a\u0646\u0642\u0644 \u0627\u0644\u0646\u0635 \u0632\u064a \u0645\u0627 \u0647\u0648. \u0627\u0643\u062a\u0628 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064a \u0628\u0627\u0644\u062d\u0631\u0641 \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629\u060c \u0648\u0645\u0646 \u063a\u064a\u0631 \u062a\u0634\u0643\u064a\u0644 \u0645\u0636\u0627\u0641. \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0641\u064a \u0633\u0637\u0631 \u0644\u0648\u062d\u062f\u0647\u0627. \u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a \u0648\u0627\u0644\u0631\u0645\u0648\u0632 \u0627\u0644\u0643\u064a\u0645\u064a\u0627\u0626\u064a\u0629 \u0627\u0643\u062a\u0628\u0647\u0627 \u0628\u0631\u0645\u0648\u0632 \u064a\u0648\u0646\u064a\u0643\u0648\u062f \u0648\u0627\u0636\u062d\u0629: \u00d7 \u00f7 \u2212 \u207b \u00b2 \u00b3 \u221a \u2248 \u21cc \u2192 \u21c4 \u0394 \u00b0C\u060c \u0648\u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0635\u063a\u064a\u0631\u0629 \u0632\u064a H\u2082SO\u2084\u060c \u0648\u0627\u0644\u0643\u0633\u0648\u0631 \u0639\u0644\u0649 \u0634\u0643\u0644 a\u00f7b \u0623\u0648 a/b\u060c \u0648\u0627\u0644\u0645\u0648\u0644 \u0627\u0643\u062a\u0628\u0647 mol. \u0627\u0644\u062c\u062f\u0627\u0648\u0644 \u0643\u0644 \u0635\u0641 \u0641\u064a \u0633\u0637\u0631 \u0648\u0627\u0644\u0641\u0635\u0644 \u0628\u064a\u0646 \u0627\u0644\u062e\u0644\u0627\u064a\u0627 \u0628\u0640 |. \u0645\u0645\u0646\u0648\u0639 \u062a\u062a\u0631\u062c\u0645 \u0623\u0648 \u062a\u0634\u0631\u062d \u0623\u0648 \u062a\u0636\u064a\u0641 \u0623\u064a \u0643\u0644\u0627\u0645 \u0645\u0646 \u0639\u0646\u062f\u0643. \u0644\u0648 \u062d\u0627\u062c\u0629 \u0645\u0634 \u0648\u0627\u0636\u062d\u0629 \u0627\u0643\u062a\u0628 [\u063a\u064a\u0631 \u0648\u0627\u0636\u062d]. \u0631\u062f \u0628\u0627\u0644\u0646\u0635 \u0628\u0633 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0642\u062f\u0645\u0629.";
  const payload = {
    model,
    temperature: 0,
    max_tokens: 4000,
    messages: [
      { role: "system", content: sys },
      { role: "user", content: [
        { type: "text", text: "\u0627\u0633\u062a\u062e\u0631\u062c \u0646\u0635 \u0627\u0644\u0635\u0641\u062d\u0629 \u062f\u064a \u0632\u064a \u0645\u0627 \u0647\u0648." },
        { type: "image_url", image_url: { url: "data:" + (mime || "image/jpeg") + ";base64," + imgB64 } }
      ] }
    ]
  };
  try {
    const res = await aiFetch(env, api, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY }, body: JSON.stringify(payload) });
    if (!res.ok) return { ok: false, error: "UPSTREAM_" + res.status, text: "", model };
    const data = await res.json();
    const text = String(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
    return { ok: Boolean(text), text, error: text ? "" : "EMPTY", model };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e), text: "", model };
  }
}
function bytesToBase64(bytes) {
  let s = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(s);
}

var __limCache = { at: 0, map: null };
async function pageLimits(env) {
  const now = Date.now();
  if (!__limCache.map || now - __limCache.at > 60000) {
    let m = {};
    try {
      const v = await env.TAALIM_KV.get("page_limits");
      if (v) m = JSON.parse(v);
    } catch (e) {}
    __limCache = { at: now, map: m };
  }
  return __limCache.map;
}
__name(pageLimits, "pageLimits");
async function pageAllowed(env, key) {
  const m = /^(?:pages|pages-hi)\/([^/]+)\/(\d{1,4})\.jpg$/.exec(String(key || ""));
  if (!m) return true;
  const lim = (await pageLimits(env))[m[1].toLowerCase()];
  if (!lim) return true;
  return Number(m[2]) <= Number(lim);
}
__name(pageAllowed, "pageAllowed");

function pageBookVariants(book) {
  const b = String(book || "").trim();
  const out = [];
  const add = (x) => {
    const v = String(x || "").replace(/^\/+|\/+$/g, "");
    if (v && out.indexOf(v) < 0) out.push(v);
  };
  add(b);
  add(b.replace(/_/g, "-"));
  add(b.replace(/-/g, "_"));
  const strip = (x) => x.replace(/[-_]2026[-_]2027[-_]t?1$/i, "").replace(/[-_]2026[-_]2027$/i, "");
  add(strip(b));
  add(strip(b).replace(/_/g, "-"));
  add(strip(b).replace(/-/g, "_"));
  add(b + "-2026-2027-t1");
  add(b + "_2026-2027_t1");
  return out.filter((x) => (String(x).match(/2026[-_]2027/g) || []).length <= 1);
}
__name(pageBookVariants, "pageBookVariants");

function upTokenOk(request, expected) {
  const got = String(request.headers.get("x-up-token") || "");
  if (!expected || !got || got.length !== expected.length) return false;
  let d = 0;
  for (let i = 0; i < got.length; i++) d |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return d === 0;
}
__name(upTokenOk, "upTokenOk");
async function uploadRoute(request, env, url) {
  if (!env.PAGES) return json({ ok: false, error: "NO_R2_BINDING" }, 500);
  let expected = "";
  try { expected = await env.TAALIM_KV.get("up:token"); } catch (e) {}
  if (!upTokenOk(request, expected)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  const key = String(url.searchParams.get("key") || "");
  if (!/^[A-Za-z0-9][A-Za-z0-9._\/-]{0,199}$/.test(key) || key.indexOf("..") >= 0) return json({ ok: false, error: "BAD_KEY" }, 400);
  const ct = String(request.headers.get("content-type") || "application/octet-stream");
  try {
    const obj = await env.PAGES.put(key, request.body, { httpMetadata: { contentType: ct } });
    return json({ ok: true, key, size: obj.size, etag: obj.etag });
  } catch (e) {
    return json({ ok: false, error: "PUT_FAILED", detail: String(e && e.message || e) }, 502);
  }
}
__name(uploadRoute, "uploadRoute");
async function pagesImgRoute(request, env, url) {
  if (!env.PAGES) return json({ ok: false, error: "NO_R2_BINDING" }, 500);
  const key = decodeURIComponent(url.pathname.slice("/pages-img/".length));
  if (!key || key.indexOf("..") >= 0) return new Response("bad key", { status: 400 });
  try {
    if (!(await pageAllowed(env, key))) return new Response("not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  } catch (e) {}
  const o = await env.PAGES.get(key);
  if (!o) return new Response("not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  const h = new Headers();
  try { o.writeHttpMetadata(h); } catch (e) {}
  if (!h.get("content-type")) h.set("content-type", "image/jpeg");
  h.set("etag", o.httpEtag);
  h.set("cache-control", "public, max-age=31536000, immutable");
  h.set("access-control-allow-origin", "*");
  return new Response(o.body, { headers: h });
}
__name(pagesImgRoute, "pagesImgRoute");

async function pageTextRoute(request, env) {
  const sess = await sessionOf(request, env);
  if (!sess) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (!env.TAALIM_DB) return json({ ok: false, error: "NOT_READY" }, 503);
  let body;
  try { body = await request.json(); } catch (e) { return json({ ok: false, error: "BAD_JSON" }, 400); }
  const book = String(body.book || "").trim();
  const page = Number(body.page || 0);
  if (!book || !(page > 0)) return json({ ok: false, error: "BAD_PARAMS" }, 400);
  const hit = await env.TAALIM_DB.prepare("SELECT text, model, chars, source_url, ts FROM page_text WHERE book = ? AND page = ?").bind(book, page).first();
  if (hit && hit.text) return json({ ok: true, cached: true, book, page, text: hit.text, chars: hit.chars || hit.text.length, model: hit.model, source_url: hit.source_url, ts: hit.ts });
  if (body.image) {
    let im = String(body.image);
    let mime = "image/jpeg";
    const m = im.match(/^data:([^;]+);base64,(.*)$/);
    if (m) { mime = m[1]; im = m[2]; }
    const out2 = await transcribePageVision(env, im, mime);
    if (!out2.ok || !out2.text) return json({ ok: false, error: out2.error || "EMPTY" }, 502);
    await env.TAALIM_DB.prepare("INSERT OR REPLACE INTO page_text (book, page, text, model, chars, source_url, ts) VALUES (?,?,?,?,?,?,?)").bind(book, page, out2.text, out2.model || "", out2.text.length, String(body.url || "inline"), Date.now()).run();
    return json({ ok: true, cached: false, book, page, text: out2.text, chars: out2.text.length, model: out2.model, source_url: "inline" });
  }
  const base = env.PAGES_BASE || "https://taalim.emad-eed44.workers.dev";
  const nn = String(page).padStart(3, "0");
  const cands = [];
  if (body.url) cands.push(String(body.url));
  cands.push(base + "/pages/" + encodeURIComponent(book) + "/" + nn + ".jpg");
  cands.push(base + "/pages-hi/" + encodeURIComponent(book) + "/" + nn + ".jpg");
  let imgB64 = "", srcUrl = "", mime = "image/jpeg";
  const diag = [];
  try {
    if (env.PAGES) {
      for (const pre of ["pages/", "pages-hi/"]) {
        let o = null, matched = "";
        for (const bk of pageBookVariants(book)) {
          const k = pre + bk + "/" + nn + ".jpg";
          if (!(await pageAllowed(env, k))) continue;
          o = await env.PAGES.get(k);
          if (o) {
            matched = k;
            break;
          }
        }
        if (!o) continue;
        const buf = await o.arrayBuffer();
        if (!buf || buf.byteLength < 5000) continue;
        imgB64 = bytesToBase64(new Uint8Array(buf));
        srcUrl = "r2:" + matched;
        mime = (o.httpMetadata && o.httpMetadata.contentType) || "image/jpeg";
        break;
      }
    }
  } catch (e) {
  }
  for (const u of cands) {
    if (imgB64) break;
    try {
      const r = await fetch(u);
      const ct = String(r.headers.get("content-type") || "");
      const buf = await r.arrayBuffer();
      diag.push({ u, status: r.status, ct, len: buf ? buf.byteLength : 0 });
      if (!r.ok || ct.indexOf("image/") !== 0) continue;
      if (!buf || buf.byteLength < 5000) continue;
      imgB64 = bytesToBase64(new Uint8Array(buf));
      srcUrl = u;
      mime = ct.split(";")[0];
      break;
    } catch (e) {
    }
  }
  if (!imgB64) return json({ ok: false, error: "PAGE_NOT_FOUND", book, page, diag }, 404);
  const out = await transcribePageVision(env, imgB64, mime);
  if (!out.ok || !out.text) return json({ ok: false, error: out.error || "EMPTY" }, 502);
  await env.TAALIM_DB.prepare("INSERT OR REPLACE INTO page_text (book, page, text, model, chars, source_url, ts) VALUES (?,?,?,?,?,?,?)").bind(book, page, out.text, out.model || "", out.text.length, srcUrl, Date.now()).run();
  try {
    await env.TAALIM_DB.prepare("INSERT INTO ai_usage (ts, endpoint, model, tokens_in, tokens_out, ms, ok, status, err) VALUES (?,?,?,?,?,?,?,?,?)").bind(Date.now(), "/api/page-text", out.model || "", 0, 0, 0, 1, 200, null).run();
  } catch (e) {
  }
  return json({ ok: true, cached: false, book, page, text: out.text, chars: out.text.length, model: out.model, source_url: srcUrl });
}
async function aiFetch(env, url, init) {
  const retryable = /* @__PURE__ */ new Set([429, 502, 503, 504]);
  const maxAttempts = 3;
  const startedAll = Date.now();
  let res = null;
  let firstStatus = 0;
  let modelName = "";
  try {
    modelName = JSON.parse(init && init.body || "{}").model || "";
  } catch (e) {
  }
  const epTag = init && init.__endpoint || env && env.__aiTag || "/api/ai";
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const t0 = Date.now();
    res = await fetch(url, init);
    if (attempt === 1) firstStatus = res.status;
    try {
      const clone = res.clone();
      let errText = "";
      if (!res.ok) {
        try {
          errText = (await clone.clone().text()).slice(0, 1400);
        } catch (e) {
        }
      }
      if (!res.ok) {
        try {
          console.log("AIERR", res.status, errText);
        } catch (e) {
        }
      }
      const data = res.ok ? await clone.json().catch(() => null) : null;
      const u = data && data.usage || {};
      if (res.ok) {
        try {
          console.log("AIOK", env && env.__aiTag || "", Number(u.prompt_tokens || u.input_tokens || 0), Number(u.completion_tokens || u.output_tokens || 0), Date.now() - t0);
        } catch (e) {
        }
      }
      logAiUsage(env, {
        endpoint: epTag,
        model: data && data.model || modelName || init && init.__model || "",
        tin: Number(u.prompt_tokens || u.input_tokens || 0),
        tout: Number(u.completion_tokens || u.output_tokens || 0),
        ms: Date.now() - t0,
        ok: res.ok ? 1 : 0,
        status: res.status,
        err: (attempt > 1 ? "RETRY_" + attempt + "_OF_" + firstStatus + " " : "") + errText
      });
    } catch (e) {
    }
    if (res.ok) break;
    if (retryable.has(res.status) && attempt < maxAttempts && Date.now() - startedAll < 18e3) {
      let wait = 0;
      try {
        const ra = res.headers.get("retry-after");
        if (ra) {
          const n = Number(ra);
          if (Number.isFinite(n) && n > 0) wait = n * 1e3;
        }
      } catch (e) {
      }
      if (!wait) {
        try {
          const bodyTxt = await res.clone().text();
          const m = /retry in ([\d.]+)\s*s/i.exec(bodyTxt);
          if (m) wait = Number(m[1]) * 1e3;
        } catch (e) {
        }
      }
      if (!wait) wait = attempt === 1 ? 1500 : 4e3;
      wait = Math.min(Math.max(wait, 500), 12e3);
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    break;
  }
  return res;
}
__name(aiFetch, "aiFetch");
function logAiUsage(env, row) {
  try {
    if (!env || !env.TAALIM_DB) return;
    const p = env.TAALIM_DB.prepare(
      "INSERT INTO ai_usage (ts, endpoint, model, tokens_in, tokens_out, ms, ok, status, err) VALUES (?,?,?,?,?,?,?,?,?)"
    ).bind(Date.now(), row.endpoint || "", row.model || "", row.tin || 0, row.tout || 0, row.ms || 0, row.ok ? 1 : 0, row.status || 0, row.err || "").run();
    p.catch(() => {
    });
  } catch (e) {
  }
}
__name(logAiUsage, "logAiUsage");
async function visionReadPageWA(env, imgB64, modelIn) {
  if (!env.AI) return { ok: false, error: "NO_AI_BINDING" };
  const model = modelIn || "@cf/meta/llama-3.2-11b-vision-instruct";
  const sys = "\u0623\u0646\u062a \u062a\u0642\u0631\u0627 \u0635\u0641\u062d\u0629 \u0643\u062a\u0627\u0628 \u0645\u062f\u0631\u0633\u064a \u0645\u0635\u0631\u064a \u0645\u0646 \u0635\u0648\u0631\u0629. \u0627\u0643\u062a\u0628 \u0643\u0644 \u0627\u0644\u0646\u0635 \u0627\u0644\u0639\u0631\u0628\u064a \u0627\u0644\u0644\u064a \u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629 \u0632\u064a \u0645\u0627 \u0647\u0648 \u0628\u0627\u0644\u062d\u0631\u0641\u060c \u0628\u0646\u0641\u0633 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u062d\u0627\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062a\u0634\u0643\u064a\u0644 \u0644\u0648 \u0645\u0648\u062c\u0648\u062f. \u0627\u0643\u062a\u0628 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0641\u064a \u0633\u0637\u0631 \u0644\u0648\u062d\u062f\u0647\u0627. \u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a \u0627\u0643\u062a\u0628\u0647\u0627 \u0628\u0635\u064a\u063a\u0629 \u0646\u0635\u064a\u0629 \u0628\u0633\u064a\u0637\u0629. \u0627\u0644\u062c\u062f\u0627\u0648\u0644 \u0627\u0643\u062a\u0628 \u0643\u0644 \u0635\u0641 \u0641\u064a \u0633\u0637\u0631 \u0648\u0627\u0644\u0641\u0635\u0644 \u0628\u064a\u0646 \u0627\u0644\u062e\u0644\u0627\u064a\u0627 \u0628\u0640 | . \u0645\u0645\u0646\u0648\u0639 \u062a\u062a\u0631\u062c\u0645 \u0623\u0648 \u062a\u0634\u0631\u062d \u0623\u0648 \u062a\u0636\u064a\u0641 \u0623\u064a \u0643\u0644\u0627\u0645 \u0645\u0646 \u0639\u0646\u062f\u0643. \u0644\u0648 \u062d\u0627\u062c\u0629 \u0645\u0634 \u0648\u0627\u0636\u062d\u0629 \u0627\u0643\u062a\u0628 [\u063a\u064a\u0631 \u0648\u0627\u0636\u062d]. \u0631\u062f \u0628\u0627\u0644\u0646\u0635 \u0628\u0633 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0642\u062f\u0645\u0627\u062a.";
  try {
    const bin = atob(imgB64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const t0 = Date.now();
    const res = await env.AI.run(model, { image: [...bytes], prompt: sys + "\n\n\u0627\u0633\u062a\u062e\u0631\u062c \u0646\u0635 \u0627\u0644\u0635\u0641\u062d\u0629 \u062f\u064a.", max_tokens: 2048 });
    const ms = Date.now() - t0;
    const text = String(res.response || res.description || res.text || "").trim();
    return { ok: !!text, text, error: text ? "" : "EMPTY", model, usage: { ...res.usage || {}, ms } };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e), text: "", model };
  }
}
__name(visionReadPageWA, "visionReadPageWA");
async function inspectLesson(env, lessonId) {
  if (!env.TAALIM_DB) return { ok: false, error: "NOT_READY" };
  const les = await env.TAALIM_DB.prepare("SELECT id, grade_id, subject_id, book, COALESCE(title_display, title) AS title FROM lessons WHERE id = ?").bind(lessonId).first();
  if (!les) return { ok: false, error: "NOT_FOUND" };
  const ch = await env.TAALIM_DB.prepare("SELECT ord, text FROM chunks WHERE lesson_id = ? ORDER BY ord LIMIT 4").bind(lessonId).all();
  const raw = (ch.results || []).map((r) => r.text).join("\n");
  const clean = displayClean(raw);
  const v = readability(clean);
  const judged = await judgeLessonText(env, clean.slice(0, 2500), les.title);
  return {
    lessonId,
    grade: les.grade_id,
    subject: les.subject_id,
    book: les.book,
    title: les.title,
    chunks: (ch.results || []).length,
    rawHead: raw.slice(0, 300),
    cleanHead: clean.slice(0, 300),
    rawChars: raw.length,
    cleanChars: clean.length,
    metrics: v,
    judge: judged
  };
}
__name(inspectLesson, "inspectLesson");
async function generateLessonExplain(env, n, only) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const where = only ? "AND (l.grade_id = ? OR l.subject_id = ?) " : "";
  const sql = "SELECT l.id, l.grade_id, l.subject_id, COALESCE(l.title_display, l.title) AS title FROM lessons l LEFT JOIN lesson_explain e ON e.lesson_id = l.id WHERE e.lesson_id IS NULL " + where + " ORDER BY l.grade_id, l.subject_id, l.ord LIMIT ?";
  const stmt = env.TAALIM_DB.prepare(sql);
  const rows = (only ? await stmt.bind(only, only, n).all() : await stmt.bind(n).all()).results || [];
  const leftRow = await env.TAALIM_DB.prepare(
    "SELECT count(*) AS c FROM lessons l LEFT JOIN lesson_explain e ON e.lesson_id = l.id WHERE e.lesson_id IS NULL"
  ).first();
  const left = leftRow && leftRow.c || 0;
  if (!rows.length) return { ok: true, made: 0, pendingLeft: 0, done: true };
  const GRADE_AR = { prim1: "\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prim2: "\u0627\u0644\u062b\u0627\u0646\u064a \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prim3: "\u0627\u0644\u062b\u0627\u0644\u062b \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prim4: "\u0627\u0644\u0631\u0627\u0628\u0639 \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prim5: "\u0627\u0644\u062e\u0627\u0645\u0633 \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prim6: "\u0627\u0644\u0633\u0627\u062f\u0633 \u0627\u0644\u0627\u0628\u062a\u062f\u0627\u0626\u064a", prep1: "\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u064a", prep2: "\u0627\u0644\u062b\u0627\u0646\u064a \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u064a", prep3: "\u0627\u0644\u062b\u0627\u0644\u062b \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u064a", sec1: "\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062b\u0627\u0646\u0648\u064a", sec2: "\u0627\u0644\u062b\u0627\u0646\u064a \u0627\u0644\u062b\u0627\u0646\u0648\u064a", sec3: "\u0627\u0644\u062b\u0627\u0644\u062b \u0627\u0644\u062b\u0627\u0646\u0648\u064a" };
  const SUBJ_AR = { ar: "\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629", math: "\u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0627\u062a", science: "\u0627\u0644\u0639\u0644\u0648\u0645", physics: "\u0627\u0644\u0641\u064a\u0632\u064a\u0627\u0621", chemistry: "\u0627\u0644\u0643\u064a\u0645\u064a\u0627\u0621", biology: "\u0627\u0644\u0623\u062d\u064a\u0627\u0621", social: "\u0627\u0644\u062f\u0631\u0627\u0633\u0627\u062a \u0627\u0644\u0627\u062c\u062a\u0645\u0627\u0639\u064a\u0629", lang2: "\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u062b\u0627\u0646\u064a\u0629", english: "\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629" };
  let made = 0;
  const stmts = [];
  for (const les of rows) {
    const grade = GRADE_AR[les.grade_id] || les.grade_id;
    const subject = SUBJ_AR[les.subject_id] || les.subject_id;
    const sys = "\u0623\u0646\u062a \u0645\u0633\u062a\u0631 \u062a\u0639\u0644\u0651\u064a\u0645\u060c \u0645\u062f\u0631\u0651\u0633 \u0645\u0635\u0631\u064a \u0628\u0633\u064a\u0637 \u0648\u0648\u062f\u0648\u062f. \u0628\u062a\u0643\u062a\u0628 \u00ab\u0634\u0631\u062d \u0645\u0628\u0633\u0637\u00bb \u0644\u062f\u0631\u0633 \u0645\u062f\u0631\u0633\u064a \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0627\u0644\u0641\u0635\u064a\u062d \u0627\u0644\u0645\u0628\u0633\u0651\u0637. \u0642\u0648\u0627\u0639\u062f \u0625\u0644\u0632\u0627\u0645\u064a\u0629: \u0645\u0645\u0646\u0648\u0639 \u062a\u0646\u0642\u0644 \u0623\u0648 \u062a\u062f\u0651\u0639\u064a \u0625\u0646\u0643 \u0628\u062a\u0642\u0631\u0623 \u0646\u0635 \u0627\u0644\u0643\u062a\u0627\u0628. \u0627\u0634\u0631\u062d \u0645\u0646 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062f\u0631\u0633 \u0648\u0645\u0627\u062f\u062a\u0647 \u0648\u0635\u0641\u0647 \u0628\u0633. \u0645\u0645\u0646\u0648\u0639 \u062a\u062e\u062a\u0631\u0639 \u0623\u0631\u0642\u0627\u0645 \u0623\u0648 \u0623\u0633\u0645\u0627\u0621 \u0623\u0648 \u0627\u0642\u062a\u0628\u0627\u0633\u0627\u062a. \u0644\u0648 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0645\u0634 \u0648\u0627\u0636\u062d\u060c \u0627\u0634\u0631\u062d \u0627\u0644\u0645\u0647\u0627\u0631\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0627\u0644\u0644\u064a \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u064a\u0634\u064a\u0631 \u0644\u064a\u0647\u0627. \u0627\u0643\u062a\u0628 \u0663 \u0641\u0642\u0631\u0627\u062a \u0642\u0635\u064a\u0631\u0629: \u00ab\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0639\u0627\u0645\u0629\u00bb\u060c \u00ab\u0623\u0647\u0645 \u0663 \u0646\u0642\u0627\u0637\u00bb\u060c \u00ab\u0643\u0644\u0645\u0627\u062a \u0648\u0645\u0635\u0637\u0644\u062d\u0627\u062a\u00bb. \u0645\u0646 \u063a\u064a\u0631 \u0645\u0642\u062f\u0645\u0627\u062a \u0648\u0644\u0627 \u062e\u0627\u062a\u0645\u0629. " + TRANSLATE_RULE.replace("const TRANSLATE_RULE = ", "");
    const user = "\u0627\u0644\u0635\u0641: " + grade + "\n\u0627\u0644\u0645\u0627\u062f\u0629: " + subject + "\n\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062f\u0631\u0633: " + (les.title || "");
    try {
      const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
      const model = env.AI_MODEL || "gpt-4o-mini";
      const res = await aiFetch(env, api, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
        body: JSON.stringify({ model, messages: [{ role: "system", content: sys }, { role: "user", content: user }], temperature: 0.4, max_tokens: 500 })
      });
      if (!res.ok) continue;
      const data = await res.json();
      const out = String(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
      if (out.length < 150) continue;
      made++;
      stmts.push(env.TAALIM_DB.prepare("INSERT OR REPLACE INTO lesson_explain (lesson_id, text, ts) VALUES (?,?,?)").bind(les.id, out.slice(0, 3e3), Date.now()));
    } catch (e) {
    }
  }
  if (stmts.length) await env.TAALIM_DB.batch(stmts);
  return { ok: true, tried: rows.length, made, pendingLeft: Math.max(0, left - rows.length), done: left - rows.length <= 0 };
}
__name(generateLessonExplain, "generateLessonExplain");
async function repairContent(env, n, only) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const where = only ? "AND (l.grade_id = ? OR l.subject_id = ?) " : "";
  const sql = "SELECT l.id, l.grade_id, l.subject_id, COALESCE(l.title_display, l.title) AS title FROM lessons l JOIN content_qa q ON q.lesson_id = l.id AND q.verdict = 'broken' WHERE l.id NOT IN (SELECT lesson_id FROM ocr_fix) " + where + "ORDER BY l.grade_id, l.subject_id, l.ord LIMIT ?";
  const stmt = env.TAALIM_DB.prepare(sql);
  const rows = (only ? await stmt.bind(only, only, n).all() : await stmt.bind(n).all()).results || [];
  const leftRow = await env.TAALIM_DB.prepare(
    "SELECT count(*) AS c FROM lessons l JOIN content_qa q ON q.lesson_id = l.id AND q.verdict = 'broken' WHERE l.id NOT IN (SELECT lesson_id FROM ocr_fix)"
  ).first();
  const left = leftRow && leftRow.c || 0;
  if (!rows.length) return { ok: true, tried: 0, fixed: 0, pendingLeft: 0, done: true };
  let fixed = 0;
  const stmts = [];
  for (const les of rows) {
    let verdict = "broken";
    let chars = 0;
    try {
      const ch = await env.TAALIM_DB.prepare("SELECT text FROM chunks WHERE lesson_id = ? ORDER BY ord").bind(les.id).all();
      const raw = (ch.results || []).map((r) => r.text).join("\n").slice(0, 6e3);
      const cleaned = await cleanOcrText(env, les.id, raw);
      const text = displayClean(cleaned);
      chars = text.length;
      if (chars >= 400 && readability(text).ok) {
        const j = await judgeLessonText(env, text, les.title);
        if (j.ok) {
          verdict = "fixed";
          fixed++;
          stmts.push(
            env.TAALIM_DB.prepare("INSERT OR REPLACE INTO chunks_clean (lesson_id, text, chars, ts) VALUES (?,?,?,?)").bind(les.id, text, chars, Date.now())
          );
          stmts.push(env.TAALIM_DB.prepare("UPDATE content_qa SET verdict = 'fixed', chars = ?, ts = ? WHERE lesson_id = ?").bind(chars, Date.now(), les.id));
          stmts.push(env.TAALIM_DB.prepare("DELETE FROM gen_skip WHERE lesson_id = ?").bind(les.id));
        }
      }
    } catch (e) {
      verdict = "error";
    }
    stmts.push(env.TAALIM_DB.prepare("INSERT OR REPLACE INTO ocr_fix (lesson_id, verdict, chars, ts) VALUES (?,?,?,?)").bind(les.id, verdict, chars, Date.now()));
  }
  await env.TAALIM_DB.batch(stmts);
  return { ok: true, tried: rows.length, fixed, pendingLeft: Math.max(0, left - rows.length), done: left - rows.length <= 0 };
}
__name(repairContent, "repairContent");
async function judgeLessonText(env, text, title) {
  const api = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = '\u0623\u0646\u062a \u0645\u062f\u0642\u0642 \u0645\u062d\u062a\u0648\u0649 \u0643\u062a\u0628 \u0645\u062f\u0631\u0633\u064a\u0629 \u0639\u0631\u0628\u064a\u0629 \u0645\u0633\u062a\u062e\u0631\u062c\u0629 \u0628\u0627\u0644\u0640OCR. \u0642\u064a\u0651\u0645: \u0647\u0644 \u0627\u0644\u0646\u0635 \u062f\u0647 \u0639\u0631\u0628\u064a \u0633\u0644\u064a\u0645 \u0648\u0645\u0641\u0647\u0648\u0645 \u0643\u062f\u0631\u0633 \u0645\u062f\u0631\u0633\u064a\u061f \u0627\u0644\u0646\u0635 \u063a\u064a\u0631 \u0635\u0627\u0644\u062d \u0644\u0648 \u0641\u064a\u0647 \u0643\u0644\u0645\u0627\u062a \u0645\u0643\u0633\u0648\u0631\u0629 \u0623\u0648 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f\u0629\u060c \u062d\u0631\u0648\u0641 \u0645\u062e\u062a\u0644\u0637\u0629\u060c \u0623\u0631\u0642\u0627\u0645 \u0623\u0648 \u0631\u0645\u0648\u0632 \u063a\u0631\u064a\u0628\u0629 \u062c\u0648\u0647 \u0627\u0644\u062c\u0645\u0644\u060c \u0623\u0648 \u062c\u0645\u0644 \u0645\u0634 \u0645\u0641\u0647\u0648\u0645\u0629. \u0631\u062f \u0628\u0640 JSON \u0628\u0633 \u0628\u0627\u0644\u0634\u0643\u0644 \u062f\u0647: {"ok":true,"reason":"\u0633\u0628\u0628 \u0645\u062e\u062a\u0635\u0631"} \u0623\u0648 {"ok":false,"reason":"\u0633\u0628\u0628 \u0645\u062e\u062a\u0635\u0631 \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0641\u064a \u0633\u0637\u0631 \u0648\u0627\u062d\u062f"}.';
  const user = "\u0627\u0644\u062f\u0631\u0633: " + (title || "") + "\n\n\u0627\u0644\u0646\u0635:\n" + text;
  try {
    const res = await aiFetch(env, api, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: sys }, { role: "user", content: user }],
        temperature: 0,
        response_format: { type: "json_object" }
      })
    });
    if (!res.ok) return true;
    const data = await res.json();
    const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
    const m = raw.match(/\{[\s\S]*\}/);
    const parsed = m ? JSON.parse(m[0]) : JSON.parse(raw);
    return { ok: !(parsed && parsed.ok === false), reason: String(parsed && parsed.reason || "").slice(0, 200) };
  } catch (e) {
    return { ok: true, reason: "" };
  }
}
__name(judgeLessonText, "judgeLessonText");
async function auditQuestions(env, n) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const rows = (await env.TAALIM_DB.prepare(
    "SELECT id, q, choices, answer, explanation FROM questions WHERE id NOT IN (SELECT id FROM qa_audit) ORDER BY id LIMIT ?"
  ).bind(n).all()).results || [];
  const leftRow = await env.TAALIM_DB.prepare("SELECT count(*) AS c FROM questions WHERE id NOT IN (SELECT id FROM qa_audit)").first();
  const left = leftRow && leftRow.c || 0;
  if (!rows.length) return { ok: true, audited: 0, dropped: 0, pendingLeft: 0, done: true };
  const items = rows.map((r) => {
    let choices = [];
    try {
      choices = JSON.parse(r.choices);
    } catch (e) {
      choices = [];
    }
    return { id: r.id, q: r.q, choices, answer: Number(r.answer) || 0, explanation: r.explanation };
  });
  const verdicts = await judgeQuestions(env, items);
  const drop = items.filter((it, i) => verdicts[i] === false).map((it) => it.id);
  const now = Date.now();
  const stmts = [];
  if (drop.length) {
    const ph = drop.map(() => "?").join(",");
    stmts.push(env.TAALIM_DB.prepare("DELETE FROM questions WHERE id IN (" + ph + ")").bind(...drop));
    stmts.push(env.TAALIM_DB.prepare("DELETE FROM question_served WHERE question_id IN (" + ph + ")").bind(...drop));
    stmts.push(env.TAALIM_DB.prepare("DELETE FROM explain_audit WHERE id IN (" + ph + ")").bind(...drop));
  }
  const mark = env.TAALIM_DB.prepare("INSERT OR REPLACE INTO qa_audit (id, verdict, ts) VALUES (?,?,?)");
  for (let i = 0; i < items.length; i++) stmts.push(mark.bind(items[i].id, verdicts[i] === false ? "dropped" : "ok", now));
  await env.TAALIM_DB.batch(stmts);
  return { ok: true, audited: items.length, dropped: drop.length, pendingLeft: Math.max(0, left - items.length), done: left - items.length <= 0 };
}
__name(auditQuestions, "auditQuestions");
async function auditExplanations(env, n) {
  if (!env.TAALIM_DB || !env.AI_API_KEY) return { ok: false, error: "NOT_READY" };
  const rows = (await env.TAALIM_DB.prepare(
    "SELECT id, lesson_id, q, choices, answer, explanation FROM questions WHERE explanation IS NOT NULL AND explanation <> '' AND id NOT IN (SELECT id FROM explain_audit) ORDER BY id LIMIT ?"
  ).bind(n).all()).results || [];
  const left = (await env.TAALIM_DB.prepare(
    "SELECT count(*) AS c FROM questions WHERE explanation IS NOT NULL AND explanation <> '' AND id NOT IN (SELECT id FROM explain_audit)"
  ).first())?.c || 0;
  if (!rows.length) return { ok: true, audited: 0, pendingLeft: 0, done: true };
  const items = rows.map((r) => {
    let choices = [];
    try {
      choices = JSON.parse(r.choices);
    } catch (e) {
      choices = [];
    }
    return { id: r.id, lesson_id: r.lesson_id, q: r.q, choices, answer: Number(r.answer) || 0, explanation: r.explanation };
  });
  const verdicts = await judgeExplanations(env, items);
  const bad = [];
  for (let i = 0; i < items.length; i++) {
    if (explanationIssue(items[i].q, items[i].choices, items[i].explanation) || verdicts[i] === false) bad.push(items[i]);
  }
  let fixed = 0;
  let blanked = 0;
  const fixedRows = [];
  if (bad.length) {
    const lessons = {};
    for (const it of bad) {
      if (lessons[it.lesson_id]) continue;
      const ch = await env.TAALIM_DB.prepare("SELECT text FROM chunks WHERE lesson_id = ? ORDER BY ord LIMIT 6").bind(it.lesson_id).all();
      lessons[it.lesson_id] = (ch.results || []).map((r) => r.text).join("\n").slice(0, 4e3);
    }
    const retried = [];
    for (const it of bad) {
      let retry = "";
      try {
        retry = await askExplanation(env, { id: it.lesson_id, title: "" }, lessons[it.lesson_id] || "", it);
      } catch (e) {
        retry = "";
      }
      retried.push(retry);
    }
    const judge2 = await judgeExplanations(
      env,
      bad.map((it, i) => ({ ...it, explanation: retried[i] }))
    );
    for (let i = 0; i < bad.length; i++) {
      const it = bad[i];
      const retry = retried[i];
      const pass = retry && !explanationIssue(it.q, it.choices, retry) && judge2[i] !== false;
      if (pass) {
        fixedRows.push([retry, it.id]);
        fixed++;
      } else {
        fixedRows.push(["", it.id]);
        blanked++;
      }
    }
  }
  const now = Date.now();
  const stmts = [];
  for (const [ex, id] of fixedRows) {
    stmts.push(env.TAALIM_DB.prepare("UPDATE questions SET explanation = ? WHERE id = ?").bind(ex, id));
  }
  const mark = env.TAALIM_DB.prepare("INSERT OR REPLACE INTO explain_audit (id, verdict, ts) VALUES (?,?,?)");
  for (const it of items) {
    const isBad = bad.some((b) => b.id === it.id);
    stmts.push(mark.bind(it.id, isBad ? fixedRows.some((r) => r[1] === it.id && r[0]) ? "fixed" : "blanked" : "ok", now));
  }
  await env.TAALIM_DB.batch(stmts);
  return { ok: true, audited: items.length, bad: bad.length, fixed, blanked, pendingLeft: Math.max(0, left - items.length), done: left - items.length <= 0 };
}
__name(auditExplanations, "auditExplanations");
async function askExplanation(env, les, text, item) {
  const base = env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = env.AI_MODEL || "gpt-4o-mini";
  const sys = "\u0623\u0646\u062a \u0645\u062f\u0631\u0633 \u0645\u0635\u0631\u064a \u0628\u0633\u064a\u0637. \u0639\u0646\u062f\u0643 \u0633\u0624\u0627\u0644 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f \u0648\u0625\u062c\u0627\u0628\u062a\u0647 \u0627\u0644\u0635\u062d. \u0627\u0643\u062a\u0628 \u0634\u0631\u062d \u0642\u0635\u064a\u0631 (\u0633\u0637\u0631\u064a\u0646 \u0628\u0627\u0644\u0643\u062a\u064a\u0631) \u064a\u0648\u0636\u062d \u0644\u064a\u0647 \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u062f\u064a \u0635\u062d\u060c \u0628\u0627\u0644\u0639\u0627\u0645\u064a\u0629 \u0627\u0644\u0645\u0635\u0631\u064a\u0629. \u0642\u0648\u0627\u0639\u062f \u0635\u0627\u0631\u0645\u0629: \u0623\u064a \u0631\u0642\u0645 \u0623\u0648 \u0631\u0645\u0632 \u062a\u0643\u062a\u0628\u0647 \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0645\u0648\u062c\u0648\u062f \u0641\u064a \u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644 \u0623\u0648 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0632\u064a \u0645\u0627 \u0647\u0648\u061b \u0645\u0645\u0646\u0648\u0639 \u062a\u062c\u064a\u0628 \u0645\u062b\u0627\u0644 \u062a\u0627\u0646\u064a \u0623\u0648 \u062a\u062d\u064a\u0644 \u0644\u062f\u0631\u0633 \u0623\u0648 \u0643\u062a\u0627\u0628 \u0623\u0648 \u0634\u0631\u062d \u0633\u0627\u0628\u0642\u061b \u0645\u0645\u0646\u0648\u0639 \u0623\u064a \u0645\u0627\u0631\u0643\u062f\u0627\u0648\u0646 \u0623\u0648 \u0631\u0645\u0648\u0632 LaTeX. \u0631\u062f \u0628\u0627\u0644\u0634\u0631\u062d \u0628\u0633 \u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0643\u0644\u0627\u0645 \u0632\u064a\u0627\u062f\u0629.";
  const user = "\u0646\u0635 \u0627\u0644\u062f\u0631\u0633:\n" + text.slice(0, 2e3) + "\n\n\u0627\u0644\u0633\u0624\u0627\u0644: " + item.q + "\n\u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a: " + item.choices.map((c, i) => i + ") " + c).join(" | ") + "\n\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d: " + item.choices[item.answer];
  const res = await aiFetch(env, base, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_API_KEY },
    body: JSON.stringify({ model, messages: [{ role: "system", content: sys }, { role: "user", content: user }], temperature: 0.2 })
  });
  if (!res.ok) throw new Error("UPSTREAM_" + res.status);
  const data = await res.json();
  const raw = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "";
  return String(raw).replace(/\*\*/g, "").trim().slice(0, 400);
}
__name(askExplanation, "askExplanation");
var RESET_TTL_MS = 60 * 60 * 1e3;
var RESET_CHANNEL = "admin";
async function resetRequest(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_LOGIN", "reset:" + ip) || !hit("reset:" + ip, 5, 36e5))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const email = normEmail(b.email);
  if (!email) return json({ ok: false, error: "BAD_INPUT", message: "\u0627\u0643\u062a\u0628 \u0628\u0631\u064a\u062f\u0643 \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a." }, 400);
  const parent = await readParent(env, email);
  if (parent) {
    const rid = randHex(8);
    await env.TAALIM_KV.put(
      "resetreq:" + rid,
      JSON.stringify({ email, ts: Date.now(), status: "pending", channel: RESET_CHANNEL }),
      { expirationTtl: 86400 }
    );
  }
  return json({ ok: true, channel: RESET_CHANNEL, message: "\u0644\u0648 \u0627\u0644\u0628\u0631\u064a\u062f \u0645\u062a\u0633\u062c\u0644 \u0639\u0646\u062f\u0646\u0627\u060c \u0637\u0644\u0628\u0643 \u0648\u0635\u0644 \u0644\u0644\u0625\u062f\u0627\u0631\u0629." });
}
__name(resetRequest, "resetRequest");
async function adminResetRequests(request, env) {
  const s = await adminSessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  const out = [];
  for (const key of await listKeys(env, "resetreq:")) {
    const raw = await env.TAALIM_KV.get(key);
    if (!raw) continue;
    let d = {};
    try {
      d = JSON.parse(raw);
    } catch (e) {
      continue;
    }
    out.push({ id: key.slice("resetreq:".length), email: d.email || "", ts: d.ts || 0, status: d.status || "pending" });
  }
  out.sort((a, b) => b.ts - a.ts);
  return json({
    ok: true,
    channel: RESET_CHANNEL,
    pending: out.filter((r) => r.status === "pending").length,
    requests: out.slice(0, 50)
  });
}
__name(adminResetRequests, "adminResetRequests");
async function adminResetCode(request, env) {
  const s = await adminSessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  const b = await body(request);
  const rid = String(b.requestId || "");
  const raw = rid ? await env.TAALIM_KV.get("resetreq:" + rid) : null;
  if (!raw) return json({ ok: false, error: "NOT_FOUND" }, 404);
  let d = {};
  try {
    d = JSON.parse(raw);
  } catch (e) {
    return json({ ok: false, error: "BAD_STATE" }, 400);
  }
  if (!d.email) return json({ ok: false, error: "BAD_STATE" }, 400);
  let code = "";
  for (let i = 0; i < 20; i++) {
    const c = String(1e5 + Math.floor(Math.random() * 9e5));
    if (!await env.TAALIM_KV.get("resetcode:" + c)) {
      code = c;
      break;
    }
  }
  if (!code) return json({ ok: false, error: "RETRY" }, 500);
  await env.TAALIM_KV.put("resetcode:" + code, JSON.stringify({ email: d.email, exp: Date.now() + RESET_TTL_MS }), {
    expirationTtl: 3600
  });
  await env.TAALIM_KV.put("resetreq:" + rid, JSON.stringify({ ...d, status: "issued", issuedAt: Date.now() }), {
    expirationTtl: 86400
  });
  return json({ ok: true, code, email: d.email, expiresInMinutes: 60 });
}
__name(adminResetCode, "adminResetCode");
async function resetPassword(request, env) {
  const ip = ipOf(request);
  if (!await rl(env, "RL_LOGIN", "reset2:" + ip) || !hit("reset2:" + ip, 8, 9e5))
    return json({ ok: false, error: "RATE_LIMIT" }, 429);
  const b = await body(request);
  const code = String(b.code || "").trim();
  const pass = String(b.password || "");
  if (!/^\d{6}$/.test(code)) return json({ ok: false, error: "BAD_CODE", message: "\u0627\u0644\u0643\u0648\u062f \u0644\u0627\u0632\u0645 \u0666 \u0623\u0631\u0642\u0627\u0645." }, 400);
  if (pass.length < 6) return json({ ok: false, error: "WEAK_PASS", message: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0627\u0632\u0645 \u0666 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
  const raw = await env.TAALIM_KV.get("resetcode:" + code);
  if (!raw) return json({ ok: false, error: "BAD_CODE", message: "\u0627\u0644\u0643\u0648\u062f \u0645\u0634 \u0635\u062d \u0623\u0648 \u0627\u062a\u0633\u062a\u062e\u062f\u0645 \u0642\u0628\u0644 \u0643\u062f\u0647." }, 400);
  let d = {};
  try {
    d = JSON.parse(raw);
  } catch (e) {
    return json({ ok: false, error: "BAD_CODE" }, 400);
  }
  if (!d.exp || Date.now() > d.exp) {
    await env.TAALIM_KV.delete("resetcode:" + code);
    return json({ ok: false, error: "CODE_EXPIRED", message: "\u0627\u0644\u0643\u0648\u062f \u0627\u0646\u062a\u0647\u062a \u0635\u0644\u0627\u062d\u064a\u062a\u0647. \u0627\u0637\u0644\u0628 \u0643\u0648\u062f \u062c\u062f\u064a\u062f." }, 400);
  }
  const parent = await readParent(env, d.email);
  if (!parent) return json({ ok: false, error: "BAD_CODE" }, 400);
  const salt = randHex(16);
  const hash = await hashPass(pass, salt);
  await env.TAALIM_KV.put("parent:" + parent.email, JSON.stringify({ ...parent, salt, hash, updatedAt: Date.now() }));
  await env.TAALIM_KV.delete("resetcode:" + code);
  await env.TAALIM_KV.delete("loginfail:" + parent.email);
  let killed = 0;
  for (const key of await listKeys(env, "session:")) {
    const sraw = await env.TAALIM_KV.get(key);
    if (!sraw) continue;
    try {
      const sd = JSON.parse(sraw);
      if (sd.email === parent.email) {
        await env.TAALIM_KV.delete(key);
        killed += 1;
      }
    } catch (e) {
    }
  }
  return json({ ok: true, sessionsRevoked: killed });
}
__name(resetPassword, "resetPassword");
function seedHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
__name(seedHash, "seedHash");
function seededShuffle(arr, seed) {
  const out = arr.slice();
  let x = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    const j = x % (i + 1);
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}
__name(seededShuffle, "seededShuffle");
async function ownsChild(env, sess, childId) {
  if (!sess) return false;
  if (sess.type === "child") return sess.childId === childId;
  if (sess.type === "parent") {
    const parent = await readParent(env, sess.email);
    return Boolean(parent && (parent.children || []).includes(childId));
  }
  return false;
}
__name(ownsChild, "ownsChild");
async function logLearningEvents(request, env) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (!env.TAALIM_DB) return json({ ok: false, error: "NOT_READY" }, 503);
  const b = await body(request);
  if (s.type === "child" && b.childId && String(b.childId) !== String(s.childId))
    return json({ ok: false, error: "FORBIDDEN" }, 403);
  const childId = s.type === "child" ? s.childId : String(b.childId || "");
  if (!childId) return json({ ok: false, error: "NO_CHILD" }, 400);
  if (!await ownsChild(env, s, childId)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  const list = Array.isArray(b.events) ? b.events.slice(0, 60) : [];
  const now = Date.now();
  const stmts = [];
  for (const e of list) {
    const kind = String(e && e.kind || "").slice(0, 24);
    if (!kind) continue;
    const rawTs = Number(e.ts);
    const ts = rawTs > 0 && Math.abs(now - rawTs) < 7 * 864e5 ? rawTs : now;
    const c = e.correct;
    const correct = c === true || c === 1 ? 1 : c === false || c === 0 ? 0 : null;
    const ms = Number.isFinite(Number(e.ms)) && Number(e.ms) >= 0 ? Math.min(Number(e.ms), 36e5) : null;
    stmts.push(env.TAALIM_DB.prepare(
      "INSERT INTO learning_events (child_id, ts, grade_id, subject_id, lesson_id, topic, kind, correct, ms, meta) VALUES (?,?,?,?,?,?,?,?,?,?)"
    ).bind(
      childId,
      ts,
      e.gradeId ? String(e.gradeId).slice(0, 20) : null,
      e.subjectId ? String(e.subjectId).slice(0, 20) : null,
      e.lessonId ? String(e.lessonId).slice(0, 120) : null,
      e.topic ? String(e.topic).slice(0, 160) : null,
      kind,
      correct,
      ms,
      e.meta ? JSON.stringify(e.meta).slice(0, 500) : null
    ));
  }
  if (stmts.length) await env.TAALIM_DB.batch(stmts);
  return json({ ok: true, saved: stmts.length });
}
__name(logLearningEvents, "logLearningEvents");
var MONTH_KEYS = /* @__PURE__ */ __name((ts) => new Date(ts).toISOString().slice(0, 7), "MONTH_KEYS");
async function passportFor(request, env, url) {
  const s = await sessionOf(request, env);
  if (!s) return json({ ok: false, error: "NO_SESSION" }, 401);
  if (!env.TAALIM_DB) return json({ ok: false, error: "NOT_READY" }, 503);
  const childId = String(url.searchParams.get("childId") || (s.type === "child" ? s.childId : ""));
  if (!childId) return json({ ok: false, error: "NO_CHILD" }, 400);
  if (!await ownsChild(env, s, childId)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  const ev = (await env.TAALIM_DB.prepare(
    "SELECT ts, grade_id, subject_id, lesson_id, topic, kind, correct, ms FROM learning_events WHERE child_id = ? ORDER BY ts"
  ).bind(childId).all()).results || [];
  const firstEvent = ev.length ? ev[0].ts : Number.MAX_SAFE_INTEGER;
  const served = (await env.TAALIM_DB.prepare(
    "SELECT s.answered_at AS ts, q.grade_id, q.subject_id, q.lesson_id, s.result FROM question_served s JOIN questions q ON q.id = s.question_id WHERE s.child_id = ? AND s.answered_at IS NOT NULL AND s.answered_at < ?"
  ).bind(childId, firstEvent).all()).results || [];
  const answers = [];
  for (const e of ev) if (e.kind === "answer" && e.correct !== null) answers.push({ ts: e.ts, grade: e.grade_id, subject: e.subject_id, lesson: e.lesson_id, topic: e.topic, correct: e.correct, ms: e.ms });
  for (const r of served) {
    if (!r.ts) continue;
    const ok = String(r.result || "").toLowerCase();
    answers.push({ ts: r.ts, grade: r.grade_id, subject: r.subject_id, lesson: r.lesson_id, topic: null, correct: ok === "correct" || ok === "right" || ok === "1" || ok === "true" ? 1 : 0, ms: null });
  }
  answers.sort((a, b) => a.ts - b.ts);
  try {
    const ids = [...new Set(answers.map((a) => a.lesson).filter(Boolean))].slice(0, 400);
    if (ids.length) {
      const ph = ids.map(() => "?").join(",");
      const rows = (await env.TAALIM_DB.prepare(
        "SELECT id, COALESCE(title_display, title) AS t FROM lessons WHERE id IN (" + ph + ")"
      ).bind(...ids).all()).results || [];
      const map = new Map(rows.map((r) => [r.id, r.t]));
      for (const a of answers) if (!a.topic && a.lesson && map.has(a.lesson)) a.topic = map.get(a.lesson);
    }
  } catch (e) {
  }
  const explains = ev.filter((e) => e.kind === "explain").length;
  const simplifys = ev.filter((e) => e.kind === "simplify").length;
  const agg = /* @__PURE__ */ __name((rows) => {
    const total = rows.length;
    const correct = rows.reduce((a, r) => a + (r.correct ? 1 : 0), 0);
    return { total, correct, accuracy: total ? Math.round(correct / total * 100) : null };
  }, "agg");
  const seriesOf = /* @__PURE__ */ __name((rows) => {
    const m = /* @__PURE__ */ new Map();
    for (const r of rows) {
      const k = MONTH_KEYS(r.ts);
      const o = m.get(k) || { m: k, total: 0, correct: 0 };
      o.total++;
      o.correct += r.correct ? 1 : 0;
      m.set(k, o);
    }
    return [...m.values()].sort((a, b) => a.m.localeCompare(b.m)).map((o) => ({ ...o, accuracy: Math.round(o.correct / o.total * 100) }));
  }, "seriesOf");
  const years = /* @__PURE__ */ new Map();
  for (const a of answers) {
    const g = a.grade || "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f";
    const o = years.get(g) || { gradeId: g, rows: [], subjects: /* @__PURE__ */ new Set() };
    o.rows.push(a);
    if (a.subject) o.subjects.add(a.subject);
    years.set(g, o);
  }
  const byYear = [...years.values()].map((y) => ({ gradeId: y.gradeId, subjects: y.subjects.size, ...agg(y.rows), series: seriesOf(y.rows) }));
  const subs = /* @__PURE__ */ new Map();
  for (const a of answers) {
    const k = a.subject || "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f";
    const o = subs.get(k) || { subjectId: k, rows: [] };
    o.rows.push(a);
    subs.set(k, o);
  }
  const subjects = [...subs.values()].map((x) => ({ subjectId: x.subjectId, ...agg(x.rows), series: seriesOf(x.rows) })).sort((a, b) => b.total - a.total);
  const topics = /* @__PURE__ */ new Map();
  for (const a of answers) {
    if (!a.topic) continue;
    const k = a.subject + "||" + a.topic;
    const o = topics.get(k) || { topic: a.topic, subjectId: a.subject, rows: [] };
    o.rows.push(a);
    topics.set(k, o);
  }
  const strength = [], weak = [], improved = [];
  for (const t of topics.values()) {
    const n = t.rows.length;
    const a = agg(t.rows);
    if (n >= 3 && a.accuracy >= 75) strength.push({ topic: t.topic, subjectId: t.subjectId, answers: n, accuracy: a.accuracy, confident: n >= 5 });
    if (n >= 3 && a.accuracy <= 50) weak.push({ topic: t.topic, subjectId: t.subjectId, answers: n, accuracy: a.accuracy, confident: n >= 5 });
    if (n >= 6) {
      const half = Math.floor(n / 2);
      const first = agg(t.rows.slice(0, half)).accuracy;
      const second = agg(t.rows.slice(half)).accuracy;
      if (first !== null && second !== null && second - first >= 15) improved.push({ topic: t.topic, subjectId: t.subjectId, from: first, to: second, delta: second - first, answers: n });
    }
  }
  const overall = { ...agg(answers), series: seriesOf(answers) };
  const days = new Set(answers.map((a) => new Date(a.ts).toISOString().slice(0, 10))).size;
  return json({
    ok: true,
    childId,
    totals: { ...overall, explains, simplifys, days, firstTs: answers.length ? answers[0].ts : null, lastTs: answers.length ? answers[answers.length - 1].ts : null },
    byYear,
    subjects,
    strengths: strength.sort((a, b) => b.accuracy - a.accuracy).slice(0, 8),
    weaknesses: weak.sort((a, b) => a.accuracy - b.accuracy).slice(0, 8),
    improved: improved.sort((a, b) => b.delta - a.delta).slice(0, 8),
    ready: answers.length >= 10,
    events: ev.length
  });
}
__name(passportFor, "passportFor");
async function serveQuestions(request, env) {
  const sess = await sessionOf(request, env);
  if (!sess) return json({ ok: false, error: "NO_SESSION" }, 401);
  const b = await body(request);
  const childId = String(b.childId || sess.childId || "");
  const gradeId = String(b.gradeId || "");
  const subjectId = String(b.subjectId || "");
  const count = Math.min(20, Math.max(1, Number(b.count || 5) || 5));
  const lessonId = String(b.lessonId || "");
  if (!childId || !gradeId || !subjectId) return json({ ok: false, error: "BAD_INPUT" }, 400);
  if (!await ownsChild(env, sess, childId)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  if (!env.TAALIM_DB) return json({ ok: true, source: "none", questions: [] });
  let rows = [];
  const coolFrom = Date.now() - 3 * 24 * 60 * 60 * 1e3;
  const sqlFor = /* @__PURE__ */ __name((byLesson) => "SELECT q.id, q.lesson_id, q.q, q.choices, q.answer, q.explanation FROM questions q WHERE q.grade_id = ? AND q.subject_id = ? " + (byLesson ? "AND q.lesson_id = ? " : "") + "AND q.id NOT IN (SELECT question_id FROM question_served WHERE child_id = ? AND (result IS NOT NULL OR served_at > ?)) LIMIT 400", "sqlFor");
  try {
    if (lessonId) {
      const lr = await env.TAALIM_DB.prepare(sqlFor(true)).bind(gradeId, subjectId, lessonId, childId, coolFrom).all();
      rows = lr.results || [];
    }
    if (!rows.length && !lessonId) {
      const r = await env.TAALIM_DB.prepare(sqlFor(false)).bind(gradeId, subjectId, childId, coolFrom).all();
      rows = r.results || [];
    }
  } catch (e) {
    return json({ ok: false, error: "DB" }, 500);
  }
  if (!rows.length) return json({ ok: true, source: "empty", questions: [] });
  const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const seed = seedHash(childId + "|" + day + "|" + subjectId);
  const picked = seededShuffle(rows, seed).slice(0, count);
  const sessionId = String(b.sessionId || randHex(6));
  const now = Date.now();
  try {
    const stmt = env.TAALIM_DB.prepare(
      "INSERT OR IGNORE INTO question_served (child_id, question_id, served_at, session_id) VALUES (?,?,?,?)"
    );
    await env.TAALIM_DB.batch(picked.map((q) => stmt.bind(childId, q.id, now, sessionId)));
  } catch (e) {
  }
  return json({
    ok: true,
    source: "bank",
    sessionId,
    questions: picked.map((q) => {
      let choices = [];
      try {
        choices = JSON.parse(q.choices);
      } catch (e) {
        choices = [];
      }
      return { id: q.id, lessonId: q.lesson_id, text: q.q, options: choices, answer: q.answer, explanation: q.explanation || "" };
    })
  });
}
__name(serveQuestions, "serveQuestions");
async function answerQuestion(request, env) {
  const sess = await sessionOf(request, env);
  if (!sess) return json({ ok: false, error: "NO_SESSION" }, 401);
  const b = await body(request);
  const childId = String(b.childId || sess.childId || "");
  const questionId = String(b.questionId || "");
  const choice = Number(b.choice);
  if (!childId || !questionId || !Number.isInteger(choice)) return json({ ok: false, error: "BAD_INPUT" }, 400);
  if (!await ownsChild(env, sess, childId)) return json({ ok: false, error: "FORBIDDEN" }, 403);
  if (!env.TAALIM_DB) return json({ ok: true, correct: null });
  let q = null;
  try {
    q = await env.TAALIM_DB.prepare("SELECT answer FROM questions WHERE id = ?").bind(questionId).first();
  } catch (e) {
  }
  if (!q) return json({ ok: false, error: "NOT_FOUND" }, 404);
  const correct = Number(q.answer) === choice;
  try {
    await env.TAALIM_DB.prepare(
      "UPDATE question_served SET answered_at = ?, result = ? WHERE child_id = ? AND question_id = ?"
    ).bind(Date.now(), correct ? "correct" : "wrong", childId, questionId).run();
  } catch (e) {
  }
  try {
    const meta = await env.TAALIM_DB.prepare("SELECT grade_id, subject_id, lesson_id FROM questions WHERE id = ?").bind(questionId).first();
    if (meta) {
      await env.TAALIM_DB.prepare(
        "INSERT INTO learning_events (child_id, ts, grade_id, subject_id, lesson_id, topic, kind, correct, ms, meta) VALUES (?,?,?,?,?,?,?,?,?,?)"
      ).bind(childId, Date.now(), meta.grade_id, meta.subject_id, meta.lesson_id, null, "answer", correct ? 1 : 0, null, null).run();
    }
  } catch (e) {
  }
  return json({ ok: true, correct });
}
__name(answerQuestion, "answerQuestion");
export {
  ai_proxy_default as default
};
//# sourceMappingURL=ai-proxy.js.map

