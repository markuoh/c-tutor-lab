import { Exercise } from '../../types/curriculum';

export const MODULO_1_EXERCISES: Exercise[] = [
  {
    id: 'm1-e1',
    moduleId: 'mod-1',
    order: 1,
    title: 'Stampare i numeri da 1 a 10',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Usa un ciclo `for` per stampare i numeri interi da `1` a `10`, ciascuno su una nuova riga.',
    learningObjective:
      'Padroneggiare le tre parti di un ciclo for: inizializzazione, condizione e incremento.',
    starterCode: `#include <stdio.h>

int main(void) {
    // Stampa i numeri da 1 a 10, uno per riga
    
    return 0;
}
`,
    expectedOutputSummary: '1\n2\n3\n...\n10',
    testCases: [
      {
        id: 'tc-1',
        label: 'Numeri da 1 a 10',
        stdin: '',
        expectedStdout: '1\n2\n3\n4\n5\n6\n7\n8\n9\n10',
      },
    ],
    hints: [
      'Dichiara un contatore i che parte da 1 e prosegue finché i <= 10.',
      'Ad ogni iterazione stampa i con printf("%d\\n", i); e incrementa con i++.',
      'Scrivi: for (int i = 1; i <= 10; i++) { printf("%d\\n", i); }',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        printf("%d\\n", i);
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'int i = 1 inizializza il contatore prima che il ciclo inizi.',
        'Ad ogni giro controlla i <= 10: se vero esegue printf, poi esegue i++.',
        'Quando i diventa 11, la condizione i <= 10 è falsa e il ciclo termina.',
      ],
      keyStatements: [
        { code: 'for (int i = 1; i <= 10; i++)', meaning: 'Inizia da 1, continua incluso il 10, aumenta di 1 ogni volta.' },
      ],
      commonMistakes: [
        'Scrivere i < 10 fermandosi a 9 invece che a 10.',
      ],
      alternativeExample: {
        title: 'Versione con while',
        code: `int i = 1;\nwhile (i <= 10) {\n    printf("%d\\n", i);\n    i++;\n}`,
        note: 'Ogni ciclo for può essere riscritto come while.',
      },
    },
    commonErrorsSummary: ['Off-by-one: usare < 10 al posto di <= 10'],
  },
  {
    id: 'm1-e2',
    moduleId: 'mod-1',
    order: 2,
    title: 'Stampare i numeri da 1 a N',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Leggi un intero positivo `N` da input e stampa tutti i numeri da `1` a `N` sulla stessa riga separati da uno spazio (es. per `N=5`: `1 2 3 4 5`).',
    learningObjective:
      'Usare una variabile letta da input come limite superiore del ciclo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Stampa da 1 a N separati da spazio
    
    return 0;
}
`,
    sampleInput: '5',
    expectedOutputSummary: '1 2 3 4 5',
    testCases: [
      { id: 'tc-1', label: 'N = 5', stdin: '5', expectedStdout: '1 2 3 4 5' },
      { id: 'tc-2', label: 'N = 1', stdin: '1', expectedStdout: '1' },
    ],
    hints: [
      'Il ciclo è simile al precedente, ma la condizione diventa i <= N.',
      'Stampa "%d " dentro al ciclo e poi printf("\\n"); dopo la fine del ciclo.',
      'for (int i = 1; i <= N; i++) printf("%d ", i); printf("\\n");',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    for (int i = 1; i <= N; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'scanf legge N.',
        'Il ciclo ripete da 1 fino a N compreso, stampando ogni numero seguito da uno spazio.',
        'Alla fine del ciclo viene stampato un a capo finale.',
      ],
      keyStatements: [
        { code: 'i <= N', meaning: 'Il limite del ciclo dipende dinamicamente dal valore letto.' },
      ],
      commonMistakes: [
        'Mettere printf("\\n") dentro al ciclo, stampando un numero per riga.',
      ],
      alternativeExample: {
        title: 'Conto alla rovescia da N a 1',
        code: `for (int i = N; i >= 1; i--) printf("%d ", i);`,
        note: 'Basta invertire inizio, condizione e usare i--.',
      },
    },
    commonErrorsSummary: ['Mettere \\n dentro il ciclo'],
  },
  {
    id: 'm1-e3',
    moduleId: 'mod-1',
    order: 3,
    title: 'Sommare i primi N numeri',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un intero `N` e calcola la somma `1 + 2 + ... + N` usando un accumulatore in un ciclo. Stampa solo il valore finale della somma.',
    learningObjective:
      'Utilizzare correttamente una variabile accumulatore inizializzata a zero prima del ciclo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int somma = 0;
    // Calcola la somma dei primi N numeri
    
    printf("%d\\n", somma);
    return 0;
}
`,
    sampleInput: '10',
    expectedOutputSummary: '55',
    testCases: [
      { id: 'tc-1', label: 'N = 10', stdin: '10', expectedStdout: '55' },
      { id: 'tc-2', label: 'N = 4', stdin: '4', expectedStdout: '10' },
    ],
    hints: [
      'Ad ogni iterazione i, devi aggiungere i al valore già contenuto in somma.',
      'L’istruzione di accumulo è somma = somma + i; oppure somma += i;.',
      'Attenta a lasciare printf("%d\\n", somma); fuori dal ciclo!',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int somma = 0;
    for (int i = 1; i <= N; i++) {
        somma += i;
    }
    printf("%d\\n", somma);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'somma parte da 0 (elemento neutro dell’addizione).',
        'Per i = 1, 2, ..., N la variabile somma si aggiorna: 0 -> 1 -> 3 -> 6 -> ...',
        'Alla fine del ciclo contiene la somma totale.',
      ],
      keyStatements: [
        { code: 'int somma = 0;', meaning: 'Inizializzare sempre gli accumulatori prima del ciclo, altrimenti contengono valori casuali.' },
      ],
      commonMistakes: [
        'Dimenticare = 0 nella dichiarazione di somma.',
        'Scrivere somma = i; al posto di somma += i;.',
      ],
      alternativeExample: {
        title: 'Somma dei quadrati',
        code: `for (int i = 1; i <= N; i++) somma += i * i;`,
        note: 'Lo stesso schema di accumulo vale per qualsiasi serie.',
      },
    },
    commonErrorsSummary: ['Accumulatore non inizializzato a 0'],
  },
  {
    id: 'm1-e4',
    moduleId: 'mod-1',
    order: 4,
    title: 'Calcolare una tabellina',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un intero `k` e stampa la sua tabellina da `1` a `10`, nel formato `k x i = risultato` su ogni riga (es. `3 x 1 = 3`).',
    learningObjective:
      'Formattare stampe ripetute dentro un ciclo usando sia il contatore sia il prodotto.',
    starterCode: `#include <stdio.h>

int main(void) {
    int k;
    scanf("%d", &k);
    // Stampa la tabellina di k da 1 a 10
    
    return 0;
}
`,
    sampleInput: '3',
    expectedOutputSummary: '3 x 1 = 3\n3 x 2 = 6\n...\n3 x 10 = 30',
    testCases: [
      {
        id: 'tc-1',
        label: 'Tabellina del 3',
        stdin: '3',
        expectedStdout:
          '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30',
      },
    ],
    hints: [
      'Il ciclo va da i = 1 a i <= 10.',
      'Dentro printf servono tre %d: il primo per k, il secondo per i e il terzo per k * i.',
      'printf("%d x %d = %d\\n", k, i, k * i);',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", k, i, k * i);
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'k resta fisso per tutta la durata del ciclo.',
        'i varia da 1 a 10.',
        'k * i viene calcolato al volo ad ogni iterazione.',
      ],
      keyStatements: [
        { code: 'printf("%d x %d = %d\\n", k, i, k * i);', meaning: 'Combina testo fisso e più espressioni.' },
      ],
      commonMistakes: [
        'Scrivere il simbolo * al posto della x nel testo della stringa di output.',
      ],
      alternativeExample: {
        title: 'Solo i multipli fino a 5',
        code: `for (int i = 1; i <= 5; i++) printf("%d\\n", k * i);`,
        note: 'Cambiando l’estremo del ciclo si adatta facilmente l’intervallo.',
      },
    },
    commonErrorsSummary: ['Spazi o simbolo x errati nella stringa printf'],
  },
  {
    id: 'm1-e5',
    moduleId: 'mod-1',
    order: 5,
    title: 'Stampare solo i numeri pari',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un intero `N` e stampa tutti i numeri pari compresi tra `2` e `N` (incluso se pari), separati da uno spazio.',
    learningObjective:
      'Scegliere tra incremento di 2 (i += 2) oppure filtro condizionale (if (i % 2 == 0)) dentro al ciclo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Stampa i numeri pari da 2 a N
    
    return 0;
}
`,
    sampleInput: '9',
    expectedOutputSummary: '2 4 6 8',
    testCases: [
      { id: 'tc-1', label: 'N = 9', stdin: '9', expectedStdout: '2 4 6 8' },
      { id: 'tc-2', label: 'N = 8', stdin: '8', expectedStdout: '2 4 6 8' },
    ],
    hints: [
      'Puoi partire da i = 2 e aumentare di 2 ogni volta: i += 2.',
      'Oppure fai un ciclo da 1 a N e stampa solo se i % 2 == 0.',
      'for (int i = 2; i <= N; i += 2) printf("%d ", i); printf("\\n");',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    for (int i = 2; i <= N; i += 2) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Partendo da 2 e sommando 2 ad ogni passo tocchiamo solo numeri pari: 2, 4, 6, 8...',
        'Quando i supera N, il ciclo si ferma automaticamente.',
      ],
      keyStatements: [
        { code: 'i += 2', meaning: 'Equivale a i = i + 2; dimezza il numero di iterazioni rispetto al passo 1.' },
      ],
      commonMistakes: [
        'Scrivere i + 2 senza assegnamento (=): in quel caso i non cambia mai e si crea un ciclo infinito!',
      ],
      alternativeExample: {
        title: 'Con operatore modulo',
        code: `for (int i = 1; i <= N; i++) {\n    if (i % 2 == 0) printf("%d ", i);\n}`,
        note: 'Utile quando la condizione di filtro è più complessa.',
      },
    },
    commonErrorsSummary: ['Scrivere i + 2 senza ='],
  },
  {
    id: 'm1-e6',
    moduleId: 'mod-1',
    order: 6,
    title: 'Richiedere un numero positivo con do-while',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Usa un ciclo `do-while` per leggere ripetutamente un intero `n` finché non è strettamente positivo (`n > 0`). Ogni volta che viene inserito un numero `<= 0`, stampa `Valore non valido`. Quando è valido, esci dal ciclo e stampa `Valido: <n>`.',
    learningObjective:
      'Usare il ciclo do-while per validare l’input garantendo almeno una lettura.',
    starterCode: `#include <stdio.h>

