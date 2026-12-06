// Generatori di esercizi casuali per la sezione «Allenamento» dei capitoli.
(function () {
  "use strict";
  const G = window.GENERATORI;
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const nz = (r, lo, hi) => { let v; do { v = int(r, lo, hi); } while (v === 0); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  function frac(p, q) { // stringa e TeX di p/q ridotta
    if (q < 0) { p = -p; q = -q; }
    const g = gcd(p, q); p /= g; q /= g;
    return { s: q === 1 ? String(p) : p + "/" + q, t: q === 1 ? String(p) : (p < 0 ? "-" : "") + "\\frac{" + Math.abs(p) + "}{" + q + "}" };
  }
  const coef = (c, first) => c === 1 ? (first ? "" : "+") : c === -1 ? "-" : (c > 0 && !first ? "+" : "") + c;
  const term = (c, x, first) => c === 0 ? "" : coef(c, first) + x;
  const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b > 0 ? "+" : "") + b : "");

  G.push({ chapter: 3, pool: "succ", title: "Limite di successione (forma razionale)", make(r) {
    const a = nz(r, -5, 6), b = int(r, -4, 4), d = int(r, 1, 6), e = int(r, -5, 5);
    const k = pick(r, [0, 0, 1, -1]); // grado del num. rispetto al den.
    const num = k === 1 ? term(a, "n^3", true) + term(b, "n", false) + "+1" : term(a, "n^2", true) + term(b, "n", false) + (e ? (e > 0 ? "+" : "") + e : "");
    const den = k === -1 ? term(d, "n^3", true) + "+" + int(r, 1, 7) : term(d, "n^2", true) + "+" + int(r, 1, 7);
    const ans = k === 0 ? frac(a, d) : k === 1 ? { s: a > 0 ? "+inf" : "-inf", t: a > 0 ? "+\\infty" : "-\\infty" } : { s: "0", t: "0" };
    return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{n\\to+\\infty}\\frac{" + num + "}{" + den + "}$.", answer: ans.s,
      solution: ["Si raccoglie a numeratore e a denominatore la potenza di grado massimo.",
        k === 0 ? "Stesso grado: il limite è il rapporto dei coefficienti direttivi, $" + ans.t + "$." :
        k === 1 ? "Il numeratore ha grado maggiore: il limite è $" + ans.t + "$ (segno del rapporto dei coefficienti direttivi)." :
        "Il denominatore ha grado maggiore: il limite è $0$."] };
  } });

  G.push({ chapter: 4, pool: "limf", title: "Limite notevole", make(r) {
    const a = nz(r, -5, 5), b = int(r, 1, 6), kind = int(r, 0, 2);
    if (kind === 0) {
      const f = frac(a, b);
      return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{\\sin(" + a + "x)}{" + b + "x}$.", answer: f.s,
        solution: ["$\\sin(" + a + "x)\\sim " + a + "x$ per $x\\to0$.", "Il limite è $\\dfrac{" + a + "}{" + b + "}=" + f.t + "$."] };
    }
    if (kind === 1) {
      const f = frac(a, b);
      return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{e^{" + a + "x}-1}{\\log(1+" + b + "x)}$.", answer: f.s,
        solution: ["$e^{" + a + "x}-1\\sim" + a + "x$ e $\\log(1+" + b + "x)\\sim" + b + "x$.", "Il limite è $" + f.t + "$."] };
    }
    const f = frac(a * a, 2 * b);
    return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos(" + a + "x)}{" + b + "x^2}$.", answer: f.s,
      solution: ["$1-\\cos t\\sim\\frac{t^2}2$ con $t=" + a + "x$: il numeratore è $\\sim\\frac{" + a * a + "x^2}{2}$.", "Il limite è $" + f.t + "$."] };
  } });

  G.push({ chapter: 7, pool: "taylor", title: "Limite con Taylor", make(r) {
    const a = nz(r, -4, 4), kind = int(r, 0, 2);
    if (kind === 0) {
      const f = frac(a * a, 2);
      return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{e^{" + a + "x}-1" + (a > 0 ? "-" : "+") + Math.abs(a) + "x}{x^2}$.", answer: f.s,
        solution: ["$e^{t}=1+t+\\frac{t^2}2+o(t^2)$ con $t=" + a + "x$.", "Il numeratore è $\\frac{" + a * a + "}{2}x^2+o(x^2)$: il limite è $" + f.t + "$."] };
    }
    if (kind === 1) {
      const f = frac(-a * a * a, 6);
      return { type: "num", level: 2, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{\\sin(" + a + "x)" + (a > 0 ? "-" : "+") + Math.abs(a) + "x}{x^3}$.", answer: f.s,
        solution: ["$\\sin t=t-\\frac{t^3}6+o(t^3)$ con $t=" + a + "x$.", "Il numeratore è $-\\frac{(" + a + ")^3}{6}x^3+o(x^3)$: il limite è $" + f.t + "$."] };
    }
    const f = frac(-a * a, 2);
    return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{\\log(1" + (a > 0 ? "+" : "-") + Math.abs(a) + "x)" + (a > 0 ? "-" : "+") + Math.abs(a) + "x}{x^2}$.", answer: f.s,
      solution: ["$\\log(1+t)=t-\\frac{t^2}2+o(t^2)$ con $t=" + a + "x$.", "Il limite è $" + f.t + "$."] };
  } });

  G.push({ chapter: 9, pool: "intind", title: "Integrale per parti", make(r) {
    const a = nz(r, -3, 4), kind = int(r, 0, 1);
    const ax = (a === 1 ? "" : a === -1 ? "-" : a) + "x";
    if (kind === 0) {
      return { type: "expr", upToConst: true, level: 1, domain: [-1, 1.5], label: "$\\int=$",
        integrand: "x*e^(" + a + "*x)", text: "Calcolare $\\displaystyle\\int x\\,e^{" + ax + "}\\,dx$.", answer: "(x/(" + a + ")-1/(" + a * a + "))*e^(" + a + "*x)",
        solution: ["Per parti con $f=x$, $g'=e^{" + ax + "}$, $g=\\frac{1}{" + a + "}e^{" + ax + "}$.",
          "$\\displaystyle\\int xe^{" + ax + "}dx=\\frac{x}{" + a + "}e^{" + ax + "}-\\frac{1}{" + a + "}\\int e^{" + ax + "}dx=\\left(\\frac{x}{" + a + "}-\\frac{1}{" + a * a + "}\\right)e^{" + ax + "}+c$."] };
    }
    const b = Math.abs(a);
    const bx = (b === 1 ? "" : b) + "x";
    return { type: "expr", upToConst: true, level: 1, domain: [-1.5, 1.5], label: "$\\int=$",
      integrand: "x*cos(" + b + "*x)", text: "Calcolare $\\displaystyle\\int x\\cos(" + bx + ")\\,dx$.", answer: "x*sin(" + b + "*x)/" + b + "+cos(" + b + "*x)/" + b * b,
      solution: ["Per parti con $f=x$, $g'=\\cos(" + bx + ")$, $g=\\frac{\\sin(" + bx + ")}{" + b + "}$.",
        "Risultato: $\\dfrac{x\\sin(" + bx + ")}{" + b + "}+\\dfrac{\\cos(" + bx + ")}{" + b * b + "}+c$."] };
  } });

  G.push({ chapter: 12, pool: "serie", title: "Serie geometrica", make(r) {
    let p, q; do { q = int(r, 2, 9); p = nz(r, -q + 1, q - 1); } while (gcd(p, q) !== 1);
    const n0 = int(r, 0, 2);
    // somma da n0: q^n0 / (1 - ratio) con ratio = p/q  ->  (p/q)^n0 * q/(q-p)
    const num = Math.pow(p, n0) * q, den = Math.pow(q, n0) * (q - p);
    const f = frac(num, den);
    return { type: "num", level: 1, text: "Calcolare $\\displaystyle\\sum_{n=" + n0 + "}^{+\\infty}\\left(" + (p < 0 ? "-" : "") + "\\frac{" + Math.abs(p) + "}{" + q + "}\\right)^n$.", answer: f.s,
      solution: ["Serie geometrica di ragione $r=" + frac(p, q).t + "$, con $|r|<1$: converge.",
        "$\\displaystyle\\sum_{n=" + n0 + "}^{+\\infty}r^n=\\frac{r^{" + n0 + "}}{1-r}=" + f.t + "$."] };
  } });
})();
