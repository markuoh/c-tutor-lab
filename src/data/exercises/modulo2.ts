import { Exercise } from '../../types/curriculum';

export const MODULO_2_EXERCISES: Exercise[] = [
  {
    id: 'm2-e1',
    moduleId: 'mod-2',
    order: 1,
    title: 'Dichiarare un array di 5 interi',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Completa il programma per dichiarare un array `v` di 5 interi inizializzato con `{10, 20, 30, 40, 50}` e stampare il primo e l’ultimo elemento.',
    learningObjective:
      'Comprendere che gli indici di un array di dimensione N vanno da 0 a N-1.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5] = ___;
    printf("Primo: %d, Ultimo: %d\\n", v[___], v[___]);
    return 0;
}
`,
    expectedOutputSummary: 'Primo: 10, Ultimo: 50',
    testCases: [
      { id: 'tc-1', label: 'Primo e ultimo elemento', stdin: '', expectedStdout: 'Primo: 10, Ultimo: 50' },
    ],
    hints: [
      'In C gli indici partono sempre da 0.',
      'In un array lungo 5, gli indici validi sono 0, 1, 2, 3, 4.',
      'Completa con {10, 20, 30, 40, 50}, v[0] e v[4].',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5] = {10, 20, 30, 40, 50};
    printf("Primo: %d, Ultimo: %d\\n", v[0], v[4]);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'int v[5] alloca 5 celle contigue di memoria di tipo int.',
        'v[0] accede al primo elemento (10), v[4] all’ultimo (50).',
      ],
      keyStatements: [
        { code: 'v[4]', meaning: 'L’ultimo indice valido di un array di 5 elementi è 5 - 1 = 4.' },
      ],
      commonMistakes: [
        'Scrivere v[5] per accedere all’ultimo elemento (accesso fuori dai limiti!).',
      ],
      alternativeExample: {
        title: 'Inizializzazione a zero',
        code: `int v[5] = {0};`,
        note: 'Mette a 0 tutte le 5 celle dell’array.',
      },
    },
    commonErrorsSummary: ['Usare v[5] invece di v[4]'],
  },
  {
    id: 'm2-e2',
    moduleId: 'mod-2',
    order: 2,
    title: 'Riempire un array da input',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Dichiara un array `a` di `4` interi. Leggili tutti da tastiera con un ciclo `for` e stampa il valore all’indice `2`.',
    learningObjective:
      'Leggere elementi in un array usando &a[i] dentro scanf.',
    starterCode: `#include <stdio.h>

int main(void) {
    int a[4];
    // Leggi i 4 elementi con un ciclo for
    
    printf("%d\\n", a[2]);
    return 0;
}
`,
    sampleInput: '11 22 33 44',
    expectedOutputSummary: '33',
    testCases: [
      { id: 'tc-1', label: 'Array 11 22 33 44', stdin: '11 22 33 44', expectedStdout: '33' },
      { id: 'tc-2', label: 'Array 5 8 1 9', stdin: '5 8 1 9', expectedStdout: '1' },
    ],
    hints: [
      'Il ciclo va da i = 0 a i < 4.',
      'Ogni cella a[i] è un int: in scanf devi passarne l’indirizzo con &a[i].',
      'for (int i = 0; i < 4; i++) { scanf("%d", &a[i]); }',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int a[4];
    for (int i = 0; i < 4; i++) {
        scanf("%d", &a[i]);
    }
    printf("%d\\n", a[2]);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'i scorre 0, 1, 2, 3.',
        '&a[i] passa l’indirizzo della cella i-esima a scanf.',
        'a[2] corrisponde al terzo numero inserito (33).',
      ],
      keyStatements: [
        { code: 'scanf("%d", &a[i]);', meaning: 'Memorizza il numero letto direttamente nella cella i.' },
      ],
      commonMistakes: [
        'Scrivere scanf("%d", a[i]); dimenticando &.',
      ],
      alternativeExample: {
        title: 'Uso di costante #define N 4',
        code: `#define N 4\nint a[N];\nfor (int i = 0; i < N; i++) scanf("%d", &a[i]);`,
        note: 'Usare #define N rende facile cambiare la dimensione in un solo punto.',
      },
    },
    commonErrorsSummary: ['Dimenticare & davanti ad a[i] in scanf'],
  },
  {
    id: 'm2-e3',
    moduleId: 'mod-2',
    order: 3,
    title: 'Stampare tutti gli elementi di un array',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Dato l’array `int v[5] = {4, 8, 15, 16, 23};`, stampane tutti gli elementi sulla stessa riga separati da uno spazio.',
    learningObjective:
      'Scansionare un array in lettura tramite un ciclo for.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5] = {4, 8, 15, 16, 23};
    // Stampa tutti gli elementi separati da spazio
    
    return 0;
}
`,
    expectedOutputSummary: '4 8 15 16 23',
    testCases: [
      { id: 'tc-1', label: 'Stampa array', stdin: '', expectedStdout: '4 8 15 16 23' },
    ],
    hints: [
      'Usa un ciclo for (int i = 0; i < 5; i++).',
      'Stampa v[i] con "%d ".',
      'Ricorda il printf("\\n"); dopo il ciclo.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5] = {4, 8, 15, 16, 23};
    for (int i = 0; i < 5; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Il ciclo for tocca gli indici 0, 1, 2, 3, 4.',
        'Ad ogni giro stampa il contenuto di v[i].',
      ],
      keyStatements: [
        { code: 'i < 5', meaning: 'Con partenza da 0, i < N visita esattamente N elementi.' },
      ],
      commonMistakes: [
        'Scrivere printf("%d", v); che prova a stampare l’indirizzo anziché i valori.',
      ],
      alternativeExample: {
        title: 'Stampa al contrario',
        code: `for (int i = 4; i >= 0; i--) printf("%d ", v[i]);`,
        note: 'Partendo dall’indice N-1 fino a 0 si stampa in ordine inverso.',
      },
    },
    commonErrorsSummary: ['Usare i <= 5 uscendo dai limiti'],
  },
  {
    id: 'm2-e4',
    moduleId: 'mod-2',
    order: 4,
    title: 'Sommare gli elementi di un array',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi `5` interi in un array `v[5]`, calcola la somma di tutti i suoi elementi e stampala.',
    learningObjective:
      'Combinare lettura in array e accumulo della somma.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5];
    int somma = 0;
    // Leggi i 5 interi e calcola la somma
    
    printf("%d\\n", somma);
    return 0;
}
`,
    sampleInput: '2 4 6 8 10',
    expectedOutputSummary: '30',
    testCases: [
      { id: 'tc-1', label: 'Pari 2..10', stdin: '2 4 6 8 10', expectedStdout: '30' },
      { id: 'tc-2', label: 'Con negativi', stdin: '-5 5 10 -2 2', expectedStdout: '10' },
    ],
    hints: [
      'Nel primo ciclo leggi con scanf("%d", &v[i]).',
      'Poi (o nello stesso ciclo) aggiorna somma += v[i].',
      'Verifica che somma parta da 0.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5];
    int somma = 0;
    for (int i = 0; i < 5; i++) {
        scanf("%d", &v[i]);
        somma += v[i];
    }
    printf("%d\\n", somma);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Ogni elemento viene salvato in v[i] e subito sommato all’accumulatore.',
        'Alla fine del ciclo somma contiene il totale dei 5 numeri.',
      ],
      keyStatements: [
        { code: 'somma += v[i];', meaning: 'Aggiunge il valore della cella i-esima alla somma totale.' },
      ],
      commonMistakes: [
        'Scrivere somma += i; (somma gli indici 0+1+2+3+4 invece dei valori!).',
      ],
      alternativeExample: {
        title: 'Due cicli separati',
        code: `for (int i = 0; i < 5; i++) scanf("%d", &v[i]);\nfor (int i = 0; i < 5; i++) somma += v[i];`,
        note: 'Separare input ed elaborazione rende il codice molto leggibile.',
      },
    },
    commonErrorsSummary: ['Sommare l’indice i invece di v[i]'],
  },
  {
    id: 'm2-e5',
    moduleId: 'mod-2',
    order: 5,
    title: 'Calcolare la media di un array',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi `4` numeri `double` in un array `misure[4]`, calcola la media aritmetica e stampala con due cifre decimali (`%.2f`).',
    learningObjective:
      'Calcolare la media su un array di numeri reali.',
    starterCode: `#include <stdio.h>

int main(void) {
    double misure[4];
    // Leggi 4 double, calcola la media e stampa %.2f
    
    return 0;
}
`,
    sampleInput: '10.0 12.0 11.0 13.0',
    expectedOutputSummary: '11.50',
    testCases: [
      { id: 'tc-1', label: 'Misure reali', stdin: '10.0 12.0 11.0 13.0', expectedStdout: '11.50' },
      { id: 'tc-2', label: 'Valori decimali', stdin: '1.5 2.5 3.0 5.0', expectedStdout: '3.00' },
    ],
    hints: [
      'Usa %lf nella scanf perché l’array è di tipo double.',
      'Accumula in double somma = 0.0;.',
      'Calcola double media = somma / 4.0; e stampa con printf("%.2f\\n", media);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    double misure[4];
    double somma = 0.0;
    for (int i = 0; i < 4; i++) {
        scanf("%lf", &misure[i]);
        somma += misure[i];
    }
    double media = somma / 4.0;
    printf("%.2f\\n", media);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'misure ospita 4 valori double.',
        'somma raccoglie la somma di tutti gli elementi.',
        'Dividendo per 4.0 otteniamo la media precisa con 2 decimali.',
      ],
      keyStatements: [
        { code: 'scanf("%lf", &misure[i]);', meaning: 'Specificatore %lf obbligatorio per leggere dentro un double.' },
      ],
      commonMistakes: [
        'Usare %d o %f nella scanf per un array di double.',
      ],
      alternativeExample: {
        title: 'Media su N elementi',
        code: `double media = somma / N;`,
        note: 'Essendo somma un double, anche dividendo per l’intero N la divisione resta reale.',
      },
    },
    commonErrorsSummary: ['Dimenticare %lf in scanf'],
  },
  {
    id: 'm2-e6',
    moduleId: 'mod-2',
    order: 6,
    title: 'Trovare il massimo in un array',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Leggi `5` interi in un array `v[5]` e stampa il valore massimo trovato.',
    learningObjective:
      'Implementare l’algoritmo di ricerca del massimo inizializzando max al primo elemento.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) {
        scanf("%d", &v[i]);
    }
    // Trova il massimo e stampalo
    
    return 0;
}
`,
    sampleInput: '-10 -3 -25 -1 -8',
    expectedOutputSummary: '-1',
    testCases: [
      { id: 'tc-1', label: 'Tutti negativi', stdin: '-10 -3 -25 -1 -8', expectedStdout: '-1' },
      { id: 'tc-2', label: 'Misti', stdin: '3 42 17 42 5', expectedStdout: '42' },
    ],
    hints: [
      'Non inizializzare max = 0! Se i numeri fossero tutti negativi, 0 sarebbe sbagliato.',
      'Inizializza int max = v[0];.',
      'Poi scorri da i = 1 a i < 5: if (v[i] > max) max = v[i];.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) {
        scanf("%d", &v[i]);
    }
    int max = v[0];
    for (int i = 1; i < 5; i++) {
        if (v[i] > max) {
            max = v[i];
        }
    }
    printf("%d\\n", max);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Assumiamo provvisoriamente che il massimo sia il primo elemento v[0].',
        'Confrontiamo tutti gli elementi successivi (da i = 1): ogni volta che troviamo un numero più grande, aggiorniamo max.',
      ],
      keyStatements: [
        { code: 'int max = v[0];', meaning: 'Garantisce che il algoritmo funzioni anche quando tutti i numeri sono negativi.' },
      ],
      commonMistakes: [
        'Inizializzare int max = 0;.',
      ],
      alternativeExample: {
        title: 'Confronto in lettura',
        code: `int max = v[0];\nfor (int i = 1; i < 5; i++) if (v[i] > max) max = v[i];`,
        note: 'Lo stesso identico algoritmo con < trova il minimo.',
      },
    },
    commonErrorsSummary: ['Inizializzare max a 0 invece che a v[0]'],
  },
  {
    id: 'm2-e7',
    moduleId: 'mod-2',
    order: 7,
    title: 'Trovare il minimo di un array',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa il programma affinché trovi e stampi il valore minimo dell’array `v`.',
    learningObjective:
      'Adattare lo schema del massimo alla ricerca del minimo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) scanf("%d", &v[i]);
    int min = ___;
    for (int i = 1; i < 5; i++) {
        if (___) {
            min = v[i];
        }
    }
    printf("%d\\n", min);
    return 0;
}
`,
    sampleInput: '14 7 22 3 19',
    expectedOutputSummary: '3',
    testCases: [
      { id: 'tc-1', label: 'Minimo 3', stdin: '14 7 22 3 19', expectedStdout: '3' },
      { id: 'tc-2', label: 'Minimo negativo', stdin: '5 -12 0 4 -2', expectedStdout: '-12' },
    ],
    hints: [
      'Il candidato iniziale per il minimo è sempre il primo elemento dell’array.',
      'Aggiorniamo min solo quando v[i] è strettamente minore di min.',
      'Completa con v[0] e v[i] < min.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) scanf("%d", &v[i]);
    int min = v[0];
    for (int i = 1; i < 5; i++) {
        if (v[i] < min) {
            min = v[i];
        }
    }
    printf("%d\\n", min);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'min parte da v[0].',
        'Se incontriamo un elemento più piccolo (v[i] < min), min viene aggiornato.',
      ],
      keyStatements: [
        { code: 'if (v[i] < min)', meaning: 'Condizione di aggiornamento del minimo.' },
      ],
      commonMistakes: [
        'Lasciare il segno > invece di < per distrazione.',
      ],
      alternativeExample: {
        title: 'Minimo e Massimo insieme',
        code: `if (v[i] < min) min = v[i];\nif (v[i] > max) max = v[i];`,
        note: 'Con un solo ciclo for puoi trovare entrambi contemporaneamente.',
      },
    },
    commonErrorsSummary: ['Segno > al posto di <'],
  },
  {
    id: 'm2-e8',
    moduleId: 'mod-2',
    order: 8,
    title: 'Trovare massimo e relativo indice',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Leggi `5` interi in `v[5]`. Trova il valore massimo e l’indice in cui compare per la prima volta. Stampa: `Max: <valore>, Indice: <idx>`.',
    learningObjective:
      'Tenere traccia sia del valore estremo sia della sua posizione nell’array.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) scanf("%d", &v[i]);
    // Trova massimo e indice
    
    return 0;
}
`,
    sampleInput: '10 45 20 45 5',
    expectedOutputSummary: 'Max: 45, Indice: 1',
    testCases: [
      { id: 'tc-1', label: 'Max ripetuto', stdin: '10 45 20 45 5', expectedStdout: 'Max: 45, Indice: 1' },
      { id: 'tc-2', label: 'Max all’inizio', stdin: '99 12 30 4 1', expectedStdout: 'Max: 99, Indice: 0' },
    ],
    hints: [
      'Inizializza int idx_max = 0; (oppure max = v[0] e idx_max = 0).',
      'Quando v[i] > v[idx_max], aggiorna idx_max = i;.',
      'Nota: usare > (stretto) fa sì che in caso di parità resti il primo indice.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5];
    for (int i = 0; i < 5; i++) scanf("%d", &v[i]);
    int idx_max = 0;
    for (int i = 1; i < 5; i++) {
        if (v[i] > v[idx_max]) {
            idx_max = i;
        }
    }
    printf("Max: %d, Indice: %d\\n", v[idx_max], idx_max);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Salvando l’indice idx_max = 0, conosciamo sia la posizione sia il valore v[idx_max].',
        'Quando v[i] > v[idx_max], basta aggiornare idx_max = i.',
      ],
      keyStatements: [
        { code: 'if (v[i] > v[idx_max]) idx_max = i;', meaning: 'Tecnica elegante che evita una seconda variabile per il valore.' },
      ],
      commonMistakes: [
        'Usare >= aggiornando l’indice sull’ultima occorrenza anziché sulla prima.',
      ],
      alternativeExample: {
        title: 'Con due variabili separate',
        code: `int max = v[0], idx = 0;\nif (v[i] > max) { max = v[i]; idx = i; }`,
        note: 'Altrettanto valido e molto chiaro.',
      },
    },
    commonErrorsSummary: ['Dimenticare di aggiornare l’indice quando si aggiorna il massimo'],
  },
  {
    id: 'm2-e9',
    moduleId: 'mod-2',
    order: 9,
    title: 'Contare gli elementi positivi',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi `6` interi in un array e conta quanti sono strettamente maggiori di `0`. Stampa il conteggio finale.',
    learningObjective:
      'Combinare scansione dell’array, condizione if e contatore.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[6];
    for (int i = 0; i < 6; i++) scanf("%d", &v[i]);
    int count = 0;
    // Conta gli elementi > 0
    
    printf("%d\\n", count);
    return 0;
}
`,
    sampleInput: '-2 0 5 8 -1 3',
    expectedOutputSummary: '3',
    testCases: [
      { id: 'tc-1', label: '3 positivi', stdin: '-2 0 5 8 -1 3', expectedStdout: '3' },
      { id: 'tc-2', label: '0 positivi', stdin: '-5 -1 0 -3 0 -9', expectedStdout: '0' },
    ],
    hints: [
      'Devi scorrere tutti gli elementi con un ciclo for da 0 a 5 e controllarne il segno uno per uno.',
      'Lo zero non è strettamente maggiore di 0: controlla if (v[i] > 0).',
      'Se la condizione è vera, incrementa count++; (non sommare v[i]!).',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[6];
    for (int i = 0; i < 6; i++) scanf("%d", &v[i]);
    int count = 0;
    for (int i = 0; i < 6; i++) {
        if (v[i] > 0) {
            count++;
        }
    }
    printf("%d\\n", count);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'count parte da 0.',
        'Ogni elemento v[i] viene controllato: solo 5, 8 e 3 soddisfano v[i] > 0.',
      ],
      keyStatements: [
        { code: 'if (v[i] > 0) count++;', meaning: 'Incrementa il contatore solo al verificarsi della proprietà.' },
      ],
      commonMistakes: [
        'Scrivere count += v[i] invece di count++ (somma i valori invece di contarli!).',
      ],
      alternativeExample: {
        title: 'Contare i valori sopra la media',
        code: `if (v[i] > media) count++;`,
        note: 'Dopo aver calcolato la media, si riusa lo stesso identico ciclo di conteggio.',
      },
    },
    commonErrorsSummary: ['Confondere somma (+= v[i]) e conteggio (++)'],
  },
  {
    id: 'm2-e10',
    moduleId: 'mod-2',
    order: 10,
    title: 'Invertire l’ordine degli elementi',
    type: 'debug',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Questo codice vuole invertire l’array `v` sul posto (`in-place`), ma contiene un bug classico che lo riporta esattamente com’era prima! Correggilo.',
    learningObjective:
      'Capire perché per invertire un array il ciclo di scambio deve fermarsi a N/2.',
    starterCode: `#include <stdio.h>

int main(void) {
    int v[5] = {1, 2, 3, 4, 5};
    int N = 5;
    for (int i = 0; i < N; i++) {
        int tmp = v[i];
        v[i] = v[N - 1 - i];
        v[N - 1 - i] = tmp;
    }
    for (int i = 0; i < N; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    return 0;
}
`,
    expectedOutputSummary: '5 4 3 2 1',
    testCases: [
      { id: 'tc-1', label: 'Array invertito', stdin: '', expectedStdout: '5 4 3 2 1' },
    ],
    hints: [
      'Se scambi v[0] con v[4], e poi continui il ciclo fino a i = 4, scambi di nuovo v[4] con v[0]!',
      'Basta scambiare solo la prima metà degli elementi con la seconda metà.',
      'Cambia la condizione del primo ciclo da i < N a i < N / 2.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int v[5] = {1, 2, 3, 4, 5};
    int N = 5;
    for (int i = 0; i < N / 2; i++) {
        int tmp = v[i];
        v[i] = v[N - 1 - i];
        v[N - 1 - i] = tmp;
    }
    for (int i = 0; i < N; i++) {
        printf("%d ", v[i]);
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'N / 2 per N = 5 vale 2 (divisione intera).',
        'i = 0 scambia v[0] e v[4]; i = 1 scambia v[1] e v[3]; v[2] resta al centro.',
        'Così ogni coppia viene scambiata una sola volta.',
      ],
      keyStatements: [
        { code: 'i < N / 2', meaning: 'Scorre solo fino a metà array evitando il doppio scambio.' },
      ],
      commonMistakes: [
        'Scorrere tutto l’array da 0 a N-1 annullando gli scambi.',
      ],
      alternativeExample: {
        title: 'Con due indici sx e dx',
        code: `int sx = 0, dx = N - 1;\nwhile (sx < dx) { int t = v[sx]; v[sx++] = v[dx]; v[dx--] = t; }`,
        note: 'Tecnica a due puntatori/indici molto chiara.',
      },
    },
    commonErrorsSummary: ['Doppio scambio arrivando fino a N'],
  },
  {
    id: 'm2-e11',
    moduleId: 'mod-2',
    order: 11,
    title: 'Prodotto scalare di due vettori',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi `3` numeri `double` per il vettore `u` e `3` numeri `double` per il vettore `w`. Calcola e stampa il prodotto scalare `u[0]*w[0] + u[1]*w[1] + u[2]*w[2]` con due decimali (`%.2f`).',
    learningObjective:
      'Elaborare due array paralleli tramite lo stesso indice di ciclo.',
    starterCode: `#include <stdio.h>

int main(void) {
    double u[3], w[3];
    for (int i = 0; i < 3; i++) scanf("%lf", &u[i]);
    for (int i = 0; i < 3; i++) scanf("%lf", &w[i]);
    // Calcola il prodotto scalare e stampalo con %.2f
    
    return 0;
}
`,
    sampleInput: '1 2 3 4 5 6',
    expectedOutputSummary: '32.00',
    testCases: [
      { id: 'tc-1', label: '(1,2,3)·(4,5,6)', stdin: '1 2 3 4 5 6', expectedStdout: '32.00' },
      { id: 'tc-2', label: 'Vettori ortogonali', stdin: '1 0 0 0 1 0', expectedStdout: '0.00' },
    ],
    hints: [
      'Inizializza double dot = 0.0;.',
      'Con un ciclo da 0 a 2 fai dot += u[i] * w[i];.',
      'Stampa con printf("%.2f\\n", dot);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    double u[3], w[3];
    for (int i = 0; i < 3; i++) scanf("%lf", &u[i]);
    for (int i = 0; i < 3; i++) scanf("%lf", &w[i]);
    double dot = 0.0;
    for (int i = 0; i < 3; i++) {
        dot += u[i] * w[i];
    }
    printf("%.2f\\n", dot);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'I due array hanno la stessa lunghezza (3).',
        'Un singolo indice i moltiplica le componenti omologhe u[i] e w[i] e le somma in dot.',
        '1*4 + 2*5 + 3*6 = 4 + 10 + 18 = 32.00.',
      ],
      keyStatements: [
        { code: 'dot += u[i] * w[i];', meaning: 'Formula del prodotto scalare euclideo.' },
      ],
      commonMistakes: [
        'Usare due cicli annidati (che calcolerebbe tutte le coppie i,j invece che i prodotti componente per componente).',
      ],
      alternativeExample: {
        title: 'Norma al quadrato di un vettore',
        code: `norma2 += u[i] * u[i];`,
        note: 'Il prodotto scalare di un vettore con sé stesso è la sua norma al quadrato.',
      },
    },
    commonErrorsSummary: ['Usare cicli annidati invece di un solo ciclo'],
  },
  {
    id: 'm2-e12',
    moduleId: 'mod-2',
    order: 12,
    title: 'Passare un array a una funzione',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Scrivi la funzione `int sommaArray(int v[], int n)` che restituisce la somma degli `n` elementi di `v`. Nel `main`, crea `int dati[4] = {5, 10, 15, 20};`, chiama `sommaArray(dati, 4)` e stampa il risultato.',
    learningObjective:
      'Capire che in C quando si passa un array a una funzione bisogna sempre passare anche la sua lunghezza n.',
    starterCode: `#include <stdio.h>

// Scrivi qui sommaArray(int v[], int n)

int main(void) {
    int dati[4] = {5, 10, 15, 20};
    // Chiama sommaArray e stampa il risultato
    
    return 0;
}
`,
    expectedOutputSummary: '50',
    testCases: [
      { id: 'tc-1', label: 'Somma {5,10,15,20}', stdin: '', expectedStdout: '50' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bint\s+sommaArray\s*\(/,
        message: 'Devi scrivere e chiamare la funzione int sommaArray(int v[], int n).',
      },
    ],
    hints: [
      'La firma della funzione è int sommaArray(int v[], int n).',
      'Dentro la funzione usa un ciclo for da 0 a n-1 per sommare v[i] e poi return s;.',
      'Nel main passa il nome dell’array senza parentesi quadre: sommaArray(dati, 4).',
    ],
    solutionCode: `#include <stdio.h>

int sommaArray(int v[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) {
        s += v[i];
    }
    return s;
}

int main(void) {
    int dati[4] = {5, 10, 15, 20};
    printf("%d\\n", sommaArray(dati, 4));
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Passando dati alla funzione, il C passa automaticamente l’indirizzo del primo elemento dell’array.',
        'La funzione non può sapere quanto è lungo l’array da sola, per questo serve il parametro int n.',
        'sommaArray calcola 5+10+15+20 = 50 e lo restituisce al main.',
      ],
      keyStatements: [
        { code: 'sommaArray(dati, 4)', meaning: 'Quando si passa un array come argomento si scrive solo il suo nome senza [].' },
      ],
      commonMistakes: [
        'Scrivere sommaArray(dati[], 4) nella chiamata nel main.',
        'Usare sizeof(v)/sizeof(v[0]) dentro la funzione (non funziona perché v dentro la funzione è un puntatore!).',
      ],
      alternativeExample: {
        title: 'Media tramite funzione',
        code: `double mediaArray(int v[], int n) {\n    return (double)sommaArray(v, n) / n;\n}`,
        note: 'Una funzione può richiamarne un’altra passando lo stesso array.',
      },
    },
    commonErrorsSummary: ['Mettere [] nella chiamata alla funzione'],
  },
  {
    id: 'm2-e13',
    moduleId: 'mod-2',
    order: 13,
    title: 'Matrice 2D: dichiarazione e stampa',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Completa il programma per dichiarare una matrice `2x3` (`2` righe e `3` colonne) con i valori `{1, 2, 3}` nella prima riga e `{4, 5, 6}` nella seconda, e stamparla riga per riga.',
    learningObjective:
      'Dichiarare una matrice bidimensionale int m[R][C] e scorrerla con due cicli for annidati.',
    starterCode: `#include <stdio.h>

int main(void) {
    int mat[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    for (int i = 0; i < ___; i++) {
        for (int j = 0; j < ___; j++) {
            printf("%d ", mat[___][___]);
        }
        printf("\\n");
    }
    return 0;
}
`,
    expectedOutputSummary: '1 2 3\n4 5 6',
    testCases: [
      { id: 'tc-1', label: 'Stampa matrice 2x3', stdin: '', expectedStdout: '1 2 3\n4 5 6' },
    ],
    hints: [
      'Il ciclo esterno scorre le righe (da 0 a 1, quindi i < 2); quello interno scorre le colonne (da 0 a 2, quindi j < 3).',
      'Per accedere all’elemento alla riga i e colonna j si scrive mat[i][j].',
      'Completa con 2, 3, i e j.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int mat[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", mat[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'int mat[2][3] crea una tabella di 2 righe per 3 colonne (6 interi contigui per riga).',
        'Il ciclo esterno fissa la riga i; quello interno stampa tutti gli elementi mat[i][0..2].',
        'printf("\\n") va a capo alla fine di ogni riga.',
      ],
      keyStatements: [
        { code: 'mat[i][j]', meaning: 'Primo indice = riga, secondo indice = colonna.' },
      ],
      commonMistakes: [
        'Scambiare righe e colonne scrivendo mat[j][i] con i limiti 2 e 3 (causa accesso fuori dai limiti!).',
      ],
      alternativeExample: {
        title: 'Inizializzazione a zero di una matrice',
        code: `int m[3][3] = {0};`,
        note: 'Azzera tutte le 9 celle della matrice.',
      },
    },
    commonErrorsSummary: ['Invertire i due indici [i][j]'],
  },
  {
    id: 'm2-e14',
    moduleId: 'mod-2',
    order: 14,
    title: 'Somma di ogni riga di una matrice 3x3',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi `9` interi da tastiera dentro una matrice `m[3][3]` (3 righe, 3 colonne). Calcola e stampa la somma di ciascuna riga su una riga separata (`Riga 0: <s>`, `Riga 1: <s>`, `Riga 2: <s>`).',
    learningObjective:
      'Azzerare un accumulatore per ogni riga all’interno di un doppio ciclo su matrice.',
    starterCode: `#include <stdio.h>

int main(void) {
    int m[3][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &m[i][j]);
        }
    }
    // Calcola e stampa la somma di ogni riga
    
    return 0;
}
`,
    sampleInput: '1 2 3 4 5 6 7 8 9',
    expectedOutputSummary: 'Riga 0: 6\nRiga 1: 15\nRiga 2: 24',
    testCases: [
      { id: 'tc-1', label: 'Matrice 1..9', stdin: '1 2 3 4 5 6 7 8 9', expectedStdout: 'Riga 0: 6\nRiga 1: 15\nRiga 2: 24' },
      { id: 'tc-2', label: 'Con zeri e negativi', stdin: '2 -2 5 0 10 -3 1 1 1', expectedStdout: 'Riga 0: 5\nRiga 1: 7\nRiga 2: 3' },
    ],
    hints: [
      'Per ogni riga i (ciclo esterno) crea int s = 0; PRIMA del ciclo interno sulle colonne j.',
      'Dentro al ciclo su j fai s += m[i][j];.',
      'Subito dopo il ciclo su j (ancora dentro al ciclo su i) stampa printf("Riga %d: %d\\n", i, s);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int m[3][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &m[i][j]);
        }
    }
    for (int i = 0; i < 3; i++) {
        int s = 0;
        for (int j = 0; j < 3; j++) {
            s += m[i][j];
        }
        printf("Riga %d: %d\\n", i, s);
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Il primo doppio ciclo riempie la matrice da input per righe.',
        'Nel secondo doppio ciclo, s viene azzerata all’inizio di ogni riga i, così somma solo gli elementi di quella riga.',
      ],
      keyStatements: [
        { code: 'int s = 0; // dentro for i', meaning: 'Azzera il parziale ad ogni nuova riga.' },
      ],
      commonMistakes: [
        'Dichiarare s = 0 fuori da entrambi i cicli, sommando anche le righe precedenti!',
      ],
      alternativeExample: {
        title: 'Somma per colonna',
        code: `for (int j = 0; j < 3; j++) { int s = 0; for (int i = 0; i < 3; i++) s += m[i][j]; }`,
        note: 'Basta invertire l’ordine dei due cicli per sommare colonna per colonna.',
      },
    },
    commonErrorsSummary: ['Dimenticare di azzerare s ad ogni riga'],
  },
  {
    id: 'm2-e15',
    moduleId: 'mod-2',
    order: 15,
    title: 'Diagonale principale di una matrice quadrata',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi una matrice quadrata `3x3` di interi e calcola la somma degli elementi sulla **diagonale principale** (gli elementi con indice di riga uguale all’indice di colonna: `m[0][0] + m[1][1] + m[2][2]`). Stampa `Traccia: <somma>`.',
    learningObjective:
      'Riconoscere che la diagonale principale si visita con un solo ciclo for usando m[i][i].',
    starterCode: `#include <stdio.h>

int main(void) {
    int m[3][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &m[i][j]);
        }
    }
    // Calcola la somma della diagonale principale
    
    return 0;
}
`,
    sampleInput: '1 2 3 4 5 6 7 8 9',
    expectedOutputSummary: 'Traccia: 15',
    testCases: [
      { id: 'tc-1', label: '1+5+9 = 15', stdin: '1 2 3 4 5 6 7 8 9', expectedStdout: 'Traccia: 15' },
      { id: 'tc-2', label: 'Matrice identità', stdin: '1 0 0 0 1 0 0 0 1', expectedStdout: 'Traccia: 3' },
    ],
    hints: [
      'Gli elementi della diagonale principale hanno riga == colonna.',
      'Non serve nemmeno un doppio ciclo: basta for (int i = 0; i < 3; i++) somma += m[i][i];.',
      'Stampa printf("Traccia: %d\\n", somma);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int m[3][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &m[i][j]);
        }
    }
    int somma = 0;
    for (int i = 0; i < 3; i++) {
        somma += m[i][i];
    }
    printf("Traccia: %d\\n", somma);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Sulla diagonale principale i == j, quindi gli elementi sono m[0][0], m[1][1], m[2][2].',
        'Per la matrice 1..9: 1 + 5 + 9 = 15.',
      ],
      keyStatements: [
        { code: 'm[i][i]', meaning: 'Accede all’elemento i-esimo sulla diagonale principale.' },
      ],
      commonMistakes: [
        'Sommare anche m[i][2 - i] (che è la diagonale secondaria).',
      ],
      alternativeExample: {
        title: 'Diagonale secondaria',
        code: `sommaSec += m[i][N - 1 - i];`,
        note: 'Su una matrice N×N la diagonale opposta ha colonna N - 1 - i.',
      },
    },
    commonErrorsSummary: ['Confondere diagonale principale e secondaria'],
  },
  {
    id: 'm2-e16',
    moduleId: 'mod-2',
    order: 16,
    title: 'Passare una matrice a una funzione',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 40,
    description:
      'Scrivi la funzione `int sommaMatrice(int m[][3], int righe)` che somma tutti gli elementi di una matrice con `righe` righe e `3` colonne. Nel `main`, dichiara `int tabella[2][3] = {{2, 4, 6}, {1, 3, 5}};`, chiama `sommaMatrice(tabella, 2)` e stampa il risultato.',
    learningObjective:
      'Capire perché in C, passando una matrice 2D a una funzione, la seconda dimensione ([3]) deve sempre essere specificata.',
    starterCode: `#include <stdio.h>

