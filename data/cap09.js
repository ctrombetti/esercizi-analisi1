// Capitolo 9 - Integrali indefiniti
// Le primitive si verificano numericamente a meno di una costante, sui punti dell'intervallo `domain`.
var T = String.raw;
capitolo(9, [
  { id: "9-1", sec: "9.1", level: 1, type: "expr", upToConst: true, pool: ["intind"],
    text: T`Calcolare $\displaystyle\int\frac{e^x}{1+e^{2x}}\,dx$.`,
    answer: "atan(e^x)", label: T`$\int=$`,
    solution: [T`Sostituzione $t=e^x$, $dt=e^x\,dx$: $\displaystyle\int\frac{dt}{1+t^2}=\arctan t+c$.`, T`Risultato: $\arctan(e^x)+c$.`] },

  { id: "9-2", sec: "9.1", level: 1, type: "expr", upToConst: true,
    text: T`Calcolare $\displaystyle\int x\,e^{x^2}\,dx$.`,
    answer: "e^(x^2)/2", label: T`$\int=$`,
    solution: [T`$\dfrac{d}{dx}e^{x^2}=2xe^{x^2}$: una primitiva è $\frac12e^{x^2}$.`] },

  { id: "9-3", sec: "9.1", level: 1, type: "expr", upToConst: true,
    text: T`Calcolare $\displaystyle\int\frac{\log x}{x}\,dx$.`,
    answer: "log(x)^2/2", label: T`$\int=$`,
    solution: [T`È della forma $\int f'(x)f(x)\,dx=\frac12f(x)^2+c$ con $f=\log x$.`, T`Risultato: $\frac12\log^2x+c$.`] },

  { id: "9-4", sec: "9.1", level: 2, type: "expr", upToConst: true, domain: [-0.9, 0.9],
    text: T`Calcolare $\displaystyle\int\sqrt{1-x^2}\,dx$.`,
    answer: "(x*sqrt(1-x^2)+asin(x))/2", label: T`$\int=$`,
    hints: [T`Sostituzione $x=\sin t$, $t\in[-\frac\pi2,\frac\pi2]$.`],
    solution: [T`Con $x=\sin t$, $dx=\cos t\,dt$, $\sqrt{1-x^2}=\cos t$: $\displaystyle\int\cos^2t\,dt=\frac{t+\sin t\cos t}2+c$.`,
      T`Tornando a $x$: $\dfrac{\arcsin x+x\sqrt{1-x^2}}{2}+c$.`] },

  { id: "9-5", sec: "9.1", level: 2, type: "expr", upToConst: true, domain: [0.2, 1.4],
    text: T`Calcolare $\displaystyle\int\tan x\,dx$ per $x\in\left]-\frac\pi2,\frac\pi2\right[$.`,
    answer: "-log(cos(x))", label: T`$\int=$`,
    solution: [T`$\tan x=\dfrac{\sin x}{\cos x}=-\dfrac{(\cos x)'}{\cos x}$.`, T`Una primitiva è $-\log|\cos x|=-\log\cos x$ sull'intervallo indicato.`] },

  { id: "9-6", sec: "9.2", level: 1, type: "expr", upToConst: true, pool: ["intind"],
    text: T`Calcolare $\displaystyle\int x\,e^x\,dx$.`,
    answer: "(x-1)*e^x", label: T`$\int=$`,
    solution: [T`Per parti con $f=x$, $g'=e^x$: $\displaystyle\int xe^x\,dx=xe^x-\int e^x\,dx=(x-1)e^x+c$.`] },

  { id: "9-7", sec: "9.2", level: 1, type: "expr", upToConst: true, pool: ["intind"],
    text: T`Calcolare $\displaystyle\int x^2\log x\,dx$.`,
    answer: "x^3*log(x)/3-x^3/9", label: T`$\int=$`,
    solution: [T`Per parti con $f=\log x$, $g'=x^2$: $\dfrac{x^3}3\log x-\displaystyle\int\frac{x^3}{3}\cdot\frac1x\,dx$.`, T`$=\dfrac{x^3}3\log x-\dfrac{x^3}9+c$.`] },

  { id: "9-8", sec: "9.2", level: 1, type: "expr", upToConst: true,
    text: T`Calcolare $\displaystyle\int\arctan x\,dx$.`,
    answer: "x*atan(x)-log(1+x^2)/2", label: T`$\int=$`,
    solution: [T`Per parti con $f=\arctan x$, $g'=1$: $x\arctan x-\displaystyle\int\frac{x}{1+x^2}\,dx$.`, T`$=x\arctan x-\frac12\log(1+x^2)+c$.`] },

  { id: "9-9", sec: "9.2", level: 2, type: "expr", upToConst: true, pool: ["intind"],
    text: T`Calcolare $\displaystyle\int e^x\sin x\,dx$.`,
    answer: "e^x*(sin(x)-cos(x))/2", label: T`$\int=$`,
    hints: [T`Integra due volte per parti e ritrova l'integrale di partenza.`],
    solution: [T`Sia $I=\int e^x\sin x\,dx$. Per parti: $I=e^x\sin x-\int e^x\cos x\,dx$.`,
      T`Ancora per parti: $\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+I$.`,
      T`Quindi $I=e^x\sin x-e^x\cos x-I$, da cui $I=\dfrac{e^x(\sin x-\cos x)}2+c$.`] },

  { id: "9-10", sec: "9.2", level: 2, type: "expr", upToConst: true, domain: [-1.2, 1.2],
    text: T`Calcolare $\displaystyle\int\sin^2x\,dx$.`,
    answer: "x/2-sin(2*x)/4", label: T`$\int=$`,
    solution: [T`$\sin^2x=\dfrac{1-\cos2x}2$.`, T`Una primitiva è $\dfrac x2-\dfrac{\sin2x}4$.`] },

  { id: "9-11", sec: "9.3", level: 1, type: "expr", upToConst: true, domain: [2, 6],
    text: T`Calcolare $\displaystyle\int\frac{dx}{x^2-1}$.`,
    answer: "log(abs((x-1)/(x+1)))/2", label: T`$\int=$`,
    solution: [T`$\dfrac{1}{x^2-1}=\dfrac12\left(\dfrac1{x-1}-\dfrac1{x+1}\right)$.`, T`Una primitiva è $\dfrac12\log\left|\dfrac{x-1}{x+1}\right|$.`] },

  { id: "9-12", sec: "9.3", level: 1, type: "expr", upToConst: true, domain: [-3, 3],
    text: T`Calcolare $\displaystyle\int\frac{dx}{x^2+2x+5}$.`,
    answer: "atan((x+1)/2)/2", label: T`$\int=$`,
    solution: [T`Completando il quadrato: $x^2+2x+5=(x+1)^2+4=4\left[\left(\tfrac{x+1}2\right)^2+1\right]$.`, T`Una primitiva è $\dfrac12\arctan\dfrac{x+1}2$.`] },

  { id: "9-13", sec: "9.3", level: 2, type: "expr", upToConst: true, domain: [0.5, 4], pool: ["intind"],
    text: T`Calcolare $\displaystyle\int\frac{x+3}{x^2(x+1)}\,dx$ per $x>0$.`,
    answer: "-3/x-2*log(x)+2*log(x+1)", label: T`$\int=$`,
    solution: [T`Decomposizione: $\dfrac{x+3}{x^2(x+1)}=\dfrac Ax+\dfrac B{x^2}+\dfrac C{x+1}$. Con $x=0$: $B=3$; con $x=-1$: $C=2$; confrontando i coefficienti di $x^2$: $A+C=0$, $A=-2$.`,
      T`Primitiva: $-2\log x-\dfrac3x+2\log(x+1)+c$.`] },

  { id: "9-14", sec: "9.3", level: 2, type: "expr", upToConst: true, domain: [-2, 2], pool: ["intind"],
    text: T`Calcolare $\displaystyle\int\frac{2x+3}{x^2+1}\,dx$.`,
    answer: "log(x^2+1)+3*atan(x)", label: T`$\int=$`,
    solution: [T`$\dfrac{2x+3}{x^2+1}=\dfrac{2x}{x^2+1}+\dfrac3{x^2+1}$.`, T`Primitiva: $\log(x^2+1)+3\arctan x+c$.`] },

  { id: "9-15", sec: "9.4", level: 2, tag: "esame", fonte: "Prova scritta 14/01/2026", type: "expr", upToConst: true, domain: [0, 5], pool: ["intind"],
    text: T`Calcolare $$\int\frac{\sqrt{1+x}+4}{\sqrt{1+x}+1}\,dx.$$`,
    answer: "(1+x)+6*sqrt(1+x)-6*log(1+sqrt(1+x))", label: T`$\int=$`,
    hints: [T`Sostituzione $t=\sqrt{1+x}$, cioè $x=t^2-1$, $dx=2t\,dt$.`],
    solution: [T`Con $t=\sqrt{1+x}$, $dx=2t\,dt$: $\displaystyle\int\frac{t+4}{t+1}\,2t\,dt=2\int\frac{t^2+4t}{t+1}\,dt$.`,
      T`Divisione: $\dfrac{t^2+4t}{t+1}=t+3-\dfrac3{t+1}$. Quindi l'integrale vale $t^2+6t-6\log(1+t)+c$.`,
      T`Tornando a $x$: $(1+x)+6\sqrt{1+x}-6\log\left(1+\sqrt{1+x}\right)+c$.`] },

  { id: "9-16", sec: "9.4", level: 2, tag: "esame", fonte: "Prova scritta 04/06/2025", type: "expr", upToConst: true, domain: [0.2, 4], pool: ["intind"],
    text: T`Calcolare $$\int\sqrt x\,\arctan\sqrt x\,dx.$$`,
    answer: "2/3*x^(3/2)*atan(sqrt(x))-x/3+log(1+x)/3", label: T`$\int=$`,
    solution: [T`Con $t=\sqrt x$, $dx=2t\,dt$: $\displaystyle\int 2t^2\arctan t\,dt$.`,
      T`Per parti: $\dfrac23t^3\arctan t-\dfrac23\displaystyle\int\frac{t^3}{1+t^2}\,dt$, e $\dfrac{t^3}{1+t^2}=t-\dfrac{t}{1+t^2}$.`,
      T`$\displaystyle\int\frac{t^3}{1+t^2}dt=\frac{t^2}2-\frac12\log(1+t^2)$.`,
      T`Risultato: $\dfrac23x^{3/2}\arctan\sqrt x-\dfrac x3+\dfrac13\log(1+x)+c$.`] },

  { id: "9-17", sec: "9.4", level: 2, tag: "esame", fonte: "Prova scritta 15/09/2025", type: "expr", upToConst: true, domain: [-1.4, 1.4], pool: ["intind"],
    text: T`Calcolare $$\int\frac{\sin x\,\cos^3x}{1+\sin^2x}\,dx.$$`,
    answer: "log(1+sin(x)^2)-sin(x)^2/2", label: T`$\int=$`,
    hints: [T`Poni $u=\sin^2x$: allora $du=2\sin x\cos x\,dx$ e $\cos^2x=1-u$.`],
    solution: [T`Con $u=\sin^2x$: $\displaystyle\int\frac{1-u}{1+u}\,\frac{du}2$.`,
      T`$\dfrac{1-u}{1+u}=\dfrac2{1+u}-1$, quindi l'integrale vale $\log(1+u)-\dfrac u2+c$.`,
      T`Risultato: $\log(1+\sin^2x)-\dfrac{\sin^2x}2+c$.`] },

  { id: "9-18", sec: "9.4", level: 3, tag: "esame", fonte: "Prova scritta 06/02/2024", type: "expr", upToConst: true, domain: [0.2, 6], pool: ["intind"],
    text: T`Calcolare $$\int\frac{dx}{x^{3/4}+4x^{1/2}+3x^{1/4}}.$$`,
    answer: "4*x^(1/4)+2*log(1+x^(1/4))-18*log(x^(1/4)+3)", label: T`$\int=$`,
    hints: [T`Sostituzione $t=x^{1/4}$: $x=t^4$, $dx=4t^3\,dt$.`],
    solution: [T`Con $t=x^{1/4}$: il denominatore è $t^3+4t^2+3t=t(t+1)(t+3)$, quindi l'integrale diventa $\displaystyle\int\frac{4t^2}{(t+1)(t+3)}\,dt$.`,
      T`$\dfrac{t^2}{(t+1)(t+3)}=1-\dfrac{4t+3}{(t+1)(t+3)}$ e $\dfrac{4t+3}{(t+1)(t+3)}=-\dfrac{1/2}{t+1}+\dfrac{9/2}{t+3}$.`,
      T`Integrale: $4t+2\log(t+1)-18\log(t+3)+c$.`,
      T`Risultato: $4\sqrt[4]x+2\log\left(1+\sqrt[4]x\right)-18\log\left(\sqrt[4]x+3\right)+c$.`] }
]);
