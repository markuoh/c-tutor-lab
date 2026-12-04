import { Exercise } from '../types/curriculum';

export interface ExamExercise extends Exercise {
  topicTag: string;
  recommendedModuleId: string;
}

export const EXAM_EXERCISES: ExamExercise[] = [
  {
    id: 'exam-1',
    moduleId: 'exam',
    order: 1,
    topicTag: 'Funzioni e Matrici 2D',
    recommendedModuleId: 'mod-2',
    title: 'Somma degli elementi positivi in una matrice 2D',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 0,
    description:
      'Scrivi una funzione `int sommaPositiviMatrice(int m[][3], int righe)` che scorre una matrice di `righe` righe e `3` colonne e restituisce la somma dei soli elementi strettamente maggiori di zero (`> 0`).\nNel `main`, leggi da stdin un intero `r` (numero di righe, al massimo 10), poi i `r * 3` interi della matrice, e stampa `Somma positivi: <risultato>`.',
    learningObjective:
      'Saper passare una matrice bidimensionale a una funzione con numero di colonne esplicito e filtrare gli elementi con cicli annidati.',
    starterCode: `#include <stdio.h>

// Scrivi int sommaPositiviMatrice(int m[][3], int righe)

int main(void) {
    int r;
    int mat[10][3];
    scanf("%d", &r);
    // Leggi mat[i][j] e stampa Somma positivi: ...
    
    return 0;
}
`,
    sampleInput: '2\n3 -1 4\n-5 2 0',
    expectedOutputSummary: 'Somma positivi: 9',
    testCases: [
      {
        id: 'ex1-tc1',
        label: 'Matrice 2x3 con positivi e negativi',
        stdin: '2\n3 -1 4\n-5 2 0',
        expectedStdout: 'Somma positivi: 9',
      },
      {
        id: 'ex1-tc2',
        label: 'Matrice 3x3 tutti negativi o zero',
        stdin: '3\n-1 -2 0\n0 -4 -5\n-1 0 -3',
        expectedStdout: 'Somma positivi: 0',
      },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bint\s+sommaPositiviMatrice\s*\(/,
        message: 'Definisci la funzione richiesta int sommaPositiviMatrice(int m[][3], int righe).',
      },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>

int sommaPositiviMatrice(int m[][3], int righe) {
    int somma = 0;
    for (int i = 0; i < righe; i++) {
        for (int j = 0; j < 3; j++) {
            if (m[i][j] > 0) {
                somma += m[i][j];
            }
        }
    }
    return somma;
}

int main(void) {
    int r;
    int mat[10][3];
    scanf("%d", &r);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &mat[i][j]);
        }
    }
    printf("Somma positivi: %d\\n", sommaPositiviMatrice(mat, r));
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'In C quando passi una matrice 2D a una funzione devi sempre specificare la seconda dimensione (int m[][3]) affinché il compilatore calcoli lo spiazzamento tra una riga e la successiva.',
        'Il doppio ciclo for scorre prima le righe i (0..righe-1) e poi le colonne j (0..2).',
        'La condizione if (m[i][j] > 0) accumula solo i valori positivi.',
      ],
      keyStatements: [
        { code: 'int sommaPositiviMatrice(int m[][3], int righe)', meaning: 'Colonne fisse a 3, numero di righe passato come parametro.' },
      ],
      commonMistakes: [
        'Scrivere int m[][] senza il 3: in C non compila.',
        'Scambiare gli indici mat[j][i] invece di mat[i][j].',
      ],
      alternativeExample: {
        title: 'Somma per singola riga',
        code: `for (int i = 0; i < righe; i++) {\n    int sr = 0;\n    for (int j = 0; j < 3; j++) sr += m[i][j];\n}`,
        note: 'Lo stesso doppio ciclo permette anche di calcolare statistiche riga per riga.',
      },
    },
    commonErrorsSummary: ['Omettere il numero di colonne nel parametro m[][3]'],
  },
  {
    id: 'exam-2',
    moduleId: 'exam',
    order: 2,
    topicTag: 'Puntatori e Passaggio per Indirizzo',
    recommendedModuleId: 'mod-3',
    title: 'Calcolo simultaneo di minimo, massimo e media via puntatori',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 0,
    description:
      'Scrivi una funzione `void minMaxMedia(int v[], int n, int *min, int *max, double *media)` che calcola in un solo passaggio minimo, massimo e media dell’array `v` di lunghezza `n`, scrivendo i risultati nelle variabili puntate da `min`, `max` e `media`.\nNel `main`, leggi `n` (al massimo 50) e `n` interi, chiama `minMaxMedia` e stampa `Min: <min> Max: <max> Media: <media>` con `%.2f` per la media.',
    learningObjective:
      'Usare i parametri puntatore (int*, double*) per restituire più risultati da una funzione void.',
    starterCode: `#include <stdio.h>

// Scrivi void minMaxMedia(int v[], int n, int *min, int *max, double *media)

int main(void) {
    int n;
    int v[50];
    scanf("%d", &n);
    // Leggi v, chiama minMaxMedia e stampa Min: .. Max: .. Media: ..
    
    return 0;
}
`,
    sampleInput: '4\n10 4 7 9',
    expectedOutputSummary: 'Min: 4 Max: 10 Media: 7.50',
    testCases: [
      {
        id: 'ex2-tc1',
        label: 'Array 4 elementi',
        stdin: '4\n10 4 7 9',
        expectedStdout: 'Min: 4 Max: 10 Media: 7.50',
        numericTolerance: 0.01,
      },
      {
        id: 'ex2-tc2',
        label: 'Array con negativi',
        stdin: '5\n-3 8 0 -10 5',
        expectedStdout: 'Min: -10 Max: 8 Media: 0.00',
        numericTolerance: 0.01,
      },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bvoid\s+minMaxMedia\s*\(/,
        message: 'Definisci la funzione void minMaxMedia(int v[], int n, int *min, int *max, double *media).',
      },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>

void minMaxMedia(int v[], int n, int *min, int *max, double *media) {
    *min = v[0];
    *max = v[0];
    int somma = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
        somma += v[i];
    }
    *media = (double)somma / n;
}

int main(void) {
    int n;
    int v[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    int mn, mx;
    double avg;
    minMaxMedia(v, n, &mn, &mx, &avg);
    printf("Min: %d Max: %d Media: %.2f\\n", mn, mx, avg);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'Nel main dichiari mn, mx e avg e passi i loro indirizzi (&mn, &mx, &avg) alla funzione.',
        'Dentro minMaxMedia dereferenzi i puntatori (*min, *max, *media) per modificare direttamente le variabili del main.',
        'Il cast (double)somma / n evita la divisione intera troncata.',
      ],
      keyStatements: [
        { code: '*media = (double)somma / n;', meaning: 'Scrive il quoziente in virgola mobile nella variabile double del main.' },
      ],
      commonMistakes: [
        'Inizializzare *min = 0 invece che *min = v[0] (fallisce se tutti i numeri sono positivi o negativi!).',
        'Dimenticare il cast (double) facendo divisione intera.',
      ],
      alternativeExample: {
        title: 'Uso di double somma = 0.0;',
        code: `double somma = 0.0;\nfor (int i = 0; i < n; i++) somma += v[i];\n*media = somma / n;`,
        note: 'Usare double per somma evita anche rischi di overflow su array grandi.',
      },
    },
    commonErrorsSummary: ['Dimenticare & al momento della chiamata', 'Divisione intera su somma / n'],
  },
  {
    id: 'exam-3',
    moduleId: 'exam',
    order: 3,
    topicTag: 'Allocazione Dinamica (malloc, NULL, free)',
    recommendedModuleId: 'mod-4',
    title: 'Vettore dinamico di misure con controllo NULL e free',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 0,
    description:
      'Leggi da stdin un intero `N` (`N >= 1`), alloca dinamicamente nello Heap un array di `N` valori `double` usando `malloc` e `sizeof(double)`, verifica che il puntatore non sia `NULL` (in tal caso esci con `return 1;`), leggi gli `N` valori `double`, conta quanti sono maggiori o uguali alla media dell’array, stampa `Sopra media: <conteggio>` e libera la memoria con `free`.',
    learningObjective:
      'Gestire l’intero ciclo di vita della memoria dinamica: malloc con sizeof, controllo NULL, elaborazione e free.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // Alloca dinamicamente n double, controlla NULL, calcola media e conta >= media, poi free
    
    return 0;
}
`,
    sampleInput: '5\n2.0 4.0 6.0 8.0 10.0',
    expectedOutputSummary: 'Sopra media: 3',
    testCases: [
      {
        id: 'ex3-tc1',
        label: '5 valori simmetrici',
        stdin: '5\n2.0 4.0 6.0 8.0 10.0',
        expectedStdout: 'Sopra media: 3',
      },
      {
        id: 'ex3-tc2',
        label: '4 valori con decimali',
        stdin: '4\n1.5 2.5 9.0 3.0',
        expectedStdout: 'Sopra media: 1',
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bmalloc\s*\(/, message: 'Usa malloc per allocare dinamicamente i dati nello Heap.' },
      { pattern: /\bsizeof\s*\(/, message: 'Usa sizeof(double) (o sizeof(*v)) dentro malloc.' },
      { pattern: /\bNULL\b/, message: 'Controlla il puntatore contro NULL prima di usarlo.' },
      { pattern: /\bfree\s*\(/, message: 'Libera la memoria con free(...) prima di terminare.' },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    double *v = (double *)malloc(n * sizeof(double));
    if (v == NULL) {
        return 1;
    }

    double somma = 0.0;
    for (int i = 0; i < n; i++) {
        scanf("%lf", &v[i]);
        somma += v[i];
    }
    double media = somma / n;

    int count = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] >= media) {
            count++;
        }
    }

    printf("Sopra media: %d\\n", count);
    free(v);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'Alloca n * sizeof(double) byte nello Heap.',
        'Verifica subito if (v == NULL) return 1; per sicurezza.',
        'Calcola la media in un primo ciclo, poi conta gli elementi >= media in un secondo ciclo (per questo serve memorizzarli in un array!).',
        'Chiama free(v) alla fine per evitare memory leak.',
      ],
      keyStatements: [
        { code: 'double *v = (double *)malloc(n * sizeof(double));', meaning: 'Alloca spazio esatto per n numeri double.' },
      ],
      commonMistakes: [
        'Usare %f invece di %lf dentro scanf per leggere un double.',
        'Scrivere malloc(n) dimenticando * sizeof(double).',
      ],
      alternativeExample: {
        title: 'Uso di calloc',
        code: `double *v = (double *)calloc(n, sizeof(double));`,
        note: 'calloc alloca e azzera la memoria contemporaneamente.',
      },
    },
    commonErrorsSummary: ['Dimenticare * sizeof(double)', 'Usare %f invece di %lf in scanf'],
  },
  {
    id: 'exam-4',
    moduleId: 'exam',
    order: 4,
    topicTag: 'File in C (FILE*, fscanf, fclose)',
    recommendedModuleId: 'mod-5',
    title: 'Lettura e analisi di un file di sensori (.dat)',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 0,
    description:
      'Il file `sensori.dat` contiene un numero imprecisato di righe, ciascuna con due numeri: un intero `id` e una temperatura `double`.\nAprilo in lettura (`"r"`), controlla che `fp != NULL`, leggi tutte le righe fino a `EOF` con `while (fscanf(fp, "%d %lf", &id, &temp) == 2)`, chiudi il file con `fclose(fp)` e stampa `Letti: <conteggio> Media: <media>` con 2 decimali (`%.2f`).',
    learningObjective:
      'Leggere correttamente file tabellari di lunghezza ignota con controllo sul valore restituito da fscanf e chiusura sicura.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("sensori.dat", "r");
    // Controlla NULL, leggi coppie (id, temp) fino a EOF, chiudi il file e stampa
    
    return 0;
}
`,
    sampleInput: '',
    expectedOutputSummary: 'Letti: 4 Media: 22.50',
    testCases: [
      {
        id: 'ex4-tc1',
        label: 'File sensori.dat con 4 righe',
        stdin: '',
        virtualInputFiles: {
          'sensori.dat': '1 20.0\n2 25.0\n3 21.5\n4 23.5\n',
        },
        expectedStdout: 'Letti: 4 Media: 22.50',
        numericTolerance: 0.01,
      },
      {
        id: 'ex4-tc2',
        label: 'File sensori.dat con 3 righe',
        stdin: '',
        virtualInputFiles: {
          'sensori.dat': '10 18.0\n11 21.0\n12 24.0\n',
        },
        expectedStdout: 'Letti: 3 Media: 21.00',
        numericTolerance: 0.01,
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bfopen\s*\(/, message: 'Apri il file con fopen("sensori.dat", "r").' },
      { pattern: /\bNULL\b/, message: 'Controlla se fp == NULL prima di leggere.' },
      { pattern: /\bfclose\s*\(/, message: 'Chiudi sempre il file con fclose(fp);.' },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("sensori.dat", "r");
    if (fp == NULL) {
        return 1;
    }

    int id, count = 0;
    double temp, somma = 0.0;
    while (fscanf(fp, "%d %lf", &id, &temp) == 2) {
        somma += temp;
        count++;
    }
    fclose(fp);

    double media = count > 0 ? somma / count : 0.0;
    printf("Letti: %d Media: %.2f\\n", count, media);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'Controllare fscanf(fp, "%d %lf", &id, &temp) == 2 garantisce che il ciclo prosegua solo finché entrambe le colonne sono state lette con successo.',
        'Evita while (!feof(fp)), che causerebbe una lettura ripetuta dell’ultima riga.',
        'fclose(fp) rilascia subito la risorsa prima della stampa finale.',
      ],
      keyStatements: [
        { code: 'while (fscanf(fp, "%d %lf", &id, &temp) == 2)', meaning: 'Ciclo idiomatico e sicuro per leggere record fino a fine file.' },
      ],
      commonMistakes: [
        'Usare while (!feof(fp)) raddoppiando l’ultima riga.',
        'Dimenticare fclose(fp);.',
      ],
      alternativeExample: {
        title: 'Controllo != EOF',
        code: `while (fscanf(fp, "%d %lf", &id, &temp) != EOF)`,
        note: 'Controllare == 2 è ancora più robusto perché rifiuta righe parziali o malformate.',
      },
    },
    commonErrorsSummary: ['Usare while (!feof(fp))', 'Dimenticare fclose(fp)'],
  },
  {
    id: 'exam-5',
    moduleId: 'exam',
    order: 5,
    topicTag: 'Simulazioni Numeriche e Statistica Campionaria',
    recommendedModuleId: 'mod-7',
    title: 'Media, deviazione standard campionaria e misure entro 1 sigma',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 0,
    description:
      'Scrivi un programma che legge da stdin un intero `N` (`N >= 2`), alloca dinamicamente `N` numeri `double` con `malloc`, legge gli `N` campioni e calcola:\n1. La media campionaria `media`;\n2. La deviazione standard campionaria `std = sqrt(sum((x[i] - media)^2) / (N - 1))` (con divisore `N - 1`, correzione di Bessel);\n3. Quanti campioni distano dalla media non più di una deviazione standard (`fabs(x[i] - media) <= std`).\nStampa esattamente `Media: %.2f Std: %.2f Entro1Sigma: %d` e libera la memoria con `free`.',
    learningObjective:
      'Combinare allocazione dinamica, libreria <math.h> e formula esatta della deviazione standard campionaria.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // Alloca n double, leggi dati, calcola media, deviazione standard (N-1) e conteggio entro 1 sigma
    
    return 0;
}
`,
    sampleInput: '5\n10.0 12.0 14.0 16.0 18.0',
    expectedOutputSummary: 'Media: 14.00 Std: 3.16 Entro1Sigma: 3',
    testCases: [
      {
        id: 'ex5-tc1',
        label: 'Campione 5 valori equispaziati',
        stdin: '5\n10.0 12.0 14.0 16.0 18.0',
        expectedStdout: 'Media: 14.00 Std: 3.16 Entro1Sigma: 3',
        numericTolerance: 0.02,
      },
      {
        id: 'ex5-tc2',
        label: 'Campione 4 valori',
        stdin: '4\n2.0 4.0 4.0 6.0',
        expectedStdout: 'Media: 4.00 Std: 1.63 Entro1Sigma: 2',
        numericTolerance: 0.02,
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bsqrt\s*\(/, message: 'Usa sqrt(...) da <math.h> per calcolare la deviazione standard.' },
      { pattern: /\bmalloc\s*\(/, message: 'Alloca dinamicamente il campione con malloc.' },
      { pattern: /\bfree\s*\(/, message: 'Libera la memoria dinamica con free.' },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main(void) {
    int n;
    scanf("%d", &n);
    double *x = (double *)malloc(n * sizeof(double));
    if (x == NULL) return 1;

    double somma = 0.0;
    for (int i = 0; i < n; i++) {
        scanf("%lf", &x[i]);
        somma += x[i];
    }
    double media = somma / n;

    double scarti2 = 0.0;
    for (int i = 0; i < n; i++) {
        double d = x[i] - media;
        scarti2 += d * d;
    }
    double std = sqrt(scarti2 / (n - 1));

    int entro = 0;
    for (int i = 0; i < n; i++) {
        if (fabs(x[i] - media) <= std) {
            entro++;
        }
    }

    printf("Media: %.2f Std: %.2f Entro1Sigma: %d\\n", media, std, entro);
    free(x);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'La deviazione standard campionaria usa (n - 1) al denominatore (correzione di Bessel), non n.',
        'fabs(x[i] - media) calcola il valore assoluto in virgola mobile (non abs(), che tronca a int!).',
        'Servono più passaggi sullo stesso array (prima media, poi varianza, poi filtro entro 1 sigma): ecco perché memorizzarlo in memoria dinamica.',
      ],
      keyStatements: [
        { code: 'double std = sqrt(scarti2 / (n - 1));', meaning: 'Formula della deviazione standard campionaria.' },
        { code: 'fabs(x[i] - media) <= std', meaning: 'Controllo entro 1 deviazione standard dalla media.' },
      ],
      commonMistakes: [
        'Dividere per n invece di (n - 1).',
        'Usare abs(...) al posto di fabs(...) sui numeri double.',
      ],
      alternativeExample: {
        title: 'Uso di pow(d, 2)',
        code: `scarti2 += pow(x[i] - media, 2);`,
        note: 'd * d è equivalente a pow(d, 2) ma più veloce e preciso.',
      },
    },
    commonErrorsSummary: ['Dividere per n invece di (n-1)', 'Usare abs() invece di fabs()'],
  },
];

export const LAB_PARZIALE_EXERCISES: ExamExercise[] = [
  {
    id: 'lab-1',
    moduleId: 'exam',
    order: 1,
    topicTag: 'Scheda Lab 1 · Camminatori 1D (Puntatori + Heap + File)',
    recommendedModuleId: 'mod-7',
    title: 'Problema 1: Camminatori casuali su [0, 2L] con distribuzione su file',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 0,
    description:
      'Simula N camminatori casuali su un segmento intero [0, 2L]. Tutti partono da x_i(0) = L. A ogni passo, se un camminatore non è su un bordo (0 < x[i] < 2*L), con probabilità a resta fermo e con probabilità 1 - a si sposta (+1 con probabilità b, -1 con probabilità 1 - b).\n' +
      'Istruzioni dettagliate:\n' +
      '1. Scrivi void input(int *N, int *L, int *T, double *a, double *b) che legge i 5 valori in un ciclo do-while controllando N > 0, L > 0, T > 0, 0 < a < 1 e 0 < b < 1.\n' +
      '2. Nel main chiama input(&N, &L, &T, &a, &b), alloca dinamicamente d con calloc(2 * L + 1, sizeof(int)) e x con malloc(N * sizeof(int)) (con controllo NULL), inizializza tutti gli x[i] = L e chiama srand(7).\n' +
      '3. Scrivi void passo(int *x, int N, int L, double a, double b) usando u = (double)rand() / RAND_MAX.\n' +
      '4. Scrivi void distribuzione(int *x, int N, int *d, int L) che azzera d[0..2*L] e conta d[x[i]]++.\n' +
      '5. Scrivi double media(int *x, int N, double *varianza) che ritorna la media e salva la varianza sum((x[i]-m)^2)/N in *varianza.\n' +
      '6. Apri "camminatori.dat" in scrittura ("w"): per T passi chiama passo e media, scrivendo t, media e varianza.\n' +
      '7. Chiama distribuzione, apri "camminatori-distr.dat" e scrivi k e d[k] per k da 0 a 2*L. Chiudi i file e libera x e d con free.\n' +
      '8. Prima di terminare stampa su schermo: Valido: 1 Conservazione: <somma_di_d> (dove somma_di_d è la somma effettiva dei conteggi in d, che deve valere N).',
    learningObjective:
      'Affrontare una traccia completa di laboratorio d’esame collegando input con puntatori, malloc/calloc/free, probabilità con rand() e scrittura di file .dat.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

void input(int *N, int *L, int *T, double *a, double *b) {
    // Leggi e valida con do-while: N>0, L>0, T>0, 0<a<1, 0<b<1
}

void passo(int *x, int N, int L, double a, double b) {
    // Aggiorna ogni camminatore se 0 < x[i] < 2*L
}

void distribuzione(int *x, int N, int *d, int L) {
    // Azzera d[0..2*L] e conta d[x[i]]++
}

double media(int *x, int N, double *varianza) {
    // Ritorna media e salva varianza in *varianza
    return 0.0;
}

int main(void) {
    int N, L, T;
    double a, b;
    input(&N, &L, &T, &a, &b);

    // Alloca d (calloc) e x (malloc), inizializza x[i] = L, srand(7)
    // Ciclo T passi su "camminatori.dat", poi distribuzione su "camminatori-distr.dat"
    // fclose, free, e printf("Valido: %d Conservazione: %d\\n", valido, sommaD);
    return 0;
}
`,
    sampleInput: '20 5 15 0.2 0.5',
    expectedOutputSummary: 'Valido: 1 Conservazione: 20',
    testCases: [
      {
        id: 'lab1-tc1',
        label: 'Simulazione 20 camminatori, L=5, T=15',
        stdin: '20 5 15 0.2 0.5',
        expectedStdout: 'Valido: 1 Conservazione: 20',
      },
      {
        id: 'lab1-tc2',
        label: 'Test validazione do-while (scarta N=-5 poi legge dati validi)',
        stdin: '-5 5 15 0.2 0.5\n12 4 8 0.3 0.7',
        expectedStdout: 'Valido: 1 Conservazione: 12',
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bvoid\s+input\s*\(/, message: 'Definisci void input(int *N, int *L, int *T, double *a, double *b).' },
      { pattern: /\bvoid\s+passo\s*\(/, message: 'Definisci void passo(int *x, int N, int L, double a, double b).' },
      { pattern: /\bvoid\s+distribuzione\s*\(/, message: 'Definisci void distribuzione(int *x, int N, int *d, int L).' },
      { pattern: /\bdouble\s+media\s*\(/, message: 'Definisci double media(int *x, int N, double *varianza).' },
      { pattern: /\bcalloc\s*\(/, message: 'Usa calloc per allocare e azzerare il vettore distribuzione d.' },
      { pattern: /\bmalloc\s*\(/, message: 'Usa malloc per allocare il vettore posizioni x.' },
      { pattern: /\bfopen\s*\(/, message: 'Apri i file .dat con fopen.' },
      { pattern: /\bfclose\s*\(/, message: 'Chiudi entrambi i file con fclose.' },
      { pattern: /\bfree\s*\(/, message: 'Libera la memoria dinamica con free.' },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

void input(int *N, int *L, int *T, double *a, double *b) {
    do {
        scanf("%d %d %d %lf %lf", N, L, T, a, b);
    } while (*N <= 0 || *L <= 0 || *T <= 0 || *a <= 0.0 || *a >= 1.0 || *b <= 0.0 || *b >= 1.0);
}

void passo(int *x, int N, int L, double a, double b) {
    for (int i = 0; i < N; i++) {
        if (x[i] > 0 && x[i] < 2 * L) {
            double u1 = (double)rand() / RAND_MAX;
            if (u1 >= a) {
                double u2 = (double)rand() / RAND_MAX;
                if (u2 < b) {
                    x[i]++;
                } else {
                    x[i]--;
                }
            }
        }
    }
}

void distribuzione(int *x, int N, int *d, int L) {
    for (int k = 0; k <= 2 * L; k++) {
        d[k] = 0;
    }
    for (int i = 0; i < N; i++) {
        if (x[i] >= 0 && x[i] <= 2 * L) {
            d[x[i]]++;
        }
    }
}

double media(int *x, int N, double *varianza) {
    double somma = 0.0;
    for (int i = 0; i < N; i++) {
        somma += x[i];
    }
    double m = somma / N;
    double scarti2 = 0.0;
    for (int i = 0; i < N; i++) {
        double diff = x[i] - m;
        scarti2 += diff * diff;
    }
    *varianza = scarti2 / N;
    return m;
}

int main(void) {
    int N, L, T;
    double a, b;
    input(&N, &L, &T, &a, &b);

    int *d = (int *)calloc(2 * L + 1, sizeof(int));
    int *x = (int *)malloc(N * sizeof(int));
    if (d == NULL || x == NULL) {
        free(d);
        free(x);
        return 1;
    }

    for (int i = 0; i < N; i++) {
        x[i] = L;
    }
    srand(7);

    FILE *fp = fopen("camminatori.dat", "w");
    if (fp == NULL) {
        free(d);
        free(x);
        return 1;
    }

    double m = (double)L, var = 0.0;
    for (int t = 0; t < T; t++) {
        passo(x, N, L, a, b);
        m = media(x, N, &var);
        fprintf(fp, "%d %.6f %.6f\\n", t, m, var);
    }
    fclose(fp);

    distribuzione(x, N, d, L);
    FILE *fd = fopen("camminatori-distr.dat", "w");
    if (fd == NULL) {
        free(d);
        free(x);
        return 1;
    }
    int sommaD = 0;
    for (int k = 0; k <= 2 * L; k++) {
        fprintf(fd, "%d %d\\n", k, d[k]);
        sommaD += d[k];
    }
    fclose(fd);

    int valido = (m >= 0.0 && m <= 2.0 * L && var >= 0.0) ? 1 : 0;
    printf("Valido: %d Conservazione: %d\\n", valido, sommaD);

    free(x);
    free(d);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'In void input(int *N, ...) i parametri sono già puntatori: dentro scanf non si usa &, mentre nel controllo do-while si usa *N.',
        'd ha dimensione 2 * L + 1 perché gli indici validi vanno da 0 a 2*L inclusi; calloc li azzera subito.',
        'media restituisce la media via return e salva la varianza nella variabile del main tramite *varianza.',
        'La somma di tutte le frequenze in d[0..2*L] deve sempre conservare il numero totale N di camminatori.',
      ],
      keyStatements: [
        { code: 'scanf("%d %d %d %lf %lf", N, L, T, a, b);', meaning: 'Lettura diretta sugli indirizzi ricevuti da input, senza &.' },
        { code: 'int *d = (int *)calloc(2 * L + 1, sizeof(int));', meaning: '2*L+1 celle inizializzate a 0 per tutte le posizioni [0..2L].' },
      ],
      commonMistakes: [
        'Mettere & davanti ai parametri dentro void input(...) causando crash o bug.',
        'Allocare d lungo 2*L invece di 2*L + 1 andando fuori bordo su d[2*L].',
        'Dimenticare il cast (double) in (double)rand() / RAND_MAX.',
      ],
      alternativeExample: {
        title: 'Variante con offset [-L, +L]',
        code: `// Se x[i] parte da 0 e si muove tra -L e +L:\nd[x[i] + L]++;`,
        note: 'Quando le posizioni possono essere negative, si somma +L per ottenere indici >= 0.',
      },
    },
    commonErrorsSummary: ['& superfluo in input()', 'Allocazione 2*L invece di 2*L+1', 'Dimenticare free/fclose'],
  },
  {
    id: 'lab-2',
    moduleId: 'exam',
    order: 2,
    topicTag: 'Scheda Lab 2 · Roulette (while + sprintf + Puntatori)',
    recommendedModuleId: 'mod-5',
    title: 'Problema 2: Simulazione Roulette con while(K > 0 && t < T) e sprintf',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 0,
    description:
      'Simula R partite a roulette partendo da capitale iniziale K0 per al più T turni con strategia s (1..4):\n' +
      '- s = 1: punta sempre 1 su pari.\n' +
      '- s = 2: punta 1 alternando pari (t pari) e dispari (t dispari).\n' +
      '- s = 3 (raddoppio): punta 1 se al turno prima ha vinto (g == 0), altrimenti 2*g (senza superare il capitale K).\n' +
      '- s = 4: punta tutto K su pari.\n' +
      'Istruzioni dettagliate:\n' +
      '1. Scrivi void input(int *K0, int *T, int *s, int *R) validando con do-while: K0 > 0, T > 0, 1 <= s <= 4, R > 0.\n' +
      '2. Scrivi int turno(int *K, int s, int t, int g) che estrae r = rand() % 37 (0 perde sempre; pari/dispari vincono il doppio della puntata), aggiorna *K tramite puntatore e restituisce 0 se vince oppure la puntata g persa.\n' +
      '3. Scrivi void gioca(int *c, int K, int T, int s) che usa un ciclo while (K > 0 && t < T) chiamando turno(&K, s, t, g) e accumulando c[t] += K;.\n' +
      '4. Nel main chiama srand(7), alloca c con calloc(T, sizeof(int)), chiama R volte gioca(c, K0, T, s), costruisci il nome file con sprintf(filename, "roulette-%d.dat", s), salva t e (double)c[t]/R sul file, chiudi il file, libera c e stampa:\n' +
      'File: <filename> Ripetizioni: <R> Passi: <T>',
    learningObjective:
      'Usare il ciclo while con doppia condizione di arresto, modificare uno stato tramite puntatore (*K) e generare nomi di file dinamici con sprintf.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

void input(int *K0, int *T, int *s, int *R) {
    // Leggi e valida K0>0, T>0, 1<=s<=4, R>0
}

int turno(int *K, int s, int t, int g) {
    // Calcola puntata, estrai r = rand() % 37, aggiorna *K, ritorna 0 se vince o puntata se perde
    return 0;
}

void gioca(int *c, int K, int T, int s) {
    // Usa while (K > 0 && t < T) per simulare una partita
}

int main(void) {
    int K0, T, s, R;
    input(&K0, &T, &s, &R);
    srand(7);

    // Alloca c con calloc, ripeti R volte gioca, salva su roulette-<s>.dat con sprintf
    // fclose, free, e stampa: File: roulette-<s>.dat Ripetizioni: <R> Passi: <T>
    return 0;
}
`,
    sampleInput: '10 20 1 15',
    expectedOutputSummary: 'File: roulette-1.dat Ripetizioni: 15 Passi: 20',
    testCases: [
      {
        id: 'lab2-tc1',
        label: 'Strategia 1 (puntata fissa) su 15 partite',
        stdin: '10 20 1 15',
        expectedStdout: 'File: roulette-1.dat Ripetizioni: 15 Passi: 20',
      },
      {
        id: 'lab2-tc2',
        label: 'Validazione strategia s=9 scartata, poi strategia 3 (raddoppio)',
        stdin: '10 15 9 10\n10 15 3 10',
        expectedStdout: 'File: roulette-3.dat Ripetizioni: 10 Passi: 15',
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bwhile\s*\(/, message: 'Usa un ciclo while (es. while (K > 0 && t < T)) in gioca e do-while in input.' },
      { pattern: /\bsprintf\s*\(/, message: 'Genera il nome del file con sprintf(filename, "roulette-%d.dat", s);.' },
      { pattern: /\bcalloc\s*\(/, message: 'Alloca e azzera c con calloc(T, sizeof(int)).' },
      { pattern: /\bfopen\s*\(/, message: 'Apri il file con fopen(filename, "w").' },
      { pattern: /\bfclose\s*\(/, message: 'Chiudi il file con fclose(fp);.' },
      { pattern: /\bfree\s*\(/, message: 'Libera il vettore c con free(c);.' },
    ],
    hints: ['', '', ''],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

void input(int *K0, int *T, int *s, int *R) {
    do {
        scanf("%d %d %d %d", K0, T, s, R);
    } while (*K0 <= 0 || *T <= 0 || *s < 1 || *s > 4 || *R <= 0);
}

int turno(int *K, int s, int t, int g) {
    int puntata = 1;
    if (s == 3) {
        puntata = (g == 0) ? 1 : 2 * g;
    } else if (s == 4) {
        puntata = *K;
    }
    if (puntata > *K) {
        puntata = *K;
    }

    int r = rand() % 37;
    int vince = 0;
    if (r > 0) {
        if (s == 2 && (t % 2 == 1)) {
            if (r % 2 == 1) vince = 1;
        } else {
            if (r % 2 == 0) vince = 1;
        }
    }

    if (vince) {
        *K += puntata;
        return 0;
    }
    *K -= puntata;
    return puntata;
}

void gioca(int *c, int K, int T, int s) {
    int t = 0;
    int g = 0;
    while (K > 0 && t < T) {
        g = turno(&K, s, t, g);
        c[t] += K;
        t++;
    }
}

int main(void) {
    int K0, T, s, R;
    input(&K0, &T, &s, &R);
    srand(7);

    int *c = (int *)calloc(T, sizeof(int));
    if (c == NULL) {
        return 1;
    }

    for (int i = 0; i < R; i++) {
        gioca(c, K0, T, s);
    }

    char filename[64];
    sprintf(filename, "roulette-%d.dat", s);
    FILE *fp = fopen(filename, "w");
    if (fp == NULL) {
        free(c);
        return 1;
    }

    for (int t = 0; t < T; t++) {
        fprintf(fp, "%d %.6f\\n", t, (double)c[t] / R);
    }
    fclose(fp);
    free(c);

    printf("File: %s Ripetizioni: %d Passi: %d\\n", filename, R, T);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'In gioca non sappiamo a priori a quale turno t finirà il capitale K: per questo si usa while (K > 0 && t < T) e non un for.',
        'Passare &K a turno(&K, ...) permette a turno di modificare direttamente il capitale della partita.',
        'sprintf(filename, "roulette-%d.dat", s) costruisce in memoria la stringa esatta richiesta per ciascuna strategia.',
      ],
      keyStatements: [
        { code: 'while (K > 0 && t < T)', meaning: 'Condizione di arresto doppia: termina se finiscono i soldi o scadono i turni.' },
        { code: 'sprintf(filename, "roulette-%d.dat", s);', meaning: 'Formatta il nome del file in un buffer char[].' },
      ],
      commonMistakes: [
        'Usare un for(t=0; t<T; t++) continuando a giocare anche quando K <= 0.',
        'Dimenticare che 0 alla roulette fa perdere sia pari sia dispari.',
      ],
      alternativeExample: {
        title: 'Contare il numero medio di giocatori attivi',
        code: `// Oltre a c[t] += K, usa un secondo array int *attivi = calloc(T, sizeof(int));\nif (K > 0) attivi[t]++;`,
        note: 'Con due array paralleli ottieni sia il capitale medio sia la frazione di partite ancora attive al turno t.',
      },
    },
    commonErrorsSummary: ['Usare for invece di while (K > 0 && t < T)', 'Errore nella firma o chiamata di sprintf'],
  },
  {
    id: 'lab-3',
    moduleId: 'exam',
    order: 3,
    topicTag: 'Scheda Lab 3 · Python Matplotlib (3 Pannelli)',
    recommendedModuleId: 'mod-6',
    title: 'Grafico completo dei Camminatori con np.loadtxt e subplots(1, 3)',
    type: 'write',
    language: 'python',
    difficulty: 'Intermedio',
    xp: 0,
    description:
      'Completa lo script Python richiesto al punto 9 della Scheda 1 (Camminatori) per visualizzare in una figura con 3 pannelli affiancati (`fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))`):\n' +
      '1. Carica `t, m, var` da `"camminatori.dat"` con `np.loadtxt(..., unpack=True)`.\n' +
      '2. Carica `pos, freq` da `"camminatori-distr.dat"` con `np.loadtxt(..., unpack=True)`.\n' +
      '3. Su `axes[0]` disegna `plot(t, m)` con titolo ed etichette.\n' +
      '4. Su `axes[1]` disegna `plot(t, var)` con titolo ed etichette.\n' +
      '5. Su `axes[2]` disegna `bar(pos, freq)` per la distribuzione finale.\n' +
      '6. Chiama `plt.tight_layout()`, `plt.savefig("camminatori.pdf")` e poi `plt.show()`.',
    learningObjective:
      'Scrivere autonomamente lo script Python di analisi dei file .dat con figura multi-pannello ed esportazione PDF.',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

# 1. Carica camminatori.dat (t, m, var) e camminatori-distr.dat (pos, freq)

# 2. Crea figura 1x3 con plt.subplots(1, 3, figsize=(15, 4.5))

# 3. Disegna axes[0].plot, axes[1].plot, axes[2].bar con titoli ed etichette

# 4. plt.tight_layout(), plt.savefig("camminatori.pdf"), plt.show()
`,
    pythonExpectedTokens: [
      'np.loadtxt',
      'unpack=True',
      'plt.subplots(1,3',
      'axes[0].plot',
      'axes[1].plot',
      'axes[2].bar',
      'plt.tight_layout()',
      'plt.savefig',
      'plt.show()',
    ],
    requiredCodePatterns: [
      {
        pattern: /camminatori\.dat[\s\S]*camminatori-distr\.dat|camminatori-distr\.dat[\s\S]*camminatori\.dat/,
        message: 'Carica entrambi i file "camminatori.dat" e "camminatori-distr.dat" con np.loadtxt.',
      },
      {
        pattern: /savefig\([\s\S]*\)\s*[\r\n]+[\s\S]*plt\.show\(/,
        message: 'Chiama plt.savefig(...) PRIMA di plt.show(), altrimenti salvi una figura vuota.',
      },
    ],
    hints: ['', '', ''],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

t, m, var = np.loadtxt("camminatori.dat", unpack=True)
pos, freq = np.loadtxt("camminatori-distr.dat", unpack=True)

fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))

axes[0].plot(t, m, color="tab:blue", lw=1.8)
axes[0].set_title("Posizione media")
axes[0].set_xlabel("Tempo t")
axes[0].set_ylabel("Media")
axes[0].grid(True, alpha=0.3)

axes[1].plot(t, var, color="tab:orange", lw=1.8)
axes[1].set_title("Varianza nel tempo")
axes[1].set_xlabel("Tempo t")
axes[1].set_ylabel("Varianza")
axes[1].grid(True, alpha=0.3)

axes[2].bar(pos, freq, width=0.8, color="tab:green", alpha=0.85)
axes[2].set_title("Distribuzione finale")
axes[2].set_xlabel("Posizione x")
axes[2].set_ylabel("Camminatori")
axes[2].grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig("camminatori.pdf")
plt.show()
`,
    whyItWorks: {
      stepByStep: [
        'np.loadtxt("...", unpack=True) legge le colonne separate da spazi e le assegna direttamente alle variabili Python.',
        'plt.subplots(1, 3, ...) restituisce un array axes con 3 pannelli affiancati: axes[0], axes[1], axes[2].',
        'plt.savefig("camminatori.pdf") va sempre eseguito prima di plt.show().',
      ],
      keyStatements: [
        { code: 'fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))', meaning: 'Crea 3 assi orizzontali nella stessa finestra.' },
      ],
      commonMistakes: [
        'Mettere plt.show() prima di plt.savefig(...), salvando un file PDF bianco.',
        'Dimenticare unpack=True quando si assegnano più colonne (t, m, var = ...).',
      ],
      alternativeExample: {
        title: 'Salvataggio alternativo in PNG',
        code: `plt.savefig("camminatori.png", dpi=200)`,
        note: 'Puoi esportare sia in .pdf (vettoriale) sia in .png ad alta risoluzione.',
      },
    },
    commonErrorsSummary: ['plt.show() prima di plt.savefig()', 'Dimenticare unpack=True in np.loadtxt'],
  },
];

