// Capitoli dell'eserciziario (programma di Analisi Matematica 1, CdL in Matematica).
// Ogni esercizio sta in data/capNN.js e indica la sezione nel campo `sec`.
// Il campo `pool` dice in quali simulazioni d'esame può essere estratto.
window.CAPITOLI = [
  { num: 1, title: "Numeri reali, estremo superiore, induzione", sections: {
    "1.1": "Estremo superiore e inferiore",
    "1.2": "Principio di induzione",
    "1.3": "Disequazioni: un ripasso" } },
  { num: 2, title: "Insiemi di definizione", intro: "In ogni prova scritta c'è un dominio da determinare: si raccolgono tutte le condizioni (radici di indice pari, logaritmi, denominatori, $\\arcsin$/$\\arccos$, potenze a esponente reale) e si risolve il sistema.", sections: {
    "2.1": "Domini di base",
    "2.2": "Logaritmi, esponenziali e funzioni inverse",
    "2.3": "Domini dai compiti d'esame" } },
  { num: 3, title: "Limiti di successioni", sections: {
    "3.1": "Forme indeterminate algebriche",
    "3.2": "Il numero $e$ e i limiti notevoli",
    "3.3": "Criterio del rapporto e gerarchia degli infiniti",
    "3.4": "Teoria" } },
  { num: 4, title: "Limiti di funzioni", sections: {
    "4.1": "Limiti notevoli",
    "4.2": "Infiniti e infinitesimi",
    "4.3": "Limiti che non esistono e teoria" } },
  { num: 5, title: "Continuità e teoremi sulle funzioni continue", sections: {
    "5.1": "Continuità e punti di discontinuità",
    "5.2": "Teorema degli zeri, Weierstrass, valori intermedi",
    "5.3": "Uniforme continuità" } },
  { num: 6, title: "Derivate e teoremi del calcolo differenziale", sections: {
    "6.1": "Calcolo di derivate",
    "6.2": "Retta tangente e derivabilità",
    "6.3": "Rolle, Lagrange, monotonia",
    "6.4": "Teorema di de L'Hôpital" } },
  { num: 7, title: "Formula di Taylor e calcolo di limiti", intro: "Il primo esercizio di quasi ogni prova scritta: un limite per $x\\to0$ da calcolare con gli sviluppi di Mac Laurin. Conviene sviluppare prima il denominatore, per capire fino a quale ordine sviluppare il numeratore.", sections: {
    "7.1": "Sviluppi di Mac Laurin",
    "7.2": "Ordine di infinitesimo",
    "7.3": "Limiti con gli sviluppi",
    "7.4": "Limiti dai compiti d'esame" } },
  { num: 8, title: "Studio di funzione", sections: {
    "8.1": "Estremi e asintoti",
    "8.2": "Studi di funzione completi",
    "8.3": "Studi di funzione dai compiti d'esame" } },
  { num: 9, title: "Integrali indefiniti", sections: {
    "9.1": "Integrali immediati e per sostituzione",
    "9.2": "Integrazione per parti",
    "9.3": "Funzioni razionali",
    "9.4": "Integrali dai compiti d'esame" } },
  { num: 10, title: "Integrali definiti e funzione integrale", sections: {
    "10.1": "Calcolo di integrali definiti e aree",
    "10.2": "Funzione integrale e teorema fondamentale",
    "10.3": "Integrali dai compiti d'esame" } },
  { num: 11, title: "Integrali impropri", sections: {
    "11.1": "Calcolo di integrali impropri",
    "11.2": "Criteri di sommabilità" } },
  { num: 12, title: "Serie numeriche", sections: {
    "12.1": "Serie geometriche e telescopiche",
    "12.2": "Serie a termini positivi",
    "12.3": "Serie a segno alterno e convergenza assoluta",
    "12.4": "Serie dai compiti d'esame" } }
];

// Simulazioni: [titolo, pool, quanti esercizi]
window.SIMULAZIONI = [
  { key: "p1", title: "Prima prova intercorso", minuti: 120,
    desc: "Domini, limiti di successioni e di funzioni, una domanda di teoria.",
    items: [["1. Dominio", "dominio", 2], ["2. Limite di successione", "succ", 2], ["3. Limite di funzione", "limf", 2], ["4. Teoria", "teoria", 2]] },
  { key: "p2", title: "Seconda prova intercorso", minuti: 120,
    desc: "Limiti con gli sviluppi di Taylor e con de L'Hôpital, uno studio di funzione.",
    items: [["1. Limite (Taylor)", "taylor", 2], ["2. Limite (de L'Hôpital)", "hopital", 1], ["3. Studio di funzione", "studio", 1]] },
  { key: "p3", title: "Terza prova intercorso", minuti: 120,
    desc: "Integrali definiti e indefiniti, sommabilità, serie numeriche.",
    items: [["1. Integrale definito", "intdef", 1], ["2. Integrale indefinito", "intind", 1], ["3. Sommabilità", "improprio", 1], ["4. Serie", "serie", 2]] },
  { key: "scritto", title: "Prova scritta completa", minuti: 150,
    desc: "Come all'appello: limite, dominio, studio di funzione, integrale, serie.",
    items: [["1. Limite", "taylor", 1], ["2. Dominio", "dominio", 1], ["3. Studio di funzione", "studio", 1], ["4. Integrale", "intind", 1], ["5. Serie", "serie", 1]] }
];

window.ESERCIZI = {};
window.GENERATORI = [];
function capitolo(num, esercizi) { window.ESERCIZI[num] = esercizi; }
