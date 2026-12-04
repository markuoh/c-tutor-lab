import { Exercise } from '../../types/curriculum';

export const MODULO_4_EXERCISES: Exercise[] = [
  {
    id: 'm4-e1',
    moduleId: 'mod-4',
    order: 1,
    title: 'Allocare un singolo int con malloc',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa il programma per allocare dinamicamente nello Heap lo spazio per **un solo** `int` usando `malloc` e `sizeof(int)`, assegnagli `99`, stampalo e poi liberalo.',
    learningObjective:
      'Conoscere la sintassi base di malloc(sizeof(tipo)) e la libreria <stdlib.h>.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = (int *)___(sizeof(int));
    if (p == NULL) return 1;
    *p = 99;
    printf("%d\\n", *p);
    ___(p);
    return 0;
}
`,
    memoryDiagram: {
      title: 'Stack vs Heap per singolo int',
      caption: 'Il puntatore p vive nello Stack, ma punta a una cella allocata nello Heap.',
      nodes: [
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: '0x20000',
          zone: 'stack',
          pointsToId: 'h0',
        },
        {
          id: 'h0',
          name: '*p (heap)',
          type: 'int',
          address: '0x20000',
          value: '99',
          zone: 'heap',
        },
      ],
    },
    expectedOutputSummary: '99',
    testCases: [
      { id: 'tc-1', label: 'Allocazione singolo int', stdin: '', expectedStdout: '99' },
    ],
    hints: [
      'La funzione per allocare byte nello Heap è malloc.',
      'La funzione per restituire la memoria al sistema è free.',
      'Completa con malloc e free.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = (int *)malloc(sizeof(int));
    if (p == NULL) return 1;
    *p = 99;
    printf("%d\\n", *p);
    free(p);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'malloc(sizeof(int)) chiede al sistema operativo 4 byte liberi nello Heap.',
        'Controlliamo p == NULL per assicurarci che l’allocazione sia riuscita.',
        'Scriviamo 99 nella cella puntata (*p = 99), la stampiamo e poi chiamiamo free(p).',
      ],
      keyStatements: [
        { code: 'malloc(sizeof(int))', meaning: 'Alloca nello Heap esattamente i byte necessari per un int.' },
        { code: 'free(p);', meaning: 'Restituisce la memoria dinamica evitando memory leak.' },
      ],
      newConcepts: [
        'Stack: memoria automatica delle variabili locali. Heap: memoria dinamica gestita manualmente con malloc e free.',
      ],
      commonMistakes: [
        'Dimenticare #include <stdlib.h>.',
        'Dimenticare free(p) prima della fine del programma.',
      ],
      alternativeExample: {
        title: 'Senza cast esplicito in C',
        code: `int *p = malloc(sizeof *p);`,
        note: 'In C puro il cast (int *) è opzionale, ma spesso viene insegnato esplicitamente nei corsi.',
      },
    },
    commonErrorsSummary: ['Dimenticare stdlib.h o free(p)'],
  },
  {
    id: 'm4-e2',
    moduleId: 'mod-4',
    order: 2,
    title: 'Assegnare, stampare e liberare un double dinamico',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Alloca dinamicamente un `double` tramite `malloc`, leggi un valore reale da input direttamente nella cella allocata con `scanf("%lf", p)`, stampalo con `%.2f` e infine libera la memoria con `free(p)`.',
    learningObjective:
      'Gestire l’intero ciclo di vita (allocazione, controllo NULL, uso, free) di una variabile dinamica.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // Alloca un double, leggi, stampa %.2f, libera
    
    return 0;
}
`,
    sampleInput: '3.1415',
    expectedOutputSummary: '3.14',
    testCases: [
      { id: 'tc-1', label: 'Valore 3.1415', stdin: '3.1415', expectedStdout: '3.14' },
      { id: 'tc-2', label: 'Valore 9.81', stdin: '9.81', expectedStdout: '9.81' },
    ],
    hints: [
      'Alloca con double *p = (double *)malloc(sizeof(double));.',
      'Controlla if (p == NULL) return 1;.',
      'Nota che p è già un indirizzo: quindi scanf("%lf", p); non vuole &!',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    double *p = (double *)malloc(sizeof(double));
    if (p == NULL) return 1;
    scanf("%lf", p);
    printf("%.2f\\n", *p);
    free(p);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'malloc(sizeof(double)) riserva 8 byte nello Heap.',
        'scanf("%lf", p) scrive direttamente nell’indirizzo contenuto in p.',
        'printf("%.2f\\n", *p) stampa il valore, poi free(p) libera lo spazio.',
      ],
      keyStatements: [
        { code: 'scanf("%lf", p);', meaning: 'p contiene già l’indirizzo nello Heap, quindi non si mette &p!' },
      ],
      commonMistakes: [
        'Scrivere scanf("%lf", &p) (sovrascriverebbe il puntatore stesso invece della cella nello Heap!).',
      ],
      alternativeExample: {
        title: 'Mettere p = NULL dopo free',
        code: `free(p);\np = NULL;`,
        note: 'Ottima abitudine per evitare "dangling pointers".',
      },
    },
    commonErrorsSummary: ['Scrivere &p invece di p in scanf'],
  },
  {
    id: 'm4-e3',
    moduleId: 'mod-4',
    order: 3,
    title: 'Ciclo di vita della memoria dinamica',
    type: 'concept',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Cosa succede se un programma esegue `malloc` dentro un ciclo per 1000 volte senza mai chiamare `free`?',
    learningObjective:
      'Comprendere il concetto di memory leak (perdita di memoria).',
    conceptOptions: [
      'Il compilatore inserisce automaticamente free() alla fine di ogni giro',
      'Si verifica un memory leak: la memoria Heap rimane occupata e irraggiungibile',
      'Le variabili nello Heap si cancellano da sole appena finisce il ciclo for',
      'Il programma compila più velocemente',
    ],
    correctOptionIndex: 1,
    hints: [
      'Pensa alla differenza tra Stack (automatico) e Heap (gestito dal programmatore).',
      'A differenza dello Stack, la memoria allocata con malloc NON viene liberata automaticamente all’uscita dal blocco.',
      'Perdere il puntatore senza aver chiamato free() lascia la memoria bloccata e irraggiungibile (memory leak).',
    ],
    solutionCode: `Memory leak`,
    whyItWorks: {
      stepByStep: [
        'Ogni chiamata a malloc riserva nuova memoria nello Heap.',
        'Se sovrascrivi il puntatore al giro successivo senza fare free(), perdi l’unico modo per liberare il blocco precedente.',
        'Questo fenomeno si chiama Memory Leak.',
      ],
      keyStatements: [
        { code: 'Regola d’oro', meaning: 'Ad ogni malloc/calloc deve corrispondere esattamente una free.' },
      ],
      commonMistakes: [
        'Pensare che la memoria dinamica sparisca da sola come le variabili locali.',
      ],
      alternativeExample: {
        title: 'Uso corretto nel ciclo',
        code: `int *p = malloc(sizeof(int));\n// usa *p\nfree(p);`,
        note: 'Oppure alloca una sola volta prima del ciclo e libera dopo il ciclo.',
      },
    },
    commonErrorsSummary: ['Dimenticare la differenza tra Stack e Heap'],
  },
  {
    id: 'm4-e4',
    moduleId: 'mod-4',
    order: 4,
    title: 'Tracciamento memoria: Use-After-Free',
    type: 'memory',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Osserva lo stato della memoria dopo `free(p);` e rispondi alle domande sul ciclo di vita del blocco Heap.',
    learningObjective:
      'Riconoscere il pericolo dell’uso dopo free (dangling pointer) e come prevenirlo.',
    displayCode: `int *p = (int *)malloc(sizeof(int));
*p = 42;
free(p);
p = NULL;`,
    memoryDiagram: {
      title: 'Blocco liberato con free(p)',
      caption: 'Il blocco 0x20000 è stato restituito al sistema; p viene impostato a NULL.',
      nodes: [
        {
          id: 'p',
          name: 'p',
          type: 'int *',
          address: '0x1008',
          value: 'NULL',
          zone: 'stack',
          pointsToId: null,
        },
        {
          id: 'h0',
          name: 'ex-blocco',
          type: 'int',
          address: '0x20000',
          value: '42',
          zone: 'heap',
          isFreed: true,
        },
      ],
    },
    memoryQuestions: [
      {
        prompt: 'È valido leggere *p subito dopo free(p)?',
        options: [
          'Sì, contiene sempre 42',
          'No, è un errore grave (use-after-free)',
          'Sì, ma solo in lettura',
        ],
        correctIndex: 1,
      },
      {
        prompt: 'Perché si consiglia di scrivere p = NULL; subito dopo free(p);?',
        options: [
          'Per liberare altri 4 byte',
          'Per evitare che p punti ancora a memoria ormai liberata',
          'È obbligatorio per compilare con gcc',
        ],
        correctIndex: 1,
      },
    ],
    hints: [
      'Dopo free(p), quel blocco nello Heap viene restituito al sistema e non appartiene più al tuo programma.',
      'Leggere o scrivere tramite *p dopo free(p) è un bug grave chiamato use-after-free (puntatore pendente).',
      'Impostare p = NULL rende esplicito che p non punta più a nulla e previene crash da doppio free.',
    ],
    solutionCode: `Mai accedere a *p dopo free(p); impostare p = NULL.`,
    whyItWorks: {
      stepByStep: [
        'free(p) restituisce il blocco 0x20000 al gestore della memoria.',
        'Accedere a *p dopo free() produce comportamento indefinito (use-after-free).',
        'Scrivendo p = NULL, un eventuale controllo if (p != NULL) ci protegge.',
      ],
      keyStatements: [
        { code: 'free(p); p = NULL;', meaning: 'Pattern sicuro di rilascio della memoria dinamica.' },
      ],
      commonMistakes: [
        'Chiamare free(p) due volte sullo stesso puntatore senza averlo messo a NULL (double free).',
      ],
      alternativeExample: {
        title: 'free(NULL) è sicuro',
        code: `free(NULL); // In C non fa nulla e non dà errore!`,
        note: 'Proprio per questo mettere p = NULL evita anche i crash da doppio free.',
      },
    },
    commonErrorsSummary: ['Accedere alla memoria dopo free()'],
  },
  {
    id: 'm4-e5',
    moduleId: 'mod-4',
    order: 5,
    title: 'Allocare un array dinamico di 5 double',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Alloca dinamicamente un array `v` di `5` elementi `double` con `malloc`. Riempilo da input, stampa l’elemento all’indice `4` con `%.1f`, e libera la memoria.',
    learningObjective:
      'Allocare un array nello Heap con N * sizeof(tipo).',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // Alloca 5 double, leggi da input, stampa v[4], free
    
    return 0;
}
`,
    sampleInput: '1.0 2.0 3.0 4.0 5.5',
    expectedOutputSummary: '5.5',
    testCases: [
      { id: 'tc-1', label: 'Ultimo elemento 5.5', stdin: '1.0 2.0 3.0 4.0 5.5', expectedStdout: '5.5' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bsizeof\b/,
        message: 'Ricordati di usare sizeof(double) (o sizeof(*v)) dentro malloc.',
      },
      {
        pattern: /\bfree\s*\(/,
        message: 'Ricordati di liberare la memoria allocata chiamando free(v);.',
      },
    ],
    hints: [
      'La quantità di byte per 5 double è 5 * sizeof(double).',
      'Puoi usare v[i] esattamente come per un array statico!',
      'Ricorda il controllo NULL e free(v); alla fine.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    double *v = (double *)malloc(5 * sizeof(double));
    if (v == NULL) return 1;
    for (int i = 0; i < 5; i++) {
        scanf("%lf", &v[i]);
    }
    printf("%.1f\\n", v[4]);
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        '5 * sizeof(double) calcola 5 * 8 = 40 byte contigui nello Heap.',
        'v punta al primo double; v[i] equivale a *(v + i).',
        'Alla fine free(v) libera tutto il blocco di 5 elementi in una sola chiamata.',
      ],
      keyStatements: [
        { code: 'malloc(5 * sizeof(double))', meaning: 'Moltiplica sempre il numero di elementi per sizeof(tipo).' },
      ],
      commonMistakes: [
        'Scrivere malloc(5) invece di malloc(5 * sizeof(double)): allocherebbe solo 5 byte invece di 40!',
      ],
      alternativeExample: {
        title: 'Con sizeof(*v)',
        code: `double *v = malloc(5 * sizeof(*v));`,
        note: 'Scrivendo sizeof(*v) si evita di ripetere il tipo.',
      },
    },
    commonErrorsSummary: ['Dimenticare * sizeof(double) dentro malloc'],
  },
  {
    id: 'm4-e6',
    moduleId: 'mod-4',
    order: 6,
    title: 'Array di N interi definito dall’utente',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi da input un intero `N > 0`, alloca dinamicamente un array di `N` interi, leggi gli `N` interi e stampali in ordine inverso separati da spazio. Libera la memoria alla fine.',
    learningObjective:
      'Capire il motivo principale dell’allocazione dinamica: scegliere la dimensione N a tempo di esecuzione.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Alloca array di N int, leggi, stampa al contrario, free
    
    return 0;
}
`,
    sampleInput: '4 10 20 30 40',
    expectedOutputSummary: '40 30 20 10',
    testCases: [
      { id: 'tc-1', label: 'N = 4', stdin: '4 10 20 30 40', expectedStdout: '40 30 20 10' },
      { id: 'tc-2', label: 'N = 3', stdin: '3 7 8 9', expectedStdout: '9 8 7' },
    ],
    hints: [
      'Prima leggi N con scanf, poi chiama malloc(N * sizeof(int)).',
      'Leggi gli N elementi con for (int i = 0; i < N; i++).',
      'Stampa da i = N - 1 scendendo fino a i >= 0, e chiudi con free(v);.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int *v = (int *)malloc(N * sizeof(int));
    if (v == NULL) return 1;
    for (int i = 0; i < N; i++) {
        scanf("%d", &v[i]);
    }
    for (int i = N - 1; i >= 0; i--) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Non conosciamo N finché l’utente non lo inserisce con scanf.',
        'malloc(N * sizeof(int)) crea un array esattamente su misura.',
        'Dopo la stampa inversa, free(v) restituisce la memoria.',
      ],
      keyStatements: [
        { code: 'int *v = (int *)malloc(N * sizeof(int));', meaning: 'Dimensione decisa a runtime.' },
      ],
      commonMistakes: [
        'Chiamare malloc prima di aver letto N!',
      ],
      alternativeExample: {
        title: 'Controllo N <= 0',
        code: `if (N <= 0) return 1;`,
        note: 'Verificare sempre che N sia positivo prima di allocare.',
      },
    },
    commonErrorsSummary: ['Allocare prima di leggere N'],
  },
  {
    id: 'm4-e7',
    moduleId: 'mod-4',
    order: 7,
    title: 'Completare programma con calloc e free',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Completa il programma usando `calloc` per allocare `5` interi già inizializzati a `0`, aggiorna `v[2] = 7`, stampa tutti gli elementi e libera la memoria.',
    learningObjective:
      'Distinguere calloc(n, size) — che azzera tutta la memoria — da malloc(n * size).',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *v = (int *)___(5, sizeof(int));
    if (v == NULL) return 1;
    v[2] = 7;
    for (int i = 0; i < 5; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    ___(v);
    return 0;
}
`,
    expectedOutputSummary: '0 0 7 0 0',
    testCases: [
      { id: 'tc-1', label: 'Array azzerato con v[2]=7', stdin: '', expectedStdout: '0 0 7 0 0' },
    ],
    hints: [
      'calloc prende due argomenti separati da virgola: il numero di elementi e la dimensione di ciascuno.',
      'Tutti gli elementi non modificati saranno 0 automaticamente.',
      'Completa con calloc e free.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *v = (int *)calloc(5, sizeof(int));
    if (v == NULL) return 1;
    v[2] = 7;
    for (int i = 0; i < 5; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'calloc(5, sizeof(int)) alloca 5 interi e li imposta tutti a 0.',
        'Modificando solo v[2] = 7, gli altri rimangono 0.',
        'Alla fine free(v) libera il blocco.',
      ],
      keyStatements: [
        { code: 'calloc(n, sizeof(int))', meaning: 'Alloca n elementi e li inizializza a zero.' },
      ],
      commonMistakes: [
        'Passare un solo argomento a calloc (5 * sizeof(int)) invece di due argomenti separati da virgola.',
      ],
      alternativeExample: {
        title: 'Quando usare calloc',
        code: `int *conteggi = calloc(10, sizeof(int));`,
        note: 'Utilissima per istogrammi o contatori che devono partire da 0!',
      },
    },
    commonErrorsSummary: ['Passare 1 argomento invece di 2 a calloc'],
  },
  {
    id: 'm4-e8',
    moduleId: 'mod-4',
    order: 8,
    title: 'Individuare un errore in un programma con malloc',
    type: 'debug',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Questo programma legge `N`, prova ad allocare `N` interi e a stamparne la somma, ma contiene un bug grave nella chiamata a `malloc` (e manca anche la `free`). Correggi tutto.',
    learningObjective:
      'Riconoscere la mancanza di sizeof(int) in malloc e l’assenza di free().',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N = 4;
    int *v = (int *)malloc(N);
    if (v == NULL) return 1;
    int s = 0;
    for (int i = 0; i < N; i++) {
        v[i] = (i + 1) * 10;
        s += v[i];
    }
    printf("%d\\n", s);
    return 0;
}
`,
    expectedOutputSummary: '100',
    testCases: [
      { id: 'tc-1', label: 'Somma 10+20+30+40', stdin: '', expectedStdout: '100' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bsizeof\b/,
        message: 'Correggi la chiamata a malloc usando sizeof(int): malloc(N * sizeof(int)).',
      },
      {
        pattern: /\bfree\s*\(/,
        message: 'Manca la chiamata a free(v); prima del return finale.',
      },
    ],
    hints: [
      'malloc(N) alloca soltanto 4 BYTE, sufficienti per 1 solo int, non per 4 int!',
      'Moltiplica N per sizeof(int) dentro malloc.',
      'Aggiungi anche free(v); prima di return 0; per non avere memory leak.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N = 4;
    int *v = (int *)malloc(N * sizeof(int));
    if (v == NULL) return 1;
    int s = 0;
    for (int i = 0; i < N; i++) {
        v[i] = (i + 1) * 10;
        s += v[i];
    }
    printf("%d\\n", s);
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'malloc vuole la dimensione in BYTE: 4 * 4 = 16 byte per 4 int.',
        'Senza sizeof(int) scriveremmo fuori dalla memoria allocata (heap buffer overflow).',
        'free(v) chiude correttamente il ciclo di vita.',
      ],
      keyStatements: [
        { code: 'malloc(N * sizeof(int))', meaning: 'Calcolo esatto in byte.' },
      ],
      commonMistakes: [
        'Dimenticare sizeof(...) dentro malloc.',
      ],
      alternativeExample: {
        title: 'Verifica con Valgrind (in Linux)',
        code: `// gcc -g prog.c && valgrind ./a.out`,
        note: 'Strumenti come Valgrind segnalano subito errori di byte insufficienti e leak.',
      },
    },
    commonErrorsSummary: ['Dimenticare sizeof(int) dentro malloc'],
  },
  {
    id: 'm4-e9',
    moduleId: 'mod-4',
    order: 9,
    title: 'Media di un array dinamico',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi `N`, alloca dinamicamente un array di `N` `double`, leggi gli `N` numeri, calcola la media e stampala con `%.2f`. Ricorda il controllo `NULL` e `free`.',
    learningObjective:
      'Combinare allocazione dinamica di double e calcolo statistico.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Alloca N double, leggi, calcola media %.2f, libera
    
    return 0;
}
`,
    sampleInput: '3 4.0 5.0 6.0',
    expectedOutputSummary: '5.00',
    testCases: [
      { id: 'tc-1', label: 'N=3 (4,5,6)', stdin: '3 4.0 5.0 6.0', expectedStdout: '5.00' },
      { id: 'tc-2', label: 'N=4 (1,2,3,4)', stdin: '4 1 2 3 4', expectedStdout: '2.50' },
    ],
    hints: [
      'double *v = (double *)malloc(N * sizeof(double));',
      'Usa %lf per leggere ciascun v[i] e somma in double somma = 0.0;.',
      'Stampa printf("%.2f\\n", somma / N); e poi free(v);.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    double *v = (double *)malloc(N * sizeof(double));
    if (v == NULL) return 1;
    double somma = 0.0;
    for (int i = 0; i < N; i++) {
        scanf("%lf", &v[i]);
        somma += v[i];
    }
    printf("%.2f\\n", somma / N);
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Leggiamo N e allochiamo N celle di tipo double.',
        'Accumuliamo in somma durante la lettura.',
        'Stampiamo somma / N e liberiamo v.',
      ],
      keyStatements: [
        { code: 'free(v);', meaning: 'La memoria viene liberata solo dopo aver terminato tutti i calcoli su v.' },
      ],
      commonMistakes: [
        'Chiamare free(v) troppo presto, prima di finire di usare i dati!',
      ],
      alternativeExample: {
        title: 'Passare array dinamico a funzione',
        code: `double media = calcolaMedia(v, N);`,
        note: 'Un puntatore da malloc si passa a una funzione esattamente come un array statico.',
      },
    },
    commonErrorsSummary: ['Chiamare free troppo presto'],
  },
  {
    id: 'm4-e10',
    moduleId: 'mod-4',
    order: 10,
    title: 'Trovare il massimo in un array dinamico',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi `N`, alloca dinamicamente un array di `N` interi, leggili da input, trova il valore massimo e stampalo. Libera poi l’array.',
    learningObjective:
      'Applicare algoritmi su array allo spazio dinamico.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Alloca N int, leggi, trova max, stampa, free
    
    return 0;
}
`,
    sampleInput: '5 3 18 7 42 9',
    expectedOutputSummary: '42',
    testCases: [
      { id: 'tc-1', label: 'Massimo 42', stdin: '5 3 18 7 42 9', expectedStdout: '42' },
      { id: 'tc-2', label: 'Negativi', stdin: '3 -8 -2 -15', expectedStdout: '-2' },
    ],
    hints: [
      'Dopo aver letto gli N valori nell’array allocato con malloc, inizializza int max = v[0];.',
      'Confronta da i = 1 fino a N - 1.',
      'Libera con free(v); dopo aver stampato max.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int *v = (int *)malloc(N * sizeof(int));
    if (v == NULL) return 1;
    for (int i = 0; i < N; i++) {
        scanf("%d", &v[i]);
    }
    int max = v[0];
    for (int i = 1; i < N; i++) {
        if (v[i] > max) max = v[i];
    }
    printf("%d\\n", max);
    free(v);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'L’array dinamico si indicizza con v[i] proprio come un array normale.',
        'max parte da v[0] e si aggiorna sugli elementi maggiori.',
        'free(v) chiude il programma senza perdite di memoria.',
      ],
      keyStatements: [
        { code: 'int max = v[0];', meaning: 'Funziona sia su array statici sia su blocchi allocati con malloc.' },
      ],
      commonMistakes: [
        'Dimenticare il controllo if (v == NULL).',
      ],
      alternativeExample: {
        title: 'Funzione di creazione array',
        code: `int* creaArray(int n) { return (int*)malloc(n * sizeof(int)); }`,
        note: 'Le funzioni possono restituire puntatori a blocchi Heap (che sopravvivono alla fine della funzione!).',
      },
    },
    commonErrorsSummary: ['Dimenticare free(v)'],
  },
  {
    id: 'm4-e11',
    moduleId: 'mod-4',
    order: 11,
    title: 'Riordina il ciclo di vita di un array dinamico',
    type: 'reorder',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Metti nell’ordine corretto le istruzioni per allocare un array di `n` interi, controllarne il puntatore, usarlo e liberarlo.',
    learningObjective:
      'Interiorizzare la sequenza esatta delle operazioni sull’Heap.',
    reorderBlocks: [
      'int *arr = (int *)malloc(n * sizeof(int));',
      'if (arr == NULL) return 1;',
      'arr[0] = 15;',
      'printf("%d\\n", arr[0]);',
      'free(arr);',
      'arr = NULL;',
    ],
    hints: [
      'Subito dopo malloc va SEMPRE il controllo if (arr == NULL).',
      'Solo dopo il controllo puoi scrivere e leggere arr[0].',
      'free(arr) va prima di arr = NULL.',
    ],
    solutionCode: `int *arr = (int *)malloc(n * sizeof(int));
if (arr == NULL) return 1;
arr[0] = 15;
printf("%d\\n", arr[0]);
free(arr);
arr = NULL;`,
    whyItWorks: {
      stepByStep: [
        '1. Richiedi memoria con malloc.',
        '2. Verifica che non sia NULL.',
        '3. Scrivi e leggi i dati.',
        '4. Libera con free e azzera il puntatore con NULL.',
      ],
      keyStatements: [
        { code: 'if (arr == NULL) return 1;', meaning: 'Protegge da crash se la RAM è esaurita.' },
      ],
      commonMistakes: [
        'Mettere arr = NULL prima di free(arr) (causerebbe un leak perché free(NULL) non libera il vecchio blocco!).',
      ],
      alternativeExample: {
        title: 'Sequenza con calloc',
        code: `int *arr = calloc(n, sizeof(int));\nif (!arr) return 1;\n...\nfree(arr);`,
        note: '!arr è equivalente ad arr == NULL.',
      },
    },
    commonErrorsSummary: ['Azzerare il puntatore prima di chiamare free()'],
  },
  {
    id: 'm4-e12',
    moduleId: 'mod-4',
    order: 12,
    title: 'Funzione che alloca e restituisce un array',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 40,
    description:
      'Scrivi una funzione `int* creaSequenza(int n)` che alloca dinamicamente `n` interi, li riempie con i valori `1, 2, ..., n` e restituisce il puntatore. Nel `main`, leggi `n`, chiama `creaSequenza(n)`, stampa tutti gli elementi separati da spazio e libera la memoria.',
    learningObjective:
      'Capire perché un array allocato con malloc può essere restituito da una funzione (a differenza di un array locale statico!).',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

// Scrivi int* creaSequenza(int n)

int main(void) {
    int n;
    scanf("%d", &n);
    // Chiama creaSequenza, stampa, libera
    
    return 0;
}
`,
    sampleInput: '5',
    expectedOutputSummary: '1 2 3 4 5',
    testCases: [
      { id: 'tc-1', label: 'Sequenza 1..5', stdin: '5', expectedStdout: '1 2 3 4 5' },
      { id: 'tc-2', label: 'Sequenza 1..3', stdin: '3', expectedStdout: '1 2 3' },
    ],
    requiredCodePatterns: [
      { pattern: /\bcreaSequenza\s*\(/, message: 'Definisci e chiama la funzione int* creaSequenza(int n) richiesta dalla consegna.' },
      { pattern: /\bmalloc\s*\(/, message: 'Usa malloc(...) dentro creaSequenza per allocare l’array nello Heap.' },
      { pattern: /\bfree\s*\(/, message: 'Libera la memoria nel main con free(...) prima del return.' },
    ],
    hints: [
      'Dentro creaSequenza(int n): int *v = (int *)malloc(n * sizeof(int));.',
      'Riempi con v[i] = i + 1; per i da 0 a n-1, poi return v;.',
      'Nel main salva il puntatore ricevuto, stampa e poi chiama free(...) sul puntatore ricevuto.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int* creaSequenza(int n) {
    int *v = (int *)malloc(n * sizeof(int));
    if (v == NULL) return NULL;
    for (int i = 0; i < n; i++) {
        v[i] = i + 1;
    }
    return v;
}

int main(void) {
    int n;
    scanf("%d", &n);
    int *seq = creaSequenza(n);
    if (seq == NULL) return 1;
    for (int i = 0; i < n; i++) {
        printf("%d ", seq[i]);
    }
    printf("\\n");
    free(seq);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Se creassimo int v[10] dentro la funzione, verrebbe distrutto al return!',
        'Con malloc la memoria vive nello Heap e resta valida anche dopo che creaSequenza è terminata.',
        'La responsabilità di chiamare free(seq) passa al main.',
      ],
      keyStatements: [
        { code: 'return v;', meaning: 'Restituisce al main l’indirizzo del blocco allocato nello Heap.' },
      ],
      commonMistakes: [
        'Chiamare free(v) dentro creaSequenza prima di return v; (restituirebbe memoria già liberata!).',
      ],
      alternativeExample: {
        title: 'Passaggio per puntatore di puntatore',
        code: `void alloca(int **p, int n) { *p = malloc(n * sizeof(int)); }`,
        note: 'In alternativa al return del puntatore si usa int **, ma restituire int* è molto più pulito.',
      },
    },
    commonErrorsSummary: ['Fare free dentro la funzione prima del return'],
  },
  {
    id: 'm4-e13',
    moduleId: 'mod-4',
    order: 13,
    title: 'Frequenze con calloc, controllo NULL e free',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi da stdin un intero `K` (numero di classi `0..K-1`) e poi un intero `N`, seguito da `N` voti compresi tra `0` e `K-1`. Alloca dinamicamente con `calloc` un array `freq` di `K` interi (tutti inizializzati a zero), controlla `freq == NULL`, conta le occorrenze di ciascun voto, stampa i `K` conteggi separati da spazio e infine libera la memoria con `free(freq)`.',
    learningObjective:
      'Usare calloc per azzerare automaticamente contatori/istogrammi dinamici, proteggere da NULL e rilasciare lo Heap.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int k, n;
    scanf("%d %d", &k, &n);
    // Alloca freq con calloc, controlla NULL, leggi N voti e stampa le frequenze
    
    return 0;
}
`,
    sampleInput: '4 6\n0 2 2 3 0 2',
    expectedOutputSummary: '2 0 3 1',
    testCases: [
      { id: 'tc-1', label: '4 classi, 6 voti', stdin: '4 6\n0 2 2 3 0 2', expectedStdout: '2 0 3 1' },
      { id: 'tc-2', label: '3 classi con zeri', stdin: '3 4\n1 1 2 1', expectedStdout: '0 3 1' },
    ],
    requiredCodePatterns: [
      { pattern: /\bcalloc\s*\(/, message: 'Usa calloc(k, sizeof(int)) per ottenere contatori già azzerati.' },
      { pattern: /\bNULL\b/, message: 'Verifica che il puntatore restituito da calloc non sia NULL (if (freq == NULL)).' },
      { pattern: /\bfree\s*\(/, message: 'Libera la memoria con free(freq) al termine del programma.' },
    ],
    hints: [
      'Alloca con int *freq = (int *)calloc(k, sizeof(int)); e controlla if (freq == NULL) return 1;.',
      'Nel ciclo for (int i = 0; i < n; i++) leggi voto e fai if (voto >= 0 && voto < k) freq[voto]++;.',
      'Stampa i valori freq[0..k-1] con printf("%d ", freq[i]); e poi chiama free(freq);.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int k, n;
    scanf("%d %d", &k, &n);
    int *freq = (int *)calloc(k, sizeof(int));
    if (freq == NULL) return 1;

    for (int i = 0; i < n; i++) {
        int voto;
        scanf("%d", &voto);
        if (voto >= 0 && voto < k) {
            freq[voto]++;
        }
    }

    for (int i = 0; i < k; i++) {
        printf("%d ", freq[i]);
    }
    printf("\\n");
    free(freq);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'calloc(k, sizeof(int)) alloca K * sizeof(int) byte nello Heap e li azzera tutti a 0.',
        'Con malloc i contatori conterrebbero spazzatura; con calloc puoi fare subito freq[voto]++.',
        'Il controllo freq == NULL evita scritture su indirizzo non valido in caso di allocazione fallita.',
        'free(freq) restituisce la memoria al sistema prima di uscire.',
      ],
      keyStatements: [
        { code: 'int *freq = (int *)calloc(k, sizeof(int));', meaning: 'Alloca e azzera k contatori interi in un solo colpo.' },
      ],
      commonMistakes: [
        'Passare un solo argomento a calloc: calloc vuole DUE argomenti (numero elementi, dimensione singolo elemento).',
        'Dimenticare free(freq) o il controllo su NULL.',
      ],
      alternativeExample: {
        title: 'Equivalente con malloc + ciclo di azzeramento',
        code: `int *freq = malloc(k * sizeof(int));\nif (freq == NULL) return 1;\nfor (int i = 0; i < k; i++) freq[i] = 0;`,
        note: 'calloc è più compatta e chiara proprio per array di contatori e istogrammi.',
      },
    },
    commonErrorsSummary: ['Usare malloc senza azzerare i contatori', 'Passare 1 solo argomento a calloc'],
  },
];

