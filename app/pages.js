/* TAALIM — صفحة الكتاب: في دروس الرياضيات الطالب يشوف صفحة الكتاب الحقيقية بدل النص */
(() => {
  const MANIFEST = "./pages/index.json?v=20261207n";
  let cache = null;
  let rawHTML = null;
  let rawLesson = null;

  const loadManifest = () =>
    cache ||
    (cache = fetch(MANIFEST, { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({})));

  const routeLesson = () => {
    const m = String(location.hash || "").match(/^#\/lesson\/[^/]+\/(.+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  };

  const CSS = `
  .section.bp-on{padding:0!important}
  .bp-wrap{display:flex;flex-direction:column;gap:8px;padding:6px 0 4px}
  .bp-page{display:block;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 6px 18px rgba(16,24,40,.10);border:1px solid #E4E8F0}
  .bp-page img{display:block;width:100%;height:auto}
  .bp-bar{display:flex;justify-content:center;padding:2px 10px 12px}
  .bp-toggle{border:1px solid #D5DBE6;background:#fff;color:#334155;border-radius:999px;padding:9px 18px;font:inherit;font-size:14px;font-weight:600}
  .bp-hint{text-align:center;color:#7A879B;font-size:13px;padding:0 16px 10px}
  .bp-page.bp-miss{display:none}
  .bp-missbox{display:none;border-radius:14px;background:#F6F8FC;border:1px dashed #CBD5E1;color:#475569;padding:18px 16px;text-align:center;font-size:14px;line-height:1.8}
  .bp-note{border-radius:12px;background:#EEF6FF;border:1px solid #CFE3FA;color:#1D4E89;padding:12px 14px;margin:8px 0 4px;font-size:13.5px;line-height:1.8}
  `;

  const ensureCSS = () => {
    if (document.getElementById("bp-css")) return;
    const s = document.createElement("style");
    s.id = "bp-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  };

  const render = (section, entry, showText) => {
    if (showText) {
      section.innerHTML = rawHTML + `<div class="bp-bar"><button class="bp-toggle" type="button">شوف صفحة الكتاب</button></div>`;
    } else {
      section.innerHTML =
        `<div class="bp-wrap">` +
        entry.pages
          .map(
            (src, i) =>
              `<a class="bp-page" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="صفحة الكتاب ${i + 1}" loading="${i < 2 ? "eager" : "lazy"}"></a>`
          )
          .join("") +
        `</div><div class="bp-missbox">صفحة الكتاب دي لسه بتترفع. جرّب تاني بعد شوية، أو دوس «شوف النص» وتقرا الدرس.</div>` +
        `<div class="bp-hint">الصفحة زي ما هي في الكتاب. دوس على الصفحة لو عايز تكبّرها.</div>` +
        `<div class="bp-bar"><button class="bp-toggle" type="button">شوف النص</button></div>`;
      const imgs = [...section.querySelectorAll(".bp-page img")];
      let miss = 0;
      const drop = (a) => {
        if (!a || a.classList.contains("bp-miss")) return;
        a.classList.add("bp-miss");
        miss++;
        if (miss >= imgs.length) {
          if (rawHTML) {
            render(section, entry, true);
            const n = document.createElement("div");
            n.className = "bp-note";
            n.textContent = "الدرس ده بنقراه نص، لأن صفحة الكتاب مش متاحة.";
            section.prepend(n);
            return;
          }
          const box = section.querySelector(".bp-missbox");
          if (box) box.style.display = "block";
          const hint = section.querySelector(".bp-hint");
          if (hint) hint.style.display = "none";
        }
      };
      imgs.forEach((im) => {
        const a = im.closest(".bp-page");
        im.addEventListener("error", () => drop(a));
        if (im.complete && im.naturalWidth === 0) drop(a);
      });
    }
    const btn = section.querySelector(".bp-toggle");
    if (btn)
      btn.addEventListener("click", () => {
        render(section, entry, !section.dataset.bpText);
      });
    section.dataset.bpText = showText ? "1" : "";
  };

  const apply = async () => {
    const lesson = routeLesson();
    if (!lesson) {
      rawHTML = null;
      rawLesson = null;
      return;
    }
    const app = document.querySelector(".app.student");
    if (!app) return;
    const section = app.querySelector(".section");
    if (!section) return;
    if (section.dataset.bp === lesson) return;
    const man = await loadManifest();
    const entry = man[lesson];
    if (!entry || !entry.pages || !entry.pages.length) return;

    ensureCSS();
    if (rawLesson !== lesson) {
      rawHTML = section.innerHTML;
      rawLesson = lesson;
    }
    section.dataset.bp = lesson;
    section.classList.add("bp-on");
    const head = app.querySelector(".section-head h2");
    if (head) head.textContent = "صفحة الكتاب";
    const meta = app.querySelector(".section-head .link");
    if (meta) meta.textContent = entry.pages.length + " صفحة";
    render(section, entry, false);
  };


  /* ---- إصلاح: ألعاب المنهج تاخد آخر درس فتحه الطالب، مش أول درس في المادة ---- */
  const LK = (c) => "taalim:last:" + c;
  const TK = (c, id) => "taalim:txt:" + c + ":" + id;
  window.__bpFixes = 0;
  const saveLast = (child, id, title, text) => {
    try {
      localStorage.setItem(LK(child), JSON.stringify({ id, title }));
      if (text && text.length > 300) localStorage.setItem(TK(child, id), text.slice(0, 4000));
    } catch (e) {}
  };
  const trackLesson = () => {
    const m = String(location.hash || "").match(/^#\/lesson\/([^/]+)\/(.+)$/);
    if (!m) return;
    const child = m[1];
    const id = decodeURIComponent(m[2]);
    const t = document.querySelector(".lesson-top h1");
    const sec = document.querySelector(".app.student .section");
    saveLast(child, id, (t && t.textContent.trim()) || "", (sec && sec.textContent) || "");
  };
  const origFetch = window.fetch;
  window.fetch = async function (input, init) {
    try {
      const url0 = typeof input === "string" ? input : (input && input.url) || "";
      const lm = String(location.hash || "").match(/^#\/lesson\/[^/]+\/(.+)$/);
      if (lm && url0.indexOf("/api/ai") >= 0 && init && typeof init.body === "string") {
        const b0 = JSON.parse(init.body);
        const pl0 = b0 && b0.payload;
        if (pl0 && b0.kind === "chat" && pl0.lessonText && !pl0.images) {
          const man0 = await loadManifest();
          const ent = man0[decodeURIComponent(lm[1])];
          if (ent && ent.pages && ent.pages.length) {
            pl0.images = (ent.hi || ent.pages).map((u) => new URL(u, location.href).href);
            pl0.lessonText = "";
            init = Object.assign({}, init, { body: JSON.stringify(b0) });
            window.__bpExplain = (window.__bpExplain || 0) + 1;
          }
        }
      }
    } catch (e) {}
    try {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      const inGame = /^#\/(games|game)\//.test(String(location.hash || ""));
      if (inGame && url.indexOf("/api/ai") >= 0 && init && typeof init.body === "string") {
        const body = JSON.parse(init.body);
        const pl = body && body.payload;
        if (pl && (body.kind === "exam" || body.kind === "truefalse" || body.kind === "game")) {
          const child = (String(location.hash || "").match(/^#\/(?:games|game)\/([^/]+)/) || [])[1];
          const raw = child && localStorage.getItem(LK(child));
          if (raw) {
            const last = JSON.parse(raw);
            const txt = child && last && last.id ? localStorage.getItem(TK(child, last.id)) : null;
            if (last && last.id && pl.topicId !== last.id) {
              pl.topicId = last.id;
              pl.topicName = last.title || pl.topicName;
              pl.lessonTitle = last.title || pl.lessonTitle;
              if (txt && txt.length > 300) pl.lessonText = txt; else delete pl.lessonText;
              window.__bpFixes++;
            }
            init = Object.assign({}, init, { body: JSON.stringify(body) });
          }
        }
      }
    } catch (e) {}
    return origFetch.call(this, input, init);
  };

  let timer = null;
  const kick = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { try { trackLesson(); } catch (e) {} apply().catch(() => {}); }, 80);
  };

  window.addEventListener("hashchange", () => {
    rawHTML = null;
    rawLesson = null;
    kick();
  });
  new MutationObserver(kick).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kick);
  else kick();
})();

/* --- LaTeX to Unicode: no source string ever reaches a student --- */
(function () {
  var MAP = [
    [/\\sqrt\s*\[\s*3\s*\]\s*\{([^{}]*)\}/g, "\u221b$1"],
    [/\\sqrt\s*\[\s*n\s*\]\s*\{([^{}]*)\}/g, "\u207f\u221a$1"],
    [/\\sqrt\s*\{([^{}]*)\}/g, "\u221a$1"],
    [/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "$1/$2"],
    [/\\text\s*\{([^{}]*)\}/g, "$1"],
    [/\\mathrm\s*\{([^{}]*)\}/g, "$1"],
    [/\^\{2\}/g, "\u00b2"], [/\^\{3\}/g, "\u00b3"], [/\^\{4\}/g, "\u2074"],
    [/\^2(?![0-9])/g, "\u00b2"], [/\^3(?![0-9])/g, "\u00b3"],
    [/\^\{([^{}]*)\}/g, "^$1"],
    [/\\times/g, "\u00d7"], [/\\div/g, "\u00f7"], [/\\cdot/g, "\u00b7"],
    [/\\pm/g, "\u00b1"], [/\\approx/g, "\u2248"], [/\\neq/g, "\u2260"],
    [/\\leq(?![a-zA-Z])/g, "\u2264"], [/\\geq(?![a-zA-Z])/g, "\u2265"], [/\\infty/g, "\u221e"],
    [/\\pi/g, "\u03c0"], [/\\theta/g, "\u03b8"], [/\\alpha/g, "\u03b1"], [/\\beta/g, "\u03b2"],
    [/\\left/g, ""], [/\\right/g, ""], [/\\[,;:!]/g, ""], [/\\quad/g, " "],
    [/\\[()\[\]]/g, ""]
  ];
  function conv(t) {
    var o = String(t || "");
    if (o.indexOf("\\") < 0 && o.indexOf("$") < 0) return o;
    o = o.replace(/\$\$/g, "").replace(/\$/g, "");
    for (var i = 0; i < MAP.length; i++) o = o.replace(MAP[i][0], MAP[i][1]);
    o = o.replace(/[{}]/g, "");
    o = o.replace(/\\[a-zA-Z]+/g, "");
    return o;
  }
  window.__taalimMath = conv;
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i], p = t.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.tagName)) continue;
      var v = t.nodeValue;
      if (!v || (v.indexOf("\\") < 0 && v.indexOf("$") < 0)) continue;
      var c = conv(v);
      if (c !== v) t.nodeValue = c;
    }
  }
  var tm = null;
  function sched() {
    if (tm) return;
    tm = setTimeout(function () { tm = null; try { walk(document.body); } catch (e) {} }, 120);
  }
  try {
    new MutationObserver(sched).observe(document.body, { childList: true, subtree: true, characterData: true });
    sched();
  } catch (e) {}
})();