// Scrivi qui int sommaMatrice(int m[][3], int righe)

int main(void) {
    int tabella[2][3] = {{2, 4, 6}, {1, 3, 5}};
    // Chiama sommaMatrice(tabella, 2) e stampa il risultato
    
    return 0;
}
`,
    expectedOutputSummary: '21',
    testCases: [
      { id: 'tc-1', label: 'Somma 2+4+6+1+3+5 = 21', stdin: '', expectedStdout: '21' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bint\s+sommaMatrice\s*\(/,
        message: 'Devi definire la funzione int sommaMatrice(int m[][3], int righe).',
      },
    ],
    hints: [
      'Il compilatore deve sapere quante colonne ha ogni riga per calcolare dove inizia m[i][0]: ecco perché serve int m[][3].',
      'Dentro sommaMatrice usa due cicli: i da 0 a righe-1 e j da 0 a 2, accumulando s += m[i][j].',
      'Nel main passa il solo nome della matrice: printf("%d\\n", sommaMatrice(tabella, 2));.',
    ],
    solutionCode: `#include <stdio.h>

int sommaMatrice(int m[][3], int righe) {
    int s = 0;
    for (int i = 0; i < righe; i++) {
        for (int j = 0; j < 3; j++) {
            s += m[i][j];
        }
    }
    return s;
}

int main(void) {
    int tabella[2][3] = {{2, 4, 6}, {1, 3, 5}};
    printf("%d\\n", sommaMatrice(tabella, 2));
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'In memoria una matrice è salvata una riga dopo l’altra.',
        'Specificando [][3], la funzione sa che la riga i inizia all’offset i * 3.',
        '2+4+6+1+3+5 = 21.',
      ],
      keyStatements: [
        { code: 'int m[][3]', meaning: 'Le righe possono restare vuote [], le colonne [3] sono obbligatorie in C.' },
      ],
      commonMistakes: [
        'Scrivere int m[][] lasciando vuote entrambe le parentesi quadre (non compila in C!).',
      ],
      alternativeExample: {
        title: 'Costante per le colonne',
        code: `#define COLS 3\nint sommaMatrice(int m[][COLS], int righe)`,
        note: 'Usare #define COLS evita numeri magici sparsi nel codice.',
      },
    },
    commonErrorsSummary: ['Lasciare vuote entrambe le dimensioni int m[][]'],
  },
];

