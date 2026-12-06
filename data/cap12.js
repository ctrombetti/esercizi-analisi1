// Capitolo 12 - Serie numeriche
var T = String.raw;
var CARATTERE = [T`converge`, T`diverge positivamente`, T`è indeterminata`];
var ALT = [T`converge assolutamente`, T`converge semplicemente ma non assolutamente`, T`non converge`];
capitolo(12, [
  { id: "12-1", sec: "12.1", level: 1, type: "num",
    text: T`Calcolare la somma della serie $\displaystyle\sum_{n=1}^{+\infty}\left(\frac23\right)^n$.`,
    answer: "2",
    solution: [T`Serie geometrica di ragione $q=\frac23$, $|q|<1$: $\displaystyle\sum_{n=0}^{+\infty}q^n=\frac1{1-q}=3$.`, T`Togliendo il termine $n=0$ (che vale $1$): la somma è $2$.`] },

  { id: "12-2", sec: "12.1", level: 1, type: "num",
    text: T`Calcolare la somma della serie $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n(n+1)}$.`,
    answer: "1",
    solution: [T`$\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$: serie telescopica.`, T`Somma parziale: $s_N=1-\dfrac1{N+1}\to1$.`] },

  { id: "12-3", sec: "12.1", level: 2, type: "num",
    text: T`Calcolare la somma della serie $\displaystyle\sum_{n=2}^{+\infty}\log\left(1-\frac1{n^2}\right)$.`,
    answer: "-log(2)",
    hints: [T`$1-\frac1{n^2}=\dfrac{(n-1)(n+1)}{n\cdot n}$.`],
    solution: [T`$\log\left(1-\frac1{n^2}\right)=\left[\log(n-1)-\log n\right]-\left[\log n-\log(n+1)\right]$.`,
      T`Somma parziale: $s_N=\log\dfrac{N+1}{2N}\to\log\dfrac12=-\log2$.`] },

  { id: "12-4", sec: "12.1", level: 2, type: "interval",
    text: T`Per quali $x\in\mathbb R$ converge la serie $\displaystyle\sum_{n=0}^{+\infty}\left(\frac{x-1}{2}\right)^n$?`,
    answer: "]-1,3[",
    solution: [T`Serie geometrica di ragione $q=\frac{x-1}2$: converge se e solo se $|q|<1$.`, T`$|x-1|<2\iff -1<x<3$.`] },

  { id: "12-teo-1", sec: "12.2", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $a_n\to0$, allora la serie $\sum a_n$ converge.`,
    answer: false,
    solution: [T`Falso: la serie armonica $\sum\frac1n$ diverge pur avendo termine generale infinitesimo.`, T`La condizione $a_n\to0$ è solo necessaria per la convergenza.`] },

  { id: "12-teo-2", sec: "12.2", level: 1, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`La serie $\displaystyle\sum_{n=2}^{+\infty}\frac{1}{n^\alpha\log^\beta n}$ converge se e solo se:`,
    options: [T`$\alpha>1$, oppure $\alpha=1$ e $\beta>1$`, T`$\alpha>1$ e $\beta>1$`, T`$\alpha\ge1$`, T`$\alpha+\beta>1$`],
    correct: 0,
    solution: [T`Serie armonica generalizzata: per $\alpha>1$ converge (per ogni $\beta$), per $\alpha<1$ diverge (per ogni $\beta$).`, T`Per $\alpha=1$ si usa il criterio integrale: $\int_2^\infty\frac{dx}{x\log^\beta x}$ converge se e solo se $\beta>1$.`] },

  { id: "12-5", sec: "12.2", level: 1, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\frac{n}{n^2+1}$:`,
    options: CARATTERE, correct: 1, noShuffle: true,
    solution: [T`Termini positivi e $\dfrac{n}{n^2+1}\sim\dfrac1n$: per il confronto asintotico con la serie armonica, diverge.`] },

  { id: "12-6", sec: "12.2", level: 1, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\sin\frac1{n^2}$:`,
    options: CARATTERE, correct: 0, noShuffle: true,
    solution: [T`$\sin\frac1{n^2}\sim\frac1{n^2}$, termini positivi: converge per confronto asintotico con $\sum\frac1{n^2}$.`] },

  { id: "12-7", sec: "12.2", level: 1, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\frac{n!}{n^n}$:`,
    options: CARATTERE, correct: 0, noShuffle: true,
    solution: [T`Criterio del rapporto: $\dfrac{a_{n+1}}{a_n}=\left(\dfrac{n}{n+1}\right)^n\to\dfrac1e<1$: converge.`] },

  { id: "12-8", sec: "12.2", level: 2, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\left(1-\frac1n\right)^{n^2}$:`,
    options: CARATTERE, correct: 0, noShuffle: true,
    solution: [T`Criterio della radice: $\sqrt[n]{a_n}=\left(1-\frac1n\right)^n\to\frac1e<1$: converge.`] },

  { id: "12-9", sec: "12.2", level: 2, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\left(e^{1/n}-1-\frac1n\right)$:`,
    options: CARATTERE, correct: 0, noShuffle: true,
    solution: [T`$e^{1/n}-1-\frac1n=\dfrac1{2n^2}+o\left(\dfrac1{n^2}\right)$, positivo: converge per confronto asintotico con $\sum\frac1{n^2}$.`] },

  { id: "12-10", sec: "12.2", level: 2, type: "interval", pool: ["serie"],
    text: T`Determinare i valori di $\alpha>0$ per cui converge $\displaystyle\sum_{n=1}^{+\infty}n^\alpha\left(1-\cos\frac1n\right)$.`,
    answer: "]0,1[",
    solution: [T`$1-\cos\frac1n\sim\frac1{2n^2}$, quindi il termine generale è $\sim\dfrac{1}{2n^{2-\alpha}}$.`, T`Converge se e solo se $2-\alpha>1$, cioè $\alpha<1$.`] },

  { id: "12-11", sec: "12.3", level: 1, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\frac{(-1)^n}{n}$:`,
    options: ALT, correct: 1, noShuffle: true,
    solution: [T`$\frac1n$ è decrescente e infinitesima: per il criterio di Leibniz la serie converge.`, T`La serie dei valori assoluti è la serie armonica, che diverge: non c'è convergenza assoluta.`] },

  { id: "12-12", sec: "12.3", level: 1, type: "mc", pool: ["serie"],
    text: T`La serie $\displaystyle\sum_{n=1}^{+\infty}\frac{\sin n}{n^2}$:`,
    options: ALT, correct: 0, noShuffle: true,
    solution: [T`$\left|\dfrac{\sin n}{n^2}\right|\le\dfrac1{n^2}$: converge assolutamente, quindi converge.`] },

  { id: "12-teo-3", sec: "12.3", level: 2, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $\sum a_n$ converge, allora $\sum|a_n|$ converge.`,
    answer: false,
    solution: [T`Falso: $\sum\frac{(-1)^n}n$ converge, ma $\sum\frac1n$ diverge. È vero il viceversa: la convergenza assoluta implica la convergenza.`] },

  { id: "12-13", sec: "12.4", level: 2, tag: "esame", fonte: "Prova scritta 14/01/2026", type: "interval", pool: ["serie"],
    text: T`Determinare i valori di $\alpha\in\mathbb R$ per cui converge la serie $$\sum_{n=2}^{+\infty}\frac{n^2+\sin n}{n^\alpha\log\left(1+\frac1n\right)}.$$`,
    answer: "]4,+inf[",
    solution: [T`Il termine generale è positivo. $n^2+\sin n\sim n^2$ e $\log\left(1+\frac1n\right)\sim\frac1n$.`,
      T`Quindi $a_n\sim\dfrac{n^2}{n^\alpha\cdot\frac1n}=\dfrac{1}{n^{\alpha-3}}$.`,
      T`Per confronto asintotico con la serie armonica generalizzata: converge se e solo se $\alpha-3>1$, cioè $\alpha>4$.`] },

  { id: "12-14", sec: "12.4", level: 2, tag: "esame", fonte: "Prova scritta 04/06/2025", type: "interval", pool: ["serie"],
    text: T`Determinare i valori di $\alpha\in\mathbb R$ per cui converge la serie $$\sum_{n=2}^{+\infty}\frac{n^2+\sin n}{n^\alpha\log^2(n+2)}.$$`,
    answer: "[3,+inf[",
    solution: [T`Termini positivi; $n^2+\sin n\sim n^2$ e $\log(n+2)\sim\log n$.`,
      T`$a_n\sim\dfrac{1}{n^{\alpha-2}\log^2n}$.`,
      T`Serie armonica generalizzata: converge se $\alpha-2>1$; per $\alpha-2=1$ si ha $\sum\frac1{n\log^2n}$, che converge (esponente del logaritmo $2>1$).`,
      T`Quindi converge per $\alpha\ge3$.`] },

  { id: "12-15", sec: "12.4", level: 2, tag: "esame", fonte: "Prova scritta 11/02/2026", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=2}^{+\infty}\frac{\cos(n\pi)}{\sqrt{\log n}}$$`,
    options: ALT, correct: 1, noShuffle: true,
    solution: [T`$\cos(n\pi)=(-1)^n$: è la serie a segni alterni $\sum\frac{(-1)^n}{\sqrt{\log n}}$.`,
      T`$\frac1{\sqrt{\log n}}$ è decrescente e infinitesima: converge per Leibniz.`,
      T`Non converge assolutamente: $\frac1{\sqrt{\log n}}\ge\frac1n$ definitivamente, e $\sum\frac1n$ diverge.`] },

  { id: "12-16", sec: "12.4", level: 3, tag: "esame", fonte: "Prova scritta 15/09/2025", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=1}^{+\infty}n^4\cdot2^{-\frac{1}{\log\left(1+\frac1n\right)}}$$`,
    options: CARATTERE, correct: 0, noShuffle: true,
    hints: [T`Quanto vale, al primo ordine, $\dfrac{1}{\log(1+1/n)}$?`],
    solution: [T`$\log\left(1+\frac1n\right)\le\frac1n$, quindi $\dfrac1{\log(1+1/n)}\ge n$ e $2^{-\frac1{\log(1+1/n)}}\le2^{-n}$.`,
      T`Allora $0<a_n\le\dfrac{n^4}{2^n}$, e $\sum\frac{n^4}{2^n}$ converge (criterio del rapporto: $\frac{(n+1)^4}{n^4}\cdot\frac12\to\frac12$).`,
      T`Per confronto la serie converge.`] },

  { id: "12-17", sec: "12.4", level: 2, tag: "esame", fonte: "Prova scritta 06/02/2024", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=1}^{+\infty}\left(\sin\frac1n-\frac1n\cos\frac1n\right)n^2$$`,
    options: CARATTERE, correct: 1, noShuffle: true,
    solution: [T`Con $t=\frac1n$: $\sin t-t\cos t=t-\frac{t^3}6-t+\frac{t^3}2+o(t^3)=\frac{t^3}3+o(t^3)$.`,
      T`Quindi $a_n\sim\dfrac{1}{3n^3}\cdot n^2=\dfrac1{3n}$: termini positivi, diverge per confronto con la serie armonica.`] },

  { id: "12-18", sec: "12.4", level: 2, tag: "esame", fonte: "Prova intercorso 19/05/2025", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=1}^{+\infty}(-1)^n\frac{n^2}{2n^3+9}\arctan\frac1n$$`,
    options: ALT, correct: 0, noShuffle: true,
    solution: [T`$|a_n|=\dfrac{n^2}{2n^3+9}\arctan\dfrac1n\sim\dfrac1{2n}\cdot\dfrac1n=\dfrac1{2n^2}$.`, T`La serie dei valori assoluti converge: la serie converge assolutamente.`] },

  { id: "12-19", sec: "12.4", level: 2, tag: "esame", fonte: "Prova intercorso 19/05/2025", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=2}^{+\infty}\frac{\sin\frac1n}{\log^2n}$$`,
    options: CARATTERE, correct: 0, noShuffle: true,
    solution: [T`Termini positivi e $\sin\frac1n\sim\frac1n$: $a_n\sim\dfrac{1}{n\log^2n}$.`, T`Serie armonica generalizzata con $\alpha=1$, $\beta=2>1$: converge.`] },

  { id: "12-20", sec: "12.4", level: 3, tag: "esame", fonte: "Prova scritta 02/10/2023", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=1}^{+\infty}(-1)^n\frac{n^2+3n+5}{7n^5+9}\log\left(e^{-n^2}+1\right)$$`,
    options: ALT, correct: 0, noShuffle: true,
    solution: [T`$\log(1+e^{-n^2})\sim e^{-n^2}$, quindi $|a_n|\sim\dfrac{e^{-n^2}}{7n^3}\le e^{-n}$ definitivamente.`, T`La serie dei valori assoluti converge: convergenza assoluta.`] },

  { id: "12-21", sec: "12.4", level: 3, tag: "esame", fonte: "Prova intercorso 10/05/2023", type: "mc", pool: ["serie"],
    text: T`Al variare di $\alpha\ge0$, la serie $$\sum_{n=1}^{+\infty}\frac{\log(n^2+1)-2\log n}{n^\alpha\arctan(n^\alpha)}$$`,
    options: [T`converge per ogni $\alpha\ge0$`, T`converge solo per $\alpha>1$`, T`converge solo per $\alpha>0$`, T`diverge per ogni $\alpha\ge0$`],
    correct: 0,
    solution: [T`Numeratore: $\log(n^2+1)-2\log n=\log\left(1+\frac1{n^2}\right)\sim\frac1{n^2}$.`,
      T`Denominatore: se $\alpha>0$, $\arctan(n^\alpha)\to\frac\pi2$; se $\alpha=0$ vale $\arctan1=\frac\pi4$. In ogni caso $a_n\sim\dfrac{c}{n^{2+\alpha}}$ con $c>0$.`,
      T`Poiché $2+\alpha>1$, la serie converge per ogni $\alpha\ge0$.`] },

  { id: "12-22", sec: "12.4", level: 3, tag: "esame", fonte: "Prova intercorso 10/05/2023", type: "mc", pool: ["serie"],
    text: T`La serie $$\sum_{n=2}^{+\infty}(-1)^n\frac{n^2-\sin n}{n^3-n^2\sqrt n}$$`,
    options: ALT, correct: 1, noShuffle: true,
    solution: [T`$|a_n|\sim\dfrac{n^2}{n^3}=\dfrac1n$: non c'è convergenza assoluta.`,
      T`Scriviamo $\dfrac{n^2-\sin n}{n^3-n^{5/2}}=\dfrac{n^2}{n^3-n^{5/2}}-\dfrac{\sin n}{n^3-n^{5/2}}$.`,
      T`La serie $\sum(-1)^n\dfrac{n^2}{n^3-n^{5/2}}=\sum(-1)^n\dfrac1{n-\sqrt n}$ converge per Leibniz ($n-\sqrt n$ è crescente per $n\ge1$); la serie $\sum(-1)^n\dfrac{\sin n}{n^3-n^{5/2}}$ converge assolutamente (termine $O(1/n^3)$).`,
      T`Quindi la serie converge semplicemente ma non assolutamente.`] }
]);
