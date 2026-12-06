// Capitolo 6 - Derivate e teoremi del calcolo differenziale
var T = String.raw;
capitolo(6, [
  { id: "6-1", sec: "6.1", level: 1, type: "expr",
    text: T`Calcolare la derivata di $f(x)=x^2\sin x$.`,
    answer: "2*x*sin(x)+x^2*cos(x)", label: T`$f'(x)=$`,
    solution: [T`Regola del prodotto: $f'(x)=2x\sin x+x^2\cos x$.`] },

  { id: "6-2", sec: "6.1", level: 1, type: "expr",
    text: T`Calcolare la derivata di $f(x)=\log(x^2+1)$.`,
    answer: "2*x/(x^2+1)", label: T`$f'(x)=$`,
    solution: [T`Derivata della funzione composta: $f'(x)=\dfrac{1}{x^2+1}\cdot2x$.`] },

  { id: "6-3", sec: "6.1", level: 1, type: "expr",
    text: T`Calcolare la derivata di $f(x)=e^{\sin x}$.`,
    answer: "cos(x)*e^(sin(x))", label: T`$f'(x)=$`,
    solution: [T`$f'(x)=e^{\sin x}\cos x$.`] },

  { id: "6-4", sec: "6.1", level: 2, type: "expr",
    text: T`Calcolare la derivata di $f(x)=\arctan\dfrac1x$ per $x\ne0$.`,
    answer: "-1/(1+x^2)", label: T`$f'(x)=$`,
    solution: [T`$f'(x)=\dfrac{1}{1+1/x^2}\cdot\left(-\dfrac1{x^2}\right)=-\dfrac1{x^2+1}$.`,
      T`Osservazione: $\arctan x+\arctan\frac1x$ ha derivata nulla, quindi è costante su $]0,+\infty[$ (vale $\frac\pi2$) e su $]-\infty,0[$ (vale $-\frac\pi2$).`] },

  { id: "6-5", sec: "6.1", level: 2, type: "expr",
    text: T`Calcolare la derivata di $f(x)=x^x$, $x>0$.`,
    answer: "x^x*(log(x)+1)", label: T`$f'(x)=$`,
    solution: [T`$x^x=e^{x\log x}$.`, T`$f'(x)=e^{x\log x}(\log x+1)=x^x(\log x+1)$.`] },

  { id: "6-6", sec: "6.1", level: 2, type: "expr",
    text: T`Calcolare la derivata di $f(x)=\arcsin\sqrt{x}$ per $0<x<1$.`,
    answer: "1/(2*sqrt(x)*sqrt(1-x))", label: T`$f'(x)=$`, domain: [0.1, 0.9],
    solution: [T`$f'(x)=\dfrac{1}{\sqrt{1-x}}\cdot\dfrac1{2\sqrt x}=\dfrac1{2\sqrt{x(1-x)}}$.`] },

  { id: "6-7", sec: "6.2", level: 1, type: "expr",
    text: T`Scrivere l'equazione della retta tangente al grafico di $f(x)=\log x$ nel punto di ascissa $x_0=e$.`,
    answer: "x/e", label: T`$y=$`,
    solution: [T`$y=f(x_0)+f'(x_0)(x-x_0)$, con $f(e)=1$, $f'(e)=\frac1e$.`, T`$y=1+\frac1e(x-e)=\dfrac xe$.`] },

  { id: "6-8", sec: "6.2", level: 2, type: "mc",
    text: T`La funzione $f(x)=|x|\,x$ in $x_0=0$ è:`,
    options: [T`derivabile, con $f'(0)=0$`, T`continua ma non derivabile`, T`non continua`, T`derivabile, con $f'(0)=1$`],
    correct: 0,
    solution: [T`$\dfrac{f(h)-f(0)}{h}=\dfrac{|h|h}{h}=|h|\to0$.`, T`Quindi $f$ è derivabile in $0$ con $f'(0)=0$.`] },

  { id: "6-9", sec: "6.2", level: 2, type: "mc",
    text: T`La funzione $f(x)=\sqrt[3]{x}$ in $x_0=0$:`,
    options: [T`è continua e ha tangente verticale (flesso a tangente verticale)`, T`ha un punto angoloso`, T`ha una cuspide`, T`è derivabile`],
    correct: 0,
    solution: [T`$\dfrac{f(h)-f(0)}{h}=h^{-2/3}\to+\infty$ da entrambi i lati.`, T`Derivata infinita con lo stesso segno a destra e a sinistra: flesso a tangente verticale.`] },

  { id: "6-teo-1", sec: "6.3", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $f$ è derivabile in $x_0$ e $f'(x_0)=0$, allora $x_0$ è un punto di estremo relativo.`,
    answer: false,
    solution: [T`Falso: $f(x)=x^3$ ha $f'(0)=0$ ma è strettamente crescente.`, T`Vale il viceversa (teorema di Fermat): un punto di estremo relativo interno in cui $f$ è derivabile è stazionario.`] },

  { id: "6-teo-2", sec: "6.3", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Il teorema di Lagrange afferma che, se $f$ è continua su $[a,b]$ e derivabile su $]a,b[$, esiste $c\in\,]a,b[$ tale che:`,
    options: [T`$f'(c)=\dfrac{f(b)-f(a)}{b-a}$`, T`$f'(c)=0$`, T`$f(c)=\dfrac{f(a)+f(b)}2$`, T`$f'(c)=f(b)-f(a)$`],
    correct: 0,
    solution: [T`$f'(c)=\dfrac{f(b)-f(a)}{b-a}$: esiste un punto in cui la tangente è parallela alla corda. Il teorema di Rolle è il caso $f(a)=f(b)$.`] },

  { id: "6-10", sec: "6.3", level: 1, type: "num",
    text: T`Determinare il punto $c$ previsto dal teorema di Lagrange per $f(x)=x^3$ sull'intervallo $[0,3]$.`,
    answer: "sqrt(3)",
    solution: [T`$\dfrac{f(3)-f(0)}{3}=9$.`, T`$f'(c)=3c^2=9\iff c=\sqrt3\in\,]0,3[$.`] },

  { id: "6-11", sec: "6.3", level: 1, type: "multi",
    text: T`Sia $f(x)=x^3-3x$.`,
    parts: [
      { type: "num", text: T`Punto di massimo relativo:`, answer: "-1" },
      { type: "num", text: T`Punto di minimo relativo:`, answer: "1" },
      { type: "num", text: T`Massimo di $f$ sull'intervallo $[-2,3]$:`, answer: "18" }],
    solution: [T`$f'(x)=3x^2-3=3(x-1)(x+1)$: positiva per $|x|>1$, negativa per $|x|<1$.`,
      T`$x=-1$ è di massimo relativo ($f(-1)=2$), $x=1$ di minimo relativo ($f(1)=-2$).`,
      T`Su $[-2,3]$: si confrontano $f(-2)=-2$, $f(-1)=2$, $f(1)=-2$, $f(3)=18$. Il massimo è $18$.`] },

  { id: "6-12", sec: "6.3", level: 2, type: "num",
    text: T`Determinare il valore minimo di $f(x)=x\log x$ su $]0,+\infty[$.`,
    answer: "-1/e",
    solution: [T`$f'(x)=\log x+1$: negativa per $x<\frac1e$, positiva per $x>\frac1e$.`, T`Minimo assoluto in $x=\frac1e$, dove $f=\frac1e\log\frac1e=-\frac1e$.`] },

  { id: "6-13", sec: "6.4", level: 1, type: "num", pool: ["hopital"],
    text: T`Calcolare con il teorema di de L'Hôpital $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$.`,
    answer: "1/6",
    solution: [T`Forma $\frac00$. Derivando: $\dfrac{1-\cos x}{3x^2}$, ancora $\frac00$, che tende a $\dfrac{1/2}{3}=\frac16$ (limite notevole).`] },

  { id: "6-14", sec: "6.4", level: 1, type: "num", pool: ["hopital"],
    text: T`Calcolare $\displaystyle\lim_{x\to0^+}x^x$.`,
    answer: "1",
    solution: [T`$x^x=e^{x\log x}$; $x\log x=\dfrac{\log x}{1/x}$, forma $\frac{\infty}{\infty}$.`, T`De L'Hôpital: $\dfrac{1/x}{-1/x^2}=-x\to0$.`, T`Il limite è $e^0=1$.`] },

  { id: "6-15", sec: "6.4", level: 2, tag: "esame", fonte: "Prova intercorso 01/04/2025", type: "num", pool: ["hopital"],
    text: T`Calcolare utilizzando il teorema di de L'Hôpital $$\lim_{x\to+\infty}\frac{\log\left(1+\frac1x\right)-\frac1x}{\sin\left(\frac1{x^2}\right)}.$$`,
    answer: "-1/2",
    hints: [T`Poni $t=\frac1x\to0^+$.`],
    solution: [T`Con $t=\frac1x$: $\displaystyle\lim_{t\to0^+}\frac{\log(1+t)-t}{\sin t^2}$, forma $\frac00$.`,
      T`De L'Hôpital: $\dfrac{\frac1{1+t}-1}{2t\cos t^2}=\dfrac{-t}{(1+t)\,2t\cos t^2}=\dfrac{-1}{2(1+t)\cos t^2}\to-\frac12$.`] },

  { id: "6-16", sec: "6.4", level: 2, tag: "esame", fonte: "Prova intercorso 01/04/2025 (fila B)", type: "num", pool: ["hopital"],
    text: T`Calcolare utilizzando il teorema di de L'Hôpital $$\lim_{x\to+\infty}\frac{\log\left(1+\frac1x\right)-\frac1x}{1-\cos\left(\frac1x\right)}.$$`,
    answer: "-1",
    solution: [T`Con $t=\frac1x$: $\displaystyle\lim_{t\to0^+}\frac{\log(1+t)-t}{1-\cos t}$, forma $\frac00$.`,
      T`De L'Hôpital: $\dfrac{\frac1{1+t}-1}{\sin t}=\dfrac{-t}{(1+t)\sin t}\to-1$.`] },

  { id: "6-17", sec: "6.4", level: 2, type: "num", pool: ["hopital"],
    text: T`Calcolare $\displaystyle\lim_{x\to0^+}\left(\frac1x-\frac1{\sin x}\right)$.`,
    answer: "0",
    solution: [T`$\dfrac1x-\dfrac1{\sin x}=\dfrac{\sin x-x}{x\sin x}$, forma $\frac00$.`,
      T`De L'Hôpital: $\dfrac{\cos x-1}{\sin x+x\cos x}$, ancora $\frac00$; di nuovo: $\dfrac{-\sin x}{2\cos x-x\sin x}\to\dfrac02=0$.`] },

  { id: "6-a1", sec: "6.1", level: 3, type: "expr", domain: [0.3, 2.8],
    text: T`Calcolare la derivata di $f(x)=(\sin x)^{\cos x}$ per $0<x<\pi$.`,
    answer: "sin(x)^cos(x)*(-sin(x)*log(sin(x))+cos(x)^2/sin(x))", label: T`$f'(x)=$`,
    solution: [T`$f(x)=e^{\cos x\log\sin x}$.`, T`$f'(x)=(\sin x)^{\cos x}\left(-\sin x\log\sin x+\cos x\cdot\dfrac{\cos x}{\sin x}\right)$.`] },

  { id: "6-a2", sec: "6.2", level: 3, type: "multi",
    text: T`Sia $f(x)=x^2\sin\frac1x$ per $x\ne0$, $f(0)=0$.`,
    parts: [
      { type: "num", text: T`$f'(0)=$`, answer: "0" },
      { type: "mc", text: T`La funzione $f'$ in $0$ è:`, options: [T`discontinua: $\lim_{x\to0}f'(x)$ non esiste`, T`continua`, T`non definita`, T`discontinua con salto`], correct: 0 }],
    solution: [T`$\dfrac{f(h)-f(0)}{h}=h\sin\frac1h\to0$: $f'(0)=0$.`,
      T`Per $x\ne0$: $f'(x)=2x\sin\frac1x-\cos\frac1x$. Il primo termine tende a $0$, il secondo non ha limite: $f'$ esiste ovunque ma non è continua in $0$.`] },

  { id: "6-a3", sec: "6.2", level: 3, type: "tuple",
    text: T`Determinare $a,b\in\mathbb R$ in modo che sia derivabile in $\mathbb R$ la funzione $$f(x)=\begin{cases}e^{2x} & x\le0\\ ax+b & x>0\end{cases}$$ (scrivi: $a,\ b$).`,
    answer: ["2", "1"],
    solution: [T`Continuità in $0$: $\lim_{x\to0^+}(ax+b)=b$ deve valere $f(0)=1$, quindi $b=1$.`,
      T`Derivabilità: $f'_-(0)=2e^0=2$, $f'_+(0)=a$. Serve $a=2$.`] },

  { id: "6-a4", sec: "6.3", level: 3, type: "num",
    text: T`Determinare il valore massimo di $f(x)=x^{1/x}$ su $]0,+\infty[$.`,
    answer: "e^(1/e)",
    solution: [T`$f(x)=e^{\frac{\log x}x}$ ha la stessa monotonia di $\frac{\log x}x$, che ha massimo in $x=e$.`, T`Il massimo è $f(e)=e^{1/e}$.`] },

  { id: "6-a5", sec: "6.3", level: 3, type: "num",
    text: T`Quante soluzioni reali ha l'equazione $x^4-4x+1=0$?`,
    answer: "2",
    solution: [T`$f(x)=x^4-4x+1$, $f'(x)=4(x^3-1)$: decresce su $]-\infty,1]$, cresce su $[1,+\infty[$.`, T`$f(1)=-2<0$ e $f\to+\infty$ per $x\to\pm\infty$: esattamente $2$ soluzioni.`] },

  { id: "6-a6", sec: "6.4", level: 3, type: "num", pool: ["hopital"],
    text: T`Calcolare $\displaystyle\lim_{x\to0}\left(\frac1{x^2}-\frac{1}{\sin^2x}\right)$.`,
    answer: "-1/3",
    solution: [T`$\dfrac1{x^2}-\dfrac1{\sin^2x}=\dfrac{\sin^2x-x^2}{x^2\sin^2x}$, con denominatore $\sim x^4$.`,
      T`$\sin^2x=x^2-\frac{x^4}3+o(x^4)$: il numeratore è $-\frac{x^4}3+o(x^4)$.`, T`Il limite è $-\frac13$ (con de L'Hôpital servono quattro derivazioni: qui Taylor è più rapido).`] }
]);
