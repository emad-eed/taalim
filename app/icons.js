(function () {
  var HAVE = {"2713":1,"2715":1,"1f311":1,"1f315":1,"1f319":1,"1f31f":1,"1f331":1,"1f33b":1,"1f34c":1,"1f34e":1,"1f34f":1,"1f388":1,"1f389":1,"1f3a8":1,"1f3ab":1,"1f3ad":1,"1f3ae":1,"1f3af":1,"1f3c6":1,"1f3db":1,"1f3e0":1,"1f41f":1,"1f436":1,"1f43a":1,"1f440":1,"1f447":1,"1f44b":1,"1f44c":1,"1f44f":1,"1f466":1,"1f468":1,"1f476":1,"1f499":1,"1f4a1":1,"1f4aa":1,"1f4ab":1,"1f4bb":1,"1f4c8":1,"1f4ca":1,"1f4cb":1,"1f4ce":1,"1f4d0":1,"1f4d5":1,"1f4d6":1,"1f4d8":1,"1f4da":1,"1f4dd":1,"1f4f8":1,"1f4fa":1,"1f50c":1,"1f511":1,"1f522":1,"1f524":1,"1f525":1,"1f52c":1,"1f535":1,"1f53a":1,"1f53b":1,"1f54c":1,"1f570":1,"1f5c2":1,"1f5e3":1,"1f5fa":1,"1f635":1,"1f64c":1,"1f680":1,"1f697":1,"1f6e0":1,"1f7e1":1,"1f7e2":1,"1f7e3":1,"1f90f":1,"1f914":1,"1f916":1,"1f9e0":1,"1f9e9":1,"1f9ea":1,"1f9ec":1,"1fa84":1,"23f3":1,"2699":1,"269b":1,"26a0":1,"26a1":1,"26bd":1,"2705":1,"2714":1,"2716":1,"2728":1,"274c":1,"2764":1,"2b1b":1,"2b1c":1,"2b50":1};
  var SEQ = ["1f468-200d-1f466","1f635-200d-1f4ab"];
  var ALIAS = {"2713":"2714","2715":"2716"};
  var BASE = "icons/";
  var CSS = ".temoji{width:1.12em;height:1.12em;vertical-align:-.18em;display:inline-block;margin:0 .04em}" +
    ".tcredit{padding:16px 18px 4px;text-align:center;font-size:11px;line-height:1.8;color:#94A3B8;font-family:Tajawal,system-ui,sans-serif}" +
    ".tcredit a{color:#94A3B8;text-decoration:underline}";
  var styleDone = false;
  function addStyle() { if (styleDone) return; styleDone = true; var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  function img(name) {
    var i = document.createElement("img");
    i.src = BASE + (ALIAS[name] || name) + ".svg"; i.className = "temoji"; i.alt = ""; i.setAttribute("aria-hidden", "true");
    return i;
  }
  function at(text, i) { if (i >= text.length) return ["", 0]; var c = text.codePointAt(i); if (c === undefined) return ["", 0]; return [c.toString(16), c > 0xffff ? 2 : 1]; }
  function frag(text) {
    var out = null, buf = "", i = 0, n = text.length;
    while (i < n) {
      var hit = null, adv = 0;
      var a = at(text, i);
      if (a[0] === "200d") { i += 1; continue; }
      for (var s = 0; s < SEQ.length; s++) {
        var parts = SEQ[s].split("-"), ok = true, p = i;
        for (var q = 0; q < parts.length; q++) {
          var g = at(text, p);
          if (g[0] !== parts[q]) { ok = false; break; }
          p += g[1];
        }
        if (ok) { hit = SEQ[s]; adv = p - i; break; }
      }
      if (!hit && HAVE[a[0]]) { hit = a[0]; adv = a[1]; }
      if (hit) {
        if (!out) out = document.createDocumentFragment();
        if (buf) { out.appendChild(document.createTextNode(buf)); buf = ""; }
        out.appendChild(img(hit));
        i += adv;
        var v = at(text, i);
        if (v[0] === "fe0f") i += v[1];
      } else {
        var cur = at(text, i);
        if (cur[0] === "fe0f") { i += cur[1]; continue; }
        buf += text.slice(i, i + cur[1]); i += cur[1];
      }
    }
    if (!out) return null;
    if (buf) out.appendChild(document.createTextNode(buf));
    return out;
  }
  function ok(node) {
    var p = node.parentElement;
    if (!p) return false;
    var t = p.tagName;
    if (t === "SCRIPT" || t === "STYLE" || t === "TEXTAREA" || t === "TITLE") return false;
    if (p.closest && p.closest(".tcredit")) return false;
    return true;
  }
  function walk(root) {
    if (!root) return;
    addStyle();
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = tw.nextNode())) { if (ok(n) && /[\u2190-\u21FF\u23E9-\u23FA\u25A0-\u25FF\u2600-\u27BF\u2B00-\u2BFF\uD83C-\uD83E]/.test(n.nodeValue)) nodes.push(n); }
    for (var j = 0; j < nodes.length; j++) { var f = frag(nodes[j].nodeValue); if (f) nodes[j].parentNode.replaceChild(f, nodes[j]); }
  }
  function credit() {
    var app = document.querySelector(".app");
    if (!app) return;
    var el = document.getElementById("tcredit");
    if (!el) {
      el = document.createElement("div"); el.id = "tcredit"; el.className = "tcredit";
      el.innerHTML = 'الأيقونات: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> · رخصة <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    }
    if (app.lastElementChild !== el) app.appendChild(el);
  }
  var t = 0;
  function run() { t = 0; try { walk(document.body); credit(); } catch (e) {} }
  function schedule() { if (!t) t = setTimeout(run, 90); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
})();