/* --- bidi fix: math runs and pure-math lines render left-to-right --- */
(function () {
  var AR = /[\u0600-\u06ff]/;
  var MATH = /[0-9\u0660-\u0669\u221a\u221b\u00b2\u00b3\u2074\u00d7\u00f7\u2212+=\u2248]/;
  var RUN = /[0-9\u0660-\u0669\u221a\u221b\u00b2\u00b3\u2074\u00d7\u00f7\u2212+=\u2248().,\/\u00a0 \-*x]/g;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT)$/;
  function span(txt) {
    var s = document.createElement("span");
    s.setAttribute("dir", "ltr");
    s.style.unicodeBidi = "isolate";
    s.style.display = "inline-block";
    s.setAttribute("data-bd", "1");
    s.textContent = txt;
    return s;
  }
  function fixLine(line) {
    if (!line || !MATH.test(line)) return null;
    var frag = document.createDocumentFragment();
    if (!AR.test(line)) {
      var n = (line.match(/[0-9\u221a\u221b\u00d7\u00f7\u2212+=\u2248]/g) || []).length;
      if (n >= 2) { frag.appendChild(span(line)); return frag; }
      return null;
    }
    RUN.lastIndex = 0;
    var last = 0, m, hit = false;
    while ((m = RUN.exec(line))) {
      var run = m[0];
      if (run.length < 2 || !MATH.test(run)) continue;
      if (m.index > last) frag.appendChild(document.createTextNode(line.slice(last, m.index)));
      frag.appendChild(span(run.replace(/\s+$/, "")));
      var trail = run.match(/\s*$/)[0];
      if (trail) frag.appendChild(document.createTextNode(trail));
      last = m.index + run.length;
      hit = true;
    }
    if (!hit) return null;
    if (last < line.length) frag.appendChild(document.createTextNode(line.slice(last)));
    return frag;
  }
  function process(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i], p = t.parentElement;
      if (!p || SKIP.test(p.tagName) || p.closest("[data-bd]")) continue;
      var v = t.nodeValue;
      if (!v || v.length < 2 || !MATH.test(v)) continue;
      var lines = v.split("\n");
      if (lines.length === 1) {
        var f = fixLine(v);
        if (f) p.replaceChild(f, t);
        continue;
      }
      var big = document.createDocumentFragment();
      for (var j = 0; j < lines.length; j++) {
        if (j) big.appendChild(document.createTextNode("\n"));
        var fl = fixLine(lines[j]);
        if (fl) big.appendChild(fl); else big.appendChild(document.createTextNode(lines[j]));
      }
      p.replaceChild(big, t);
    }
  }
  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; try { process(document.body); } catch (e) {} }, 250);
  }
  try {
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    schedule();
  } catch (e) {}
})();

