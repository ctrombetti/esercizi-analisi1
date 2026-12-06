// Capitolo 4 - Limiti di funzioni
var T = String.raw;
capitolo(4, [
  { id: "4-1", sec: "4.1", level: 1, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}$.`,
    answer: "3",
    solution: [T`$\dfrac{\sin3x}{x}=3\cdot\dfrac{\sin3x}{3x}\to3\cdot1$.`] },

  { id: "4-2", sec: "4.1", level: 1, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{\sin x}$.`,
    answer: "2",
    solution: [T`$\dfrac{e^{2x}-1}{\sin x}=\dfrac{e^{2x}-1}{2x}\cdot\dfrac{x}{\sin x}\cdot2\to1\cdot1\cdot2=2$.`] },

  { id: "4-3", sec: "4.1", level: 1, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\log(1+3x)}{\tan 2x}$.`,
    answer: "3/2",
    solution: [T`$\log(1+3x)\sim3x$ e $\tan2x\sim2x$ per $x\to0$.`, T`Il limite è $\frac{3}{2}$.`] },

  { id: "4-4", sec: "4.1", level: 2, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\,\log(1+x)}$.`,
    answer: "1/2",
    solution: [T`$1-\cos x\sim\frac{x^2}2$ e $x\log(1+x)\sim x^2$.`, T`Il limite è $\frac12$.`] },

  { id: "4-5", sec: "4.1", level: 2, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(1+\frac1x\right)^{2x}$.`,
    answer: "e^2",
    solution: [T`$\left(1+\frac1x\right)^{2x}=\left[\left(1+\frac1x\right)^{x}\right]^2\to e^2$.`] },

  { id: "4-6", sec: "4.1", level: 2, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\left(1+\sin x\right)^{1/x}$.`,
    answer: "e",
    solution: [T`$(1+\sin x)^{1/x}=\exp\left(\dfrac{\log(1+\sin x)}{x}\right)$.`, T`$\log(1+\sin x)\sim\sin x\sim x$: l'esponente tende a $1$.`, T`Il limite è $e$.`] },

  { id: "4-7", sec: "4.1", level: 2, tag: "esame", fonte: "Prova intercorso 27/01/2025", type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\log(1-x\arcsin x)}{\sin^2x}$.`,
    answer: "-1",
    solution: [T`$x\arcsin x\sim x^2\to0$, quindi $\log(1-x\arcsin x)\sim-x\arcsin x\sim-x^2$.`, T`$\sin^2x\sim x^2$: il limite è $-1$.`] },

  { id: "4-8", sec: "4.1", level: 2, tag: "esame", fonte: "Prova intercorso 27/01/2025 (fila B)", type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\log\left(1-\frac x2\arcsin x\right)}{\sin^2 2x}$.`,
    answer: "-1/8",
    solution: [T`$\log\left(1-\frac x2\arcsin x\right)\sim-\frac x2\arcsin x\sim-\frac{x^2}2$.`, T`$\sin^22x\sim4x^2$.`, T`Il limite è $-\frac{1}{8}$.`] },

  { id: "4-9", sec: "4.1", level: 3, tag: "esame", fonte: "Prova intercorso 2023", type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{x^2}-\cos x}{(1+\tan x)^x-1}$.`,
    answer: "3/2",
    solution: [T`Numeratore: $e^{x^2}-\cos x=(e^{x^2}-1)+(1-\cos x)\sim x^2+\frac{x^2}2=\frac32x^2$.`,
      T`Denominatore: $(1+\tan x)^x-1=e^{x\log(1+\tan x)}-1\sim x\log(1+\tan x)\sim x\tan x\sim x^2$.`,
      T`Il limite è $\frac32$.`] },

  { id: "4-10", sec: "4.2", level: 1, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$.`,
    answer: "1/2",
    solution: [T`$\sqrt{x^2+x}-x=\dfrac{x}{\sqrt{x^2+x}+x}=\dfrac1{\sqrt{1+1/x}+1}\to\frac12$.`] },

  { id: "4-11", sec: "4.2", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0^+}x\log x$.`,
    answer: "0",
    solution: [T`Ponendo $x=1/y$, $y\to+\infty$: $x\log x=-\dfrac{\log y}{y}\to0$ (il logaritmo è un infinito di ordine inferiore a ogni potenza).`] },

  { id: "4-12", sec: "4.2", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\frac{x^{10}+\log^3 x}{e^{x/2}}$.`,
    answer: "0",
    solution: [T`L'esponenziale $e^{x/2}$ è un infinito di ordine superiore a ogni potenza e a ogni potenza del logaritmo.`] },

  { id: "4-13", sec: "4.2", level: 2, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}x\left(\frac\pi2-\arctan x\right)$.`,
    answer: "1",
    hints: [T`Per $x>0$: $\frac\pi2-\arctan x=\arctan\frac1x$.`],
    solution: [T`$\frac\pi2-\arctan x=\arctan\frac1x\sim\frac1x$ per $x\to+\infty$.`, T`Il limite è $1$.`] },

  { id: "4-14", sec: "4.2", level: 2, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}x\sin\frac1x$.`,
    answer: "0",
    solution: [T`$\left|x\sin\frac1x\right|\le|x|\to0$: teorema dei carabinieri.`] },

  { id: "4-15", sec: "4.3", level: 1, type: "num",
    text: T`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\sin\frac1x$ (se non esiste scrivere «non esiste»).`,
    answer: "non esiste",
    solution: [T`Lungo $x_n=\frac{1}{n\pi}\to0$ la funzione vale $0$; lungo $y_n=\frac{1}{\pi/2+2n\pi}\to0$ vale $1$.`,
      T`Per il teorema ponte (caratterizzazione sequenziale) il limite non esiste.`] },

  { id: "4-16", sec: "4.3", level: 1, type: "num",
    text: T`Calcolare, se esiste, $\displaystyle\lim_{x\to0}\frac{|x|}{\sin x}$ (se non esiste scrivere «non esiste»).`,
    answer: "non esiste",
    solution: [T`Per $x\to0^+$ il rapporto tende a $1$; per $x\to0^-$ vale $\frac{-x}{\sin x}\to-1$.`, T`Limiti destro e sinistro diversi: il limite non esiste.`] },

  { id: "4-teo-1", sec: "4.3", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Sia $x_0$ punto di accumulazione per il dominio di $f$. Allora $\displaystyle\lim_{x\to x_0}f(x)=\ell$ se e solo se:`,
    options: [T`per ogni successione $x_n\to x_0$, con $x_n\ne x_0$ nel dominio, si ha $f(x_n)\to\ell$`,
      T`esiste una successione $x_n\to x_0$ con $f(x_n)\to\ell$`,
      T`$f(x_0)=\ell$`,
      T`$f(x_0+1/n)\to\ell$`],
    correct: 0,
    solution: [T`È il teorema ponte (caratterizzazione sequenziale del limite): serve che $f(x_n)\to\ell$ lungo <i>ogni</i> successione $x_n\to x_0$, $x_n\ne x_0$.`] },

  { id: "4-teo-2", sec: "4.3", level: 2, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $f(x)\sim g(x)$ per $x\to x_0$, allora $f(x)-g(x)\to0$ per $x\to x_0$.`,
    answer: false,
    solution: [T`Falso: $f\sim g$ significa $f/g\to1$. Ad esempio $x^2+x\sim x^2$ per $x\to+\infty$, ma la differenza è $x\to+\infty$.`,
      T`Per lo stesso motivo non si possono sostituire gli asintotici dentro somme e differenze: lì servono gli sviluppi di Taylor.`] },

  { id: "4-a1", sec: "4.1", level: 3, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\left(\cos x\right)^{1/x^2}$.`,
    answer: "e^(-1/2)",
    solution: [T`$(\cos x)^{1/x^2}=\exp\left(\dfrac{\log\cos x}{x^2}\right)$ e $\log\cos x\sim\cos x-1\sim-\frac{x^2}2$.`, T`Il limite è $e^{-1/2}$.`] },

  { id: "4-a2", sec: "4.1", level: 3, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{(1+x)^{1/x}-e}{x}$.`,
    answer: "-e/2",
    solution: [T`$(1+x)^{1/x}=e^{\frac{\log(1+x)}x}=e^{1-\frac x2+o(x)}=e\left(1-\frac x2+o(x)\right)$.`, T`Quindi il rapporto tende a $-\frac e2$.`] },

  { id: "4-a3", sec: "4.2", level: 3, type: "num", pool: ["limf"],
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}x^2\left(e^{1/x}-e^{1/(x+1)}\right)$.`,
    answer: "1",
    hints: [T`$e^a-e^b=e^b\left(e^{a-b}-1\right)$.`],
    solution: [T`$e^{1/x}-e^{1/(x+1)}=e^{1/(x+1)}\left(e^{\frac1x-\frac1{x+1}}-1\right)$ e $\frac1x-\frac1{x+1}=\frac1{x(x+1)}\to0$.`,
      T`Quindi l'espressione è $\sim x^2\cdot1\cdot\dfrac1{x(x+1)}\to1$.`] },

  { id: "4-a4", sec: "4.2", level: 3, tag: "esame", fonte: "Prova scritta 16/12/2021", type: "num", pool: ["limf"],
    text: T`Calcolare $$\lim_{x\to+\infty}\left(e^{\frac1x}\sqrt{x^2+x}-\sqrt{x^2\cos\tfrac1x}\right).$$`,
    answer: "3/2",
    solution: [T`$e^{1/x}=1+\frac1x+O\left(\frac1{x^2}\right)$, $\sqrt{x^2+x}=x\sqrt{1+\frac1x}=x\left(1+\frac1{2x}+O\left(\frac1{x^2}\right)\right)$: il prodotto è $x+\frac32+O\left(\frac1x\right)$.`,
      T`$\sqrt{x^2\cos\frac1x}=x\sqrt{1-\frac1{2x^2}+o\left(\frac1{x^2}\right)}=x+O\left(\frac1x\right)$.`, T`La differenza tende a $\frac32$.`] },

  { id: "4-a5", sec: "4.2", level: 3, tag: "esame", fonte: "Prova scritta 16/12/2021", type: "num", pool: ["limf"],
    text: T`Calcolare $$\lim_{x\to0^+}\frac{\sqrt{e^x-\cos x}-\sqrt{x+\sin x}}{\sqrt x}.$$`,
    answer: "1-sqrt(2)",
    solution: [T`$e^x-\cos x=x+o(x)$, quindi $\sqrt{e^x-\cos x}=\sqrt x\sqrt{1+o(1)}$.`, T`$x+\sin x=2x+o(x)$, quindi $\sqrt{x+\sin x}=\sqrt{2x}\sqrt{1+o(1)}$.`,
      T`Dividendo per $\sqrt x$: il limite è $1-\sqrt2$.`] },

  { id: "4-a6", sec: "4.1", level: 3, tag: "esame", fonte: "Prova intercorso 27/01/2025", type: "num",
    text: T`Calcolare $$\lim_{x\to\frac\pi2}\left(\tan x\right)^{\frac23}\left(1-\frac{e}{e^{\frac2\pi x+(\cos x)^{\frac23}}}\right).$$`,
    answer: "1",
    hints: [T`Poni $x=\frac\pi2+h$, $h\to0$: allora $\cos x=-\sin h$ e $\tan x=-\frac{\cos h}{\sin h}$.`],
    solution: [T`Con $x=\frac\pi2+h$: $\frac2\pi x=1+\frac{2h}\pi$, quindi $1-\dfrac{e}{e^{\frac2\pi x+(\cos x)^{2/3}}}=1-e^{-u}$ con $u=\frac{2h}\pi+(\sin^2h)^{1/3}\to0$.`,
      T`$1-e^{-u}\sim u$ e $u=|h|^{2/3}(1+o(1))$, perché $\frac{2h}{\pi}=o(|h|^{2/3})$.`,
      T`$(\tan x)^{2/3}=(\tan^2x)^{1/3}\sim|h|^{-2/3}$.`, T`Il prodotto tende a $1$.`] }
]);
