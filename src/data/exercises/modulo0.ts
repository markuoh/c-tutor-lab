import { Exercise } from '../../types/curriculum';

export const MODULO_0_EXERCISES: Exercise[] = [
  {
    id: 'm0-e1',
    moduleId: 'mod-0',
    order: 1,
    title: 'Variabili e stampa formattata',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Dichiara una variabile intera `anno` con valore `2026` e una variabile `float` chiamata `voto` con valore `28.5`. Stampale su una riga nel formato esatto: `Anno: 2026, Voto: 28.5`.',
    learningObjective:
      'Saper dichiarare variabili di tipo int e float e formattarle correttamente con printf.',
    starterCode: `#include <stdio.h>

int main(void) {
    // Dichiara anno e voto e stampali nel formato richiesto
    
    return 0;
}
`,
    expectedOutputSummary: 'Anno: 2026, Voto: 28.5',
    testCases: [
      {
        id: 'tc-1',
        label: 'Formato di stampa',
        stdin: '',
        expectedStdout: 'Anno: 2026, Voto: 28.5',
      },
    ],
    hints: [
      'Ricorda che per gli interi si usa %d mentre per i numeri decimali (float/double) si usa %f o %.1f per una sola cifra decimale.',
      'Dichiara int anno = 2026; e float voto = 28.5f; poi passa entrambi in ordine dentro printf.',
      'Scrivi: printf("Anno: %d, Voto: %.1f\\n", anno, voto);',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int anno = 2026;
    float voto = 28.5f;
    printf("Anno: %d, Voto: %.1f\\n", anno, voto);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Creiamo una cella di memoria per un intero chiamata anno e ci scriviamo 2026.',
        'Creiamo una cella di memoria per un numero con virgola chiamata voto con valore 28.5.',
        'printf sostituisce %d con il valore di anno e %.1f con voto arrotondato a 1 decimale.',
      ],
      keyStatements: [
        { code: 'int anno = 2026;', meaning: 'Dichiara e inizializza una variabile intera.' },
        { code: '%.1f', meaning: 'Specificatore di formato per stampare un decimale con esattamente 1 cifra dopo la virgola.' },
      ],
      commonMistakes: [
        'Usare %f senza .1 stampa 28.500000 invece di 28.5.',
        'Invertire l’ordine delle variabili rispetto ai segnaposto %d e %.1f.',
      ],
      alternativeExample: {
        title: 'Uso di double invece di float',
        code: `double media = 28.5;\nprintf("Media = %.2f\\n", media);`,
        note: 'In printf sia float che double si stampano con %f.',
      },
    },
    commonErrorsSummary: ['Dimenticare %.1f', 'Dimenticare il punto e virgola finale'],
  },
  {
    id: 'm0-e2',
    moduleId: 'mod-0',
    order: 2,
    title: 'Lettura con scanf e somma intera',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Completa il programma affinché legga due numeri interi da tastiera tramite `scanf` e stampi la loro somma nel formato `Somma: <valore>`.',
    learningObjective:
      'Ricordare l’uso dell’operatore & in scanf per passare l’indirizzo delle variabili.',
    starterCode: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", ___, ___);
    int somma = ___;
    printf("Somma: %d\\n", somma);
    return 0;
}
`,
    sampleInput: '7 5',
    expectedOutputSummary: 'Somma: 12',
    testCases: [
      { id: 'tc-1', label: 'Numeri positivi (7 e 5)', stdin: '7 5', expectedStdout: 'Somma: 12' },
      { id: 'tc-2', label: 'Con negativo (-4 e 10)', stdin: '-4 10', expectedStdout: 'Somma: 6' },
    ],
    hints: [
      'scanf ha bisogno di sapere dove si trovano in memoria le variabili a e b per poterle modificare.',
      'Davanti ai nomi delle variabili in scanf serve l’operatore & (indirizzo di).',
      'Completa con: scanf("%d %d", &a, &b); e int somma = a + b;',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int somma = a + b;
    printf("Somma: %d\\n", somma);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Le variabili a e b vengono create nello stack senza valore iniziale.',
        'scanf legge due interi dall’input e li scrive negli indirizzi &a e &b.',
        'somma calcola a + b e printf lo mostra sullo schermo.',
      ],
      keyStatements: [
        { code: '&a, &b', meaning: 'Passa a scanf l’indirizzo di memoria di a e di b, non il loro valore.' },
      ],
      commonMistakes: [
        'Dimenticare & davanti ad a o b dentro scanf (causa errori di memoria).',
        'Mettere \\n dentro la stringa di scanf: meglio evitarlo e usare "%d %d".',
      ],
      alternativeExample: {
        title: 'Due scanf separate',
        code: `scanf("%d", &a);\nscanf("%d", &b);`,
        note: 'Entrambi gli stili saltano automaticamente spazi e invio tra un numero e l’altro.',
      },
    },
    commonErrorsSummary: ['Dimenticare & in scanf'],
  },
  {
    id: 'm0-e3',
    moduleId: 'mod-0',
    order: 3,
    title: 'Divisione intera vs divisione reale',
    type: 'predict',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'Osserva attentamente i tipi delle variabili e il cast esplicito. Quale sarà l’output esatto stampato dal programma?',
    learningObjective:
      'Distinguere la divisione tra interi (troncata) dalla divisione in virgola mobile.',
    displayCode: `#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    int r1 = a / b;
    double r2 = (double)a / b;
    printf("%d %.1f\\n", r1, r2);
    return 0;
}`,
    expectedPrediction: '3 3.5',
    expectedOutputSummary: '3 3.5',
    hints: [
      'Quando entrambi gli operandi di / sono int, il C scarta la parte decimale.',
      'Nel calcolo di r2, (double)a trasforma 7 in 7.0 prima di dividere per 2.',
      '7 / 2 vale 3, mentre 7.0 / 2 vale 3.5. Attenta allo spazio tra i due numeri.',
    ],
    solutionCode: `3 3.5`,
    whyItWorks: {
      stepByStep: [
        'a / b divide due int (7 e 2): il risultato intero è 3 (la parte .5 viene troncata, non arrotondata).',
        '(double)a converte temporaneamente a in 7.0; dividendo un double per un int si ottiene un double (3.5).',
        'printf stampa r1 con %d (3) e r2 con %.1f (3.5).',
      ],
      keyStatements: [
        { code: '(double)a / b', meaning: 'Cast esplicito: forza la divisione reale invece di quella intera.' },
      ],
      commonMistakes: [
        'Scrivere double r2 = a / b; pensando che il tipo di destinazione basti: a/b farebbe comunque 3.0!',
      ],
      alternativeExample: {
        title: 'Moltiplicare per 1.0',
        code: `double r2 = 1.0 * a / b;`,
        note: 'Anche moltiplicare per 1.0 trasforma l’espressione in double.',
      },
    },
    commonErrorsSummary: ['Confondere divisione intera e reale'],
  },
  {
    id: 'm0-e4',
    moduleId: 'mod-0',
    order: 4,
    title: 'Caratteri char e codici ASCII',
    type: 'concept',
    language: 'c',
    difficulty: 'Base',
    xp: 20,
    description:
      'In C, cosa stampa il frammento: `char c = \'A\'; printf("%c %d", c, c + 1);`?',
    learningObjective:
      'Comprendere che un char in C è memorizzato come piccolo numero intero (codice ASCII).',
    displayCode: `char c = 'A';
printf("%c %d", c, c + 1);`,
    conceptOptions: [
      'A B',
      'A 66',
      '65 66',
      'Errore di compilazione: non si può sommare 1 a un char',
    ],
    correctOptionIndex: 1,
    hints: [
      'Il primo segnaposto è %c (stampa come carattere), il secondo è %d (stampa come numero intero).',
      'In ASCII il carattere \'A\' ha valore numerico 65.',
      'Quindi %c stampa A e %d stampa 65 + 1 = 66.',
    ],
    solutionCode: `A 66`,
    whyItWorks: {
      stepByStep: [
        'Il tipo char contiene un intero a 1 byte corrispondente al codice ASCII del carattere (\'A\' = 65).',
        'Con %c viene mostrato il simbolo \'A\'.',
        'L’espressione c + 1 vale 66 e con %d viene stampata come intero.',
      ],
      keyStatements: [
        { code: "'A' == 65", meaning: 'Le lettere maiuscole in ASCII vanno da 65 (\'A\') a 90 (\'Z\').' },
      ],
      commonMistakes: [
        'Confondere gli apici singoli (\'A\', un char) con i doppi apici ("A", una stringa).',
      ],
      alternativeExample: {
        title: 'Passare al carattere successivo',
        code: `char c = 'A';\nprintf("%c\\n", c + 1); // Stampa B`,
        note: 'Usando %c su c + 1 si ottiene la lettera B.',
      },
    },
    commonErrorsSummary: ['Confondere %c e %d'],
  },
  {
    id: 'm0-e5',
    moduleId: 'mod-0',
    order: 5,
    title: 'Controllo pari o dispari con if/else',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un numero intero `n` da input. Se è pari stampa `Pari`, altrimenti stampa `Dispari` (seguito da a capo).',
    learningObjective:
      'Usare l’operatore modulo % e la struttura condizionale if/else.',
    starterCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // Controlla se n è pari o dispari
    
    return 0;
}
`,
    sampleInput: '8',
    expectedOutputSummary: 'Pari',
    testCases: [
      { id: 'tc-1', label: 'Numero pari (8)', stdin: '8', expectedStdout: 'Pari' },
      { id: 'tc-2', label: 'Numero dispari (7)', stdin: '7', expectedStdout: 'Dispari' },
      { id: 'tc-3', label: 'Zero (0)', stdin: '0', expectedStdout: 'Pari' },
    ],
    hints: [
      'Un numero è pari quando il resto della divisione per 2 è uguale a zero.',
      'In C il resto si calcola con % e l’uguaglianza si verifica con == (non con =).',
      'Scrivi: if (n % 2 == 0) { printf("Pari\\n"); } else { printf("Dispari\\n"); }',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("Pari\\n");
    } else {
        printf("Dispari\\n");
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'n % 2 calcola il resto della divisione intera di n per 2 (vale 0 oppure 1/-1).',
        'Se il resto è 0, entra nel ramo if e stampa "Pari".',
        'Altrimenti entra nel ramo else e stampa "Dispari".',
      ],
      keyStatements: [
        { code: 'n % 2 == 0', meaning: 'Verifica se n è divisibile per 2.' },
      ],
      commonMistakes: [
        'Scrivere = invece di == nella condizione dell’if.',
      ],
      alternativeExample: {
        title: 'Multiplo di 3',
        code: `if (n % 3 == 0) printf("Multiplo di 3\\n");`,
        note: 'Lo stesso schema con % verifica la divisibilità per qualsiasi intero.',
      },
    },
    commonErrorsSummary: ['Usare = al posto di =='],
  },
  {
    id: 'm0-e6',
    moduleId: 'mod-0',
    order: 6,
    title: 'Bug nelle condizioni if/else',
    type: 'debug',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Questo programma dovrebbe stampare `Promossa` se il voto è maggiore o uguale a `18`, altrimenti `Insufficiente`. C’è un errore sottile: trova e correggi il bug.',
    learningObjective:
      'Riconoscere l’errore classico tra = (assegnamento) e == (confronto) e il ; dopo if.',
    starterCode: `#include <stdio.h>

