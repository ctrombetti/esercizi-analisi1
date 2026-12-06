// Capitolo 5 - Continuità e teoremi sulle funzioni continue
var T = String.raw;
capitolo(5, [
  { id: "5-1", sec: "5.1", level: 1, type: "num",
    text: T`Determinare $a\in\mathbb R$ in modo che sia continua in $\mathbb R$ la funzione $$f(x)=\begin{cases}\dfrac{\sin(ax)}{x} & x\ne0\\[2mm] 3 & x=0.\end{cases}$$`,
    answer: "3",
    solution: [T`Per $x\ne0$ la funzione è continua. In $0$: $\displaystyle\lim_{x\to0}\frac{\sin ax}{x}=a$.`, T`Serve $a=f(0)=3$.`] },

  { id: "5-2", sec: "5.1", level: 1, type: "num",
    text: T`Determinare $a\in\mathbb R$ in modo che sia continua in $\mathbb R$ la funzione $$f(x)=\begin{cases}e^{x} & x\le0\\ x^2+a & x>0.\end{cases}$$`,
    answer: "1",
    solution: [T`Limite sinistro in $0$: $e^0=1=f(0)$. Limite destro: $a$.`, T`Continuità in $0$: $a=1$.`] },

  { id: "5-3", sec: "5.1", level: 2, type: "mc",
    text: T`Il punto $x_0=0$ per la funzione $f(x)=\dfrac{\sin x}{|x|}$ è:`,
    options: [T`un punto di discontinuità di salto (prima specie)`, T`un punto di discontinuità eliminabile`, T`un punto di discontinuità di seconda specie`, T`un punto di continuità`],
    correct: 0,
    solution: [T`$f$ non è definita in $0$, che è di accumulazione per il dominio. Limite destro: $\frac{\sin x}{x}\to1$; limite sinistro: $\frac{\sin x}{-x}\to-1$.`,
      T`I limiti laterali esistono finiti e diversi: discontinuità di salto.`] },

  { id: "5-4", sec: "5.1", level: 2, type: "mc",
    text: T`Il punto $x_0=0$ per la funzione $f(x)=e^{-1/x}$ ($x\ne0$) è:`,
    options: [T`di seconda specie: il limite destro è $0$, il sinistro $+\infty$`, T`di salto`, T`eliminabile`, T`di seconda specie: nessuno dei due limiti laterali esiste`],
    correct: 0,
    solution: [T`Per $x\to0^+$: $-1/x\to-\infty$ e $e^{-1/x}\to0$. Per $x\to0^-$: $-1/x\to+\infty$ e $e^{-1/x}\to+\infty$.`, T`Un limite laterale è infinito: discontinuità di seconda specie.`] },

  { id: "5-teo-1", sec: "5.2", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $f:[a,b]\to\mathbb R$ è continua e $f(a)\,f(b)<0$, allora esiste $c\in\,]a,b[$ con $f(c)=0$.`,
    answer: true,
    solution: [T`È il teorema degli zeri (di Bolzano). Le ipotesi sono essenziali: intervallo chiuso e limitato, $f$ continua, valori agli estremi di segno opposto.`] },

  { id: "5-teo-2", sec: "5.2", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Ogni funzione continua su $]0,1[$ è limitata.`,
    answer: false,
    solution: [T`Falso: $f(x)=\frac1x$ è continua su $]0,1[$ ma non è limitata.`, T`Il teorema di Weierstrass richiede un intervallo chiuso e limitato.`] },

  { id: "5-teo-3", sec: "5.2", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Sia $f:[a,b]\to\mathbb R$ continua. Quale affermazione è <b>sempre</b> vera?`,
    options: [T`$f([a,b])$ è un intervallo chiuso e limitato`, T`$f$ è monotona`, T`$f$ è derivabile in $]a,b[$`, T`$f([a,b])=[f(a),f(b)]$`],
    correct: 0,
    solution: [T`Per Weierstrass $f$ ha minimo $m$ e massimo $M$; per il teorema dei valori intermedi assume ogni valore tra $m$ e $M$. Quindi $f([a,b])=[m,M]$.`,
      T`In generale $[m,M]\ne[f(a),f(b)]$: ad esempio $\sin x$ su $[0,\pi]$.`] },

  { id: "5-5", sec: "5.2", level: 1, type: "num",
    text: T`Quante soluzioni reali ha l'equazione $x^3+x-1=0$?`,
    answer: "1",
    solution: [T`$f(x)=x^3+x-1$ è strettamente crescente (somma di crescenti), quindi ha al più uno zero.`, T`$f(0)=-1<0$, $f(1)=1>0$: per il teorema degli zeri c'è esattamente una soluzione, in $]0,1[$.`] },

  { id: "5-6", sec: "5.2", level: 2, type: "num",
    text: T`Quante soluzioni reali ha l'equazione $e^x=3x$?`,
    answer: "2",
    hints: [T`Studia $g(x)=e^x-3x$: dove decresce e dove cresce? Quanto vale il minimo?`],
    solution: [T`$g(x)=e^x-3x$, $g'(x)=e^x-3$: $g$ decresce su $]-\infty,\log3]$ e cresce su $[\log3,+\infty[$.`,
      T`$g(\log3)=3-3\log3<0$ (perché $\log3>1$), mentre $g\to+\infty$ per $x\to\pm\infty$.`,
      T`Per il teorema degli zeri, applicato su ciascuno dei due intervalli di monotonia, ci sono esattamente $2$ soluzioni.`] },

  { id: "5-7", sec: "5.2", level: 2, tag: "esame", fonte: "Prova intercorso 27/01/2025", type: "open", pool: ["teoria"],
    text: T`Siano $f,g:[a,b]\to\mathbb R$ continue, con $f(a)=1$, $f(b)=12$, $g(a)=2$, $g(b)=11$. Provare che esiste $c\in\,]a,b[$ tale che $f(c)=g(c)$.`,
    hints: [T`Applica il teorema degli zeri a una funzione opportuna.`],
    solution: [T`Si considera $h(x)=f(x)-g(x)$, continua su $[a,b]$ come differenza di funzioni continue.`,
      T`$h(a)=1-2=-1<0$ e $h(b)=12-11=1>0$.`,
      T`Per il teorema degli zeri esiste $c\in\,]a,b[$ con $h(c)=0$, cioè $f(c)=g(c)$.`] },

  { id: "5-8", sec: "5.3", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Quale delle seguenti funzioni <b>non</b> è uniformemente continua sull'insieme indicato?`,
    options: [T`$x^2$ su $\mathbb R$`, T`$\sqrt x$ su $[0,+\infty[$`, T`$\sin x$ su $\mathbb R$`, T`$x^2$ su $[0,5]$`],
    correct: 0,
    solution: [T`$x^2$ su $[0,5]$ è uniformemente continua per il teorema di Heine–Cantor. $\sin x$ è lipschitziana ($|\sin x-\sin y|\le|x-y|$).`,
      T`$\sqrt x$ è uniformemente continua: $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$.`,
      T`$x^2$ su $\mathbb R$ non lo è: con $x_n=n+\frac1n$, $y_n=n$ si ha $|x_n-y_n|\to0$ ma $x_n^2-y_n^2=2+\frac1{n^2}\not\to0$.`] },

  { id: "5-teo-4", sec: "5.3", level: 2, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Una funzione continua su $[a,+\infty[$ che ha limite finito per $x\to+\infty$ è uniformemente continua.`,
    answer: true,
    solution: [T`Vero. Fissato $\varepsilon>0$, per $x,y$ grandi i valori di $f$ sono vicini al limite (criterio di Cauchy), e sul restante intervallo chiuso e limitato si usa Heine–Cantor.`] },

  { id: "5-a1", sec: "5.1", level: 3, type: "num",
    text: T`Determinare $a>0$ in modo che sia continua in $\mathbb R$ la funzione $$f(x)=\begin{cases}\dfrac{1-\cos(ax)}{x^2} & x\ne0\\[2mm] 2 & x=0.\end{cases}$$`,
    answer: "2",
    solution: [T`$\displaystyle\lim_{x\to0}\frac{1-\cos ax}{x^2}=\frac{a^2}{2}$.`, T`Continuità in $0$: $\frac{a^2}2=2\iff a=\pm2$; con $a>0$: $a=2$.`] },

  { id: "5-a2", sec: "5.1", level: 3, type: "multi",
    text: T`Sia $f(x)=\dfrac{x}{1+e^{1/x}}$ per $x\ne0$.`,
    parts: [
      { type: "num", text: T`$\displaystyle\lim_{x\to0^-}\frac{f(x)}{x}=$`, answer: "1" },
      { type: "num", text: T`$\displaystyle\lim_{x\to0}f(x)=$`, answer: "0" },
      { type: "mc", text: T`Posto $f(0)=0$, la funzione in $0$ è:`, options: [T`continua ma non derivabile (punto angoloso)`, T`derivabile`, T`discontinua`, T`continua con tangente verticale`], correct: 0 }],
    solution: [T`Per $x\to0^-$: $e^{1/x}\to0$, quindi $\frac{f(x)}{x}=\frac1{1+e^{1/x}}\to1$. Per $x\to0^+$: $e^{1/x}\to+\infty$ e $\frac{f(x)}x\to0$.`,
      T`In entrambi i casi $f(x)\to0$: con $f(0)=0$ la funzione è continua.`,
      T`I rapporti incrementali $\frac{f(x)-f(0)}{x}$ tendono a $1$ da sinistra e a $0$ da destra: derivate laterali diverse, punto angoloso.`] },

  { id: "5-a3", sec: "5.2", level: 3, type: "num",
    text: T`Quante soluzioni reali ha l'equazione $\log x=x-2$?`,
    answer: "2",
    solution: [T`Sia $g(x)=x-2-\log x$ su $]0,+\infty[$. $g'(x)=1-\frac1x$: decresce su $]0,1]$, cresce su $[1,+\infty[$.`,
      T`$g(1)=-1<0$, e $g\to+\infty$ sia per $x\to0^+$ sia per $x\to+\infty$.`,
      T`Teorema degli zeri su ciascun intervallo di stretta monotonia: esattamente $2$ soluzioni.`] },

  { id: "5-a4", sec: "5.2", level: 3, tag: "teoria", type: "open", pool: ["teoria"],
    text: T`Sia $f:[0,1]\to[0,1]$ continua. Provare che esiste $c\in[0,1]$ tale che $f(c)=c$ (punto fisso).`,
    hints: [T`Considera $g(x)=f(x)-x$ e valuta il segno agli estremi.`],
    solution: [T`$g(x)=f(x)-x$ è continua su $[0,1]$.`,
      T`$g(0)=f(0)\ge0$ e $g(1)=f(1)-1\le0$, perché $f$ prende valori in $[0,1]$.`,
      T`Se uno dei due valori è nullo, $c=0$ o $c=1$ va bene. Altrimenti $g(0)>0>g(1)$ e per il teorema degli zeri esiste $c\in\,]0,1[$ con $g(c)=0$.`] },

  { id: "5-a5", sec: "5.3", level: 3, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Quale delle seguenti funzioni è uniformemente continua su $]0,+\infty[$?`,
    options: [T`$\log(1+x)$`, T`$\sin\frac1x$`, T`$\sin(x^2)$`, T`$\frac1x$`],
    correct: 0,
    solution: [T`$\log(1+x)$ ha derivata $\frac1{1+x}\le1$: è lipschitziana, quindi uniformemente continua.`,
      T`$\sin\frac1x$ e $\frac1x$ non lo sono vicino a $0$ (oscillazione e illimitatezza su un intervallo limitato). $\sin(x^2)$ non lo è all'infinito: con $x_n=\sqrt{n\pi+\pi/2}$, $y_n=\sqrt{n\pi}$ si ha $x_n-y_n\to0$ ma $|\sin x_n^2-\sin y_n^2|=1$.`] }
]);
