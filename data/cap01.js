// Capitolo 1 - Numeri reali, estremo superiore, induzione
var T = String.raw;
capitolo(1, [
  { id: "1-teo-1", sec: "1.1", level: 1, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Ogni sottoinsieme non vuoto e limitato superiormente di $\mathbb Q$ ha estremo superiore in $\mathbb Q$.`,
    answer: false,
    solution: [T`Falso: $\mathbb Q$ non è completo. L'insieme $A=\{q\in\mathbb Q:\ q^2<2\}$ è non vuoto e limitato superiormente, ma il suo estremo superiore (in $\mathbb R$) è $\sqrt2\notin\mathbb Q$.`,
      T`È proprio l'assioma di completezza (o di Dedekind) a distinguere $\mathbb R$ da $\mathbb Q$.`] },

  { id: "1-teo-2", sec: "1.1", level: 1, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Sia $A\subseteq\mathbb R$ non vuoto e $L=\sup A\in\mathbb R$. Quale affermazione è <b>sempre</b> vera?`,
    options: [T`per ogni $\varepsilon>0$ esiste $a\in A$ con $a>L-\varepsilon$`, T`$L\in A$`, T`esiste $a\in A$ con $a>L$`, T`$A$ ha massimo`],
    correct: 0,
    solution: [T`La caratterizzazione dell'estremo superiore: $L$ è un maggiorante di $A$ e per ogni $\varepsilon>0$ il numero $L-\varepsilon$ non è un maggiorante, cioè esiste $a\in A$ con $a>L-\varepsilon$.`,
      T`$L$ può non appartenere ad $A$: per $A=]0,1[$ si ha $\sup A=1\notin A$, e $A$ non ha massimo.`] },

  { id: "1-teo-3", sec: "1.1", level: 2, tag: "teoria", type: "tf", pool: ["teoria"],
    text: T`Se $A\subseteq B\subseteq\mathbb R$ sono non vuoti e $B$ è limitato superiormente, allora $\sup A\le\sup B$.`,
    answer: true,
    solution: [T`$\sup B$ è un maggiorante di $B$, quindi anche di $A\subseteq B$. Poiché $\sup A$ è il minimo dei maggioranti di $A$, si ha $\sup A\le \sup B$.`] },

  { id: "1-1", sec: "1.1", level: 1, type: "multi",
    text: T`Sia $A=\left\{\dfrac{n}{n+1}:\ n\in\mathbb N,\ n\ge1\right\}$.`,
    parts: [
      { type: "num", text: T`Quanto vale $\sup A$?`, answer: "1" },
      { type: "num", text: T`Quanto vale $\inf A$?`, answer: "1/2" },
      { type: "mc", text: T`L'estremo superiore è un massimo?`, options: ["sì", "no"], correct: 1, noShuffle: true }],
    solution: [T`$\dfrac{n}{n+1}=1-\dfrac1{n+1}$ è crescente in $n$: il minimo si ha per $n=1$ e vale $\frac12$, quindi $\inf A=\min A=\frac12$.`,
      T`Ogni elemento è $<1$, quindi $1$ è un maggiorante. Dato $\varepsilon>0$, si ha $1-\frac1{n+1}>1-\varepsilon$ appena $n+1>\frac1\varepsilon$: nessun numero minore di $1$ è maggiorante. Dunque $\sup A=1$.`,
      T`Poiché $1\notin A$, l'estremo superiore non è un massimo.`] },

  { id: "1-2", sec: "1.1", level: 2, type: "multi",
    text: T`Sia $A=\left\{(-1)^n+\dfrac1n:\ n\in\mathbb N,\ n\ge1\right\}$.`,
    parts: [
      { type: "num", text: T`$\sup A=$`, answer: "3/2" },
      { type: "num", text: T`$\inf A=$`, answer: "-1" },
      { type: "mc", text: T`Quale affermazione è corretta?`, options: [T`$A$ ha massimo ma non minimo`, T`$A$ ha minimo ma non massimo`, T`$A$ ha sia massimo sia minimo`, T`$A$ non ha né massimo né minimo`], correct: 0, noShuffle: true }],
    hints: [T`Separa gli indici pari da quelli dispari.`],
    solution: [T`Per $n$ pari: $1+\frac1n$, che decresce verso $1$; il valore più grande si ha per $n=2$ ed è $\frac32$.`,
      T`Per $n$ dispari: $-1+\frac1n$, che vale $0$ per $n=1$ e decresce verso $-1$ senza raggiungerlo.`,
      T`Quindi $\sup A=\max A=\frac32$, mentre $\inf A=-1$ non è assunto: $A$ non ha minimo.`] },

  { id: "1-3", sec: "1.1", level: 2, type: "num",
    text: T`Calcolare $\inf\left\{n+\dfrac{4}{n}:\ n\in\mathbb N,\ n\ge1\right\}$.`,
    answer: "4",
    hints: [T`Considera la funzione $f(x)=x+\frac4x$ per $x>0$: dove ha minimo?`],
    solution: [T`Per $x>0$: $x+\frac4x\ge 4$ perché $x+\frac4x-4=\frac{(x-2)^2}{x}\ge0$, con uguaglianza solo per $x=2$.`,
      T`Il valore $4$ è assunto per $n=2$: l'estremo inferiore è un minimo e vale $4$.`] },

  { id: "1-4", sec: "1.1", level: 2, type: "num",
    text: T`Calcolare $\sup\{x\in\mathbb R:\ x^2-2x-1<0\}$.`,
    answer: "1+sqrt(2)",
    solution: [T`Le radici di $x^2-2x-1=0$ sono $1\pm\sqrt2$; la disequazione è verificata per $1-\sqrt2<x<1+\sqrt2$.`,
      T`L'insieme è $]1-\sqrt2,1+\sqrt2[$, il cui estremo superiore è $1+\sqrt2$ (non è un massimo).`] },

  { id: "1-teo-4", sec: "1.2", level: 1, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`Per dimostrare per induzione che una proprietà $P(n)$ vale per ogni $n\ge n_0$ bisogna provare:`,
    options: [T`$P(n_0)$ vera, e per ogni $n\ge n_0$: $P(n)\Rightarrow P(n+1)$`, T`$P(n_0)$ e $P(n_0+1)$ vere`, T`per ogni $n\ge n_0$: $P(n+1)\Rightarrow P(n)$`, T`$P(n)$ vera per infiniti $n$`],
    correct: 0,
    solution: [T`Passo base: $P(n_0)$ è vera. Passo induttivo: supposta vera $P(n)$ (ipotesi induttiva), si prova $P(n+1)$.`] },

  { id: "1-5", sec: "1.2", level: 1, type: "mc",
    text: T`Per ogni $n\ge1$, la somma $1+3+5+\dots+(2n-1)$ dei primi $n$ numeri dispari vale:`,
    options: [T`$n^2$`, T`$\dfrac{n(n+1)}2$`, T`$2n^2-1$`, T`$n(n+2)$`],
    correct: 0,
    solution: [T`Si verifica per induzione che $\sum_{k=1}^n(2k-1)=n^2$. Passo base: $n=1$, $1=1^2$.`,
      T`Passo induttivo: $\sum_{k=1}^{n+1}(2k-1)=n^2+(2n+1)=(n+1)^2$.`] },

  { id: "1-6", sec: "1.2", level: 2, type: "num",
    text: T`Qual è il più piccolo $n_0\in\mathbb N$ tale che $2^n>n^2$ per ogni $n\ge n_0$?`,
    answer: "5",
    hints: [T`Prova i primi valori: $n=1,2,3,4,5$. Attenzione: per $n=1$ la disuguaglianza vale, ma poi fallisce.`],
    solution: [T`$2^1>1$, ma $2^2=4=2^2$, $2^3=8<9$, $2^4=16=16$, $2^5=32>25$.`,
      T`Passo induttivo per $n\ge5$: $2^{n+1}=2\cdot2^n>2n^2\ge (n+1)^2$, perché $2n^2-(n+1)^2=n^2-2n-1>0$ per $n\ge3$.`,
      T`Quindi $n_0=5$.`] },

  { id: "1-7", sec: "1.2", level: 2, tag: "teoria", type: "mc", pool: ["teoria"],
    text: T`La disuguaglianza di Bernoulli afferma che, per ogni $n\in\mathbb N$ e ogni $x\ge-1$:`,
    options: [T`$(1+x)^n\ge 1+nx$`, T`$(1+x)^n\le 1+nx$`, T`$(1+x)^n\ge 1+x^n$`, T`$(1+x)^n\ge n x$`],
    correct: 0,
    solution: [T`$(1+x)^n\ge1+nx$ per $x\ge-1$. Per induzione: $(1+x)^{n+1}\ge(1+nx)(1+x)=1+(n+1)x+nx^2\ge1+(n+1)x$ (si usa $1+x\ge0$).`] },

  { id: "1-8", sec: "1.3", level: 1, type: "interval",
    text: T`Risolvere la disequazione $|x^2-4|<3x$.`,
    answer: "]1,4[",
    hints: [T`Distingui i casi $|x|\ge2$ e $|x|<2$; oppure osserva che serve $x>0$ e $-3x<x^2-4<3x$.`],
    solution: [T`Deve essere $3x>0$, e allora $|x^2-4|<3x\iff -3x<x^2-4<3x$.`,
      T`$x^2-3x-4<0\iff -1<x<4$; $\ x^2+3x-4>0\iff x<-4$ oppure $x>1$.`,
      T`Intersecando con $x>0$: $x\in\,]1,4[$.`] },

  { id: "1-9", sec: "1.3", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\sqrt{x+3}>x+1$.`,
    answer: "[-3,1[",
    solution: [T`Condizione di esistenza: $x\ge-3$.`,
      T`Se $x+1<0$, cioè $-3\le x<-1$, la disequazione è sempre vera (il primo membro è $\ge0$).`,
      T`Se $x\ge-1$ si può elevare al quadrato: $x+3>x^2+2x+1\iff x^2+x-2<0\iff -2<x<1$; quindi $-1\le x<1$.`,
      T`Unendo: $x\in[-3,1[$.`] },

  { id: "1-10", sec: "1.3", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\dfrac{x^2-1}{x-3}\ge0$.`,
    answer: "[-1,1] U ]3,+inf[",
    solution: [T`Numeratore $\ge0$ per $x\le-1$ o $x\ge1$; denominatore $>0$ per $x>3$.`,
      T`Studio del segno: positivo su $[-1,1]$ e su $]3,+\infty[$ (il punto $x=3$ è escluso).`] }
]);