/* ---- نظام الشارات والأيام (streak) : مصدر واحد للمنصة والألعاب ----
   القواعد: first = أول امتحان/تحدي. streak3/streak7 = أيام ورا بعض. exam5 = ٥ امتحانات.
   hw3 = ٣ واجبات. perfect = امتحان بدرجة كاملة. الشارة لو اتمنحت متتشالش ومتتمنحش مرتين.
   الأيام: بتتحسب من تواريخ الامتحانات والواجبات + سجل النشاط taalim:act:<child> (دروس/ألعاب).
   لو فات يوم كامل من غير نشاط، العداد بيرجع صفر. التخزين محلي، وبيتبعت للسيرفر مع PUT /api/child. */
(function () {
  const ORDER = ["first", "streak3", "streak7", "exam5", "hw3", "perfect"];
  const SKEY = "taalim:streak:";
  const AKEY = "taalim:act:";
  const BKEY = "taalim:badges:";
  const pad = (n) => String(n).padStart(2, "0");
  const ds = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => ds(new Date());
  const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return ds(new Date(y, m - 1, d + n)); };
  const jget = (k, f) => { try { return JSON.parse(localStorage.getItem(k) || "") || f; } catch (e) { return f; } };
  const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const loadState = () => jget("taalim.v0.state", null);
  const childIn = (st, hint) => {
    const cs = (st && st.children) || [];
    return cs.find((c) => c.id === hint) || cs.find((c) => c.id === st.activeChildId) || cs[0] || null;
  };
  const hashChild = () => { const m = String(location.hash || "").match(/^#\/(?:child|lesson|games|game|passport|exam|homework|report|tutor)\/([^/]+)/); return m ? decodeURIComponent(m[1]) : null; };

  function logActivity(child, kind) {
    if (!child) return;
    const a = jget(AKEY + child, {});
    const t = today();
    if (!a[t]) a[t] = {};
    a[t][kind] = (a[t][kind] || 0) + 1;
    jset(AKEY + child, a);
  }
  window.__taalimLogActivity = logActivity;

  function compute(c) {
    const srvAct = (c && c.activity && typeof c.activity === 'object') ? c.activity : {};
    const act = Object.assign({}, srvAct, jget(AKEY + c.id, {}));
    const days = new Set(Object.keys(act));
    (c.exams || []).forEach((e) => e && e.date && days.add(e.date));
    (c.homeworks || []).forEach((h) => h && h.date && days.add(h.date));
    if (c.dailyDone) days.add(c.dailyDone);
    const sorted = [...days].filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
    const st = jget(SKEY + c.id, { last: "", count: 0, best: 0 });
    sorted.forEach((d) => {
      if (d <= st.last) return;
      st.count = st.last && d === addDays(st.last, 1) ? st.count + 1 : 1;
      st.last = d;
      st.best = Math.max(st.best || 0, st.count);
    });
    const t = today();
    const alive = st.last === t || st.last === addDays(t, -1);
    if (!alive) st.count = 0;
    jset(SKEY + c.id, st);
    const exams = c.exams || [], hws = c.homeworks || [];
    const rule = {
      first: exams.length >= 1,
      streak3: st.best >= 3,
      streak7: st.best >= 7,
      exam5: exams.length >= 5,
      hw3: hws.length >= 3,
      perfect: exams.some((e) => e && e.total > 0 && e.score === e.total),
    };
    const had = new Set([...(c.badges || []), ...jget(BKEY + c.id, [])]);
    ORDER.forEach((id) => { if (rule[id]) had.add(id); });
    const badges = ORDER.filter((id) => had.has(id)).concat([...had].filter((id) => !ORDER.includes(id)));
    jset(BKEY + c.id, badges);
    return { streak: st.count, best: st.best, badges };
  }
  window.__taalimRewards = function (childId) {
    const st = loadState();
    const c = childIn(st, childId);
    return c ? compute(c) : null;
  };

  function patchDom() {
    const stats = document.querySelectorAll(".stu-stats .stu-stat");
    const items = document.querySelectorAll(".badges .badge-item");
    if (!stats.length && !items.length) return;
    const r = window.__taalimRewards(hashChild());
    if (!r) return;
    if (stats.length >= 3) {
      const b0 = stats[0].querySelector("b"), b2 = stats[2].querySelector("b");
      const t0 = String(r.streak);
      if (b0 && b0.textContent !== t0) b0.textContent = t0;
      if (b2 && b2.textContent !== String(r.badges.length)) b2.textContent = String(r.badges.length);
    }
    items.forEach((el, i) => { el.classList.toggle("off", !r.badges.includes(ORDER[i])); });
  }
  let sched = 0;
  const run = () => { sched = 0; try { patchDom(); } catch (e) {} };
  new MutationObserver(() => { if (!sched) sched = setTimeout(run, 120); }).observe(document.documentElement, { childList: true, subtree: true });
  /* فتح الدرس مش نشاط: الدرس بيتحسب لما الطالب يخلّص أسئلته (ساعتها بيتسجل امتحان بتاريخ النهاردة). */

  const f0 = window.fetch;
  window.fetch = function (input, init) {
    try {
      const url = typeof input === "string" ? input : input && input.url;
      const mm = url && String(url).match(/\/api\/child\/([^/?#]+)$/);
      if (mm && init && String(init.method || "").toUpperCase() === "PUT" && typeof init.body === "string") {
        const id = decodeURIComponent(mm[1]);
        const body = JSON.parse(init.body);
        body.activity = jget(AKEY + id, {});
        const st = loadState();
        const c = (st && (st.children || []).find((x) => x.id === id)) || null;
        if (c) {
          Object.assign(c, { exams: body.exams || c.exams, homeworks: body.homeworks || c.homeworks, dailyDone: body.dailyDone || c.dailyDone });
          const r = compute(c);
          body.streak = r.streak;
          body.badges = r.badges;
          init = Object.assign({}, init, { body: JSON.stringify(body) });
        }
      }
    } catch (e) {}
    return f0.call(this, input, init);
  };
})();

/* ---- واجب الدرس: بيتولّد من الدرس نفسه، الطالب يحله جوه التطبيق، وبيتسجل «واجب النهاردة» ---- */
(function () {
  var API = "https://taalim-ai.emad-eed44.workers.dev";
  var SUBJ = { ar: "لغة عربية", math: "رياضيات", science: "علوم", physics: "فيزياء", chemistry: "كيمياء", biology: "أحياء", social: "دراسات اجتماعية", religion: "تربية دينية", lang2: "لغة تانية", english: "إنجليزي" };
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var today = function () { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  var jget = function (k, f) { try { var v = JSON.parse(localStorage.getItem(k) || ""); return v || f; } catch (e) { return f; } };
  var jset = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var token = function () { try { return localStorage.getItem("taalim.v0.token") || ""; } catch (e) { return ""; } };
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (ch) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]; }); };
  var CSS = ".hwbtn{background:linear-gradient(180deg,#12B76A,#0B9E5A)!important;color:#fff!important}" +
    ".hwo{position:fixed;inset:0;z-index:2147483000;background:#0B1229;display:flex;flex-direction:column;overflow-y:auto;padding:16px 14px 24px;font-family:Tajawal,system-ui,sans-serif;color:#fff}" +
    ".hwo .hwh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}" +
    ".hwo h2{font-size:18px;margin:0}.hwo .hws{font-size:12.5px;opacity:.75}" +
    ".hwo .hwq{background:#16213E;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:14px;margin:10px 0}" +
    ".hwo .hwqt{font-weight:800;font-size:15.5px;line-height:1.7;margin-bottom:10px}" +
    ".hwo .hwopt{display:block;width:100%;text-align:right;background:#1E2B47;border:1.5px solid rgba(255,255,255,.2);color:#fff;border-radius:12px;padding:11px 12px;margin:7px 0;font:inherit;font-size:14.5px}" +
    ".hwo .hwopt.on{background:#12B76A;border-color:#12B76A;color:#fff;font-weight:800}" +
    ".hwo .hwgo{width:100%;border:0;border-radius:16px;padding:15px;font:inherit;font-weight:900;font-size:17px;color:#3B2A00;background:linear-gradient(180deg,#FFE07A,#FFB400);box-shadow:0 6px 0 #B77C00;margin-top:8px}" +
    ".hwo .hwgo[disabled]{opacity:.5;box-shadow:none}" +
    ".hwo .hwc{background:rgba(255,255,255,.12);border-radius:14px;padding:14px;text-align:center;font-size:15px;line-height:1.9}";
  function style() { if (document.getElementById("hwcss")) return; var s = document.createElement("style"); s.id = "hwcss"; s.textContent = CSS; document.head.appendChild(s); }
  function childOf(id) {
    var st = jget("taalim.v0.state", {}) || {};
    var cs = st.children || [];
    return cs.find(function (c) { return c.id === id; }) || cs.find(function (c) { return c.id === st.activeChildId; }) || cs[0] || null;
  }
  function close() { var el = document.getElementById("hwo"); if (el) el.remove(); }
  function overlay(html) {
    style(); close();
    var d = document.createElement("div"); d.id = "hwo"; d.className = "hwo"; d.innerHTML = html;
    document.body.appendChild(d); return d;
  }
  function subjectName(c, fallback) {
    var kick = document.querySelector(".lesson-top .lt-kicker");
    if (kick) { var t = kick.textContent.split("·")[0].trim(); if (t) return t; }
    return SUBJ[c.subjectId] || fallback || "المادة";
  }
  async function generate(c, lessonId, title, subject) {
    var res = await fetch(API + "/api/ai", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + token() },
      body: JSON.stringify({
        kind: "exam",
        payload: {
          child: { id: c.id, name: c.name, grade: c.gradeId, gradeId: c.gradeId, subjectId: c.subjectId },
          grade: c.gradeId, subjectId: c.subjectId, count: 5,
          lessonId: lessonId, topic: title, subject: subject, difficulty: "mixed"
        }
      })
    });
    if (!res.ok) throw new Error("HTTP_" + res.status);
    var d = await res.json();
    if (!d || !d.ok) throw new Error((d && d.error) || "FAIL");
    var data = d.data;
    if (typeof data === "string") { try { data = JSON.parse(data); } catch (e) { data = null; } }
    var qs = (data && data.questions) || [];
    return qs.filter(function (q) { return q && q.text && Array.isArray(q.options) && q.options.length >= 2; }).slice(0, 5);
  }
  function render(c, lessonId, title, subject, qs) {
    var answers = new Array(qs.length).fill(null);
    var body = qs.map(function (q, i) {
      return '<div class="hwq" data-q="' + i + '"><div class="hwqt">' + (i + 1) + ". " + esc(q.text) + "</div>" +
        q.options.map(function (o, j) { return '<button class="hwopt" data-i="' + i + '" data-j="' + j + '">' + esc(o) + "</button>"; }).join("") + "</div>";
    }).join("");
    var d = overlay(
      '<div class="hwh"><div><h2>واجب: ' + esc(title) + '</h2><div class="hws">' + esc(subject) + " · " + qs.length + " أسئلة · من الدرس</div></div>" +
      '<button class="hwopt" id="hwx" style="width:auto;padding:8px 12px">إلغاء</button></div>' + body +
      '<button class="hwgo" id="hwsub" disabled>سلّم الواجب</button>'
    );
    d.querySelector("#hwx").onclick = close;
    d.querySelectorAll(".hwopt[data-i]").forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute("data-i"), j = +b.getAttribute("data-j");
        answers[i] = j;
        d.querySelectorAll('.hwopt[data-i="' + i + '"]').forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        var btn = d.querySelector("#hwsub");
        btn.disabled = answers.some(function (a) { return a === null; });
      };
    });
    d.querySelector("#hwsub").onclick = function () { submit(c, lessonId, title, subject, qs, answers); };
  }
  async function submit(c, lessonId, title, subject, qs, answers) {
    var score = qs.reduce(function (a, q, i) { return a + (Number(q.answer) === answers[i] ? 1 : 0); }, 0);
    var total = qs.length;
    var st = jget("taalim.v0.state", {}) || {};
    var target = (st.children || []).find(function (x) { return x.id === c.id; });
    if (!target) { overlay('<div class="hwc">مش لاقي حساب الطالب.</div>'); return; }
    target.homeworks = target.homeworks || [];
    target.homeworks.unshift({ id: "hw" + Date.now(), date: today(), subject: subject, title: "واجب: " + title, score: score, total: total, lessonId: lessonId });
    jset("taalim.v0.state", st);
    var put = null;
    try {
      var body = { name: target.name, gradeId: target.gradeId, curriculum: target.curriculum, subjectId: target.subjectId, color: target.color, progress: target.progress, exams: target.exams, homeworks: target.homeworks, xp: target.xp, streak: target.streak, badges: target.badges, dailyDone: target.dailyDone, sessions: target.sessions, chat: target.chat };
      var r = await fetch(API + "/api/child/" + encodeURIComponent(c.id), { method: "PUT", headers: { "content-type": "application/json", authorization: "Bearer " + token() }, body: JSON.stringify(body) });
      put = r.status;
    } catch (e) { put = "ERR"; }
    var msg = score === total ? "درجة كاملة! " : score >= total - 1 ? "قربت من الكمال. " : "خلصت واجبك. ";
    overlay('<div class="hwc"><div style="font-size:34px;font-weight:900;margin-bottom:6px">' + score + " / " + total + "</div>" +
      "<div>" + msg + "الواجب اتسجل، والألعاب بتفتح لما تخلّص درس النهاردة كمان.</div>" +
      '<div style="opacity:.6;font-size:12px;margin-top:8px">حفظ: ' + esc(String(put)) + "</div>" +
      '<button class="hwgo" id="hwdone" style="margin-top:14px">تمام</button></div>');
    document.getElementById("hwdone").onclick = function () { location.reload(); };
  }
  async function start() {
    var m = String(location.hash || "").match(/^#\/lesson\/([^/]+)\/(.+)$/);
    if (!m) return;
    var childId = decodeURIComponent(m[1]), lessonId = decodeURIComponent(m[2]);
    var c = childOf(childId);
    if (!c) return;
    var h = document.querySelector(".lesson-top h1");
    var title = (h && h.textContent.trim()) || "الدرس";
    var subject = subjectName(c, title);
    overlay('<div class="hwc">بنجهّز واجب من الدرس…</div>');
    try {
      var qs = await generate(c, lessonId, title, subject);
      if (!qs.length) { overlay('<div class="hwc">مش قادرين نجهّز واجب دلوقتي. جرّب تاني بعد شوية.<br><br><button class="hwgo" onclick="document.getElementById(\'hwo\').remove()">تمام</button></div>'); return; }
      render(c, lessonId, title, subject, qs);
    } catch (e) {
      overlay('<div class="hwc">مش قادرين نجهّز واجب دلوقتي.<br><br><button class="hwgo" onclick="document.getElementById(\'hwo\').remove()">تمام</button></div>');
    }
  }
  function inject() {
    if (!token()) return;
    var acts = document.querySelector(".lesson-acts");
    if (!acts || acts.querySelector(".hwbtn")) return;
    if (!/^#\/lesson\//.test(String(location.hash || ""))) return;
    var b = document.createElement("button");
    b.className = "lact hwbtn"; b.textContent = "واجب الدرس"; b.onclick = start;
    acts.appendChild(b);
  }
  var t = 0;
  function tick() { t = 0; try { inject(); } catch (e) {} }
  new MutationObserver(function () { if (!t) t = setTimeout(tick, 120); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("hashchange", function () { if (!t) t = setTimeout(tick, 150); });
})();

/* ---- لينك ألعاب الترفيه (سباق الحارات) من شاشة الألعاب الداخلية ---- */
(function () {
  function childId() { var m = String(location.hash || "").match(/^#\/games\/([^/]+)/); return m ? decodeURIComponent(m[1]) : null; }
  function inject() {
    var id = childId();
    if (!id) { var old = document.getElementById("funlink"); if (old) old.remove(); return; }
    if (document.getElementById("funlink")) return;
    var app = document.querySelector(".app");
    if (!app) return;
    var card = document.createElement("div");
    card.id = "funlink";
    card.style.cssText = "margin:12px 16px 6px;background:linear-gradient(135deg,#0051FA,#2E7BFF);border-radius:18px;padding:14px 16px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 8px 20px rgba(0,81,250,.25)";
    card.innerHTML = '<div><div style="font-weight:900;font-size:16px">سباق الحارات</div><div style="font-size:12.5px;opacity:.85;margin-top:3px">لعبة سرعة · عربيات وطرق مختلفة</div></div>' +
      '<button style="border:0;border-radius:12px;padding:10px 18px;font:inherit;font-weight:800;font-size:14.5px;background:#fff;color:#0051FA">العب</button>';
    card.querySelector("button").onclick = function () { location.href = "play.html?track=fun&child=" + encodeURIComponent(id); };
    var anchor = app.children[1] || null;
    app.insertBefore(card, anchor);
  }
  var t = 0;
  function tick() { t = 0; try { inject(); } catch (e) {} }
  new MutationObserver(function () { if (!t) t = setTimeout(tick, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("hashchange", function () { if (!t) t = setTimeout(tick, 200); });
})();

/* TAALIM — تصحيح موضوع الدرس في طلبات اشرح لي / بسّطلي: الدرس بيحدد المادة بنفسه */
(() => {
  const AI_ORIGIN = "https://taalim-ai.emad-eed44.workers.dev";
  const NAMES = { ar: "لغة عربية", en: "إنجليزي", math: "رياضيات", science: "علوم", social: "دراسات اجتماعية", religion: "تربية دينية", ict: "تكنولوجيا المعلومات", physics: "فيزياء", chemistry: "كيمياء", biology: "أحياء", statistics: "إحصاء", history: "تاريخ", story: "قصة", philosophy: "فلسفة" };
  const cache = {};
  function loadLesson(gid, sid, lid) {
    if (cache[lid]) return cache[lid];
    const url = AI_ORIGIN + "/api/curriculum/lesson/" + encodeURIComponent(lid) + "?grade=" + encodeURIComponent(gid) + "&subject=" + encodeURIComponent(sid);
    let tok = "";
    try { tok = localStorage.getItem("taalim.v0.token") || ""; } catch (e) {}
    cache[lid] = fetch(url, { headers: tok ? { authorization: "Bearer " + tok } : {} })
      .then((r) => r.json())
      .then((d) => {
        if (!d || !d.ok || !Array.isArray(d.chunks) || !d.chunks.length) return null;
        const text = d.chunks.map((c) => String(c.text || "")).join("\n");
        if (!text) return null;
        return { title: (d.lesson && d.lesson.title) || "", text: text };
      })
      .catch(() => null);
    return cache[lid];
  }
  const orig = window.fetch;
  window.fetch = function (input, init) {
    try {
      const url = String((input && input.url) || input);
      if (url.indexOf("/api/ai") >= 0 && init && typeof init.body === "string") {
        const body = JSON.parse(init.body);
        const p = body && body.payload;
        if (p && p.lessonId) {
          const parts = String(p.lessonId).split("|");
          const gid = (p.child && p.child.gradeId) || p.grade || parts[0];
          const sid = parts[1];
          if (sid && NAMES[sid]) {
            p.subject = NAMES[sid];
            p.subjectId = sid;
            if (p.child) { p.child.subject = NAMES[sid]; p.child.subjectId = sid; }
          }
          if (body.kind === "chat" && sid && !p.lessonText) {
            return loadLesson(gid, sid, p.lessonId).then((L) => {
              if (L) {
                p.lessonText = L.text;
                if (L.title) p.lessonTitle = L.title;
              }
              init.body = JSON.stringify(body);
              return orig.call(window, input, init);
            });
          }
        }
        if (body.kind === "chat" || body.kind === "exam" || body.kind === "homework") init.body = JSON.stringify(body);
      }
    } catch (e) {}
    return orig.apply(window, arguments);
  };
})();
