import { Exercise } from '../../types/curriculum';

export const MODULO_3_EXERCISES: Exercise[] = [
  {
    id: 'm3-e1',
    moduleId: 'mod-3',
    order: 1,
    title: 'Dichiarare un puntatore a int',
    type: 'concept',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Quale tra le seguenti dichiarazioni crea correttamente un puntatore `p` capace di contenere l’indirizzo di una variabile `int`?',
    learningObjective:
      'Riconoscere la sintassi di dichiarazione di un puntatore (tipo *nome).',
    memoryDiagram: {
      title: 'Concetto di puntatore',
      caption: 'Un puntatore è una variabile speciale che contiene un indirizzo di memoria.',
      nodes: [
        { id: 'x', name: 'x', type: 'int', address: '0x1000', value: '42', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'x',
        },
      ],
    },
    conceptOptions: [
      'int &p;',
      'int *p;',
      'pointer int p;',
      '*int p;',
    ],
    correctOptionIndex: 1,
    hints: [
      'In C si usa l’asterisco (*) tra il tipo base e il nome della variabile.',
      'Il simbolo & serve per ottenere l’indirizzo di una variabile esistente, non per dichiarare un puntatore.',
      'La forma corretta è int *p;.',
    ],
    solutionCode: `int *p;`,
    whyItWorks: {
      stepByStep: [
        'int *p; dichiara una variabile chiamata p il cui tipo è "puntatore a int".',
        'p non contiene un numero qualunque, ma l’indirizzo di memoria dove si trova un int.',
      ],
      keyStatements: [
        { code: 'int *p;', meaning: 'L’asterisco in fase di dichiarazione indica che p è un puntatore a int.' },
      ],
      newConcepts: [
        'Ogni cella di memoria RAM ha un indirizzo univoco (spesso scritto in esadecimale, es. 0x1000).',
      ],
      commonMistakes: [
        'Confondere * nella dichiarazione (crea il puntatore) con & (estrae un indirizzo).',
      ],
      alternativeExample: {
        title: 'Puntatore a double',
        code: `double *pd = NULL;`,
        note: 'Per puntare a un double si usa double *, inizializzato a NULL se non punta ancora a nulla.',
      },
    },
    commonErrorsSummary: ['Confondere & e *'],
  },
  {
    id: 'm3-e2',
    moduleId: 'mod-3',
    order: 2,
    title: 'Assegnare a p l’indirizzo di una variabile',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa il programma in modo che `p` punti alla variabile `x`, e poi stampa `1` se `p` contiene davvero lo stesso indirizzo di `x` (`p == &x`).',
    learningObjective:
      'Collegare un puntatore a una variabile usando l’operatore & (indirizzo di).',
    starterCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = ___;
    printf("Collegato: %d\\n", p == &x);
    return 0;
}
`,
    memoryDiagram: {
      title: 'Collegamento p = &x',
      caption: 'L’operatore & estrae l’indirizzo di x (0x1000) e lo salva dentro p.',
      nodes: [
        { id: 'x', name: 'x', type: 'int', address: '0x1000', value: '10', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'x',
        },
      ],
    },
    expectedOutputSummary: 'Collegato: 1',
    testCases: [
      { id: 'tc-1', label: 'Indirizzo uguale', stdin: '', expectedStdout: 'Collegato: 1' },
    ],
    hints: [
      'Vuoi che p contenga l’indirizzo di memoria di x.',
      'L’operatore unario "indirizzo di" in C è &.',
      'Completa con: int *p = &x;',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    printf("Collegato: %d\\n", p == &x);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'x è una variabile intera posizionata a un certo indirizzo (es. 0x1000).',
        '&x restituisce quell’indirizzo.',
        'int *p = &x; memorizza quell’indirizzo dentro p.',
      ],
      keyStatements: [
        { code: 'int *p = &x;', meaning: 'Inizializza il puntatore p con l’indirizzo di x.' },
      ],
      commonMistakes: [
        'Scrivere int *p = x; (assegna il valore 10 come indirizzo, sbagliato!).',
      ],
      alternativeExample: {
        title: 'Assegnamento separato',
        code: `int *p;\np = &x;`,
        note: 'Nota che dopo la dichiarazione si scrive p = &x, NON *p = &x.',
      },
    },
    commonErrorsSummary: ['Dimenticare & in p = &x'],
  },
  {
    id: 'm3-e3',
    moduleId: 'mod-3',
    order: 3,
    title: 'Stampare il valore puntato (*p)',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un intero `n` da input, crea un puntatore `int *p = &n;` e stampa il valore contenuto in `n` accedendovi **tramite il puntatore** (`*p`).',
    learningObjective:
      'Usare l’operatore di dereferenziazione * per leggere il contenuto della cella puntata.',
    starterCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *p = &n;
    // Stampa il valore puntato da p
    
    return 0;
}
`,
    sampleInput: '42',
    expectedOutputSummary: '42',
    testCases: [
      { id: 'tc-1', label: 'n = 42', stdin: '42', expectedStdout: '42' },
      { id: 'tc-2', label: 'n = -7', stdin: '-7', expectedStdout: '-7' },
    ],
    hints: [
      'p da solo contiene l’indirizzo; per seguire la freccia e leggere il numero dentro n serve *p.',
      'Passa *p a printf con %d.',
      'Scrivi: printf("%d\\n", *p);',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *p = &n;
    printf("%d\\n", *p);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'p contiene l’indirizzo di n.',
        'L’espressione *p significa "vai all’indirizzo contenuto in p e leggi l’intero che c’è lì".',
        'Quindi *p vale esattamente quanto n.',
      ],
      keyStatements: [
        { code: '*p', meaning: 'Dereferenziazione: segue la freccia dal puntatore alla variabile puntata.' },
      ],
      commonMistakes: [
        'Stampare p con %d al posto di *p.',
      ],
      alternativeExample: {
        title: 'Leggere con scanf tramite puntatore',
        code: `int n;\nint *p = &n;\nscanf("%d", p);`,
        note: 'Dato che p contiene già l’indirizzo di n, a scanf si passa direttamente p senza &!',
      },
    },
    commonErrorsSummary: ['Dimenticare * quando si vuole il valore puntato'],
  },
  {
    id: 'm3-e4',
    moduleId: 'mod-3',
    order: 4,
    title: 'Tracciamento visivo: p, *p e &a',
    type: 'memory',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Osserva il diagramma della memoria dopo l’esecuzione di:\n`int a = 25;`\n`int *p = &a;`\nRispondi alle domande confrontando `p`, `*p` e `&a`.',
    learningObjective:
      'Distinguere chiaramente tra nome variabile, indirizzo (&a), valore del puntatore (p) e valore dereferenziato (*p).',
    displayCode: `int a = 25;
int *p = &a;`,
    memoryDiagram: {
      title: 'Mappa Stack: a e puntatore p',
      caption: 'La freccia collega p (cella 0x1008) alla variabile a (cella 0x1000).',
      nodes: [
        { id: 'a', name: 'a', type: 'int', address: '0x1000', value: '25', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'a',
        },
      ],
    },
    memoryQuestions: [
      {
        prompt: 'Qual è il valore dell’espressione p?',
        options: ['25', '0x1000', '0x1008'],
        correctIndex: 1,
      },
      {
        prompt: 'Qual è il valore dell’espressione *p?',
        options: ['25', '0x1000', '0x1008'],
        correctIndex: 0,
      },
      {
        prompt: 'Qual è l’indirizzo proprio della variabile puntatore p (&p)?',
        options: ['25', '0x1000', '0x1008'],
        correctIndex: 2,
      },
    ],
    hints: [
      'Guarda cosa è scritto dentro la scatola di p: quello è il valore di p (e coincide con &a).',
      'Segui la freccia da p fino ad a per sapere quanto vale *p.',
      'Anche p stesso occupa una cella di memoria propria: l’indirizzo sopra la scatola di p è &p (0x1008).',
    ],
    solutionCode: `p == 0x1000 (&a), *p == 25 (a), &p == 0x1008`,
    whyItWorks: {
      stepByStep: [
        'a risiede all’indirizzo 0x1000 e contiene 25.',
        'p risiede all’indirizzo 0x1008 e contiene l’indirizzo 0x1000.',
        'Quindi p == &a (0x1000), mentre *p segue l’indirizzo 0x1000 e trova 25.',
      ],
      keyStatements: [
        { code: 'p == &a', meaning: 'Il contenuto del puntatore è l’indirizzo della variabile.' },
        { code: '*p == a', meaning: 'Dereferenziare p equivale ad accedere direttamente ad a.' },
      ],
      commonMistakes: [
        'Confondere l’indirizzo contenuto in p (0x1000) con l’indirizzo di p stesso (0x1008).',
      ],
      alternativeExample: {
        title: 'Verifica in C',
        code: `printf("p=%p &a=%p *p=%d\\n", (void*)p, (void*)&a, *p);`,
        note: 'In C %p stampa gli indirizzi in esadecimale.',
      },
    },
    commonErrorsSummary: ['Confondere p, *p e &p'],
  },
  {
    id: 'm3-e5',
    moduleId: 'mod-3',
    order: 5,
    title: 'Modificare una variabile tramite puntatore',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Data `int x = 10;` e `int *p = &x;`, raddoppia il valore di `x` modificando **solo `*p`** (senza scrivere `x = ...`), poi stampa `x`.',
    learningObjective:
      'Usare *p sul lato sinistro di un assegnamento per scrivere in una variabile indirettamente.',
    starterCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    // Raddoppia il valore puntato da p
    
    printf("%d\\n", x);
    return 0;
}
`,
    memoryDiagram: {
      title: 'Scrittura indiretta con *p',
      caption: 'Scrivendo *p = *p * 2, la freccia porta alla cella di x che diventa 20.',
      nodes: [
        { id: 'x', name: 'x', type: 'int', address: '0x1000', value: '10 → 20', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'x',
        },
      ],
    },
    expectedOutputSummary: '20',
    testCases: [
      { id: 'tc-1', label: 'x diventa 20', stdin: '', expectedStdout: '20' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\*p\s*(=|\*=)/,
        message: 'Devi modificare x indirettamente tramite *p (es. *p = *p * 2; o *p *= 2;), non scrivendo direttamente x = 20.',
      },
    ],
    hints: [
      'p punta già a x: per leggere o scrivere il valore dentro x devi dereferenziare con *p.',
      'Scrivere *p = ... modifica la cella puntata da p anziché l’indirizzo contenuto in p.',
      'Puoi scrivere *p = *p * 2; oppure la forma abbreviata *p *= 2;.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = *p * 2;
    printf("%d\\n", x);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        '*p legge il valore attuale nella cella 0x1000 (10).',
        'Lo moltiplica per 2 ottenendo 20.',
        'L’assegnamento *p = 20 scrive 20 nella cella 0x1000, cioè dentro x!',
      ],
      keyStatements: [
        { code: '*p *= 2;', meaning: 'Modifica indiretta della variabile puntata.' },
      ],
      commonMistakes: [
        'Scrivere p = p * 2; (modifica l’indirizzo invece del valore e non compila!).',
      ],
      alternativeExample: {
        title: 'Incremento con puntatore',
        code: `(*p)++;`,
        note: 'Attenta alle parentesi: (*p)++ incrementa il valore puntato; *p++ sposterebbe il puntatore!',
      },
    },
    commonErrorsSummary: ['Dimenticare * quando si vuole modificare il valore'],
  },
  {
    id: 'm3-e6',
    moduleId: 'mod-3',
    order: 6,
    title: 'Previsione output: due puntatori alla stessa variabile',
    type: 'predict',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Analizza il codice riga per riga: due puntatori `p` e `q` puntano entrambi a variabili diverse e poi vengono riassegnati. Cosa stampa il programma?',
    learningObjective:
      'Tracciare modifiche di valore (*p = ...) vs cambi di destinazione (p = q).',
    displayCode: `#include <stdio.h>

