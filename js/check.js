// Correzione delle risposte: numeri, espressioni, insiemi (intervalli), scelta multipla, vero/falso.
// Usa math.js per interpretare quello che scrive lo studente.
(function () {
  "use strict";
  const EPS = 1e-6;

  // ---- Normalizzazione del testo scritto dallo studente ----
  function normalize(s) {
    let t = String(s).trim();
    t = t.replace(/−/g, "-").replace(/·|×/g, "*").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/∞/g, "inf");
    t = t.replace(/\barc\s*tg\b|\barctg\b|\barctan\b/gi, "atan").replace(/\barcsen\b|\barcsin\b/gi, "asin")
      .replace(/\barccos\b/gi, "acos").replace(/\btg\b/gi, "tan").replace(/\bsen\b/gi, "sin");
    t = t.replace(/\bln\b/g, "log");
    // log_b(x) -> log(x, b)
    t = t.replace(/log_\(?([0-9.\/]+|e)\)?\s*\(/g, (m, b) => "logb(" + b + ",");
    t = t.replace(/\+\s*inf(inito|inity)?\b/gi, "Infinity").replace(/\binf(inito|inity)?\b/gi, "Infinity");
    return t;
  }
  const scope0 = () => ({ logb: (b, x) => Math.log(x) / Math.log(b), e: Math.E, pi: Math.PI });

  function compile(s) {
    const t = normalize(s);
    let node;
    try { node = math.parse(t); } catch (e) { throw new Error("Non riesco a leggere l'espressione: controlla parentesi e simboli."); }
    return node;
  }
  function evalNum(s, vars) {
    const node = compile(s);
    let v;
    try { v = node.evaluate(Object.assign(scope0(), vars || {})); } catch (e) { throw new Error("Espressione non valida: " + e.message.replace(/\(.*\)/, "")); }
    if (v && typeof v === "object" && "re" in v) v = Math.abs(v.im) < 1e-12 ? v.re : NaN;
    if (typeof v !== "number") throw new Error("La risposta deve essere un numero.");
    return v;
  }
  const close = (a, b) => {
    if (!isFinite(a) || !isFinite(b)) return a === b;
    return Math.abs(a - b) <= EPS * (1 + Math.abs(b));
  };

  // ---- Insiemi: unioni di intervalli e punti isolati ----
  // restituisce un array di {a, b, ca, cb} (ca/cb: estremo incluso)
  function parseSet(s) {
    let t = String(s).trim();
    if (/^(vuoto|∅|\{\s*\}|nessuno|nessuna)$/i.test(t)) return [];
    t = t.replace(/\\cup|∪/g, " U ").replace(/−/g, "-");
    const parts = t.split(/\s+U\s+|\s+u\s+|\s*∪\s*/);
    const out = [];
    for (let p of parts) {
      p = p.trim();
      if (!p) continue;
      if (/^(R|ℝ|tutto R|tutti)$/i.test(p)) { out.push({ a: -Infinity, b: Infinity, ca: false, cb: false }); continue; }
      let m;
      if ((m = p.match(/^\{(.*)\}$/))) {
        for (const q of splitTop(m[1])) { const v = evalNum(q); out.push({ a: v, b: v, ca: true, cb: true }); }
        continue;
      }
      m = p.match(/^([\[\]\(])(.*)([\[\]\)])$/);
      if (!m) throw new Error("Scrivi gli intervalli come ]a,b[ oppure [a,b], uniti da U.");
      const ab = splitTop(m[2]);
      if (ab.length !== 2) throw new Error("Ogni intervallo deve avere due estremi separati da una virgola.");
      const a = evalNum(ab[0]), b = evalNum(ab[1]);
      if (a > b) throw new Error("In un intervallo l'estremo sinistro deve essere minore del destro.");
      out.push({ a, b, ca: m[1] === "[" && isFinite(a), cb: m[3] === "]" && isFinite(b) });
    }
    return out;
  }
  function splitTop(s) { // divide per virgole non annidate in parentesi tonde
    const out = []; let depth = 0, cur = "";
    for (const ch of s) {
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur);
    return out.map((x) => x.trim()).filter((x) => x.length);
  }
  const inSet = (S, x) => S.some((I) => (x > I.a || (x === I.a && I.ca)) && (x < I.b || (x === I.b && I.cb)));
  function sameSet(A, B) {
    // confronta su punti di prova: estremi, punti medi, punti vicini agli estremi
    const ends = [];
    for (const I of A.concat(B)) { if (isFinite(I.a)) ends.push(I.a); if (isFinite(I.b)) ends.push(I.b); }
    // unifica estremi numericamente vicini (es. sqrt(2) e 1.41421356)
    ends.sort((p, q) => p - q);
    const uniq = [];
    for (const v of ends) if (!uniq.length || !close(v, uniq[uniq.length - 1])) uniq.push(v);
    const snap = (S) => S.map((I) => ({ a: snapv(I.a), b: snapv(I.b), ca: I.ca, cb: I.cb }));
    const snapv = (v) => { if (!isFinite(v)) return v; for (const u of uniq) if (close(v, u)) return u; return v; };
    const A2 = snap(A), B2 = snap(B);
    const pts = [-1e9, 1e9];
    if (!uniq.length) pts.push(0, 1, -1);
    for (let i = 0; i < uniq.length; i++) {
      const v = uniq[i];
      pts.push(v, v - 1e-4 * (1 + Math.abs(v)), v + 1e-4 * (1 + Math.abs(v)));
      if (i + 1 < uniq.length) pts.push((v + uniq[i + 1]) / 2);
    }
    return pts.every((p) => inSet(A2, p) === inSet(B2, p));
  }
  function setToTex(S) {
    if (!S.length) return "\\emptyset";
    const f = (v) => v === Infinity ? "+\\infty" : v === -Infinity ? "-\\infty" : numTex(v);
    return S.map((I) => {
      if (I.a === -Infinity && I.b === Infinity) return "\\mathbb R";
      if (I.a === I.b) return "\\{" + f(I.a) + "\\}";
      return (I.ca ? "[" : "]") + f(I.a) + "," + f(I.b) + (I.cb ? "]" : "[");
    }).join("\\cup");
  }
  // TeX di un insieme scritto come stringa, conservando gli estremi esatti (e, sqrt(2), ...)
  function setStrTex(s) {
    const t = String(s).trim();
    if (/^(vuoto|∅)$/i.test(t)) return "\\emptyset";
    const ep = (q) => { q = q.trim(); if (/^\+?inf$/i.test(q)) return "+\\infty"; if (/^-inf$/i.test(q)) return "-\\infty"; return texOf(q) || q; };
    return t.split(/\s+U\s+/).map((p) => {
      p = p.trim();
      if (/^R$/.test(p)) return "\\mathbb R";
      let m;
      if ((m = p.match(/^\{(.*)\}$/))) return "\\{" + splitTop(m[1]).map(ep).join(",") + "\\}";
      m = p.match(/^([\[\]\(])(.*)([\[\]\)])$/);
      if (!m) return p;
      const ab = splitTop(m[2]);
      const l = m[1] === "(" ? "]" : m[1], r = m[3] === ")" ? "[" : m[3];
      return l + ep(ab[0]) + "," + ep(ab[1]) + r;
    }).join("\\cup");
  }
  function numTex(v) {
    if (Number.isInteger(v)) return String(v);
    // prova a riconoscere frazioni semplici
    for (let d = 2; d <= 12; d++) { const nn = Math.round(v * d); if (Math.abs(nn / d - v) < 1e-12) return (nn < 0 ? "-" : "") + "\\frac{" + Math.abs(nn) + "}{" + d + "}"; }
    return String(+v.toFixed(4));
  }

  // ---- TeX di un'espressione (anteprima) ----
  function texOf(s) {
    if (/^\s*\+\s*inf(inito|inity)?\s*$/i.test(s)) return "+\\infty";
    if (/^\s*-\s*inf(inito|inity)?\s*$/i.test(s)) return "-\\infty";
    try {
      const node = compile(s);
      let t = node.toTex({ parenthesis: "auto", implicit: "hide" });
      t = t.replace(/\\mathrm\{logb\}\\left\(([^,]+),/g, "\\log_{$1}\\left(").replace(/Infinity/g, "\\infty")
        .replace(/\\mathrm\{atan\}/g, "\\arctan").replace(/\\mathrm\{asin\}/g, "\\arcsin").replace(/\\mathrm\{acos\}/g, "\\arccos")
        .replace(/\\mathrm\{abs\}\\left\((.*?)\\right\)/g, "\\left|$1\\right|").replace(/\\cdot/g, "\\,");
      return t;
    } catch (e) { return null; }
  }
  function preview(p, raw) {
    const v = String(raw || "").trim();
    if (!v) return "";
    try {
      if (p.type === "interval") { parseSet(v); return setStrTex(v); }
      if (p.type === "tuple") return "\\left(" + splitTop(v).map(texOf).join(",\\ ") + "\\right)";
      if (/^(non esiste|ne|∄)$/i.test(v)) return "\\nexists";
      return texOf(v);
    } catch (e) { return null; }
  }

  // ---- Verifica ----
  function check(p, given) {
    switch (p.type) {
      case "mc": return given === p.correct ? { ok: true } : { ok: false, msg: (p.why && p.why[given]) || "" };
      case "tf": return given === p.answer ? { ok: true } : { ok: false };
      case "num": return checkNum(p, given);
      case "expr": return checkExpr(p, given);
      case "interval": {
        const G = parseSet(given), A = parseSet(p.answer);
        if (sameSet(G, A)) return { ok: true };
        return { ok: false, msg: hintSet(G, A) };
      }
      case "tuple": {
        let gs = normalize(given).trim(); if (/^\(.*\)$/.test(gs) && splitTop(gs.slice(1, -1)).length === p.answer.length) gs = gs.slice(1, -1);
        const g = splitTop(gs), a = p.answer;
        if (g.length !== a.length) return { ok: false, msg: "Servono " + a.length + " valori separati da virgole." };
        const ok = a.every((x, i) => close(evalNum(g[i]), evalNum(String(x))));
        return { ok };
      }
    }
    return { ok: false };
  }
  const NE = /^(non esiste|ne|∄|nessuno|n\.e\.)$/i;
  function checkNum(p, given) {
    const ans = String(p.answer);
    if (NE.test(ans.trim())) return NE.test(given.trim()) ? { ok: true } : { ok: false };
    if (NE.test(given.trim())) return { ok: false, msg: "Il limite esiste." };
    const g = evalNum(given), a = evalNum(ans);
    if (close(g, a)) return { ok: true };
    if (isFinite(a) && isFinite(g) && Math.abs(g + a) < EPS * (1 + Math.abs(a)) && a !== 0) return { ok: false, msg: "Controlla il segno." };
    return { ok: false };
  }
  function checkExpr(p, given) {
    const v = p.var || "x";
    const [lo, hi] = p.domain || [0.3, 2.7];
    const pts = [];
    for (let i = 0; i < 9; i++) pts.push(lo + (hi - lo) * (i + 0.37) / 9.3);
    const fg = compile(given).compile(), fa = compile(p.answer).compile();
    const val = (f, x) => { let r = f.evaluate(Object.assign(scope0(), { [v]: x })); if (r && typeof r === "object" && "re" in r) r = Math.abs(r.im) < 1e-10 ? r.re : NaN; return r; };
    let d0 = null, ok = true;
    for (const x of pts) {
      let g, a;
      try { g = val(fg, x); } catch (e) { throw new Error("Usa la variabile " + v + " e controlla l'espressione."); }
      a = val(fa, x);
      if (typeof g !== "number" || isNaN(g)) { ok = false; break; }
      if (p.upToConst) { const d = g - a; if (d0 === null) d0 = d; else if (Math.abs(d - d0) > 1e-6 * (1 + Math.abs(a))) { ok = false; break; } }
      else if (!close(g, a)) { ok = false; break; }
    }
    if (ok) return { ok: true, msg: p.upToConst ? "Ogni primitiva differisce dalle altre per una costante." : "" };
    return { ok: false, msg: p.upToConst ? "Suggerimento: deriva la tua risposta e confronta con la funzione integranda." : "" };
  }
  function hintSet(G, A) {
    const endsA = A.flatMap((I) => [I.a, I.b]).filter(isFinite).sort((a, b) => a - b);
    const endsG = G.flatMap((I) => [I.a, I.b]).filter(isFinite).sort((a, b) => a - b);
    if (endsA.length === endsG.length && endsA.every((v, i) => close(v, endsG[i]))) return "Gli estremi sono giusti: controlla quali sono inclusi e quali intervalli fanno parte della soluzione.";
    return "";
  }

  // Dentro le formule $...$ e $$...$$ i simboli < e > vanno protetti, altrimenti l'HTML li legge come tag.
  const safeHTML = (s) => String(s == null ? "" : s).replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, (m) => m.replace(/</g, "&lt;").replace(/>/g, "&gt;"));
  window.Checker = { check, preview, parseSet, setToTex, setStrTex, texOf, safeHTML, evalNum, normalize };
})();