int main(void) {
    int n;
    // Ciclo do-while di validazione
    
    printf("Valido: %d\\n", n);
    return 0;
}
`,
    sampleInput: '-3 0 7',
    expectedOutputSummary: 'Valore non valido\nValore non valido\nValido: 7',
    testCases: [
      {
        id: 'tc-1',
        label: 'Due tentativi errati (-3, 0) poi 7',
        stdin: '-3 0 7',
        expectedStdout: 'Valore non valido\nValore non valido\nValido: 7',
      },
      {
        id: 'tc-2',
        label: 'Subito valido (4)',
        stdin: '4',
        expectedStdout: 'Valido: 4',
      },
    ],
    hints: [
      'Il ciclo do-while esegue prima il corpo (lettura con scanf) e poi controlla la condizione in fondo.',
      'La condizione per CONTINUARE a chiedere è l’opposto di quella valida: n <= 0.',
      'Dentro il do: scanf("%d", &n); if (n <= 0) printf("Valore non valido\\n"); e alla fine } while (n <= 0);',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int n;
    do {
        scanf("%d", &n);
        if (n <= 0) {
            printf("Valore non valido\\n");
        }
    } while (n <= 0);
    printf("Valido: %d\\n", n);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Con do-while non serve leggere n prima del ciclo: la prima scanf avviene sempre.',
        'Se n <= 0 stampa il messaggio di avviso e la condizione while (n <= 0) fa ripetere il ciclo.',
        'Appena l’utente inserisce un numero > 0, il test while diventa falso ed esce.',
      ],
      keyStatements: [
        { code: '} while (n <= 0);', meaning: 'Nota il punto e virgola obbligatorio alla fine del do-while!' },
      ],
      commonMistakes: [
        'Scrivere while (n > 0): in quel caso si fermerebbe sul numero negativo e ripeterebbe sul positivo!',
        'Dimenticare il ; finale dopo while(...).',
      ],
      alternativeExample: {
        title: 'do-while minimo senza messaggio',
        code: `do {\n    scanf("%d", &n);\n} while (n <= 0);`,
        note: 'Schema standard per garantire che n sia positivo prima dei calcoli.',
      },
    },
    commonErrorsSummary: ['Condizione di permanenza invertita', 'Mancato ; finale'],
  },
  {
    id: 'm1-e7',
    moduleId: 'mod-1',
    order: 7,
    title: 'Numero compreso tra due estremi',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa la condizione del `do-while` affinché accetti solo un voto compreso tra `18` e `30` inclusi. Al termine stampa `Voto registrato: <voto>`.',
    learningObjective:
      'Esprimere correttamente la negazione logica di un intervallo con l’operatore OR (||).',
    starterCode: `#include <stdio.h>