int main(void) {
    int a = 3, b = 7;
    int *p = &a;
    int *q = &b;
    *p = *q + 2;
    q = p;
    *q = 15;
    printf("%d %d\\n", a, b);
    return 0;
}`,
    memoryDiagram: {
      title: 'Stato finale dopo q = p',
      caption: 'Dopo q = p, entrambi i puntatori puntano ad a.',
      nodes: [
        { id: 'a', name: 'a', type: 'int', address: '0x1000', value: '15', zone: 'stack' },
        { id: 'b', name: 'b', type: 'int', address: '0x1004', value: '7', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'a',
        },
        {
          id: 'q',
          name: 'q',
          type: 'int *',
          address: '0x1010',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'a',
        },
      ],
    },
    expectedPrediction: '15 7',
    expectedOutputSummary: '15 7',
    hints: [
      '*p = *q + 2 mette 7 + 2 = 9 dentro a. Fin qui a = 9, b = 7.',
      'q = p NON cambia nessun valore: fa puntare q alla stessa cella di p (cioè a!).',
      'Poi *q = 15 scrive 15 nella cella puntata da q, che ora è a. b non viene più toccata!',
    ],
    solutionCode: `15 7`,
    whyItWorks: {
      stepByStep: [
        'p punta ad a (3), q punta a b (7).',
        '*p = *q + 2 assegna ad a il valore 7 + 2 = 9.',
        'q = p copia l’indirizzo contenuto in p dentro q: ora sia p che q puntano ad a.',
        '*q = 15 modifica la variabile puntata da q (a), portandola a 15. b resta 7.',
      ],
      keyStatements: [
        { code: 'q = p;', meaning: 'Sposta la freccia di q sullo stesso bersaglio di p.' },
      ],
      commonMistakes: [
        'Confondere q = p (sposta la freccia) con *q = *p (copia il valore).',
      ],
      alternativeExample: {
        title: 'Copia del valore invece della freccia',
        code: `*q = *p; // ora b diventa uguale ad a`,
        note: 'Con gli asterischi copi il numero; senza asterischi copi l’indirizzo.',
      },
    },
    commonErrorsSummary: ['Confondere q = p con *q = *p'],
  },
  {
    id: 'm3-e7',
    moduleId: 'mod-3',
    order: 7,
    title: 'Individuare un errore di dereferenziazione',
    type: 'debug',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Questo programma dovrebbe impostare `x` a `50` tramite il puntatore `p`, ma contiene un grave errore (puntatore non inizializzato / uso errato di `*`). Correggilo affinché stampi `50`.',
    learningObjective:
      'Ricordare che un puntatore va sempre inizializzato con un indirizzo valido prima di usare *p.',
    starterCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p;
    *p = 50;
    printf("%d\\n", x);
    return 0;
}
`,
    memoryDiagram: {
      title: 'Puntatore selvatico (non inizializzato)',
      caption: 'Senza p = &x, p punta a un indirizzo casuale non valido!',
      nodes: [
        { id: 'x', name: 'x', type: 'int', address: '0x1000', value: '10', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '???',
          zone: 'stack',
          isUninitialized: true,
        },
      ],
    },
    expectedOutputSummary: '50',
    testCases: [
      { id: 'tc-1', label: 'x vale 50', stdin: '', expectedStdout: '50' },
    ],
    hints: [
      'Guarda int *p;: a quale indirizzo punta p subito dopo essere stato dichiarato?',
      'A nessuno! È un puntatore non inizializzato: scrivere *p = 50 tenta di scrivere in un indirizzo casuale.',
      'Aggiungi p = &x; (oppure int *p = &x;) prima di *p = 50;.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = 50;
    printf("%d\\n", x);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Un puntatore appena dichiarato contiene spazzatura (indirizzo casuale).',
        'Collegandolo con p = &x gli diamo una destinazione valida in memoria.',
        'Solo dopo è sicuro fare *p = 50.',
      ],
      keyStatements: [
        { code: 'int *p = &x;', meaning: 'Inizializza sempre il puntatore prima di dereferenziarlo.' },
      ],
      commonMistakes: [
        'Dereferenziare un puntatore non inizializzato o NULL (Segmentation Fault).',
      ],
      alternativeExample: {
        title: 'Controllo difensivo',
        code: `int *p = NULL;\nif (p != NULL) *p = 50;`,
        note: 'Inizializzare a NULL aiuta a prevenire accessi accidentali.',
      },
    },
    commonErrorsSummary: ['Dereferenziare puntatore non inizializzato'],
  },
  {
    id: 'm3-e8',
    moduleId: 'mod-3',
    order: 8,
    title: 'Passaggio per valore vs indirizzo: prevedi l’output',
    type: 'predict',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Confronta le due funzioni `aggiungiCopia` e `aggiungiVera`. Quale sarà l’output esatto?',
    learningObjective:
      'Capire la differenza pratica tra passare una variabile per valore e passarne l’indirizzo.',
    displayCode: `#include <stdio.h>

