// Capitolo 11 - Integrali impropri
var T = String.raw;
capitolo(11, [
  { id: "11-1", sec: "11.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$.`,
    answer: "1",
    solution: [T`$\displaystyle\int_1^b\frac{dx}{x^2}=1-\frac1b\to1$ per $b\to+\infty$.`] },

  { id: "11-2", sec: "11.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_0^{1}\frac{dx}{\sqrt x}$.`,
    answer: "2",
    solution: [T`$\displaystyle\int_\varepsilon^1x^{-1/2}dx=2-2\sqrt\varepsilon\to2$ per $\varepsilon\to0^+$.`] },

  { id: "11-3", sec: "11.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^2}$.`,
    answer: "pi/2",
    solution: [T`$\displaystyle\int_0^b\frac{dx}{1+x^2}=\arctan b\to\frac\pi2$.`] },

  { id: "11-4", sec: "11.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_0^{1}\log x\,dx$.`,
    answer: "-1",
    solution: [T`$\displaystyle\int_\varepsilon^1\log x\,dx=[x\log x-x]_\varepsilon^1=-1-\varepsilon\log\varepsilon+\varepsilon\to-1$.`] },

  { id: "11-5", sec: "11.1", level: 2, type: "num", pool: ["improprio"],
    text: T`Calcolare $\displaystyle\int_2^{+\infty}\frac{dx}{x\log^2x}$.`,
    answer: "1/log(2)",
    solution: [T`Con $t=\log x$: $\displaystyle\int_{\log2}^{+\infty}\frac{dt}{t^2}=\frac1{\log2}$.`] },

  { id: "11-6", sec: "11.1", level: 2, type: "num", pool: ["improprio"],
    text: T`Calcolare $\displaystyle\int_0^{+\infty}x\,e^{-x}\,dx$.`,
    answer: "1",
    solution: [T`Primitiva: $-(x+1)e^{-x}$.`, T`$\left[-(x+1)e^{-x}\right]_0^b=1-(b+1)e^{-b}\to1$.`] },

  { id: "11-7", sec: "11.1", level: 2, tag: "esame", fonte: "Prova intercorso 19/05/2025", type: "num", pool: ["improprio"],
    text: T`Calcolare $$\int_{-\pi/4}^{\pi/4}\frac{dx}{\sin x+\cos x}$$ (se l'integrale diverge scrivere $+\infty$ o $-\infty$).`,
    answer: "+inf",
    hints: [T`Dove si annulla $\sin x+\cos x$?`],
    solution: [T`$\sin x+\cos x=\sqrt2\sin\left(x+\frac\pi4\right)$, che si annulla in $x=-\frac\pi4$: l'integrale è improprio nell'estremo sinistro.`,
      T`Per $x\to-\frac\pi4^+$: $\dfrac{1}{\sqrt2\sin(x+\pi/4)}\sim\dfrac{1}{\sqrt2\,(x+\pi/4)}$, che non è integrabile (ordine $1$).`,
      T`L'integranda è positiva, quindi l'integrale diverge a $+\infty$.`] },

  { id: "11-teo-1", sec: "11.2", level: 1, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`L'integrale $\displaystyle\int_1^{+\infty}\frac{dx}{x^\alpha}$ converge se e solo se:`,
    options: [T`$\alpha>1$`, T`$\alpha\ge1$`, T`$\alpha<1$`, T`$\alpha>0$`],
    correct: 0,
    solution: [T`Per $\alpha\ne1$: $\int_1^b x^{-\alpha}dx=\dfrac{b^{1-\alpha}-1}{1-\alpha}$, che ha limite finito se e solo se $\alpha>1$. Per $\alpha=1$ si ottiene $\log b\to+\infty$.`] },

  { id: "11-teo-2", sec: "11.2", level: 1, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`L'integrale $\displaystyle\int_0^{1}\frac{dx}{x^\alpha}$ converge se e solo se:`,
    options: [T`$\alpha<1$`, T`$\alpha>1$`, T`$\alpha\le1$`, T`per ogni $\alpha$`],
    correct: 0,
    solution: [T`Vicino a $0$ la situazione è opposta a quella all'infinito: converge se e solo se $\alpha<1$.`] },

  { id: "11-8", sec: "11.2", level: 2, type: "mc", pool: ["improprio"],
    text: T`L'integrale $\displaystyle\int_1^{+\infty}\frac{\sin^2x}{x^2}\,dx$:`,
    options: [T`converge`, T`diverge a $+\infty$`, T`non esiste`, T`diverge, perché $\sin^2x$ non ha limite all'infinito`],
    correct: 0,
    solution: [T`$0\le\dfrac{\sin^2x}{x^2}\le\dfrac1{x^2}$, integrabile su $[1,+\infty[$: per il criterio del confronto l'integrale converge.`] },

  { id: "11-9", sec: "11.2", level: 2, type: "interval", pool: ["improprio"],
    text: T`Determinare i valori di $\alpha\in\mathbb R$ per cui converge $\displaystyle\int_0^{+\infty}\frac{dx}{x^\alpha(1+x)}$.`,
    answer: "]0,1[",
    solution: [T`Vicino a $0$: l'integranda è $\sim\dfrac1{x^\alpha}$, integrabile se $\alpha<1$.`, T`All'infinito: $\sim\dfrac1{x^{\alpha+1}}$, integrabile se $\alpha+1>1$, cioè $\alpha>0$.`, T`Converge per $\alpha\in\,]0,1[$.`] },

  { id: "11-10", sec: "11.2", level: 3, tag: "esame", fonte: "Prova intercorso 10/05/2023", type: "interval", pool: ["improprio"],
    text: T`Studiare per quali $\alpha\in\mathbb R$ la funzione $$f(x)=\frac{\sin\left(\frac1x\right)}{x\,|x-1|^\alpha}$$ è sommabile in $(1,+\infty)$.`,
    answer: "]-1,1[",
    solution: [T`$f$ è positiva su $]1,+\infty[$ (perché $0<\frac1x<1$). Ci sono due punti critici: $x=1$ e $+\infty$.`,
      T`Per $x\to1^+$: $f(x)\sim\dfrac{\sin1}{(x-1)^\alpha}$, sommabile se e solo se $\alpha<1$.`,
      T`Per $x\to+\infty$: $\sin\frac1x\sim\frac1x$ e $|x-1|^\alpha\sim x^\alpha$, quindi $f(x)\sim\dfrac{1}{x^{2+\alpha}}$, sommabile se e solo se $2+\alpha>1$, cioè $\alpha>-1$.`,
      T`$f$ è sommabile per $\alpha\in\,]-1,1[$.`] },

  { id: "11-11", sec: "11.2", level: 3, type: "interval", pool: ["improprio"],
    text: T`Determinare i valori di $\alpha>0$ per cui converge $\displaystyle\int_0^{1}\frac{1-\cos x}{x^\alpha}\,dx$.`,
    answer: "]0,3[",
    solution: [T`Per $x\to0^+$: $1-\cos x\sim\frac{x^2}2$, quindi l'integranda è $\sim\dfrac{1}{2x^{\alpha-2}}$.`, T`Converge se e solo se $\alpha-2<1$, cioè $\alpha<3$.`] },

  { id: "11-a1", sec: "11.1", level: 3, type: "num", pool: ["improprio"],
    text: T`Calcolare $\displaystyle\int_0^{+\infty}\frac{dx}{(1+x)(1+x^2)}$.`,
    answer: "pi/4",
    solution: [T`$\dfrac1{(1+x)(1+x^2)}=\dfrac{1/2}{1+x}+\dfrac{-\frac12x+\frac12}{1+x^2}$.`,
      T`Primitiva: $\frac12\log(1+x)-\frac14\log(1+x^2)+\frac12\arctan x=\frac12\log\dfrac{1+x}{\sqrt{1+x^2}}+\frac12\arctan x$.`,
      T`Per $x\to+\infty$ il logaritmo tende a $0$ e l'arcotangente a $\frac\pi2$; in $0$ vale $0$. Risultato: $\frac\pi4$.`] },

  { id: "11-a2", sec: "11.1", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\int_0^1\frac{\log x}{\sqrt x}\,dx$.`,
    answer: "-4",
    solution: [T`Per parti: $\displaystyle\int\frac{\log x}{\sqrt x}dx=2\sqrt x\log x-\int\frac{2\sqrt x}{x}dx=2\sqrt x\log x-4\sqrt x$.`, T`Per $x\to0^+$: $\sqrt x\log x\to0$. Valore: $(0-4)-0=-4$.`] },

  { id: "11-a3", sec: "11.1", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\int_{e^e}^{+\infty}\frac{dx}{x\log x\,(\log\log x)^2}$.`,
    answer: "1",
    solution: [T`Con $u=\log\log x$: $du=\dfrac{dx}{x\log x}$; per $x=e^e$ si ha $u=1$.`, T`$\displaystyle\int_1^{+\infty}\frac{du}{u^2}=1$.`] },

  { id: "11-a4", sec: "11.2", level: 3, type: "interval", pool: ["improprio"],
    text: T`Determinare i valori di $\alpha\in\mathbb R$ per cui converge $\displaystyle\int_0^{+\infty}\frac{\arctan x}{x^\alpha}\,dx$.`,
    answer: "]1,2[",
    solution: [T`Vicino a $0$: $\arctan x\sim x$, l'integranda è $\sim x^{1-\alpha}$: converge se $\alpha-1<1$, cioè $\alpha<2$.`,
      T`All'infinito: $\arctan x\to\frac\pi2$, l'integranda è $\sim\frac\pi2x^{-\alpha}$: converge se $\alpha>1$.`, T`Converge per $\alpha\in\,]1,2[$.`] },

  { id: "11-a5", sec: "11.2", level: 3, type: "interval", pool: ["improprio"],
    text: T`Studiare per quali $\alpha\in\mathbb R$ la funzione $$f(x)=\frac{\arctan(x^2)}{x^\alpha(1+x)}$$ è sommabile in $(0,+\infty)$.`,
    answer: "]0,3[",
    solution: [T`$f>0$. Vicino a $0$: $\arctan(x^2)\sim x^2$, $f\sim x^{2-\alpha}$: sommabile se $\alpha-2<1$, cioè $\alpha<3$.`,
      T`All'infinito: $f\sim\dfrac{\pi/2}{x^{\alpha+1}}$: sommabile se $\alpha+1>1$, cioè $\alpha>0$.`, T`Sommabile per $\alpha\in\,]0,3[$.`] },

  { id: "11-a6", sec: "11.2", level: 3, type: "interval", pool: ["improprio"],
    text: T`Determinare i valori di $\alpha>0$ per cui converge $\displaystyle\int_0^{\pi/2}\frac{(1-\cos x)^\alpha}{\sin^3x}\,dx$.`,
    answer: "]1,+inf[",
    solution: [T`L'unico punto critico è $x=0$ (in $\frac\pi2$ l'integranda è continua). Per $x\to0^+$: $(1-\cos x)^\alpha\sim\dfrac{x^{2\alpha}}{2^\alpha}$, $\sin^3x\sim x^3$.`,
      T`L'integranda è $\sim\dfrac{1}{2^\alpha x^{3-2\alpha}}$: converge se $3-2\alpha<1$, cioè $\alpha>1$.`] }
]);
