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