void aggiungiCopia(int n) {
    n = n + 5;
}

void aggiungiVera(int *n) {
    *n = *n + 5;
}

int main(void) {
    int a = 10, b = 10;
    aggiungiCopia(a);
    aggiungiVera(&b);
    printf("%d %d\\n", a, b);
    return 0;
}`,
    expectedPrediction: '10 15',
    expectedOutputSummary: '10 15',
    hints: [
      'aggiungiCopia(a) riceve una copia di 10: la variabile a del main resta intatta.',
      'aggiungiVera(&b) riceve l’indirizzo di b e modifica *n, cioè direttamente b nel main.',
      'Quindi a rimane 10 e b diventa 15.',
    ],
    solutionCode: `10 15`,
    whyItWorks: {
      stepByStep: [
        'aggiungiCopia lavora su una copia locale che viene distrutta al return.',
        'aggiungiVera riceve &b nel puntatore n, quindi *n accede alla cella originale di b nel main.',
        'a rimane 10, b diventa 15.',
      ],
      keyStatements: [
        { code: 'aggiungiVera(&b);', meaning: 'Passa l’indirizzo di b in modo che la funzione possa modificarlo.' },
      ],
      commonMistakes: [
        'Passare b invece di &b a una funzione che aspetta int *.',
      ],
      alternativeExample: {
        title: 'Azzera variabile',
        code: `void azzera(int *p) { *p = 0; }`,
        note: 'Ogni funzione che deve modificare una variabile del chiamante riceve un puntatore.',
      },
    },
    commonErrorsSummary: ['Dimenticare che il passaggio di valore non modifica il chiamante'],
  },
  {
    id: 'm3-e9',
    moduleId: 'mod-3',
    order: 9,
    title: 'Scambiare due variabili tramite puntatori nel main',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Leggi due interi `a` e `b`. Crea `int *pa = &a;` e `int *pb = &b;` e scambia i valori di `a` e `b` usando **solo `*pa` e `*pb`** e una variabile temporanea `tmp`. Stampa `a` e `b` separati da spazio.',
    learningObjective:
      'Applicare la tecnica dello scambio (swap) attraverso i puntatori.',
    starterCode: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int *pa = &a;
    int *pb = &b;
    // Scambia usando *pa e *pb
    
    printf("%d %d\\n", a, b);
    return 0;
}
`,
    sampleInput: '4 9',
    expectedOutputSummary: '9 4',
    testCases: [
      { id: 'tc-1', label: 'Scambia 4 e 9', stdin: '4 9', expectedStdout: '9 4' },
      { id: 'tc-2', label: 'Scambia -1 e 12', stdin: '-1 12', expectedStdout: '12 -1' },
    ],
    hints: [
      'Salva il valore puntato da pa in int tmp = *pa;.',
      'Copia *pb dentro *pa: *pa = *pb;.',
      'Infine metti tmp dentro *pb: *pb = tmp;.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int *pa = &a;
    int *pb = &b;
    int tmp = *pa;
    *pa = *pb;
    *pb = tmp;
    printf("%d %d\\n", a, b);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'tmp salva il valore originale di a (*pa).',
        '*pa = *pb sovrascrive a con il valore di b.',
        '*pb = tmp scrive il vecchio valore di a dentro b.',
      ],
      keyStatements: [
        { code: 'int tmp = *pa; *pa = *pb; *pb = tmp;', meaning: 'Scambio dei contenuti nelle celle puntate.' },
      ],
      commonMistakes: [
        'Scambiare i puntatori (pa = pb) invece dei valori (*pa = *pb): scambiando solo le frecce, a e b non cambiano!',
      ],
      alternativeExample: {
        title: 'Cosa succede scambiando solo pa e pb',
        code: `int *t = pa; pa = pb; pb = t; // a e b restano invariati!`,
        note: 'Attenta: quello cambia dove guardano pa e pb, non i valori in a e b.',
      },
    },
    commonErrorsSummary: ['Scambiare i puntatori invece dei valori dereferenziati'],
  },
  {
    id: 'm3-e10',
    moduleId: 'mod-3',
    order: 10,
    title: 'Scrivere la funzione scambia()',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Implementa la funzione `void scambia(int *a, int *b)` che scambia il contenuto delle due variabili puntate. Nel `main`, leggi `x` e `y`, chiama `scambia(&x, &y)` e stampa `x` e `y` separati da spazio.',
    learningObjective:
      'Scrivere una delle funzioni più classiche e chieste negli esami di C: scambia per indirizzo.',
    starterCode: `#include <stdio.h>

// Scrivi qui void scambia(int *a, int *b)

int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    // Chiama scambia(&x, &y)
    
    printf("%d %d\\n", x, y);
    return 0;
}
`,
    sampleInput: '10 25',
    expectedOutputSummary: '25 10',
    testCases: [
      { id: 'tc-1', label: '10 e 25', stdin: '10 25', expectedStdout: '25 10' },
      { id: 'tc-2', label: '0 e -5', stdin: '0 -5', expectedStdout: '-5 0' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bvoid\s+scambia\s*\(/,
        message: 'Devi definire la funzione void scambia(int *a, int *b).',
      },
      {
        pattern: /\bscambia\s*\(\s*&/,
        message: 'Nel main devi chiamare scambia(&x, &y) passando gli indirizzi con &.',
      },
    ],
    hints: [
      'I parametri sono due puntatori: int *a e int *b.',
      'Dentro la funzione usa int tmp = *a; *a = *b; *b = tmp;.',
      'Nel main passa gli indirizzi: scambia(&x, &y);.',
    ],
    solutionCode: `#include <stdio.h>

void scambia(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    scambia(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'scambia(&x, &y) riceve gli indirizzi di x e y nei puntatori locali a e b.',
        '*a accede alla cella x nel main, *b accede alla cella y nel main.',
        'Lo scambio tramite tmp modifica permanentemente x e y.',
      ],
      keyStatements: [
        { code: 'scambia(&x, &y);', meaning: 'Passa entrambi gli indirizzi per consentire alla funzione di modificare due variabili.' },
      ],
      commonMistakes: [
        'Scrivere int *tmp = *a; (tmp deve essere int, non int *!).',
        'Chiamare scambia(x, y) senza &.',
      ],
      alternativeExample: {
        title: 'Scambia per double',
        code: `void scambiaDouble(double *a, double *b) { double t = *a; *a = *b; *b = t; }`,
        note: 'Il tipo di tmp deve sempre corrispondere al tipo puntato.',
      },
    },
    commonErrorsSummary: ['Dichiarare tmp come int* invece di int', 'Dimenticare & nella chiamata'],
  },
  {
    id: 'm3-e11',
    moduleId: 'mod-3',
    order: 11,
    title: 'Primo elemento di un array tramite puntatore',
    type: 'memory',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'In C, il nome di un array (es. `v`) equivale all’indirizzo del suo primo elemento (`&v[0]`). Osserva il diagramma per `int v[3] = {10, 20, 30}; int *p = v;` e rispondi.',
    learningObjective:
      'Comprendere l’equivalenza tra il nome dell’array v e &v[0].',
    displayCode: `int v[3] = {10, 20, 30};
int *p = v;`,
    memoryDiagram: {
      title: 'Array v e puntatore p',
      caption: 'v[0], v[1], v[2] occupano celle contigue; p punta all’inizio (v[0]).',
      nodes: [
        { id: 'v0', name: 'v[0]', type: 'int', address: '0x1000', value: '10', zone: 'stack' },
        { id: 'v1', name: 'v[1]', type: 'int', address: '0x1004', value: '20', zone: 'stack' },
        { id: 'v2', name: 'v[2]', type: 'int', address: '0x1008', value: '30', zone: 'stack' },
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1010',
          value: '0x1000',
          zone: 'stack',
          pointsToId: 'v0',
        },
      ],
    },
    memoryQuestions: [
      {
        prompt: 'Quanto vale *p subito dopo int *p = v;?',
        options: ['10', '20', '0x1000'],
        correctIndex: 0,
      },
      {
        prompt: 'Quanto vale *(p + 1)?',
        options: ['11', '20', '30'],
        correctIndex: 1,
      },
    ],
    hints: [
      'Il nome di un array (v) equivale all’indirizzo del suo primo elemento (&v[0]).',
      'p punta a v[0] (0x1000), quindi *p legge il valore dentro v[0].',
      'Sommando 1 a un puntatore a int (p + 1), ci si sposta all’int successivo in memoria, quindi *(p + 1) vale v[1]!',
    ],
    solutionCode: `*p == 10, *(p + 1) == 20`,
    whyItWorks: {
      stepByStep: [
        'int *p = v; è identico a scrivere int *p = &v[0];.',
        '*p legge il primo elemento (10).',
        'p + 1 avanza di un intero (4 byte, da 0x1000 a 0x1004), quindi *(p + 1) vale 20.',
      ],
      keyStatements: [
        { code: '*(p + 1)', meaning: 'Aritmetica dei puntatori: si sposta di 1 elemento e dereferenzia.' },
      ],
      commonMistakes: [
        'Scrivere *p + 1 (che somma 1 al valore 10 dando 11) invece di *(p + 1) (che prende l’elemento successivo!).',
      ],
      alternativeExample: {
        title: 'Uso di p[1]',
        code: `printf("%d\\n", p[1]); // Stampa 20`,
        note: 'In C, p[i] è letteralmente una scorciatoia per *(p + i).',
      },
    },
    commonErrorsSummary: ['Confondere *p + 1 con *(p + 1)'],
  },
  {
    id: 'm3-e12',
    moduleId: 'mod-3',
    order: 12,
    title: 'Secondo elemento con aritmetica dei puntatori',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Dato `int v[4] = {100, 200, 300, 400};` e `int *p = v;`, modifica il **secondo** elemento (`200` -> `999`) usando l’aritmetica dei puntatori `*(p + 1)`, poi stampa `v[1]`.',
    learningObjective:
      'Usare *(p + k) anche in scrittura per modificare un elemento specifico di un array.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[4] = {100, 200, 300, 400};
    int *p = v;
    // Modifica il secondo elemento tramite *(p + 1)
    
    printf("%d\\n", v[1]);
    return 0;
}
`,
    expectedOutputSummary: '999',
    testCases: [
      { id: 'tc-1', label: 'v[1] diventa 999', stdin: '', expectedStdout: '999' },
    ],
    hints: [
      'In C gli indici partono da 0: il primo elemento ha offset 0 (p + 0), il secondo ha offset 1 (p + 1).',
      'Usa le parentesi tonde attorno a p + 1 prima dell’asterisco: *(p + 1) rappresenta v[1].',
      'Scrivi *(p + 1) = 999; prima della printf.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[4] = {100, 200, 300, 400};
    int *p = v;
    *(p + 1) = 999;
    printf("%d\\n", v[1]);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'p contiene l’indirizzo di v[0].',
        'p + 1 calcola l’indirizzo di v[1].',
        '*(p + 1) = 999 scrive 999 proprio nella cella di v[1].',
      ],
      keyStatements: [
        { code: '*(p + 1) = 999;', meaning: 'Equivale esattamente a v[1] = 999;.' },
      ],
      commonMistakes: [
        'Scrivere *(p + 2) pensando che il secondo elemento sia all’indice 2.',
      ],
      alternativeExample: {
        title: 'Spostare il puntatore con p++',
        code: `p++;\n*p = 999;`,
        note: 'Incrementare p fa sì che la freccia di p si sposti su v[1].',
      },
    },
    commonErrorsSummary: ['Errore di indice: secondo elemento è indice 1'],
  },
  {
    id: 'm3-e13',
    moduleId: 'mod-3',
    order: 13,
    title: 'Stampare un array usando *(p + i)',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Dato `int v[5] = {2, 4, 6, 8, 10};` e `int *p = v;`, usa un ciclo `for` e la notazione `*(p + i)` (senza parentesi quadre `[ ]` dentro al `for`) per stampare tutti gli elementi separati da spazio.',
    learningObjective:
      'Scansionare un intero array attraverso un puntatore e un offset i.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5] = {2, 4, 6, 8, 10};
    int *p = v;
    // Stampa tutti gli elementi usando *(p + i)
    
    return 0;
}
`,
    expectedOutputSummary: '2 4 6 8 10',
    testCases: [
      { id: 'tc-1', label: 'Stampa con *(p+i)', stdin: '', expectedStdout: '2 4 6 8 10' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\*\(\s*p\s*\+/,
        message: 'Usa la notazione con aritmetica dei puntatori *(p + i) al posto di v[i].',
      },
    ],
    hints: [
      'Il ciclo scorre i da 0 a 4 (i < 5).',
      'Ad ogni passo stampa printf("%d ", *(p + i));.',
      'Ricorda printf("\\n"); dopo il ciclo.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5] = {2, 4, 6, 8, 10};
    int *p = v;
    for (int i = 0; i < 5; i++) {
        printf("%d ", *(p + i));
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'p rimane sempre puntato a v[0].',
        '*(p + 0), *(p + 1), ..., *(p + 4) accedono in sequenza a tutte le 5 celle.',
      ],
      keyStatements: [
        { code: '*(p + i)', meaning: 'Identico a v[i], molto usato quando una funzione riceve int *v.' },
      ],
      commonMistakes: [
        'Scrivere *p + i (che sommerebbe i al primo elemento 2, stampando 2 3 4 5 6!).',
      ],
      alternativeExample: {
        title: 'Puntatore mobile',
        code: `for (int *q = v; q < v + 5; q++) printf("%d ", *q);`,
        note: 'Anche confrontare puntatori q < v + 5 è valido in C.',
      },
    },
    commonErrorsSummary: ['Dimenticare le parentesi scrivendo *p + i'],
  },
  {
    id: 'm3-e14',
    moduleId: 'mod-3',
    order: 14,
    title: 'Completare funzione con parametri puntatore',
    type: 'complete',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Completa la funzione `minMax` che riceve un array `v` lungo `n` e restituisce sia il minimo sia il massimo tramite due puntatori `min` e `max`.',
    learningObjective:
      'Usare parametri puntatore come "valori di ritorno multipli" da una funzione C.',
    starterCode: `#include <stdio.h>

void minMax(int v[], int n, int *min, int *max) {
    *min = v[0];
    *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) ___ = v[i];
        if (v[i] > *max) ___ = v[i];
    }
}

int main(void) {
    int dati[5] = {12, 4, 29, 7, 18};
    int lo, hi;
    minMax(dati, 5, ___, ___);
    printf("Min: %d, Max: %d\\n", lo, hi);
    return 0;
}
`,
    expectedOutputSummary: 'Min: 4, Max: 29',
    testCases: [
      { id: 'tc-1', label: 'Min 4, Max 29', stdin: '', expectedStdout: 'Min: 4, Max: 29' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bminMax\s*\(/,
        message: 'Completa e chiama la funzione minMax.',
      },
    ],
    hints: [
      'Dentro minMax devi scrivere nei bersagli puntati: *min e *max.',
      'Nel main devi passare gli indirizzi di lo e hi usando &.',
      'Completa con *min, *max, &lo, &hi.',
    ],
    solutionCode: `#include <stdio.h>

void minMax(int v[], int n, int *min, int *max) {
    *min = v[0];
    *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}

int main(void) {
    int dati[5] = {12, 4, 29, 7, 18};
    int lo, hi;
    minMax(dati, 5, &lo, &hi);
    printf("Min: %d, Max: %d\\n", lo, hi);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'In C una funzione può fare return di un solo valore.',
        'Passando &lo e &hi, minMax scrive due risultati direttamente nelle variabili del main.',
      ],
      keyStatements: [
        { code: 'minMax(dati, 5, &lo, &hi);', meaning: 'Schema fondamentale in C per restituire più risultati da una funzione.' },
      ],
      commonMistakes: [
        'Scrivere min = v[i] senza * (modificherebbe il puntatore locale, non lo/hi!).',
      ],
      alternativeExample: {
        title: 'Divisione con quoziente e resto',
        code: `void divMod(int a, int b, int *q, int *r) { *q = a / b; *r = a % b; }`,
        note: 'Altro esempio classico di output multipli tramite puntatori.',
      },
    },
    commonErrorsSummary: ['Dimenticare * dentro la funzione o & nella chiamata'],
  },
  {
    id: 'm3-e15',
    moduleId: 'mod-3',
    order: 15,
    title: 'Media di un array tramite puntatore al risultato',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 40,
    description:
      'Scrivi la funzione `void calcolaMedia(double *v, int n, double *ris)` che calcola la media degli `n` elementi di `v` e salva il risultato in `*ris`. Nel `main`, leggi `4` double, chiama `calcolaMedia` e stampa il risultato con `%.2f`.',
    learningObjective:
      'Integrare passaggio di array come puntatore e scrittura del risultato tramite puntatore.',
    starterCode: `#include <stdio.h>

// Scrivi qui void calcolaMedia(double *v, int n, double *ris)

int main(void) {
    double a[4];
    for (int i = 0; i < 4; i++) scanf("%lf", &a[i]);
    double media = 0.0;
    // Chiama calcolaMedia e stampa media con %.2f
    
    return 0;
}
`,
    sampleInput: '2.0 4.0 6.0 8.0',
    expectedOutputSummary: '5.00',
    testCases: [
      { id: 'tc-1', label: 'Media 5.00', stdin: '2.0 4.0 6.0 8.0', expectedStdout: '5.00' },
      { id: 'tc-2', label: 'Media 3.25', stdin: '1.0 2.0 4.0 6.0', expectedStdout: '3.25' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bvoid\s+calcolaMedia\s*\(/,
        message: 'Devi implementare la funzione void calcolaMedia(double *v, int n, double *ris).',
      },
    ],
    hints: [
      'Dentro calcolaMedia usa un accumulatore locale double somma = 0.0;.',
      'Scorri con *(v + i) oppure v[i] da 0 a n-1.',
      'Alla fine scrivi *ris = somma / n; e nel main passa calcolaMedia(a, 4, &media);.',
    ],
    solutionCode: `#include <stdio.h>

void calcolaMedia(double *v, int n, double *ris) {
    double somma = 0.0;
    for (int i = 0; i < n; i++) {
        somma += *(v + i);
    }
    *ris = somma / n;
}

int main(void) {
    double a[4];
    for (int i = 0; i < 4; i++) scanf("%lf", &a[i]);
    double media = 0.0;
    calcolaMedia(a, 4, &media);
    printf("%.2f\\n", media);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'double *v riceve l’indirizzo di a[0].',
        'double *ris riceve l’indirizzo di media (&media).',
        '*ris = somma / n scrive il risultato direttamente nella variabile media del main.',
      ],
      keyStatements: [
        { code: '*ris = somma / n;', meaning: 'Salva il risultato calcolato all’indirizzo puntato da ris.' },
      ],
      commonMistakes: [
        'Usare %lf in printf invece di %.2f (anche se %f/%lf in printf funzionano, in scanf serve sempre %lf).',
      ],
      alternativeExample: {
        title: 'Media e varianza insieme',
        code: `void stats(double *v, int n, double *media, double *var)`,
        note: 'Questo schema è esattamente quello usato nei laboratori di analisi dati!',
      },
    },
    commonErrorsSummary: ['Dimenticare &media nella chiamata'],
  },
];