int main(void) {
    int voto;
    scanf("%d", &voto);
    if (voto >= 18); {
        printf("Promossa\\n");
    } else {
        printf("Insufficiente\\n");
    }
    return 0;
}
`,
    sampleInput: '15',
    expectedOutputSummary: 'Insufficiente',
    testCases: [
      { id: 'tc-1', label: 'Voto 15', stdin: '15', expectedStdout: 'Insufficiente' },
      { id: 'tc-2', label: 'Voto 18', stdin: '18', expectedStdout: 'Promossa' },
      { id: 'tc-3', label: 'Voto 27', stdin: '27', expectedStdout: 'Promossa' },
    ],
    hints: [
      'Guarda molto attentamente la riga con la parola chiave if (...).',
      'C’è un punto e virgola di troppo subito dopo la parentesi chiusa dell’if.',
      'Rimuovi il ";" in if (voto >= 18); { in modo che diventi if (voto >= 18) {.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int voto;
    scanf("%d", &voto);
    if (voto >= 18) {
        printf("Promossa\\n");
    } else {
        printf("Insufficiente\\n");
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Mettere un ; subito dopo if (condizione) chiude l’istruzione if con un corpo vuoto.',
        'Di conseguenza il blocco successivo non è più legato all’if e l’else genera errore di compilazione.',
        'Togliendo il ;, il blocco { ... } torna ad appartenere all’if.',
      ],
      keyStatements: [
        { code: 'if (voto >= 18) {', meaning: 'Nessun punto e virgola tra la condizione chiusa e la graffa.' },
      ],
      commonMistakes: [
        'Inserire il ; dopo if(...), for(...) o while(...) per abitudine.',
      ],
      alternativeExample: {
        title: 'Fascia di voto',
        code: `if (voto >= 28) printf("Ottimo\\n");\nelse if (voto >= 18) printf("Sufficiente\\n");\nelse printf("Insufficiente\\n");`,
        note: 'Puoi concatenare più controlli con else if.',
      },
    },
    commonErrorsSummary: ['Punto e virgola dopo if(...)'],
  },
  {
    id: 'm0-e7',
    moduleId: 'mod-0',
    order: 7,
    title: 'La prima funzione con return',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Scrivi una funzione `int quadrato(int x)` che restituisce il quadrato di `x`. Nel `main`, leggi un intero `n` e stampa il risultato di `quadrato(n)`.',
    learningObjective:
      'Definire una funzione con parametro e valore di ritorno e invocarla dal main.',
    starterCode: `#include <stdio.h>