int main(void) {
    int voto;
    do {
        scanf("%d", &voto);
    } while (___);
    printf("Voto registrato: %d\\n", voto);
    return 0;
}
`,
    sampleInput: '15 33 24',
    expectedOutputSummary: 'Voto registrato: 24',
    testCases: [
      { id: 'tc-1', label: 'Input 15, 33, 24', stdin: '15 33 24', expectedStdout: 'Voto registrato: 24' },
      { id: 'tc-2', label: 'Estremo 18', stdin: '18', expectedStdout: 'Voto registrato: 18' },
    ],
    hints: [
      'Il ciclo deve RIPETERE quando il voto è FUORI dall’intervallo [18, 30].',
      'Un numero è fuori dall’intervallo se è minore di 18 OPPURE maggiore di 30.',
      'Usa || (OR logico): voto < 18 || voto > 30.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int voto;
    do {
        scanf("%d", &voto);
    } while (voto < 18 || voto > 30);
    printf("Voto registrato: %d\\n", voto);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'L’intervallo valido è voto >= 18 && voto <= 30.',
        'Per le leggi di De Morgan, la condizione per cui NON è valido è voto < 18 || voto > 30.',
        'Quando entra 24, entrambe le disuguaglianze sono false e il ciclo termina.',
      ],
      keyStatements: [
        { code: 'voto < 18 || voto > 30', meaning: 'Vero quando il voto è fuori dai limiti consentiti.' },
      ],
      commonMistakes: [
        'Scrivere voto < 18 && voto > 30: nessun numero può essere contemporaneamente < 18 e > 30!',
      ],
      alternativeExample: {
        title: 'Uso della negazione esplicita',
        code: `while (!(voto >= 18 && voto <= 30));`,
        note: 'Equivalente a scrivere l’intervallo valido negato con !.',
      },
    },
    commonErrorsSummary: ['Usare && invece di || per i valori fuori intervallo'],
  },
  {
    id: 'm1-e8',
    moduleId: 'mod-1',
    order: 8,
    title: 'Calcolare il fattoriale',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Leggi un intero non negativo `n` (`n >= 0`) e calcola `n!` (fattoriale, es. `5! = 120`, `0! = 1`). Stampa il risultato intero.',
    learningObjective:
      'Utilizzare un accumulatore moltiplicativo inizializzato a 1.',
    starterCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fatt = 1;
    // Calcola il fattoriale di n
    
    printf("%d\\n", fatt);
    return 0;
}
`,
    sampleInput: '5',
    expectedOutputSummary: '120',
    testCases: [
      { id: 'tc-1', label: '5!', stdin: '5', expectedStdout: '120' },
      { id: 'tc-2', label: '0!', stdin: '0', expectedStdout: '1' },
      { id: 'tc-3', label: '1!', stdin: '1', expectedStdout: '1' },
    ],
    hints: [
      'A differenza della somma, il prodotto deve partire da 1 (se partisse da 0 resterebbe sempre 0).',
      'Fai un ciclo for da i = 1 (o i = 2) fino a i <= n e moltiplica fatt *= i.',
      'Se n == 0, il ciclo non parte e fatt resta 1: perfetto per 0! = 1.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fatt = 1;
    for (int i = 1; i <= n; i++) {
        fatt *= i;
    }
    printf("%d\\n", fatt);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'fatt inizia a 1 (elemento neutro della moltiplicazione).',
        'Per n = 5 esegue 1*1*2*3*4*5 = 120.',
        'Per n = 0 la condizione 1 <= 0 è subito falsa e stampa 1.',
      ],
      keyStatements: [
        { code: 'int fatt = 1;', meaning: 'L’accumulatore di un prodotto parte sempre da 1.' },
      ],
      commonMistakes: [
        'Inizializzare fatt = 0 ottenendo sempre 0.',
      ],
      alternativeExample: {
        title: 'Fattoriale con double per n grandi',
        code: `double fatt = 1.0;\nfor (int i = 2; i <= n; i++) fatt *= i;`,
        note: 'Per n > 12 un int va in overflow: in fisica numerica si usa spesso double.',
      },
    },
    commonErrorsSummary: ['Accumulatore moltiplicativo inizializzato a 0'],
  },
  {
    id: 'm1-e9',
    moduleId: 'mod-1',
    order: 9,
    title: 'Primi N numeri di Fibonacci',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Leggi un intero `N >= 1` e stampa i primi `N` termini della successione di Fibonacci (`0 1 1 2 3 5 ...`) separati da spazio.',
    learningObjective:
      'Gestire lo scorrimento di due variabili di stato dentro un ciclo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    // Stampa i primi N numeri di Fibonacci partendo da 0 e 1
    
    return 0;
}
`,
    sampleInput: '6',
    expectedOutputSummary: '0 1 1 2 3 5',
    testCases: [
      { id: 'tc-1', label: 'N = 6', stdin: '6', expectedStdout: '0 1 1 2 3 5' },
      { id: 'tc-2', label: 'N = 1', stdin: '1', expectedStdout: '0' },
      { id: 'tc-3', label: 'N = 2', stdin: '2', expectedStdout: '0 1' },
    ],
    hints: [
      'Tieni due variabili: a = 0 e b = 1.',
      'Ad ogni iterazione stampa a, poi calcola int next = a + b;, sposta a = b; e b = next;.',
      'Controlla cosa succede per N = 1: stampando a prima dell’aggiornamento funziona per qualsiasi N >= 1!',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int a = 0, b = 1;
    for (int i = 0; i < N; i++) {
        printf("%d ", a);
        int next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Partiamo con a = 0, b = 1.',
        'Al giro 0 stampa 0, calcola next = 1, e aggiorna a = 1, b = 1.',
        'Al giro 1 stampa 1, calcola next = 2, e aggiorna a = 1, b = 2, e così via.',
      ],
      keyStatements: [
        { code: 'int next = a + b; a = b; b = next;', meaning: 'La variabile temporanea next evita di perdere il vecchio valore di a + b.' },
      ],
      commonMistakes: [
        'Aggiornare a = b prima di sommare a + b.',
      ],
      alternativeExample: {
        title: 'Fibonacci partendo da 1, 1',
        code: `int a = 1, b = 1;`,
        note: 'Alcuni testi iniziano da 1, 1; basta cambiare l’inizializzazione di a.',
      },
    },
    commonErrorsSummary: ['Ordine sbagliato nell’aggiornamento di a e b'],
  },
  {
    id: 'm1-e10',
    moduleId: 'mod-1',
    order: 10,
    title: 'Iterazioni fino a superare una soglia',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Una grandezza parte da `val = 1.0` e ad ogni passo raddoppia (`val *= 2.0`). Leggi una `soglia` (`double`) e conta quante iterazioni servono affinché `val` diventi maggiore o uguale a `soglia` (`val >= soglia`). Stampa il numero intero di iterazioni.',
    learningObjective:
      'Usare un ciclo while controllato da una condizione sui valori invece che da un numero prefissato di passi.',
    starterCode: `#include <stdio.h>

