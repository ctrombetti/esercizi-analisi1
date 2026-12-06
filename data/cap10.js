// Capitolo 10 - Integrali definiti e funzione integrale
var T = String.raw;
capitolo(10, [
  { id: "10-1", sec: "10.1", level: 1, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_0^1 x\,e^x\,dx$.`,
    answer: "1",
    solution: [T`Una primitiva è $(x-1)e^x$ (per parti).`, T`$\left[(x-1)e^x\right]_0^1=0-(-1)=1$.`] },

  { id: "10-2", sec: "10.1", level: 1, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_1^e\log x\,dx$.`,
    answer: "1",
    solution: [T`Per parti: $\int\log x\,dx=x\log x-x+c$.`, T`$[x\log x-x]_1^e=(e-e)-(0-1)=1$.`] },

  { id: "10-3", sec: "10.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_0^\pi\sin^2x\,dx$.`,
    answer: "pi/2",
    solution: [T`$\sin^2x=\frac{1-\cos2x}2$, primitiva $\frac x2-\frac{\sin2x}4$.`, T`Valore: $\frac\pi2$.`] },

  { id: "10-4", sec: "10.1", level: 1, type: "num",
    text: T`Calcolare l'area della regione limitata compresa tra i grafici di $y=x$ e $y=x^2$.`,
    answer: "1/6",
    solution: [T`Le curve si incontrano in $x=0$ e $x=1$; su $[0,1]$ si ha $x\ge x^2$.`, T`Area $=\displaystyle\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`] },

  { id: "10-5", sec: "10.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\int_{-2}^{2}x^3\cos x\,dx$.`,
    answer: "0",
    solution: [T`L'integranda è dispari ($x^3$ dispari, $\cos x$ pari) e l'intervallo è simmetrico rispetto all'origine: l'integrale è nullo.`] },

  { id: "10-6", sec: "10.1", level: 2, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_{-1}^{2}|x^2-1|\,dx$.`,
    answer: "8/3",
    solution: [T`$|x^2-1|=1-x^2$ su $[-1,1]$ e $x^2-1$ su $[1,2]$.`,
      T`$\displaystyle\int_{-1}^1(1-x^2)dx=\frac43$, $\ \displaystyle\int_1^2(x^2-1)dx=\left[\frac{x^3}3-x\right]_1^2=\frac23-\left(-\frac23\right)=\frac43$.`,
      T`Totale: $\frac83$.`] },

  { id: "10-7", sec: "10.1", level: 2, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_0^{1}\frac{x^3}{1+x^2}\,dx$.`,
    answer: "1/2-log(2)/2",
    solution: [T`$\dfrac{x^3}{1+x^2}=x-\dfrac{x}{1+x^2}$.`, T`$\left[\frac{x^2}2-\frac12\log(1+x^2)\right]_0^1=\frac12-\frac12\log2$.`] },

  { id: "10-8", sec: "10.1", level: 2, type: "num",
    text: T`Calcolare il valor medio di $f(x)=x^2$ sull'intervallo $[0,3]$.`,
    answer: "3",
    solution: [T`Valor medio $=\dfrac1{3-0}\displaystyle\int_0^3x^2\,dx=\frac13\cdot9=3$.`, T`Per il teorema della media integrale esiste $c\in[0,3]$ con $c^2=3$: $c=\sqrt3$.`] },

  { id: "10-9", sec: "10.2", level: 1, type: "expr",
    text: T`Sia $F(x)=\displaystyle\int_0^{x^2}\sin t\,dt$. Calcolare $F'(x)$.`,
    answer: "2*x*sin(x^2)", label: T`$F'(x)=$`,
    solution: [T`Teorema fondamentale e derivata della composta: se $F(x)=G(x^2)$ con $G(y)=\int_0^y\sin t\,dt$, allora $F'(x)=G'(x^2)\cdot2x=2x\sin(x^2)$.`] },

  { id: "10-10", sec: "10.2", level: 2, type: "expr",
    text: T`Sia $F(x)=\displaystyle\int_x^{2x}e^{-t^2}\,dt$. Calcolare $F'(x)$.`,
    answer: "2*e^(-4*x^2)-e^(-x^2)", label: T`$F'(x)=$`,
    solution: [T`$F(x)=G(2x)-G(x)$ con $G(y)=\int_0^ye^{-t^2}dt$.`, T`$F'(x)=2e^{-4x^2}-e^{-x^2}$.`] },

  { id: "10-11", sec: "10.2", level: 2, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{1}{x^3}\int_0^x\sin(t^2)\,dt$.`,
    answer: "1/3",
    solution: [T`Forma $\frac00$. De L'Hôpital con il teorema fondamentale: $\dfrac{\sin(x^2)}{3x^2}\to\dfrac13$.`] },

  { id: "10-12", sec: "10.2", level: 2, tag: "esame", fonte: "Prova intercorso 19/05/2025", type: "mc",
    text: T`Calcolare, al variare di $\alpha>0$, $$\lim_{x\to0^+}\frac{\displaystyle\int_0^{x^3}\arctan t\,dt}{x^\alpha}.$$`,
    options: [T`$0$ se $\alpha<6$, $\ \frac12$ se $\alpha=6$, $\ +\infty$ se $\alpha>6$`, T`$0$ se $\alpha<3$, $\ 1$ se $\alpha=3$, $\ +\infty$ se $\alpha>3$`, T`$0$ per ogni $\alpha>0$`, T`$0$ se $\alpha<6$, $\ 1$ se $\alpha=6$, $\ +\infty$ se $\alpha>6$`],
    correct: 0,
    solution: [T`$\arctan t\sim t$ per $t\to0$, quindi $\displaystyle\int_0^{x^3}\arctan t\,dt\sim\int_0^{x^3}t\,dt=\frac{x^6}{2}$ (si può verificare con de L'Hôpital: la derivata del numeratore è $3x^2\arctan(x^3)\sim3x^5$).`,
      T`Quindi il rapporto è $\sim\dfrac{x^{6-\alpha}}2$: tende a $0$ per $\alpha<6$, a $\frac12$ per $\alpha=6$, a $+\infty$ per $\alpha>6$.`] },

  { id: "10-13", sec: "10.2", level: 3, tag: "esame", fonte: "Prova scritta 02/10/2023", type: "multi",
    text: T`Sia $$f(x)=\int_0^{x^2}\left(\int_0^t\arcsin s\,ds\right)dt.$$`,
    parts: [
      { type: "interval", text: T`Insieme di definizione:`, answer: "[-1,1]" },
      { type: "num", text: T`Valore minimo assoluto di $f$:`, answer: "0" },
      { type: "mc", text: T`Il massimo assoluto è assunto in:`, options: [T`$x=\pm1$`, T`$x=0$`, T`$x=\pm\frac{1}{\sqrt2}$`, T`$f$ non ha massimo`], correct: 0 }],
    solution: [T`Posto $G(t)=\int_0^t\arcsin s\,ds$, definita per $t\in[-1,1]$, si ha $f(x)=\int_0^{x^2}G(t)\,dt$: serve $x^2\le1$, cioè $x\in[-1,1]$.`,
      T`$f'(x)=2x\,G(x^2)$. Per $t\in\,]0,1]$: $G(t)>0$ (integrale di una funzione positiva). Quindi $f'<0$ su $[-1,0[$ e $f'>0$ su $]0,1]$.`,
      T`Minimo assoluto in $x=0$ con $f(0)=0$; massimo assoluto agli estremi $x=\pm1$ ($f$ è pari).`] },

  { id: "10-14", sec: "10.3", level: 2, tag: "esame", fonte: "Prova scritta 11/02/2026", type: "num", pool: ["intdef"],
    text: T`Calcolare $$\int_1^2\frac{\log(1+x)}{x^3}\,dx.$$`,
    answer: "1/4-log(2)/2+3/8*log(3)",
    hints: [T`Per parti, derivando il logaritmo: poi serve $\displaystyle\int\frac{dx}{x^2(1+x)}$.`],
    solution: [T`Per parti: $\displaystyle\int\frac{\log(1+x)}{x^3}dx=-\frac{\log(1+x)}{2x^2}+\frac12\int\frac{dx}{x^2(1+x)}$.`,
      T`$\dfrac1{x^2(1+x)}=\dfrac1{x^2}-\dfrac1x+\dfrac1{1+x}$, con primitiva $-\dfrac1x-\log x+\log(1+x)$.`,
      T`$F(x)=-\dfrac{\log(1+x)}{2x^2}-\dfrac1{2x}+\dfrac12\log\dfrac{1+x}{x}$.`,
      T`$F(2)=-\frac{\log3}8-\frac14+\frac12\log\frac32$, $\ F(1)=-\frac{\log2}2-\frac12+\frac12\log2=-\frac12$.`,
      T`Risultato: $F(2)-F(1)=\dfrac14+\dfrac38\log3-\dfrac12\log2\approx0.3154$.`] },

  { id: "10-15", sec: "10.3", level: 3, tag: "esame", fonte: "Prova scritta 02/10/2023", type: "num", pool: ["intdef"],
    text: T`Calcolare $$\int_{-\log2}^{0}\frac{e^{-x}\arctan\left(\log\dfrac{1+e^{-x}}{\sqrt6}\right)}{1+e^{-x}}\,dx.$$`,
    answer: "0",
    hints: [T`Poni $u=\log\dfrac{1+e^{-x}}{\sqrt6}$ e guarda bene i nuovi estremi.`],
    solution: [T`Con $u=\log\dfrac{1+e^{-x}}{\sqrt6}$: $du=-\dfrac{e^{-x}}{1+e^{-x}}\,dx$.`,
      T`Estremi: $x=-\log2\Rightarrow u=\log\frac{3}{\sqrt6}=\log\frac{\sqrt6}2$; $\ x=0\Rightarrow u=\log\frac2{\sqrt6}=-\log\frac{\sqrt6}2$.`,
      T`L'integrale diventa $\displaystyle\int_{-a}^{a}\arctan u\,du$ con $a=\log\frac{\sqrt6}2$: è l'integrale di una funzione dispari su un intervallo simmetrico, quindi vale $0$.`] },

  { id: "10-a1", sec: "10.3", level: 3, tag: "esame", fonte: "Prova scritta 07/09/2021", type: "num", pool: ["intdef"],
    text: T`Calcolare l'area del rettangoloide di base $\left[0,\frac\pi2\right]$ relativo alla funzione $$f(x)=\frac{\cos x}{\sin^3x+1}.$$`,
    answer: "log(2)/3+pi*sqrt(3)/9",
    solution: [T`$f\ge0$ su $\left[0,\frac\pi2\right]$. Con $u=\sin x$: $\displaystyle\int_0^1\frac{du}{1+u^3}$.`,
      T`$1+u^3=(1+u)(u^2-u+1)$ e $\dfrac1{1+u^3}=\dfrac{1/3}{1+u}+\dfrac{-\frac13u+\frac23}{u^2-u+1}$.`,
      T`$\displaystyle\int\frac{-\frac13u+\frac23}{u^2-u+1}du=-\frac16\log(u^2-u+1)+\frac12\int\frac{du}{(u-\frac12)^2+\frac34}=-\frac16\log(u^2-u+1)+\frac{1}{\sqrt3}\arctan\frac{2u-1}{\sqrt3}$.`,
      T`Tra $0$ e $1$: $\frac13\log2+\frac1{\sqrt3}\left(\frac\pi6+\frac\pi6\right)=\dfrac{\log2}3+\dfrac{\pi}{3\sqrt3}\approx0.8356$.`] },

  { id: "10-a2", sec: "10.1", level: 3, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_0^{\log2}\sqrt{e^x-1}\,dx$.`,
    answer: "2-pi/2",
    solution: [T`Con $t=\sqrt{e^x-1}$: $e^x=1+t^2$, $dx=\dfrac{2t}{1+t^2}dt$; gli estremi diventano $0$ e $1$.`,
      T`$\displaystyle\int_0^1\frac{2t^2}{1+t^2}dt=2\int_0^1\left(1-\frac1{1+t^2}\right)dt=2\left(1-\frac\pi4\right)=2-\frac\pi2$.`] },

  { id: "10-a3", sec: "10.1", level: 3, type: "num", pool: ["intdef"],
    text: T`Calcolare $\displaystyle\int_1^e\log^2x\,dx$.`,
    answer: "e-2",
    solution: [T`Per parti: $\displaystyle\int\log^2x\,dx=x\log^2x-2\int\log x\,dx=x\log^2x-2(x\log x-x)$.`, T`Tra $1$ ed $e$: $(e-2e+2e)-(0-0+2)=e-2$.`] },

  { id: "10-a4", sec: "10.2", level: 3, tag: "esame", fonte: "Prova scritta 16/12/2021", type: "num",
    text: T`Calcolare $$\lim_{x\to0^+}\sin x\int_x^1\frac{dt}{(e^t-1)^2}.$$`,
    answer: "1",
    hints: [T`Scrivi il prodotto come $\dfrac{\int_x^1\frac{dt}{(e^t-1)^2}}{1/\sin x}$ e usa de L'Hôpital con il teorema fondamentale.`],
    solution: [T`Per $x\to0^+$ l'integrale diverge a $+\infty$ (l'integranda è $\sim\frac1{t^2}$): forma $0\cdot\infty$.`,
      T`Scritto come $\dfrac{F(x)}{1/\sin x}$ con $F(x)=\int_x^1\frac{dt}{(e^t-1)^2}$, $F'(x)=-\dfrac1{(e^x-1)^2}$ e $\left(\dfrac1{\sin x}\right)'=-\dfrac{\cos x}{\sin^2x}$.`,
      T`Il rapporto delle derivate è $\dfrac{\sin^2x}{\cos x\,(e^x-1)^2}\to1$. Per de L'Hôpital il limite è $1$.`] },

  { id: "10-a5", sec: "10.2", level: 3, tag: "esame", fonte: "Prova scritta 07/09/2021", type: "multi",
    text: T`Sapendo che $\displaystyle\int_{-\infty}^{+\infty}e^{-t^2}dt=\sqrt\pi$, si consideri $F(x)=\displaystyle\int_0^xe^{-t^2}dt$.`,
    parts: [
      { type: "num", text: T`$\displaystyle\lim_{x\to+\infty}F(x)=$`, answer: "sqrt(pi)/2" },
      { type: "num", text: T`Ascissa del punto di flesso di $F$:`, answer: "0" },
      { type: "mc", text: T`$F$ è:`, options: ["dispari e strettamente crescente", "pari", "dispari e decrescente", "né pari né dispari"], correct: 0, noShuffle: true }],
    solution: [T`$F'(x)=e^{-x^2}>0$: $F$ è strettamente crescente. L'integranda è pari, quindi $F$ è dispari.`,
      T`Per simmetria $\int_0^{+\infty}e^{-t^2}dt=\frac{\sqrt\pi}2$: asintoti orizzontali $y=\pm\frac{\sqrt\pi}2$.`,
      T`$F''(x)=-2xe^{-x^2}$: convessa per $x<0$, concava per $x>0$, flesso nell'origine.`],
    plot: { f: "sqrt(pi)/2*erf(x)", x: [-3, 3], y: [-1.2, 1.2], asy: [{ y: "sqrt(pi)/2" }, { y: "-sqrt(pi)/2" }], points: [[0, 0]], caption: T`Grafico di $F(x)=\int_0^xe^{-t^2}dt$.` } },

  { id: "10-a6", sec: "10.2", level: 3, type: "num",
    text: T`Sia $F(x)=\displaystyle\int_0^{x}\frac{\sin t}{t}\,dt$. Calcolare $\displaystyle\lim_{x\to0}\frac{F(x)-x}{x^3}$.`,
    answer: "-1/18",
    solution: [T`$\dfrac{\sin t}t=1-\dfrac{t^2}6+o(t^2)$, quindi integrando $F(x)=x-\dfrac{x^3}{18}+o(x^3)$.`, T`Il limite è $-\frac1{18}$.`] }
]);
