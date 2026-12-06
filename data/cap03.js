// Capitolo 3 - Limiti di successioni
var T = String.raw;
capitolo(3, [
  { id: "3-1", sec: "3.1", level: 1, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{3n^2+1}{5n^2-n}$.`,
    answer: "3/5",
    solution: [T`Raccogliendo $n^2$: $\dfrac{n^2(3+1/n^2)}{n^2(5-1/n)}\to\dfrac35$.`] },

  { id: "3-2", sec: "3.1", level: 1, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\sqrt{n^2+3n}-n\right)$.`,
    answer: "3/2",
    solution: [T`Forma $\infty-\infty$: si razionalizza. $\sqrt{n^2+3n}-n=\dfrac{3n}{\sqrt{n^2+3n}+n}$.`,
      T`$=\dfrac{3}{\sqrt{1+3/n}+1}\to\dfrac32$.`] },

  { id: "3-3", sec: "3.1", level: 2, tag: "esame", fonte: "Prova intercorso 27/01/2025", type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}5n\left[\sqrt{n^4-3n}-\sqrt{n^4+n}\right]$.`,
    answer: "-10",
    solution: [T`Razionalizzando: $\sqrt{n^4-3n}-\sqrt{n^4+n}=\dfrac{-4n}{\sqrt{n^4-3n}+\sqrt{n^4+n}}$.`,
      T`Il denominatore è asintotico a $2n^2$, quindi $5n\cdot\dfrac{-4n}{2n^2}\to-10$.`] },

  { id: "3-4", sec: "3.1", level: 2, tag: "esame", fonte: "Prova intercorso 27/01/2025 (fila B)", type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}n\left[\sqrt{n^4+2n}-\sqrt{n^4-3n}\right]$.`,
    answer: "5/2",
    solution: [T`$\sqrt{n^4+2n}-\sqrt{n^4-3n}=\dfrac{5n}{\sqrt{n^4+2n}+\sqrt{n^4-3n}}\sim\dfrac{5n}{2n^2}$.`, T`Moltiplicando per $n$: il limite è $\frac52$.`] },

  { id: "3-5", sec: "3.1", level: 2, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{n^2+n\log n}{n^2+(-1)^n n}$.`,
    answer: "1",
    solution: [T`$\dfrac{\log n}{n}\to0$ e $\dfrac{(-1)^n}{n}\to0$ (successione limitata per infinitesima).`, T`Dividendo per $n^2$: $\dfrac{1+\frac{\log n}n}{1+\frac{(-1)^n}n}\to1$.`] },

  { id: "3-6", sec: "3.1", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\sqrt[n]{2^n+3^n}$.`,
    answer: "3",
    solution: [T`$\sqrt[n]{2^n+3^n}=3\sqrt[n]{1+(2/3)^n}$.`, T`$1\le 1+(2/3)^n\le2$ e $\sqrt[n]2\to1$: per il teorema dei carabinieri il limite è $3$.`] },

  { id: "3-7", sec: "3.2", level: 1, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(1+\frac2n\right)^n$.`,
    answer: "e^2",
    solution: [T`Per ogni $a\in\mathbb R$: $\left(1+\frac an\right)^n\to e^a$.`, T`Con $a=2$ il limite è $e^2$.`] },

  { id: "3-8", sec: "3.2", level: 2, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\frac{n+1}{n-1}\right)^n$.`,
    answer: "e^2",
    solution: [T`$\dfrac{n+1}{n-1}=1+\dfrac{2}{n-1}$.`, T`$\left(1+\frac2{n-1}\right)^{n}=\left(1+\frac2{n-1}\right)^{n-1}\left(1+\frac2{n-1}\right)\to e^2\cdot1$.`] },

  { id: "3-9", sec: "3.2", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}n^2\left(1-\cos\frac1n\right)$.`,
    answer: "1/2",
    solution: [T`Limite notevole: $\dfrac{1-\cos x_n}{x_n^2}\to\frac12$ se $x_n\to0$.`, T`Con $x_n=\frac1n$: $n^2(1-\cos\frac1n)\to\frac12$.`] },

  { id: "3-10", sec: "3.2", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}n\left(e^{1/n}-1\right)$.`,
    answer: "1",
    solution: [T`$\dfrac{e^{x_n}-1}{x_n}\to1$ se $x_n\to0$; con $x_n=\frac1n$ il limite è $1$.`] },

  { id: "3-11", sec: "3.2", level: 3, tag: "esame", fonte: "Prova intercorso 27/01/2025", type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\cos^2\frac1n\right)^{\left[\sqrt{1+\frac1n}-1\right]^{-1}}$.`,
    answer: "1",
    hints: [T`Scrivi la potenza come $e^{b_n\log a_n}$ e usa $\log\cos x\sim-\frac{x^2}2$, $\sqrt{1+x}-1\sim\frac x2$.`],
    solution: [T`La successione è $\exp\left(\dfrac{2\log\cos\frac1n}{\sqrt{1+\frac1n}-1}\right)$.`,
      T`$\log\cos\frac1n=\log\left(1-(1-\cos\tfrac1n)\right)\sim-(1-\cos\tfrac1n)\sim-\dfrac1{2n^2}$; $\ \sqrt{1+\frac1n}-1\sim\dfrac1{2n}$.`,
      T`L'esponente è asintotico a $\dfrac{2\cdot(-1/(2n^2))}{1/(2n)}=-\dfrac2n\to0$.`, T`Il limite è $e^0=1$.`] },

  { id: "3-12", sec: "3.2", level: 3, tag: "esame", fonte: "Prova intercorso 2023, caso α=2", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\cos^2\frac1n\right)^{\frac{1}{\sqrt{1+\frac{1}{n^{2}}}-1}}$.`,
    answer: "e^(-2)",
    hints: [T`Come nell'esercizio precedente, ma ora $\sqrt{1+\frac1{n^2}}-1\sim\frac1{2n^2}$.`],
    solution: [T`Esponente: $\dfrac{2\log\cos\frac1n}{\sqrt{1+\frac1{n^2}}-1}\sim\dfrac{2\cdot\left(-\frac1{2n^2}\right)}{\frac1{2n^2}}=-2$.`, T`Il limite è $e^{-2}$.`] },

  { id: "3-13", sec: "3.3", level: 1, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{n!}{n^n}$.`,
    answer: "0",
    solution: [T`Criterio del rapporto: $\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\left(\dfrac{n}{n+1}\right)^n\to\dfrac1e<1$.`, T`Quindi $a_n\to0$.`] },

  { id: "3-14", sec: "3.3", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{2^n}{n^5}$.`,
    answer: "+inf",
    solution: [T`Gerarchia degli infiniti: l'esponenziale $a^n$ ($a>1$) prevale su ogni potenza $n^b$.`, T`Il limite è $+\infty$.`] },

  { id: "3-15", sec: "3.3", level: 2, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{n^{3}\,3^n+\log n}{n!+n^{10}}$.`,
    answer: "0",
    solution: [T`Ordine di infinito: $\log n\ll n^{10}\ll n^3 3^n\ll n!$.`, T`Il rapporto è asintotico a $\dfrac{n^3 3^n}{n!}\to0$ (criterio del rapporto: $\frac{(n+1)^3}{n^3}\cdot\frac3{n+1}\to0$).`] },

  { id: "3-16", sec: "3.3", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\sqrt[n]{n}$.`,
    answer: "1",
    solution: [T`$\sqrt[n]n=e^{\frac{\log n}n}$ e $\frac{\log n}{n}\to0$.`, T`Il limite è $1$.`] },

  { id: "3-teo-1", sec: "3.4", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Ogni successione limitata è convergente.`,
    answer: false,
    solution: [T`Falso: $a_n=(-1)^n$ è limitata ma non ha limite.`, T`Vale invece il teorema di Bolzano–Weierstrass: ogni successione limitata ha una sottosuccessione convergente.`] },

  { id: "3-teo-2", sec: "3.4", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Ogni successione monotona e limitata è convergente.`,
    answer: true,
    solution: [T`Vero: se $(a_n)$ è crescente e limitata superiormente, $a_n\to\sup_n a_n$ (conseguenza dell'assioma di completezza). Analogamente per le decrescenti.`] },

  { id: "3-teo-3", sec: "3.4", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Sia $a_n\to0$ e sia $(b_n)$ limitata. Allora $a_n b_n$:`,
    options: [T`tende a $0$`, T`può non avere limite`, T`tende a $0$ solo se $(b_n)$ converge`, T`è limitata ma può non convergere`],
    correct: 0,
    solution: [T`Se $|b_n|\le M$, allora $|a_nb_n|\le M|a_n|\to0$: per il teorema dei carabinieri $a_nb_n\to0$.`] },

  { id: "3-teo-4", sec: "3.4", level: 2, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $a_n\to\ell$, allora ogni sottosuccessione $(a_{k_n})$ tende a $\ell$.`,
    answer: true,
    solution: [T`Vero. Questo fatto si usa spesso «al contrario»: se due sottosuccessioni hanno limiti diversi, la successione non ha limite (ad esempio $(-1)^n$).`] },

  { id: "3-a1", sec: "3.2", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}n\left[\left(1+\frac1n\right)^n-e\right]$.`,
    answer: "-e/2",
    hints: [T`Scrivi $\left(1+\frac1n\right)^n=e^{n\log(1+1/n)}$ e sviluppa il logaritmo al secondo ordine.`],
    solution: [T`$n\log\left(1+\frac1n\right)=n\left(\frac1n-\frac1{2n^2}+o\left(\frac1{n^2}\right)\right)=1-\frac1{2n}+o\left(\frac1n\right)$.`,
      T`$\left(1+\frac1n\right)^n=e\cdot e^{-\frac1{2n}+o(1/n)}=e\left(1-\frac1{2n}+o\left(\frac1n\right)\right)$.`,
      T`Quindi $n\left[\left(1+\frac1n\right)^n-e\right]=-\frac e2+o(1)\to-\frac e2$.`] },

  { id: "3-a2", sec: "3.2", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left[n^2\log\left(1+\frac1n\right)-n\right]$.`,
    answer: "-1/2",
    solution: [T`$\log\left(1+\frac1n\right)=\frac1n-\frac1{2n^2}+\frac1{3n^3}+o\left(\frac1{n^3}\right)$.`, T`$n^2\log\left(1+\frac1n\right)-n=-\frac12+\frac1{3n}+o\left(\frac1n\right)\to-\frac12$.`] },

  { id: "3-a3", sec: "3.2", level: 3, type: "num", pool: ["succ"],
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\left(\cos\frac1n\right)^{n^2}$.`,
    answer: "e^(-1/2)",
    solution: [T`$\left(\cos\frac1n\right)^{n^2}=\exp\left(n^2\log\cos\frac1n\right)$.`, T`$\log\cos\frac1n\sim\cos\frac1n-1\sim-\frac{1}{2n^2}$, quindi l'esponente tende a $-\frac12$.`, T`Il limite è $e^{-1/2}=\frac1{\sqrt e}$.`] },

  { id: "3-a4", sec: "3.3", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to+\infty}\frac{\sqrt[n]{n!}}{n}$.`,
    answer: "1/e",
    hints: [T`Se $a_n>0$ e $\frac{a_{n+1}}{a_n}\to\ell$, allora anche $\sqrt[n]{a_n}\to\ell$. Applicalo ad $a_n=\frac{n!}{n^n}$.`],
    solution: [T`$\dfrac{\sqrt[n]{n!}}{n}=\sqrt[n]{a_n}$ con $a_n=\dfrac{n!}{n^n}$.`,
      T`$\dfrac{a_{n+1}}{a_n}=\left(\dfrac{n}{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to\frac1e$.`,
      T`Per il criterio rapporto–radice anche $\sqrt[n]{a_n}\to\frac1e$.`] },

  { id: "3-a5", sec: "3.1", level: 3, tag: "esame", fonte: "Prova intercorso 2023", type: "num", pool: ["succ"],
    text: T`Calcolare $$\lim_{n\to+\infty}\frac{\left(\sqrt{n^2+3n}-\sqrt{n^2+n}\right)\left(\sqrt{\frac{n^2}{7n+n^2}}-1\right)}{n\log\left(\cos\left(\sin\frac1n\right)\right)}.$$`,
    answer: "7",
    solution: [T`$\sqrt{n^2+3n}-\sqrt{n^2+n}=\dfrac{2n}{\sqrt{n^2+3n}+\sqrt{n^2+n}}\to1$.`,
      T`$\sqrt{\frac{n^2}{n^2+7n}}-1=\left(1+\frac7n\right)^{-1/2}-1\sim-\dfrac{7}{2n}$.`,
      T`$\log\cos\left(\sin\frac1n\right)\sim-\frac12\sin^2\frac1n\sim-\frac{1}{2n^2}$, quindi il denominatore è $\sim-\frac1{2n}$.`,
      T`Il limite è $\dfrac{1\cdot(-7/(2n))}{-1/(2n)}=7$.`] },

  { id: "3-a6", sec: "3.2", level: 3, tag: "esame", fonte: "Prova intercorso 2023", type: "mc",
    text: T`Al variare di $\alpha\in\mathbb R$, il limite $$\lim_{n\to+\infty}\left(\cos^2\frac1n\right)^{\frac{1}{\sqrt{1+\frac1{n^\alpha}}-1}}$$ vale:`,
    options: [T`$1$ se $\alpha<2$, $\ e^{-2}$ se $\alpha=2$, $\ 0$ se $\alpha>2$`, T`$1$ per ogni $\alpha$`, T`$e^{-2}$ per ogni $\alpha>0$`, T`$0$ se $\alpha<2$, $\ e^{-2}$ se $\alpha=2$, $\ 1$ se $\alpha>2$`],
    correct: 0,
    solution: [T`Esponente della forma esponenziale: $E_n=\dfrac{2\log\cos\frac1n}{\sqrt{1+n^{-\alpha}}-1}$, con numeratore $\sim-\frac1{n^2}$.`,
      T`Se $\alpha>0$: denominatore $\sim\frac{1}{2n^\alpha}$, quindi $E_n\sim-2n^{\alpha-2}$, che tende a $0$, $-2$, $-\infty$ per $\alpha<2$, $=2$, $>2$.`,
      T`Se $\alpha=0$ il denominatore è la costante $\sqrt2-1$; se $\alpha<0$ tende a $+\infty$: in entrambi i casi $E_n\to0$.`,
      T`Il limite è $e^{\lim E_n}$: $1$ per $\alpha<2$, $e^{-2}$ per $\alpha=2$, $0$ per $\alpha>2$.`] }
]);