int main(void) {
    double soglia;
    scanf("%lf", &soglia);
    double val = 1.0;
    int passi = 0;
    // Continua finché val < soglia
    
    printf("%d\\n", passi);
    return 0;
}
`,
    sampleInput: '10.0',
    expectedOutputSummary: '4',
    testCases: [
      { id: 'tc-1', label: 'Soglia 10.0 (1->2->4->8->16)', stdin: '10.0', expectedStdout: '4' },
      { id: 'tc-2', label: 'Soglia 1.0 (già raggiunta)', stdin: '1.0', expectedStdout: '0' },
    ],
    hints: [
      'Non sai a priori quanti giri serviranno: il ciclo ideale è while.',
      'Il ciclo prosegue finché val < soglia.',
      'Dentro il while fai val *= 2.0; e passi++;.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    double soglia;
    scanf("%lf", &soglia);
    double val = 1.0;
    int passi = 0;
    while (val < soglia) {
        val *= 2.0;
        passi++;
    }
    printf("%d\\n", passi);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Se soglia è 1.0, val < soglia è già falso: stampa 0 passi.',
        'Per soglia = 10.0: val diventa 2 (1), 4 (2), 8 (3), 16 (4). Ora 16 < 10.0 è falso, quindi esce con passi = 4.',
      ],
      keyStatements: [
        { code: 'while (val < soglia)', meaning: 'Ciclo indeterminato: continua finché l’obiettivo non è raggiunto.' },
      ],
      commonMistakes: [
        'Usare <= al posto di < quando il testo chiede "maggiore o uguale a soglia".',
      ],
      alternativeExample: {
        title: 'Dimezzamento fino a tolleranza',
        code: `while (errore > 1e-4) { errore /= 2.0; passi++; }`,
        note: 'Questo schema è la base dei criteri di arresto nei metodi numerici.',
      },
    },
    commonErrorsSummary: ['Usare <= invece di < nella condizione di while'],
  },
  {
    id: 'm1-e11',
    moduleId: 'mod-1',
    order: 11,
    title: 'Individuare l’errore in un ciclo infinito',
    type: 'debug',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Questo programma vorrebbe fare un conto alla rovescia da `5` a `1`, ma entra in un ciclo infinito! Correggi l’errore nella testata del `for`.',
    learningObjective:
      'Verificare che l’incremento/decremento avvicini la variabile alla condizione di uscita.',
    starterCode: `#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i++) {
        printf("%d\\n", i);
    }
    return 0;
}
`,
    expectedOutputSummary: '5\n4\n3\n2\n1',
    testCases: [
      { id: 'tc-1', label: 'Conto alla rovescia 5..1', stdin: '', expectedStdout: '5\n4\n3\n2\n1' },
    ],
    hints: [
      'Guarda l’istruzione di aggiornamento nel for: i parte da 5, la condizione è i >= 1.',
      'Se aumenti i con i++ (5, 6, 7, ...), i sarà sempre >= 1!',
      'Sostituisci i++ con i--.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i--) {
        printf("%d\\n", i);
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Con i++ il contatore si allontana da 1 invece di avvicinarsi.',
        'Con i-- vale 5, 4, 3, 2, 1, poi 0 che rende falsa i >= 1.',
      ],
      keyStatements: [
        { code: 'i--', meaning: 'Decrementa i di 1 ad ogni iterazione.' },
      ],
      commonMistakes: [
        'Confondere i++ e i-- nei cicli decrescenti.',
      ],
      alternativeExample: {
        title: 'Conto alla rovescia da N',
        code: `for (int i = N; i > 0; i--) printf("%d\\n", i);`,
        note: 'Controlla sempre la coerenza tra valore iniziale, condizione e passo.',
      },
    },
    commonErrorsSummary: ['Aggiornamento nella direzione sbagliata'],
  },
  {
    id: 'm1-e12',
    moduleId: 'mod-1',
    order: 12,
    title: 'Riordina un ciclo con media di numeri',
    type: 'reorder',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Metti nell’ordine corretto le istruzioni per leggere `n` numeri interi in un ciclo e stamparne la media finale con due decimali.',
    learningObjective:
      'Strutturare correttamente dichiarazione, accumulo nel ciclo e calcolo finale fuori dal ciclo.',
    reorderBlocks: [
      'int n, x, somma = 0;',
      'scanf("%d", &n);',
      'for (int i = 0; i < n; i++) {',
      '    scanf("%d", &x);',
      '    somma += x;',
      '}',
      'printf("%.2f\\n", (double)somma / n);',
    ],
    hints: [
      'Prima dichiari le variabili e leggi quanti numeri (n) ci saranno.',
      'La lettura di ciascun numero x e la somma devono stare dentro le graffe del for.',
      'Il calcolo della media e la printf vanno alla fine, dopo la graffa chiusa }.',
    ],
    solutionCode: `int n, x, somma = 0;
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%d", &x);
    somma += x;
}
printf("%.2f\\n", (double)somma / n);`,
    whyItWorks: {
      stepByStep: [
        'Prima si legge n, necessario per sapere quante volte ripetere il for.',
        'Dentro il ciclo leggiamo un valore x alla volta e lo aggiungiamo a somma.',
        'Solo alla fine dividiamo somma per n usando (double)somma per ottenere i decimali.',
      ],
      keyStatements: [
        { code: '(double)somma / n', meaning: 'Evita la divisione intera quando sia somma sia n sono int.' },
      ],
      commonMistakes: [
        'Calcolare la media dentro al ciclo invece che dopo.',
      ],
      alternativeExample: {
        title: 'Con controllo n > 0',
        code: `if (n > 0) printf("%.2f\\n", (double)somma / n);`,
        note: 'Controllare n > 0 evita sempre la divisione per zero.',
      },
    },
    commonErrorsSummary: ['Ordine tra lettura di n e inizio del for'],
  },
  {
    id: 'm1-e13',
    moduleId: 'mod-1',
    order: 13,
    title: 'Scegliere il ciclo giusto: for, while o do-while?',
    type: 'concept',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Devi scrivere una funzione `input()` che chiede all’utente un numero `N` e deve ripetere la richiesta finché `N <= 0` (l’utente deve poter inserire almeno il primo valore prima che venga controllato).\nQuale costrutto è il più adatto e perché?',
    learningObjective:
      'Distinguere con chiarezza quando usare for (numero noto di passi), while (0 o più passi su condizione ignota) e do-while (almeno 1 esecuzione garantita).',
    conceptOptions: [
      'Un ciclo for (int i = 0; i < N; i++), perché permette di controllare la validità di N ad ogni passo.',
      'Un ciclo do { ... } while (N <= 0);, perché il blocco (la scanf) deve essere eseguito almeno una volta prima di valutare la condizione.',
      'Un ciclo while (N > 0), perché si ferma appena l’utente inserisce un numero valido senza mai chiedere il primo.',
      'È indifferente: in C for, while e do-while eseguono sempre almeno una iterazione.',
    ],
    correctOptionIndex: 1,
    hints: [
      'Chiediti: puoi controllare se N <= 0 PRIMA di aver chiesto a stdin il valore di N almeno una volta?',
      'while controlla la condizione all’inizio (rischia 0 esecuzioni se N non è ancora stato letto); do-while controlla alla fine.',
      'La validazione dell’input con almeno una lettura garantita è il caso d’uso classico di do { scanf(...); } while (...);.',
    ],
    solutionCode: `do {\n    scanf("%d", &N);\n} while (N <= 0);`,
    whyItWorks: {
      stepByStep: [
        'for serve quando conosci già quante ripetizioni fare (es. i da 0 a N-1 per T passi temporali o N elementi di un vettore).',
        'while controlla la condizione in testa: può eseguire anche 0 volte (perfetto per simulazioni che si fermano al verificarsi di un evento, es. while (K > 0 && t < T)).',
        'do-while controlla la condizione in coda (ricorda il ; finale!): garantisce sempre almeno 1 esecuzione, quindi è ideale per la lettura e validazione dell’input.',
      ],
      keyStatements: [
        { code: 'do { scanf("%d", &N); } while (N <= 0);', meaning: 'Legge almeno una volta, poi ripete solo se il valore non è valido.' },
      ],
      commonMistakes: [
        'Usare while (N <= 0) su una variabile N non inizializzata: valore spazzatura e bug imprevedibili.',
        'Dimenticare il punto e virgola ; alla fine di while (N <= 0); nel do-while.',
      ],
      alternativeExample: {
        title: 'Tabella decisionale rapida',
        code: `// 1) Numero di passi noto (N elementi, T istanti): usa FOR\nfor (int i = 0; i < N; i++) { ... }\n\n// 2) Fine ignota, potrebbe essere subito vera/falsa: usa WHILE\nwhile (K > 0 && t < T) { ... }\n\n// 3) Almeno 1 esecuzione obbligatoria (input): usa DO-WHILE\ndo { scanf("%d", &N); } while (N <= 0);`,
        note: 'All’esame il prof sceglie spesso questi tre cicli esattamente in questi tre ruoli distinti.',
      },
    },
    commonErrorsSummary: ['Confondere while e do-while sulla prima iterazione'],
  },
  {
    id: 'm1-e14',
    moduleId: 'mod-1',
    order: 14,
    title: 'Prevedi la differenza pratica tra while e do-while',
    type: 'predict',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Osserva cosa succede quando la condizione è già falsa fin dall’inizio (`x = 0`). Scrivi esattamente cosa stampa questo programma su schermo.',
    learningObjective:
      'Verificare concretamente che while esegue 0 volte se la condizione iniziale è falsa, mentre do-while esegue comunque 1 volta.',
    displayCode: `#include <stdio.h>

int main(void) {
    int x = 0;

    while (x > 0) {
        printf("W:%d\\n", x);
        x--;
    }

    do {
        printf("D:%d\\n", x);
        x--;
    } while (x > 0);

    return 0;
}
`,
    starterCode: `#include <stdio.h>

int main(void) {
    int x = 0;

    while (x > 0) {
        printf("W:%d\\n", x);
        x--;
    }

    do {
        printf("D:%d\\n", x);
        x--;
    } while (x > 0);

    return 0;
}
`,
    expectedPrediction: 'D:0',
    expectedOutputSummary: 'D:0',
    hints: [
      'All’inizio x vale 0. Nel while la condizione x > 0 viene controllata subito: 0 > 0 è falso!',
      'Quindi il blocco while non parte proprio (0 stampe). Subito dopo inizia il do-while che prima esegue il corpo e solo dopo controlla x > 0.',
      'Il do-while stampa D:0, decrementa x a -1, controlla -1 > 0 (falso) ed esce. Output esatto: D:0.',
    ],
    solutionCode: `// Output prodotto:\nD:0`,
    whyItWorks: {
      stepByStep: [
        'Nel while (x > 0), la condizione è controllata PRIMA di entrare: 0 > 0 è falso, quindi il corpo viene saltato completamente.',
        'Nel do { ... } while (x > 0);, il programma entra nel corpo PRIMA di controllare la condizione, stampa D:0 e porta x a -1.',
        'Alla fine del corpo verifica (-1 > 0), che è falso, quindi termina dopo esattamente 1 esecuzione.',
      ],
      keyStatements: [
        { code: 'while (cond) { ... }', meaning: '0 o più iterazioni (controllo in testa).' },
        { code: 'do { ... } while (cond);', meaning: '1 o più iterazioni (controllo in coda).' },
      ],
      commonMistakes: [
        'Pensare che anche do-while salti il blocco se x == 0.',
      ],
      alternativeExample: {
        title: 'Quando while è meglio di do-while',
        code: `// Se leggi da file, usa WHILE perché il file potrebbe essere vuoto!\nwhile (fscanf(fp, "%d", &val) == 1) { ... }`,
        note: 'Con i file NON si usa do-while, perché se il file è vuoto faresti comunque un giro con dati non letti.',
      },
    },
    commonErrorsSummary: ['Dimenticare che do-while esegue almeno 1 volta'],
  },
  {
    id: 'm1-e15',
    moduleId: 'mod-1',
    order: 15,
    title: 'Ciclo while con doppia condizione di arresto (stile Roulette)',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'In una simulazione di gioco (come la scheda Roulette), parti con un capitale `K` e un numero massimo di turni `T`. A ogni turno `t` (partendo da `t = 0`), perdi o guadagni una variazione `delta` letta da stdin (un intero per turno disponibile).\n' +
      'Poiché NON sai in anticipo in quale turno il capitale potrebbe scendere a `0` o sotto, usa un ciclo **`while` (non `for`)** con doppia condizione `while (K > 0 && t < T)`:\n' +
      '1. Leggi `K` e `T` iniziali da stdin.\n' +
      '2. Finché `K > 0 && t < T`, leggi `delta`, aggiorna `K += delta;` e incrementa `t++;`.\n' +
      '3. Alla fine stampa esattamente `Turni: <t> Capitale: <K>`.',
    learningObjective:
      'Capire perché un ciclo while con condizione composta (K > 0 && t < T) sostituisce naturalmente il for quando l’uscita può avvenire in anticipo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int K, T;
    scanf("%d %d", &K, &T);
    int t = 0;

    // Usa while (K > 0 && t < T) leggendo delta ad ogni turno
    
    printf("Turni: %d Capitale: %d\\n", t, K);
    return 0;
}
`,
    sampleInput: '10 5\n-4 -3 -5 10 10',
    expectedOutputSummary: 'Turni: 3 Capitale: -2',
    testCases: [
      {
        id: 'tc-1',
        label: 'Capitale azzerato prima della scadenza di T (esce dopo 3 turni)',
        stdin: '10 5\n-4 -3 -5 10 10',
        expectedStdout: 'Turni: 3 Capitale: -2',
      },
      {
        id: 'tc-2',
        label: 'Arriva fino a T turni con capitale sempre positivo',
        stdin: '10 4\n-2 5 -1 3',
        expectedStdout: 'Turni: 4 Capitale: 15',
      },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bwhile\s*\(/,
        message: 'Usa un ciclo while (es. while (K > 0 && t < T)): questo è il caso classico in cui il numero di turni effettivo non è fisso.',
      },
      {
        pattern: /^(?!.*\bfor\s*\()[\s\S]*$/m,
        message: 'Non usare for qui: usa while (K > 0 && t < T) per fermarti appena il capitale K <= 0 oppure t raggiunge T.',
      },
    ],
    hints: [
      'Qui il ciclo può fermarsi per due motivi: o finiscono i soldi (K <= 0) o finiscono i turni massimi (t == T).',
      'Scrivi while (K > 0 && t < T) { int delta; scanf("%d", &delta); K += delta; t++; }.',
      'Nel primo test dopo 3 letture (-4, -3, -5), K diventa 10 - 12 = -2: la condizione K > 0 è falsa e il while si ferma senza leggere i due 10 successivi!',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int K, T;
    scanf("%d %d", &K, &T);
    int t = 0;

    while (K > 0 && t < T) {
        int delta;
        scanf("%d", &delta);
        K += delta;
        t++;
    }

    printf("Turni: %d Capitale: %d\\n", t, K);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'Se avessimo usato for (int t = 0; t < T; t++), avremmo eseguito sempre T giri anche dopo la bancarotta (K <= 0).',
        'Con while (K > 0 && t < T) controlliamo entrambe le condizioni prima di ogni turno: se una delle due diventa falsa, si esce subito.',
        'Nota l’operatore && (E logico): serve che siano vere ENTRAMBE per continuare.',
      ],
      keyStatements: [
        { code: 'while (K > 0 && t < T)', meaning: 'Continua finché hai capitale positivo E non hai raggiunto T turni.' },
      ],
      commonMistakes: [
        'Scrivere || (oppure) invece di && (e): continuerebbe anche con K <= 0 finché t < T.',
        'Dimenticare t++ dentro il while generando un ciclo infinito quando K resta > 0.',
      ],
      alternativeExample: {
        title: 'Confronto diretto con il for',
        code: `// FOR: passi sempre fissi a T\nfor (int t = 0; t < T; t++) { ... }\n\n// WHILE: uscita anticipata possibile\nwhile (K > 0 && t < T) { ... t++; }`,
        note: 'Usa for se devi fare esattamente N passi; usa while se una condizione può interrompere prima il processo.',
      },
    },
    commonErrorsSummary: ['Usare || invece di &&', 'Dimenticare t++ dentro il while'],
  },
  {
    id: 'm1-e16',
    moduleId: 'mod-1',
    order: 16,
    title: 'Combo d’esame: validazione con do-while + decadimento con while',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 40,
    description:
      'Metti insieme i due cicli nei loro ruoli reali da programma d’esame:\n' +
      '1. Usa un ciclo **`do-while`** per leggere da stdin un numero `double x` finché non è strettamente positivo (`x <= 0.0` va scartato e rilegge il successivo).\n' +
      '2. Memorizza il valore valido accettato in `double partenza = x;`.\n' +
      '3. Poi usa un ciclo **`while (x > 1.0)`** che dimezza `x` ad ogni passo (`x /= 2.0;`) e conta i passi `passi++` (non sai prima quanti dimezzamenti servono!).\n' +
      '4. Stampa esattamente `Partenza: %.2f Passi: %d`.',
    learningObjective:
      'Combinare nello stesso programma do-while (input garantito >=1 volta) e while (arresto per convergenza sconosciuta a priori).',
    starterCode: `#include <stdio.h>

int main(void) {
    double x;
    // 1. Validazione con do-while finché x <= 0.0

    double partenza = x;
    int passi = 0;
    // 2. Dimezza x con while (x > 1.0) contando passi

    printf("Partenza: %.2f Passi: %d\\n", partenza, passi);
    return 0;
}
`,
    sampleInput: '-3.0 0.0 10.0',
    expectedOutputSummary: 'Partenza: 10.00 Passi: 4',
    testCases: [
      {
        id: 'tc-1',
        label: 'Scarta -3.0 e 0.0 nel do-while, accetta 10.0 (10->5->2.5->1.25->0.625)',
        stdin: '-3.0 0.0 10.0',
        expectedStdout: 'Partenza: 10.00 Passi: 4',
        numericTolerance: 0.01,
      },
      {
        id: 'tc-2',
        label: 'Valore già <= 1.0 (while esegue 0 volte!)',
        stdin: '0.8',
        expectedStdout: 'Partenza: 0.80 Passi: 0',
        numericTolerance: 0.01,
      },
    ],
    requiredCodePatterns: [
      { pattern: /\bdo\b[\s\S]*\bwhile\s*\(/, message: 'Usa do { ... } while (...); per leggere e validare x.' },
      { pattern: /\bwhile\s*\([^)]*>\s*1(?:\.0)?/, message: 'Usa un ciclo while (x > 1.0) per il dimezzamento (così per x = 0.8 fa 0 passi).' },
    ],
    hints: [
      'Parte 1 (do-while): do { scanf("%lf", &x); } while (x <= 0.0);',
      'Parte 2 (while): while (x > 1.0) { x /= 2.0; passi++; }',
      'Controlla il caso 0.8: viene accettato dal do-while (> 0), poi while (0.8 > 1.0) è subito falso e fa 0 passi!',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    double x;
    do {
        scanf("%lf", &x);
    } while (x <= 0.0);

    double partenza = x;
    int passi = 0;
    while (x > 1.0) {
        x /= 2.0;
        passi++;
    }

    printf("Partenza: %.2f Passi: %d\\n", partenza, passi);
    return 0;
}
`,
    whyItWorks: {
      stepByStep: [
        'Il do-while garantisce di leggere almeno il primo numero e di scartare automaticamente eventuali valori <= 0.',
        'Il while (x > 1.0) è fondamentale nella seconda parte perché se x = 0.80 (già <= 1.0) il numero di passi deve essere 0: un do-while lo avrebbe dimezzato per errore a 0.40!',
      ],
      keyStatements: [
        { code: 'do { scanf("%lf", &x); } while (x <= 0.0);', meaning: 'Input: deve girare almeno 1 volta.' },
        { code: 'while (x > 1.0) { x /= 2.0; passi++; }', meaning: 'Convergenza: può girare 0 volte se x è già <= 1.0.' },
      ],
      commonMistakes: [
        'Usare un secondo do-while per il dimezzamento (sbaglia su x = 0.8 dando Passi: 1 invece di 0!).',
        'Usare %f invece di %lf dentro scanf per un double.',
      ],
      alternativeExample: {
        title: 'Quando invece servirebbe il for',
        code: `// Se il problema chiedesse "dimezza ESATTAMENTE 5 volte":\nfor (int k = 0; k < 5; k++) x /= 2.0;`,
        note: 'Numero fisso di passi -> for; soglia di convergenza -> while; validazione input -> do-while.',
      },
    },
    commonErrorsSummary: ['Usare do-while al posto di while nel dimezzamento', '%f invece di %lf in scanf'],
  },
];

