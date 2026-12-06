// Eserciziario interattivo di Analisi Matematica 1: navigazione, schede, progressi, simulazioni.
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = Checker.safeHTML(v);
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) el.setAttribute(k, v);
    }
    for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : document.createTextNode(c));
    return el;
  }
  const math = (el) => {
    if (window.renderMathInElement) renderMathInElement(el, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false });
    return el;
  };
  const tex = (s, d) => { try { return katex.renderToString(s, { throwOnError: true, displayMode: !!d }); } catch (e) { return null; } };

  // ---------- progressi ----------
  const KEY = "analisi1-mat-progressi-v1";
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } };
  const setStatus = (id, st) => { if (!id) return; if (store[id] === "ok" && st !== "ok") return; store[id] = st; save(); };

  // ---------- casualità riproducibile ----------
  function rngFrom(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const newSeed = () => Math.floor(Math.random() * 2 ** 31);
  const shuffle = (a, rng) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const LEVEL = { 1: "base", 2: "intermedio", 3: "avanzato" };
  const TAGS = { teoria: "teoria", esame: "da un compito" };
  const PH = { num: "es. 3/4,  sqrt(2),  e^2,  -inf", expr: "es. (x-1)*e^x", interval: "es. ]-inf,1[ U [2,+inf[", tuple: "es. 1, -2" };
  const LABEL = { num: "Risultato:", expr: "Risposta:", interval: "Insieme:", tuple: "Risposta:" };
  const KEYS = {
    num: ["sqrt(", "pi", "e^", "log(", "/", "^", "+inf", "-inf", "non esiste"],
    expr: ["sqrt(", "e^(", "log(", "sin(", "cos(", "atan(", "asin(", "abs(", "^", "/"],
    interval: ["]", "[", "-inf", "+inf", " U ", "{", "}", "sqrt(", "e", "pi", "R", "vuoto"],
    tuple: [", ", "/", "sqrt(", "e", "pi"] };

  // ---------- una risposta ----------
  function answerPart(p, onResult) {
    const box = h("div", { class: "answer" });
    const fb = h("div", { class: "feedback", "aria-live": "polite" });
    let result = null;
    const done = (r) => {
      result = r.ok;
      fb.className = "feedback " + (r.ok ? "ok" : "ko");
      fb.innerHTML = "";
      fb.append(h("b", {}, r.ok ? "Corretto!" : "Non è corretto."), r.msg ? " " : "", h("span", { html: r.msg || "" }));
      math(fb); if (onResult) onResult(); return r.ok;
    };
    const warn = (e) => { result = null; fb.className = "feedback warn"; fb.textContent = e.message || String(e); return null; };

    if (p.type === "mc") {
      const order = p.options.map((_, i) => i);
      if (!p.noShuffle) shuffle(order, Math.random);
      const name = "mc" + Math.random().toString(36).slice(2);
      const list = h("div", { class: "options" });
      for (const i of order) list.append(h("label", { class: "opt" }, h("input", { type: "radio", name, value: i }), h("span", { html: p.options[i] })));
      math(list);
      box.append(list, h("div", { class: "row" }, h("button", { class: "btn primary", onclick: () => verify(true) }, "Verifica")), fb);
      function verify(show) {
        const sel = list.querySelector("input:checked");
        if (!sel) { if (show) warn(new Error("Scegli una risposta.")); return null; }
        list.querySelectorAll(".opt").forEach((o) => o.classList.remove("right", "wrong"));
        const r = Checker.check(p, +sel.value);
        sel.parentElement.classList.add(r.ok ? "right" : "wrong");
        return done(r);
      }
      return { el: box, verify, get result() { return result; },
        reveal() { list.querySelectorAll("input").forEach((i) => { if (+i.value === p.correct) i.parentElement.classList.add("right"); }); } };
    }
    if (p.type === "tf") {
      let chosen = null;
      const bV = h("button", { class: "btn tf", onclick: () => { chosen = true; verify(); } }, "Vero");
      const bF = h("button", { class: "btn tf", onclick: () => { chosen = false; verify(); } }, "Falso");
      box.append(h("div", { class: "row" }, bV, bF), fb);
      function verify() {
        if (chosen === null) return null;
        bV.classList.toggle("sel", chosen === true); bF.classList.toggle("sel", chosen === false);
        return done(Checker.check(p, chosen));
      }
      return { el: box, verify, get result() { return result; }, reveal() { (p.answer ? bV : bF).classList.add("right"); } };
    }
    const input = h("input", { type: "text", class: "inp", placeholder: PH[p.type] || "", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const prev = h("div", { class: "preview" });
    const upd = () => { const t = Checker.preview(p, input.value); prev.innerHTML = t ? (tex(t) || "") : (input.value.trim() ? "<span class='muted'>…</span>" : ""); };
    input.addEventListener("input", upd);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") verify(); });
    const keys = h("div", { class: "keys" }, (KEYS[p.type] || []).map((k) => h("button", { class: "key", type: "button", tabindex: "-1", onclick: () => {
      const s = input.selectionStart ?? input.value.length, e2 = input.selectionEnd ?? s;
      input.value = input.value.slice(0, s) + k + input.value.slice(e2);
      input.focus(); input.selectionStart = input.selectionEnd = s + k.length; upd();
    } }, k.trim())));
    box.append(h("div", { class: "row inputrow" }, h("span", { class: "lbl", html: p.label || LABEL[p.type] }), input,
      h("button", { class: "btn primary", onclick: () => verify() }, "Verifica")), prev, keys, fb);
    math(box.querySelector(".lbl"));
    function verify() {
      if (!input.value.trim()) return null;
      try { return done(Checker.check(p, input.value)); } catch (e) { return warn(e); }
    }
    return { el: box, verify, get result() { return result; },
      reveal() {
        let t = p.answerTex;
        if (!t) {
          if (p.type === "interval") t = Checker.setStrTex(p.answer);
          else if (p.type === "tuple") t = "\\left(" + p.answer.map((a) => Checker.texOf(String(a))).join(",\\ ") + "\\right)";
          else t = /^non esiste$/i.test(p.answer) ? "\\text{non esiste}" : Checker.texOf(String(p.answer)) + (p.upToConst ? "+c" : "");
        }
        if (box.querySelector(".expected")) return;
        box.append(h("div", { class: "feedback info expected", html: "Risposta attesa: " + (tex(t) || p.answer) }));
      } };
  }

  // ---------- grafico (SVG) ----------
  function plot(spec) {
    const W = 560, H = 320, P = 34;
    const [x0, x1] = spec.x, [y0, y1] = spec.y;
    const X = (x) => P + (x - x0) / (x1 - x0) * (W - 2 * P), Y = (y) => H - P - (y - y0) / (y1 - y0) * (H - 2 * P);
    const svg = [`<svg viewBox="0 0 ${W} ${H}" class="plot" role="img" aria-label="grafico">`];
    // griglia
    const step = (a, b) => { const r = (b - a) / 8, p10 = Math.pow(10, Math.floor(Math.log10(r))); const m = r / p10; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p10; };
    const sx = spec.xstep || step(x0, x1), sy = spec.ystep || step(y0, y1);
    for (let gx = Math.ceil(x0 / sx) * sx; gx <= x1 + 1e-9; gx += sx) { svg.push(`<line x1="${X(gx)}" y1="${P / 2}" x2="${X(gx)}" y2="${H - P}" class="grid"/>`); if (Math.abs(gx) > 1e-9) svg.push(`<text x="${X(gx)}" y="${Math.min(H - P + 14, Math.max(P, Y(0) + 14))}" class="tick" text-anchor="middle">${+gx.toFixed(3)}</text>`); }
    for (let gy = Math.ceil(y0 / sy) * sy; gy <= y1 + 1e-9; gy += sy) { svg.push(`<line x1="${P}" y1="${Y(gy)}" x2="${W - P / 2}" y2="${Y(gy)}" class="grid"/>`); if (Math.abs(gy) > 1e-9) svg.push(`<text x="${Math.max(P - 4, Math.min(W - P, X(0) - 4))}" y="${Y(gy) + 4}" class="tick" text-anchor="end">${+gy.toFixed(3)}</text>`); }
    if (y0 <= 0 && y1 >= 0) svg.push(`<line x1="${P}" y1="${Y(0)}" x2="${W - P / 2}" y2="${Y(0)}" class="axis"/>`);
    if (x0 <= 0 && x1 >= 0) svg.push(`<line x1="${X(0)}" y1="${P / 2}" x2="${X(0)}" y2="${H - P}" class="axis"/>`);
    for (const a of spec.asy || []) {
      if (a.x !== undefined) svg.push(`<line x1="${X(a.x)}" y1="${P / 2}" x2="${X(a.x)}" y2="${H - P}" class="asy"/>`);
      else { const f = Checker.normalize(a.y); const c = window.math.compile(f); svg.push(`<line x1="${X(x0)}" y1="${Y(c.evaluate({ x: x0, e: Math.E, pi: Math.PI }))}" x2="${X(x1)}" y2="${Y(c.evaluate({ x: x1, e: Math.E, pi: Math.PI }))}" class="asy"/>`); }
    }
    const f = window.math.compile(Checker.normalize(spec.f));
    let d = "", pen = false, prevY = 0;
    const N = 900;
    for (let i = 0; i <= N; i++) {
      const x = x0 + (x1 - x0) * i / N;
      let y; try { y = f.evaluate({ x, e: Math.E, pi: Math.PI }); if (typeof y === "object") y = Math.abs(y.im) < 1e-12 ? y.re : NaN; } catch (e) { y = NaN; }
      if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
      if (pen && Math.abs(y - prevY) > (y1 - y0)) pen = false; // salto (asintoto verticale)
      d += (pen ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1);
      pen = true; prevY = y;
    }
    const cid = "cp" + Math.random().toString(36).slice(2, 8);
    svg.push(`<clipPath id="${cid}"><rect x="${P}" y="${P / 2}" width="${W - 1.5 * P}" height="${H - 1.5 * P}"/></clipPath>`);
    svg.push(`<path d="${d}" class="curve" clip-path="url(#${cid})"/>`);
    for (const pt of spec.points || []) svg.push(`<circle cx="${X(pt[0])}" cy="${Y(pt[1])}" r="4" class="${pt[2] === "open" ? "pt open" : "pt"}"/>`);
    svg.push("</svg>");
    return h("figure", { class: "plotbox" }, h("div", { html: svg.join("") }), spec.caption ? math(h("figcaption", { html: spec.caption })) : null);
  }

  // ---------- scheda esercizio ----------
  function card(ex, opts) {
    opts = opts || {};
    const id = opts.trackId === undefined ? ex.id : opts.trackId;
    const st = id ? store[id] : null;
    const el = h("article", { class: "card" + (ex.tag ? " tag-" + ex.tag : "") + (st ? " st-" + st : ""), id: id ? "ex-" + id : null });
    const head = h("header", { class: "card-head" },
      h("span", { class: "num" }, opts.number ? "Esercizio " + opts.number : "Esercizio"),
      ex.level ? h("span", { class: "lvl l" + ex.level, title: "livello " + LEVEL[ex.level] }, "●".repeat(ex.level) + "○".repeat(3 - ex.level)) : null,
      ex.tag ? h("span", { class: "tag " + ex.tag }, ex.tag === "esame" && ex.fonte ? ex.fonte : TAGS[ex.tag] || ex.tag) : null,
      h("span", { class: "status" }, st === "ok" ? "✓ risolto" : st === "ko" ? "da rivedere" : ""));
    const body = h("div", { class: "card-body" }, h("div", { class: "text", html: ex.text }));
    el.append(head, body);

    const parts = [];
    const mark = (s) => { if (!id && !opts.markAnyway) return; el.classList.remove("st-ok", "st-ko"); el.classList.add("st-" + s); $(".status", el).textContent = s === "ok" ? "✓ risolto" : "da rivedere"; };
    const refresh = () => {
      const r = parts.map((p) => p.result);
      if (r.every((x) => x === true)) { setStatus(id, "ok"); mark("ok"); }
      else if (r.some((x) => x === false)) { setStatus(id, "ko"); mark("ko"); }
    };
    if (ex.type === "multi") {
      ex.parts.forEach((p) => { const a = answerPart(p, refresh); parts.push(a); body.append(h("div", { class: "part" }, h("div", { class: "ptext", html: p.text }), a.el)); });
    } else if (ex.type !== "open") { const a = answerPart(ex, refresh); parts.push(a); body.append(a.el); }

    const extra = h("div", { class: "extra" });
    const tools = h("div", { class: "row tools" });
    const hints = ex.hints || []; let hi = 0;
    if (hints.length) {
      const hb = h("button", { class: "btn ghost", onclick: () => {
        extra.append(math(h("div", { class: "hint", html: "<b>Suggerimento" + (hints.length > 1 ? " " + (hi + 1) : "") + ".</b> " + hints[hi] })));
        hi++; if (hi >= hints.length) hb.disabled = true; else hb.textContent = "Altro suggerimento";
      } }, "Suggerimento");
      tools.append(hb);
    }
    const sol = ex.solution || []; let si = 0;
    const solBox = h("div", { class: "solution" });
    const selfAssess = () => {
      if (!id) return;
      extra.append(h("div", { class: "row self" }, h("span", {}, "Com'è andata?"),
        h("button", { class: "btn ok", onclick: (e) => { setStatus(id, "ok"); mark("ok"); e.target.parentElement.remove(); } }, "L'ho risolto"),
        h("button", { class: "btn ko", onclick: (e) => { setStatus(id, "ko"); mark("ko"); e.target.parentElement.remove(); } }, "Devo rivederlo")));
    };
    const step = () => {
      if (si === 0) { solBox.append(h("div", { class: "sol-title" }, "Soluzione")); extra.append(solBox); }
      solBox.append(math(h("div", { class: "step", html: sol[si] })));
      si++;
      if (si >= sol.length) {
        sb.disabled = true; ab.disabled = true; parts.forEach((p) => p.reveal());
        if (ex.plot) solBox.append(plot(ex.plot));
        if (ex.type === "open") selfAssess();
      } else sb.textContent = "Passo successivo (" + (si + 1) + "/" + sol.length + ")";
    };
    const sb = h("button", { class: "btn ghost", onclick: () => { if (si === 0) setStatus(id, store[id] || "seen"); step(); } }, ex.type === "open" ? "Mostra lo svolgimento" : "Soluzione passo passo");
    const ab = h("button", { class: "btn ghost", onclick: () => { while (si < sol.length) step(); } }, "Soluzione completa");
    if (sol.length) tools.append(sb, sol.length > 1 ? ab : null);
    if (!opts.hideTools) body.append(tools);
    body.append(extra);
    math(head); math(body.querySelector(".text")); body.querySelectorAll(".ptext").forEach(math);
    el._parts = parts; el._showAll = () => { while (si < sol.length) step(); };
    return el;
  }

  // ---------- pagine ----------
  const main = () => $("#main");
  const chap = (n) => CAPITOLI.find((c) => c.num === n);
  const progress = (list) => { const tot = list.length, ok = list.filter((e) => store[e.id] === "ok").length; return { tot, ok, pct: tot ? Math.round(100 * ok / tot) : 0 }; };
  const bar = (p) => h("div", { class: "bar", title: p.ok + " su " + p.tot + " risolti" }, h("div", { class: "fill", style: "width:" + p.pct + "%" }));

  function pageHome() {
    const m = main(); m.innerHTML = "";
    const all = CAPITOLI.flatMap((c) => ESERCIZI[c.num] || []);
    const pAll = progress(all);
    m.append(h("section", { class: "hero" },
      h("h1", {}, "Eserciziario di Analisi Matematica 1"),
      h("p", { class: "sub" }, "Corso di Laurea in Matematica · primo anno · esercizi interattivi con soluzione passo passo"),
      h("p", {}, "Gli esercizi seguono il programma del corso e lo stile delle prove scritte: domini, limiti, sviluppi di Taylor, studi di funzione, integrali, serie. Quelli segnati con la data vengono da compiti d'esame degli anni passati. Scrivi la risposta e premi ",
        h("b", {}, "Verifica"), "; se serve chiedi un suggerimento o guarda la soluzione un passo alla volta. I progressi restano salvati solo in questo browser."),
      h("div", { class: "row" }, h("a", { href: "#guida" }, "Come si scrivono le risposte →"), all.length ? h("span", { class: "muted small" }, " · " + pAll.ok + (pAll.ok === 1 ? " esercizio risolto" : " esercizi risolti") + " su " + all.length) : null)));
    m.append(h("h2", {}, "Simulazioni d'esame"));
    m.append(h("section", { class: "sims" }, SIMULAZIONI.map((s, i) =>
      h("a", { class: "sim-card s" + i, href: "#simulazione/" + s.key },
        h("div", { class: "sim-k" }, "Simulazione · " + s.minuti + " min"), h("div", { class: "sim-t" }, s.title), h("div", { class: "sim-d" }, s.desc)))));
    const grid = h("section", { class: "chapters" });
    for (const c of CAPITOLI) {
      const list = ESERCIZI[c.num] || [], p = progress(list);
      const ne = list.filter((e) => e.tag === "esame").length;
      const ng = GENERATORI.filter((g) => g.chapter === c.num).length;
      grid.append(h("a", { class: "chap", href: "#cap/" + c.num },
        h("div", { class: "chap-n" }, "Capitolo " + c.num), h("div", { class: "chap-t", html: c.title }),
        h("div", { class: "chap-m" }, list.length + " esercizi" + (ne ? " · " + ne + " da compiti" : "") + (ng ? " · allenamento" : "")), bar(p)));
    }
    m.append(h("h2", {}, "Capitoli"), grid);
    m.append(h("p", { class: "reset" }, h("button", { class: "btn ghost small", onclick: () => {
      if (confirm("Cancellare tutti i progressi salvati in questo browser?")) { store = {}; save(); route(); } } }, "Azzera i progressi")));
    math(m);
  }

  const FILTERS = [["tutti", "Tutti"], ["teoria", "Teoria"], ["esame", "Da compiti"], ["l1", "Base"], ["l2", "Intermedio"], ["l3", "Avanzato"], ["todo", "Da fare"]];
  function pageChapter(n, filter) {
    const c = chap(n); if (!c) return pageHome();
    const list = ESERCIZI[n] || [];
    const m = main(); m.innerHTML = "";
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Capitolo " + n));
    m.append(math(h("h1", { class: "chap-title" }, h("span", { class: "cn" }, "Capitolo " + n), h("span", { html: c.title }))));
    if (c.intro) m.append(math(h("p", { class: "intro", html: c.intro })));
    const p = progress(list);
    m.append(h("div", { class: "chap-progress" }, bar(p), h("span", {}, p.ok + " / " + p.tot + " risolti")));
    filter = filter || "tutti";
    const fbar = h("div", { class: "filters" }, FILTERS.map(([k, lab]) => h("a", { class: "chip" + (k === filter ? " on" : ""), href: "#cap/" + n + (k === "tutti" ? "" : "/" + k) }, lab)));
    const gens = GENERATORI.filter((g) => g.chapter === n);
    if (gens.length) fbar.append(h("a", { class: "chip train", href: "#", onclick: (e) => { e.preventDefault(); $("#allenamento").scrollIntoView({ behavior: "smooth" }); } }, "↓ Allenamento"));
    m.append(fbar);
    const keep = (e) => filter === "tutti" || (filter === "teoria" && e.tag === "teoria") || (filter === "esame" && e.tag === "esame") ||
      (filter === "l1" && e.level === 1) || (filter === "l2" && e.level === 2) || (filter === "l3" && e.level === 3) || (filter === "todo" && store[e.id] !== "ok");
    const shown = list.filter(keep);
    if (!shown.length) m.append(h("p", { class: "muted" }, "Nessun esercizio con questo filtro."));
    const numbering = new Map(list.map((e, i) => [e.id, i + 1]));
    for (const s of Object.keys(c.sections)) {
      const inSec = shown.filter((e) => e.sec === s);
      if (!inSec.length) continue;
      inSec.sort((a, b) => (b.tag === "teoria") - (a.tag === "teoria") || a.level - b.level);
      m.append(math(h("h2", { class: "sec" }, h("span", { class: "sn" }, s), h("span", { html: c.sections[s] }))));
      for (const e of inSec) m.append(card(e, { number: n + "." + numbering.get(e.id) }));
    }
    if (gens.length) m.append(trainingBox(gens));
    const pc = chap(n - 1), nc = chap(n + 1);
    m.append(h("nav", { class: "pager" }, pc ? h("a", { href: "#cap/" + pc.num }, "← Cap. " + pc.num) : h("span"), h("a", { href: "#" }, "Indice"), nc ? h("a", { href: "#cap/" + nc.num }, "Cap. " + nc.num + " →") : h("span")));
  }

  function trainingBox(gens) {
    const box = h("section", { class: "training", id: "allenamento" }, h("h2", {}, "Allenamento"),
      h("p", { class: "muted" }, "Esercizi generati a caso: ogni volta dati diversi. Non contano nei progressi del capitolo."));
    const slot = h("div", { class: "gen-slot" });
    const btns = h("div", { class: "row gens" }, gens.map((g, gi) => h("button", { class: "btn gen", onclick: () => {
      slot.innerHTML = "";
      const ex = g.make(rngFrom(newSeed()));
      const cd = card(ex, { trackId: null, markAnyway: true });
      $(".num", cd).textContent = g.title;
      slot.append(cd, h("div", { class: "row" }, h("button", { class: "btn ghost", onclick: () => btns.children[gi].click() }, "↻ Un altro dello stesso tipo")));
      cd.scrollIntoView({ behavior: "smooth", block: "start" });
    } }, g.title)));
    box.append(btns, slot);
    return box;
  }

  // ---------- simulazioni ----------
  let timer = null;
  function pageSim(key) {
    const S = SIMULAZIONI.find((s) => s.key === key); if (!S) return pageHome();
    const m = main(); m.innerHTML = "";
    const rng = rngFrom(newSeed());
    const items = [];
    for (const [title, pool, k] of S.items) {
      const cand = CAPITOLI.flatMap((c) => (ESERCIZI[c.num] || []).filter((e) => (e.pool || []).includes(pool)));
      const gen = GENERATORI.filter((g) => g.pool === pool);
      const picked = shuffle(cand.slice(), rng).slice(0, k || 1);
      if (!picked.length && gen.length) picked.push(gen[Math.floor(rng() * gen.length)].make(rng));
      picked.forEach((e, i) => items.push([title + (picked.length > 1 ? " (" + "abcd"[i] + ")" : ""), e]));
    }
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Simulazione"));
    m.append(h("h1", {}, "Simulazione: " + S.title));
    m.append(h("p", {}, "Durata suggerita: " + S.minuti + " minuti, senza appunti né calcolatrice. Svolgi gli esercizi su carta e inserisci i risultati: vengono corretti solo quando premi ", h("b", {}, "Consegna"), ", in fondo alla pagina. Ricorda che all'esame conta lo svolgimento, non solo il risultato."));
    const clock = h("span", { class: "clock" });
    let left = S.minuti * 60;
    const tick = () => { clock.textContent = Math.floor(left / 3600) + ":" + String(Math.floor(left / 60) % 60).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0"); clock.classList.toggle("late", left < 600); };
    tick();
    m.append(h("div", { class: "sim-bar" }, h("div", { class: "row" }, h("span", {}, "Tempo rimasto: "), clock, h("button", { class: "btn ghost small", onclick: () => route() }, "↻ Nuova simulazione"))));
    timer = setInterval(() => { left = Math.max(0, left - 1); tick(); if (!left) clearInterval(timer); }, 1000);
    const cards = items.map(([t, ex]) => { const cd = card(ex, { trackId: null, hideTools: true, markAnyway: true }); $(".num", cd).textContent = t; m.append(cd); return cd; });
    const out = h("div", { class: "sim-result" });
    m.append(h("div", { class: "row center" }, h("button", { class: "btn primary big", onclick: () => {
      clearInterval(timer); m.classList.add("done");
      let ok = 0, tot = 0;
      for (const cd of cards) { for (const p of cd._parts) { tot++; if (p.verify(false) === true) ok++; } cd._showAll(); cd.querySelectorAll(".tools").forEach((t) => t.remove()); }
      out.innerHTML = "";
      out.append(h("h2", {}, "Risultato: " + ok + " risposte corrette su " + tot),
        h("p", {}, "Sotto ogni esercizio trovi ora la soluzione completa. Confronta anche i passaggi, non solo il risultato finale."));
      out.scrollIntoView({ behavior: "smooth" });
    } }, "Consegna")), out);
  }

  function pageGuide() {
    const m = main(); m.innerHTML = "";
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Come si scrivono le risposte"));
    m.append(h("h1", {}, "Come si scrivono le risposte"));
    const rows = [
      ["Frazioni, potenze", "3/4,  x^2,  2^(n+1)", "\\frac34,\\ x^2,\\ 2^{n+1}"],
      ["Radici", "sqrt(2),  sqrt(x+1),  x^(1/3)", "\\sqrt2,\\ \\sqrt{x+1},\\ \\sqrt[3]{x}"],
      ["Costanti", "pi,  e,  e^2", "\\pi,\\ e,\\ e^2"],
      ["Logaritmi", "log(x) oppure ln(x) (naturale),  log_2(x)", "\\log x,\\ \\log_2 x"],
      ["Funzioni", "sin(x), cos(x), tan(x), atan(x) o arctg(x), asin(x), abs(x)", "\\sin x,\\ \\cos x,\\ \\tan x,\\ \\arctan x,\\ \\arcsin x,\\ |x|"],
      ["Prodotto", "2*x*e^x  (oppure 2x e^x)", "2xe^x"],
      ["Infinito", "+inf,  -inf", "+\\infty,\\ -\\infty"],
      ["Limite che non esiste", "non esiste", "\\nexists"],
      ["Intervalli", "]-inf,1[   [2,3]   ]0,pi/2]", "]-\\infty,1[\\quad [2,3]\\quad ]0,\\tfrac\\pi2]"],
      ["Unione di intervalli", "]-inf,-1[ U [2,+inf[", "]-\\infty,-1[\\,\\cup\\,[2,+\\infty["],
      ["Punti isolati, tutto R, vuoto", "{3}    R    vuoto", "\\{3\\},\\ \\mathbb R,\\ \\emptyset"],
      ["Più valori", "1, -2", "(1,-2)"]];
    m.append(h("table", { class: "guide" }, h("thead", {}, h("tr", {}, h("th", {}, "Cosa"), h("th", {}, "Si scrive"), h("th", {}, "Si legge"))),
      h("tbody", {}, rows.map(([a, b, c]) => h("tr", {}, h("td", {}, a), h("td", {}, h("code", {}, b)), h("td", { html: tex(c) || c }))))));
    m.append(h("p", {}, "Mentre scrivi, sotto la casella compare l'anteprima di come il sito interpreta la risposta: controllala prima di premere Verifica. Usa il punto per i decimali (0.5). I valori approssimati sono accettati se molto precisi, ma è sempre meglio dare il valore esatto."),
      h("p", {}, "Per le primitive non serve la costante: va bene qualsiasi primitiva corretta. Le parentesi aperte ]a,b[ si possono scrivere anche (a,b)."),
      h("p", {}, "Negli esercizi di tipo «studio di funzione» le domande guidano lo svolgimento; alla fine della soluzione trovi il grafico."));
  }

  function route() {
    if (timer) { clearInterval(timer); timer = null; }
    main().className = "";
    const hs = location.hash.replace(/^#\/?/, "");
    let mm;
    if ((mm = hs.match(/^cap\/(\d+)(?:\/(\w+))?/))) pageChapter(+mm[1], mm[2]);
    else if ((mm = hs.match(/^simulazione\/(\w+)/))) pageSim(mm[1]);
    else if (hs === "guida") pageGuide();
    else pageHome();
  }
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  window.addEventListener("DOMContentLoaded", route);
  window.App = { card, route, plot };
})();
