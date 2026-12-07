/* بوابة الألعاب — الألعاب بتتفتح لما الطالب يخلّص مهام النهاردة: درس النهاردة (امتحان/تحدي اتعمل النهاردة) + واجب النهاردة.
   مفيش أي شرط وقت في اليوم. المهام بتتحسب من حالة الطالب المحفوظة (taalim.v0.state)، والدرس بيتحسب لما الطالب يخلّص أسئلته
   (ساعتها بيتسجل امتحان بتاريخ النهاردة) مش لما يفتح الدرس. لو خلّص، الألعاب تفضل مفتوحة باقي اليوم، وبكرة بترجع مقفولة لوحدها. */
(function () {
  var KEY = "taalim.v0.state";
  function pad(n) { return String(n).padStart(2, "0"); }
  function ds(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return ds(new Date()); }
  function jget(k, f) { try { var v = JSON.parse(localStorage.getItem(k) || ""); return v || f; } catch (e) { return f; } }
  function childOf(id) {
    var s = jget(KEY, {}) || {};
    var cs = s.children || [];
    return cs.find(function (c) { return c.id === id; }) || cs.find(function (c) { return c.id === s.activeChildId; }) || cs[0] || null;
  }
  function check(id) {
    var c = childOf(id);
    if (!c) return { ok: true, missing: [], done: [], child: null };
    var t = today();
    var exams = c.exams || [], hws = c.homeworks || [];
    var lessonDone = c.dailyDone === t || exams.some(function (e) { return e && e.date === t; });
    var hwDone = hws.some(function (h) { return h && h.date === t; });
    var tasks = [
      { id: "lesson", label: "درس النهاردة", done: lessonDone },
      { id: "homework", label: "واجب النهاردة", done: hwDone }
    ];
    return {
      ok: tasks.every(function (x) { return x.done; }),
      missing: tasks.filter(function (x) { return !x.done; }),
      done: tasks.filter(function (x) { return x.done; }),
      child: c.id, name: c.name, today: t
    };
  }
  var CSS = ".tgate{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#fff;background:radial-gradient(ellipse at 50% 30%,rgba(20,60,140,.78),rgba(5,12,30,.97));font-family:Tajawal,system-ui,-apple-system,sans-serif}" +
    ".tgate img.lk{width:60px;height:60px;opacity:.92}" +
    ".tgate h1{font-size:26px;font-weight:900;margin:12px 0 6px}" +
    ".tgate p{opacity:.88;font-size:14px;margin:0 0 14px;line-height:1.8;max-width:300px}" +
    ".tgate ul{list-style:none;padding:0;margin:0 0 18px;display:flex;flex-direction:column;gap:9px;width:100%;max-width:300px}" +
    ".tgate li{background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.26);border-radius:14px;padding:12px 14px;font-weight:800;font-size:15.5px}" +
    ".tgate a{display:block;width:100%;max-width:300px;padding:14px;border-radius:14px;background:linear-gradient(180deg,#fff,#DCE6F7);color:#0F2347;font-weight:900;font-size:16px;text-decoration:none;box-shadow:0 6px 0 #8FA3C4}";
  function overlay(res) {
    if (!res || res.ok) return false;
    if (document.getElementById("tgate")) return true;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement("div"); d.className = "tgate"; d.id = "tgate";
    d.innerHTML = '<img class="lk" src="games/race/img/ic_locked.png" alt=""><h1>الألعاب مقفولة دلوقتي</h1>' +
      '<p>بتتفتح لما تخلّص مهام النهاردة في المنصة. ناقصك:</p><ul>' +
      res.missing.map(function (m) { return "<li>" + m.label + "</li>"; }).join("") +
      '</ul><a href="./">ارجع للمنصة</a>';
    document.body.appendChild(d);
    return true;
  }
  window.TG = { check: check, overlay: function (id) { return overlay(check(id)); }, today: today, childOf: childOf };
})();