// Scrivi qui la funzione quadrato

int main(void) {
    int n;
    scanf("%d", &n);
    // Chiama quadrato(n) e stampa il risultato
    
    return 0;
}
`,
    sampleInput: '6',
    expectedOutputSummary: '36',
    testCases: [
      { id: 'tc-1', label: 'Quadrato di 6', stdin: '6', expectedStdout: '36' },
      { id: 'tc-2', label: 'Quadrato di -4', stdin: '-4', expectedStdout: '16' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bint\s+quadrato\s*\(/,
        message: 'Devi definire la funzione richiesta: int quadrato(int x).',
      },
    ],
    hints: [
      'La funzione deve essere definita prima del main (oppure dichiarata con un prototipo prima del main).',
      'Dentro int quadrato(int x), usa return x * x;.',
      'Nel main stampa con printf("%d\\n", quadrato(n));.',
    ],
    solutionCode: `#include <stdio.h>

int quadrato(int x) {
    return x * x;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\\n", quadrato(n));
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'quadrato riceve una copia del valore n nel parametro formale x.',
        'Calcola x * x e lo restituisce al chiamante tramite return.',
        'Il main riceve il valore restituito e lo passa a printf.',
      ],
      keyStatements: [
        { code: 'int quadrato(int x)', meaning: 'Funzione che prende un int e restituisce un int.' },
        { code: 'return x * x;', meaning: 'Termina la funzione e invia il risultato al chiamante.' },
      ],
      commonMistakes: [
        'Stampare dentro una funzione int senza mettere return.',
      ],
      alternativeExample: {
        title: 'Funzione cubo',
        code: `int cubo(int x) {\n    return x * x * x;\n}`,
        note: 'Le funzioni permettono di riutilizzare calcoli in modo pulito.',
      },
    },
    commonErrorsSummary: ['Dimenticare return in funzione non-void'],
  },
  {
    id: 'm0-e8',
    moduleId: 'mod-0',
    order: 8,
    title: 'Funzione void per la stampa',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa la funzione `stampaRettangoloInfo` che non restituisce alcun valore (`void`) e stampa area e perimetro di un rettangolo di base `b` e altezza `h`.',
    learningObjective:
      'Capire quando usare il tipo di ritorno void e come passare più parametri.',
    starterCode: `#include <stdio.h>

___ stampaRettangoloInfo(double b, double h) {
    double area = b * h;
    double perimetro = 2 * (b + h);
    printf("Area: %.1f, Perimetro: %.1f\\n", area, perimetro);
}

int main(void) {
    double b, h;
    scanf("%lf %lf", &b, &h);
    ___(b, h);
    return 0;
}
`,
    sampleInput: '4.0 3.0',
    expectedOutputSummary: 'Area: 12.0, Perimetro: 14.0',
    testCases: [
      {
        id: 'tc-1',
        label: 'Base 4, Altezza 3',
        stdin: '4.0 3.0',
        expectedStdout: 'Area: 12.0, Perimetro: 14.0',
      },
      {
        id: 'tc-2',
        label: 'Base 2.5, Altezza 4',
        stdin: '2.5 4.0',
        expectedStdout: 'Area: 10.0, Perimetro: 13.0',
      },
    ],
    hints: [
      'Una funzione che esegue solo stampe senza restituire risultati ha tipo di ritorno void.',
      'Nel main non devi assegnare il risultato a una variabile: basta chiamare la funzione.',
      'Inserisci void nella definizione e stampaRettangoloInfo nella chiamata.',
    ],
    solutionCode: `#include <stdio.h>

void stampaRettangoloInfo(double b, double h) {
    double area = b * h;
    double perimetro = 2 * (b + h);
    printf("Area: %.1f, Perimetro: %.1f\\n", area, perimetro);
}

int main(void) {
    double b, h;
    scanf("%lf %lf", &b, &h);
    stampaRettangoloInfo(b, h);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'void indica al compilatore che la funzione non restituisce alcun valore.',
        'Notice l’uso di %lf in scanf per leggere valori di tipo double.',
        'Chiamando stampaRettangoloInfo(b, h) il controllo passa temporaneamente alla funzione e poi torna al main.',
      ],
      keyStatements: [
        { code: 'scanf("%lf %lf", &b, &h);', meaning: 'Per leggere un double con scanf si usa sempre %lf.' },
      ],
      commonMistakes: [
        'Usare %f invece di %lf dentro scanf quando la variabile è double.',
        'Provare a fare printf("%d", stampaRettangoloInfo(b, h)); su una funzione void.',
      ],
      alternativeExample: {
        title: 'Return anticipato in void',
        code: `void stampaSePositivo(int x) {\n    if (x <= 0) return;\n    printf("%d\\n", x);\n}`,
        note: 'In una funzione void si può scrivere return; senza valore per uscire subito.',
      },
    },
    commonErrorsSummary: ['Usare %f invece di %lf in scanf per double'],
  },
  {
    id: 'm0-e9',
    moduleId: 'mod-0',
    order: 9,
    title: 'Variabili locali e visibilità (Scope)',
    type: 'predict',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Cosa stampa questo programma? Fai molta attenzione al fatto che `x` nel `main` e `x` in `modifica` sono due variabili locali distinte.',
    learningObjective:
      'Comprendere che le funzioni ricevono copie dei parametri (passaggio per valore) e hanno variabili locali isolate.',
    displayCode: `#include <stdio.h>

void modifica(int x) {
    x = x + 10;
    printf("Dentro: %d\\n", x);
}

int main(void) {
    int x = 5;
    modifica(x);
    printf("Fuori: %d\\n", x);
    return 0;
}`,
    expectedPrediction: 'Dentro: 15\nFuori: 5',
    expectedOutputSummary: 'Dentro: 15\nFuori: 5',
    hints: [
      'Quando chiami modifica(x), il C copia il valore 5 in una nuova variabile locale x dentro modifica.',
      'Cambiare la x dentro modifica NON cambia la x originale del main.',
      'Prima stampa "Dentro: 15", poi tornando al main stampa "Fuori: 5".',
    ],
    solutionCode: `Dentro: 15\nFuori: 5`,
    whyItWorks: {
      stepByStep: [
        'Nel main nasce la variabile locale x con valore 5.',
        'modifica(x) crea una copia locale chiamata anch’essa x, la porta a 15 e stampa "Dentro: 15".',
        'Al termine di modifica, la copia locale sparisce. La x del main vale ancora 5.',
      ],
      keyStatements: [
        { code: 'Passaggio per valore', meaning: 'Di default in C ogni parametro è una copia indipendente: per modificarlo davvero serviranno i puntatori (Modulo 3).' },
      ],
      commonMistakes: [
        'Credere che modificando un parametro della funzione cambi anche la variabile nel main.',
      ],
      alternativeExample: {
        title: 'Restituire il nuovo valore',
        code: `int aggiungiDieci(int x) { return x + 10; }\n// nel main: x = aggiungiDieci(x);`,
        note: 'Senza puntatori, l’unico modo per aggiornare x è restituire il nuovo valore con return.',
      },
    },
    commonErrorsSummary: ['Pensare che il passaggio per valore modifichi l’originale'],
  },
  {
    id: 'm0-e10',
    moduleId: 'mod-0',
    order: 10,
    title: 'Funzione massimo tra due numeri',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Scrivi una funzione `int massimo(int a, int b)` che restituisce il maggiore tra `a` e `b`. Nel `main`, leggi tre interi `x`, `y`, `z` e stampa il massimo tra i tre usando la funzione `massimo`.',
    learningObjective:
      'Comporre chiamate di funzione per risolvere un problema più grande.',
    starterCode: `#include <stdio.h>

int massimo(int a, int b) {
    // Completa la funzione
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    // Usa massimo(...) per trovare il maggiore tra x, y, z e stampalo
    
    return 0;
}
`,
    sampleInput: '12 29 17',
    expectedOutputSummary: '29',
    testCases: [
      { id: 'tc-1', label: 'Secondo maggiore (12 29 17)', stdin: '12 29 17', expectedStdout: '29' },
      { id: 'tc-2', label: 'Numeri negativi (-5 -2 -9)', stdin: '-5 -2 -9', expectedStdout: '-2' },
    ],
    hints: [
      'In massimo(a, b): se a > b restituisci a, altrimenti restituisci b.',
      'Puoi trovare il massimo tra tre numeri facendo massimo(massimo(x, y), z).',
      'Stampa il risultato con printf("%d\\n", massimo(massimo(x, y), z));.',
    ],
    solutionCode: `#include <stdio.h>

int massimo(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    int m = massimo(massimo(x, y), z);
    printf("%d\\n", m);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'massimo(x, y) confronta i primi due numeri e restituisce il più grande.',
        'Quel risultato viene passato subito come primo argomento alla seconda chiamata insieme a z.',
        'Così riusiamo la stessa funzione senza duplicare gli if nel main.',
      ],
      keyStatements: [
        { code: 'massimo(massimo(x, y), z)', meaning: 'Composizione di funzioni: il valore di ritorno diventa input della chiamata esterna.' },
      ],
      commonMistakes: [
        'Inizializzare il massimo a 0 invece di confrontare i numeri (fallirebbe con numeri tutti negativi!).',
      ],
      alternativeExample: {
        title: 'Con operatore ternario',
        code: `int massimo(int a, int b) {\n    return (a > b) ? a : b;\n}`,
        note: 'Forma compatta equivalente a if/else.',
      },
    },
    commonErrorsSummary: ['Assumere che i numeri siano positivi'],
  },
];
