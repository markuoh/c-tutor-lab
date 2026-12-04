import { Exercise } from '../../types/curriculum';

export const MODULO_5_EXERCISES: Exercise[] = [
  {
    id: 'm5-e1',
    moduleId: 'mod-5',
    order: 1,
    title: 'Aprire e chiudere un file in scrittura',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa il programma affinché apra il file `output.dat` in modalità scrittura (`"w"`), controlli che `fp != NULL`, scriva `OK` su stdout e chiuda il file.',
    learningObjective:
      'Conoscere la sequenza base FILE* -> fopen(..., "w") -> controllo NULL -> fclose.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("output.dat", ___);
    if (fp == ___) {
        printf("Errore apertura\\n");
        return 1;
    }
    printf("OK\\n");
    ___(fp);
    return 0;
}
`,
    expectedOutputSummary: 'OK',
    testCases: [
      {
        id: 'tc-1',
        label: 'Apertura e chiusura file',
        stdin: '',
        expectedStdout: 'OK',
        expectedVirtualFile: { filename: 'output.dat', content: '' },
      },
    ],
    hints: [
      'La modalità scrittura si indica con la stringa "w" (con i doppi apici, non apici singoli).',
      'Se l’apertura fallisce, fopen restituisce NULL.',
      'Per chiudere si usa fclose(fp);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("output.dat", "w");
    if (fp == NULL) {
        printf("Errore apertura\\n");
        return 1;
    }
    printf("OK\\n");
    fclose(fp);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'fopen("output.dat", "w") crea il file (o lo svuota se esiste già) e restituisce un puntatore FILE*.',
        'Verifichiamo fp == NULL per gestire eventuali errori di permessi o disco.',
        'fclose(fp) salva i dati pendenti dal buffer e rilascia il file.',
      ],
      keyStatements: [
        { code: 'fopen("output.dat", "w")', meaning: 'Apre il file in scrittura ("w" = write).' },
      ],
      commonMistakes: [
        'Scrivere \'w\' con apici singoli invece di "w" con doppi apici.',
      ],
      alternativeExample: {
        title: 'Modalità append "a"',
        code: `FILE *fp = fopen("log.dat", "a");`,
        note: '"a" aggiunge righe in fondo senza cancellare il contenuto precedente.',
      },
    },
    commonErrorsSummary: ['Usare apici singoli \'w\' invece di "w"'],
  },
  {
    id: 'm5-e2',
    moduleId: 'mod-5',
    order: 2,
    title: 'Scrivere un numero su file con fprintf',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Leggi un intero `x` da input, apri il file `numero.dat` in scrittura, scrivi il valore di `x` nel file usando `fprintf` e chiudi il file. Stampa anche `Salvato` a schermo.',
    learningObjective:
      'Usare fprintf(fp, ...) per scrivere dati formattati su file invece che su schermo.',
    starterCode: `#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    // Apri numero.dat in scrittura, scrivi x, chiudi e stampa "Salvato"
    
    return 0;
}
`,
    sampleInput: '42',
    expectedOutputSummary: 'Salvato (e file numero.dat contenente 42)',
    testCases: [
      {
        id: 'tc-1',
        label: 'Scrive 42 in numero.dat',
        stdin: '42',
        expectedStdout: 'Salvato',
        expectedVirtualFile: { filename: 'numero.dat', content: '42' },
      },
    ],
    hints: [
      'fprintf ha gli stessi parametri di printf, ma con fp come primo argomento.',
      'Scrivi fprintf(fp, "%d\\n", x);.',
      'Non dimenticare fclose(fp); e printf("Salvato\\n");.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int x;
    scanf("%d", &x);
    FILE *fp = fopen("numero.dat", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%d\\n", x);
    fclose(fp);
    printf("Salvato\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'scanf legge x da tastiera.',
        'fprintf(fp, "%d\\n", x) scrive il numero dentro numero.dat.',
        'fclose(fp) garantisce che il file sia salvato.',
      ],
      keyStatements: [
        { code: 'fprintf(fp, "%d\\n", x);', meaning: 'Scrive sul file puntato da fp.' },
      ],
      commonMistakes: [
        'Dimenticare di passare fp come primo argomento a fprintf.',
      ],
      alternativeExample: {
        title: 'Scrivere testo e numeri',
        code: `fprintf(fp, "Risultato = %.2f\\n", val);`,
        note: 'Tutti gli specificatori di printf funzionano identicamente in fprintf.',
      },
    },
    commonErrorsSummary: ['Dimenticare fp come primo parametro di fprintf'],
  },
  {
    id: 'm5-e3',
    moduleId: 'mod-5',
    order: 3,
    title: 'Scrivere 10 numeri in un file .dat',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Scrivi i numeri interi da `1` a `10` (uno per riga) dentro al file `sequenza.dat`, poi chiudi il file e stampa `Fatto` su schermo.',
    learningObjective:
      'Combinare un ciclo for con fprintf per generare file di dati.',
    starterCode: `#include <stdio.h>

int main(void) {
    // Scrivi i numeri da 1 a 10 in sequenza.dat e stampa "Fatto"
    
    return 0;
}
`,
    expectedOutputSummary: 'Fatto (file sequenza.dat: 1..10)',
    testCases: [
      {
        id: 'tc-1',
        label: 'File sequenza.dat 1..10',
        stdin: '',
        expectedStdout: 'Fatto',
        expectedVirtualFile: {
          filename: 'sequenza.dat',
          content: '1\n2\n3\n4\n5\n6\n7\n8\n9\n10',
        },
      },
    ],
    hints: [
      'Apri il file UNA sola volta PRIMA del ciclo for, non dentro!',
      'Dentro il ciclo fai fprintf(fp, "%d\\n", i);.',
      'Chiudi il file con fclose(fp); DOPO la fine del ciclo.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("sequenza.dat", "w");
    if (fp == NULL) return 1;
    for (int i = 1; i <= 10; i++) {
        fprintf(fp, "%d\\n", i);
    }
    fclose(fp);
    printf("Fatto\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'fopen("sequenza.dat", "w") viene chiamata una sola volta prima del ciclo.',
        'Il ciclo for chiama fprintf 10 volte accodando i numeri uno per riga.',
        'fclose(fp) chiude il file alla fine.',
      ],
      keyStatements: [
        { code: 'fopen prima del ciclo', meaning: 'Chiamare fopen("w") dentro il ciclo sovrascriverebbe il file ad ogni giro!' },
      ],
      commonMistakes: [
        'Mettere fopen dentro il ciclo for, perdendo i numeri precedenti ad ogni iterazione.',
      ],
      alternativeExample: {
        title: 'Salvare un array su file',
        code: `for (int i = 0; i < N; i++) fprintf(fp, "%f\\n", v[i]);`,
        note: 'Così si esportano i risultati delle simulazioni per Python!',
      },
    },
    commonErrorsSummary: ['Aprire e chiudere il file dentro al ciclo'],
  },
  {
    id: 'm5-e4',
    moduleId: 'mod-5',
    order: 4,
    title: 'Scrivere due colonne (.dat per Python)',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Genera il file `tabella.dat` contenente 5 righe con due colonne separate da uno spazio: nella prima colonna `i` (da `1` a `5`) e nella seconda `i * i` (il quadrato). Chiudi il file e stampa `Tabella pronta`.',
    learningObjective:
      'Produrre file .dat multi-colonna compatibili con numpy.loadtxt in Python.',
    starterCode: `#include <stdio.h>

int main(void) {
    // Genera tabella.dat con colonne: i  i*i (per i=1..5)
    
    return 0;
}
`,
    expectedOutputSummary: 'Tabella pronta (tabella.dat: 1 1, 2 4, ...)',
    testCases: [
      {
        id: 'tc-1',
        label: 'Due colonne i e i*i',
        stdin: '',
        expectedStdout: 'Tabella pronta',
        expectedVirtualFile: {
          filename: 'tabella.dat',
          content: '1 1\n2 4\n3 9\n4 16\n5 25',
        },
      },
    ],
    hints: [
      'Apri tabella.dat con fopen("tabella.dat", "w").',
      'Nel ciclo da 1 a 5 scrivi: fprintf(fp, "%d %d\\n", i, i * i);.',
      'Chiudi con fclose(fp); e stampa printf("Tabella pronta\\n");.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("tabella.dat", "w");
    if (fp == NULL) return 1;
    for (int i = 1; i <= 5; i++) {
        fprintf(fp, "%d %d\\n", i, i * i);
    }
    fclose(fp);
    printf("Tabella pronta\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Ogni riga del file .dat contiene due valori separati da spazio.',
        'Questo formato tabellare è lo standard per i file letti poi da Python con np.loadtxt("tabella.dat").',
      ],
      keyStatements: [
        { code: 'fprintf(fp, "%d %d\\n", i, i * i);', meaning: 'Separa le colonne con spazio o \\t e le righe con \\n.' },
      ],
      commonMistakes: [
        'Inserire testo descrittivo ("x=", "y=") nelle righe di dati invece dei soli numeri (renderebbe più difficile la lettura con loadtxt).',
      ],
      alternativeExample: {
        title: 'Tre colonne (t, posizione, velocità)',
        code: `fprintf(fp, "%.3f %.4f %.4f\\n", t, y, v);`,
        note: 'Nel progetto finale userai proprio questo formato multi-colonna!',
      },
    },
    commonErrorsSummary: ['Dimenticare lo spazio tra le due colonne'],
  },
  {
    id: 'm5-e5',
    moduleId: 'mod-5',
    order: 5,
    title: 'Aprire un file in lettura e leggere due numeri',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Il file virtuale `coppia.dat` contiene già due numeri interi (es. `12 8`). Apri `coppia.dat` in modalità lettura (`"r"`), leggili con `fscanf`, chiudi il file e stampa la loro somma.',
    learningObjective:
      'Usare fopen(..., "r") e fscanf per leggere dati da file.',
    starterCode: `#include <stdio.h>

int main(void) {
    // Apri coppia.dat in lettura ("r"), leggi due int, chiudi e stampa la somma
    
    return 0;
}
`,
    expectedOutputSummary: '20 (per coppia.dat = "12 8")',
    testCases: [
      {
        id: 'tc-1',
        label: 'coppia.dat = "12 8"',
        stdin: '',
        expectedStdout: '20',
        virtualInputFiles: { 'coppia.dat': '12 8\n' },
      },
      {
        id: 'tc-2',
        label: 'coppia.dat = "100 -25"',
        stdin: '',
        expectedStdout: '75',
        virtualInputFiles: { 'coppia.dat': '100 -25\n' },
      },
    ],
    hints: [
      'Apri con FILE *fp = fopen("coppia.dat", "r"); e controlla if (fp == NULL) return 1;.',
      'Leggi con fscanf(fp, "%d %d", &a, &b);.',
      'Chiudi con fclose(fp); e stampa printf("%d\\n", a + b);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("coppia.dat", "r");
    if (fp == NULL) return 1;
    int a, b;
    fscanf(fp, "%d %d", &a, &b);
    fclose(fp);
    printf("%d\\n", a + b);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'fopen("coppia.dat", "r") apre un file esistente solo in lettura.',
        'fscanf funziona come scanf ma legge dal file fp invece che dalla tastiera.',
        'fclose(fp) rilascia la risorsa.',
      ],
      keyStatements: [
        { code: 'fscanf(fp, "%d %d", &a, &b);', meaning: 'Legge due interi dal file negli indirizzi &a e &b.' },
      ],
      commonMistakes: [
        'Aprire con "w" al posto di "r" per errore: "w" cancellerebbe il contenuto del file!',
      ],
      alternativeExample: {
        title: 'Controllo esito fscanf',
        code: `if (fscanf(fp, "%d %d", &a, &b) == 2) { ... }`,
        note: 'fscanf restituisce il numero di valori letti con successo.',
      },
    },
    commonErrorsSummary: ['Usare "w" invece di "r"', 'Dimenticare & in fscanf'],
  },
  {
    id: 'm5-e6',
    moduleId: 'mod-5',
    order: 6,
    title: 'Individuare un errore di apertura (NULL)',
    type: 'debug',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Questo programma prova ad aprire un file inesistente `mancante.dat` in lettura, ma usa subito `fscanf` senza controllare se `fp` è `NULL`, causando un crash! Aggiungi il controllo `if (fp == NULL)` stampando `File non trovato` e restituendo `1`.',
    learningObjective:
      'Verificare sempre che fopen non abbia restituito NULL prima di leggere o scrivere.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("mancante.dat", "r");
    int x;
    fscanf(fp, "%d", &x);
    printf("%d\\n", x);
    fclose(fp);
    return 0;
}
`,
    expectedOutputSummary: 'File non trovato',
    testCases: [
      {
        id: 'tc-1',
        label: 'File inesistente gestito senza crash',
        stdin: '',
        expectedStdout: 'File non trovato',
      },
    ],
    hints: [
      'Controlla cosa succede subito dopo fopen quando "mancante.dat" non esiste sul disco.',
      'Quando un file aperto con "r" non esiste, fopen restituisce NULL anziché un puntatore valido.',
      'Subito dopo fopen, aggiungi if (fp == NULL) { printf("File non trovato\\n"); return 1; }.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("mancante.dat", "r");
    if (fp == NULL) {
        printf("File non trovato\\n");
        return 1;
    }
    int x;
    fscanf(fp, "%d", &x);
    printf("%d\\n", x);
    fclose(fp);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'mancante.dat non esiste, quindi fopen(..., "r") ritorna NULL.',
        'Il controllo if (fp == NULL) intercetta il problema e termina con un messaggio chiaro invece di chiamare fscanf su NULL.',
      ],
      keyStatements: [
        { code: 'if (fp == NULL)', meaning: 'Controllo obbligatorio dopo ogni chiamata a fopen().' },
      ],
      commonMistakes: [
        'Chiamare fclose(fp) anche quando fp è NULL.',
      ],
      alternativeExample: {
        title: 'Messaggio su stderr',
        code: `if (!fp) { perror("Errore file"); return 1; }`,
        note: 'Nei programmi reali si può usare anche perror.',
      },
    },
    commonErrorsSummary: ['Mancato controllo fp == NULL'],
  },
  {
    id: 'm5-e7',
    moduleId: 'mod-5',
    order: 7,
    title: 'Leggere 10 righe da un file',
    type: 'write',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Il file `valori.dat` contiene esattamente `10` numeri interi. Leggili tutti con un ciclo `for` e stampa la loro somma.',
    learningObjective:
      'Leggere un numero noto di record da un file tramite ciclo for.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("valori.dat", "r");
    if (fp == NULL) return 1;
    // Leggi 10 interi e stampane la somma
    
    fclose(fp);
    return 0;
}
`,
    expectedOutputSummary: '55 (per 1..10 in valori.dat)',
    testCases: [
      {
        id: 'tc-1',
        label: 'Somma 1..10',
        stdin: '',
        expectedStdout: '55',
        virtualInputFiles: { 'valori.dat': '1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n' },
      },
    ],
    hints: [
      'Usa un ciclo for (int i = 0; i < 10; i++).',
      'Ad ogni giro chiama fscanf(fp, "%d", &x); e somma += x;.',
      'Stampa printf("%d\\n", somma); dopo il ciclo.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("valori.dat", "r");
    if (fp == NULL) return 1;
    int x, somma = 0;
    for (int i = 0; i < 10; i++) {
        fscanf(fp, "%d", &x);
        somma += x;
    }
    fclose(fp);
    printf("%d\\n", somma);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Ogni chiamata a fscanf avanza automaticamente il cursore di lettura nel file.',
        'Dopo 10 letture abbiamo accumulato tutti i valori in somma.',
      ],
      keyStatements: [
        { code: 'fscanf(fp, "%d", &x);', meaning: 'Salta automaticamente spazi e a capo per leggere il prossimo intero.' },
      ],
      commonMistakes: [
        'Dimenticare che il cursore del file avanza da solo (non serve riaprire il file!).',
      ],
      alternativeExample: {
        title: 'Salvare i 10 numeri in un array',
        code: `for (int i = 0; i < 10; i++) fscanf(fp, "%d", &v[i]);`,
        note: 'Spesso si leggono i dati dal file direttamente in un array.',
      },
    },
    commonErrorsSummary: ['Dimenticare somma = 0'],
  },
  {
    id: 'm5-e8',
    moduleId: 'mod-5',
    order: 8,
    title: 'Leggere fino a EOF controllando fscanf',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Non sai in anticipo quante righe contiene il file `misure.dat` (ogni riga ha un `double`). Leggi tutti i numeri fino alla fine del file (`EOF`) controllando il valore restituito da `fscanf` e stampa quanti numeri hai letto.',
    learningObjective:
      'Padroneggiare il pattern fondamentale while (fscanf(...) == 1) / != EOF.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("misure.dat", "r");
    if (fp == NULL) return 1;
    double val;
    int count = 0;
    // Leggi fino a EOF contando quanti valori ci sono
    
    fclose(fp);
    printf("%d\\n", count);
    return 0;
}
`,
    expectedOutputSummary: 'Conteggio esatto delle righe lette',
    testCases: [
      {
        id: 'tc-1',
        label: '4 misure',
        stdin: '',
        expectedStdout: '4',
        virtualInputFiles: { 'misure.dat': '1.2\n2.5\n3.1\n4.8\n' },
      },
      {
        id: 'tc-2',
        label: '6 misure',
        stdin: '',
        expectedStdout: '6',
        virtualInputFiles: { 'misure.dat': '10.0 11.1 12.2 13.3 14.4 15.5' },
      },
    ],
    hints: [
      'Quando non sai quante righe ci sono, devi controllare l’esito di ogni lettura nella condizione del while.',
      'fscanf(fp, "%lf", &val) restituisce 1 se riesce a leggere un double, oppure EOF quando il file finisce.',
      'Usa while (fscanf(fp, "%lf", &val) == 1) { count++; }.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("misure.dat", "r");
    if (fp == NULL) return 1;
    double val;
    int count = 0;
    while (fscanf(fp, "%lf", &val) == 1) {
        count++;
    }
    fclose(fp);
    printf("%d\\n", count);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'La condizione del while esegue la lettura e controlla subito se ha avuto successo (== 1).',
        'Appena il file termina, fscanf restituisce EOF (-1), la condizione diventa falsa e il ciclo si ferma senza leggere un elemento fantasma in più!',
      ],
      keyStatements: [
        { code: 'while (fscanf(fp, "%lf", &val) == 1)', meaning: 'Idioma C più sicuro e pulito per leggere file di lunghezza ignota.' },
      ],
      commonMistakes: [
        'Usare while (!feof(fp)): legge quasi sempre l’ultimo numero due volte!',
      ],
      alternativeExample: {
        title: 'Lettura a 2 colonne fino a EOF',
        code: `while (fscanf(fp, "%lf %lf", &x, &y) == 2) { ... }`,
        note: 'Con due colonne si controlla che fscanf restituisca 2.',
      },
    },
    commonErrorsSummary: ['Usare feof() al posto del controllo sul valore di fscanf'],
  },
  {
    id: 'm5-e9',
    moduleId: 'mod-5',
    order: 9,
    title: 'Leggere file a due colonne e calcolare media',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 40,
    description:
      'Il file `esperimento.dat` contiene righe con due colonne: `tempo` (int) e `temperatura` (`double`). Leggi tutte le righe fino a fine file e stampa la media delle temperature con `%.2f`.',
    learningObjective:
      'Estrarre e rielaborare una specifica colonna da un file .dat multi-colonna.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("esperimento.dat", "r");
    if (fp == NULL) return 1;
    // Leggi coppie (t, temp) fino a EOF e calcola la media di temp
    
    fclose(fp);
    return 0;
}
`,
    expectedOutputSummary: 'Media temperatura %.2f',
    testCases: [
      {
        id: 'tc-1',
        label: '3 rilevazioni',
        stdin: '',
        expectedStdout: '22.00',
        virtualInputFiles: { 'esperimento.dat': '0 20.0\n1 22.0\n2 24.0\n' },
      },
      {
        id: 'tc-2',
        label: '4 rilevazioni',
        stdin: '',
        expectedStdout: '19.50',
        virtualInputFiles: { 'esperimento.dat': '1 18.0\n2 20.0\n3 21.0\n4 19.0\n' },
      },
    ],
    hints: [
      'Dichiara int t; double temp, somma = 0.0; int n = 0;.',
      'Il ciclo è while (fscanf(fp, "%d %lf", &t, &temp) == 2).',
      'Incrementa somma += temp; n++; e alla fine controlla if (n > 0) printf("%.2f\\n", somma / n);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("esperimento.dat", "r");
    if (fp == NULL) return 1;
    int t, n = 0;
    double temp, somma = 0.0;
    while (fscanf(fp, "%d %lf", &t, &temp) == 2) {
        somma += temp;
        n++;
    }
    fclose(fp);
    if (n > 0) {
        printf("%.2f\\n", somma / n);
    }
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Ogni riga contiene due dati: leggiamo entrambi per far avanzare correttamente la lettura alla riga successiva.',
        'Accumuliamo solo temp e contiamo n.',
        'Calcoliamo infine somma / n.',
      ],
      keyStatements: [
        { code: 'fscanf(fp, "%d %lf", &t, &temp) == 2', meaning: 'Si assicura che entrambe le colonne della riga siano state lette.' },
      ],
      commonMistakes: [
        'Provare a leggere solo temp dimenticando la prima colonna t.',
      ],
      alternativeExample: {
        title: 'Trovare temperatura massima e relativo istante',
        code: `if (temp > maxT) { maxT = temp; tMax = t; }`,
        note: 'Avendo letto entrambe le colonne puoi associare il picco all’istante t.',
      },
    },
    commonErrorsSummary: ['Dimenticare di leggere la prima colonna'],
  },
  {
    id: 'm5-e10',
    moduleId: 'mod-5',
    order: 10,
    title: 'Completare un salvataggio dati su file',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa il programma che salva un array di `3` voti nel file `voti.dat`, uno per riga.',
    learningObjective:
      'Scrivere un array su file .dat con ciclo e fprintf.',
    starterCode: `#include <stdio.h>

int main(void) {
    int voti[3] = {24, 28, 30};
    FILE *fp = fopen("voti.dat", "w");
    if (fp == NULL) return 1;
    for (int i = 0; i < 3; i++) {
        ___(fp, "%d\\n", voti[i]);
    }
    ___(fp);
    printf("Salvati 3 voti\\n");
    return 0;
}
`,
    expectedOutputSummary: 'Salvati 3 voti',
    testCases: [
      {
        id: 'tc-1',
        label: 'Salvataggio voti.dat',
        stdin: '',
        expectedStdout: 'Salvati 3 voti',
        expectedVirtualFile: { filename: 'voti.dat', content: '24\n28\n30' },
      },
    ],
    hints: [
      'Devi usare le varianti per file delle funzioni di stampa e chiusura.',
      'Per scrivere testo formattato dentro il file fp si usa fprintf(fp, ...).',
      'Alla fine del ciclo chiudi il file con fclose(fp);.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int voti[3] = {24, 28, 30};
    FILE *fp = fopen("voti.dat", "w");
    if (fp == NULL) return 1;
    for (int i = 0; i < 3; i++) {
        fprintf(fp, "%d\\n", voti[i]);
    }
    fclose(fp);
    printf("Salvati 3 voti\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'fprintf scrive ciascun voto[i] su una riga di voti.dat.',
        'fclose(fp) salva e chiude il file.',
      ],
      keyStatements: [
        { code: 'fprintf(fp, "%d\\n", voti[i]);', meaning: 'Esporta elemento per elemento su file.' },
      ],
      commonMistakes: [
        'Usare printf al posto di fprintf.',
      ],
      alternativeExample: {
        title: 'Salvare indice e voto',
        code: `fprintf(fp, "%d %d\\n", i + 1, voti[i]);`,
        note: 'Aggiunge una colonna di numerazione automatica.',
      },
    },
    commonErrorsSummary: ['Confondere printf e fprintf'],
  },
  {
    id: 'm5-e11',
    moduleId: 'mod-5',
    order: 11,
    title: 'Correggere fclose mancante',
    type: 'debug',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Questo programma scrive dei numeri in `dati.dat`, ma dimentica di chiudere il file (`fclose`) rischiando di lasciare dati nel buffer non scritti! Aggiungi `fclose(fp);` al punto giusto.',
    learningObjective:
      'Ricordare l’importanza di fclose() per il flush dei buffer e il rilascio delle risorse.',
    starterCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("dati.dat", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "100\\n");
    fprintf(fp, "200\\n");
    // Manca qualcosa qui prima della stampa finale!
    printf("Chiuso correttamente\\n");
    return 0;
}
`,
    expectedOutputSummary: 'Chiuso correttamente',
    testCases: [
      {
        id: 'tc-1',
        label: 'Chiusura corretta senza warning',
        stdin: '',
        expectedStdout: 'Chiuso correttamente',
        expectedVirtualFile: { filename: 'dati.dat', content: '100\n200' },
      },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bfclose\s*\(/,
        message: 'Devi chiudere il file chiamando fclose(fp); prima del return finale.',
      },
    ],
    hints: [
      'Ogni file aperto con fopen() deve essere chiuso prima che il programma termini.',
      'Aggiungi fclose(fp); dopo le fprintf e prima della stampa finale/return 0;.',
      'Controlla che il nome del puntatore passato a fclose sia fp.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("dati.dat", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "100\\n");
    fprintf(fp, "200\\n");
    fclose(fp);
    printf("Chiuso correttamente\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Le scritture su file vengono spesso bufferizzate in RAM per efficienza.',
        'fclose(fp) forza lo svuotamento del buffer su disco e libera il descrittore di file.',
      ],
      keyStatements: [
        { code: 'fclose(fp);', meaning: 'Chiude il flusso di I/O e garantisce il salvataggio completo su disco.' },
      ],
      commonMistakes: [
        'Dimenticare fclose quando si apre più volte lo stesso file (prima in "w", poi in "r").',
      ],
      alternativeExample: {
        title: 'Scrivere e poi rileggere lo stesso file',
        code: `FILE *f = fopen("a.dat", "w");\nfprintf(f, "5\\n");\nfclose(f);\nf = fopen("a.dat", "r");`,
        note: 'Devi sempre chiudere con fclose prima di riaprire il file in lettura!',
      },
    },
    commonErrorsSummary: ['Dimenticare fclose(fp)'],
  },
  {
    id: 'm5-e12',
    moduleId: 'mod-5',
    order: 12,
    title: 'Riordina la lettura sicura di un file',
    type: 'reorder',
    language: 'c',
    difficulty: 'Base',
    xp: 30,
    description:
      'Metti in ordine le istruzioni per aprire `num.dat`, controllarne l’apertura, leggerne i valori fino a `EOF` sommandoli, chiudere il file e stampare la somma.',
    learningObjective:
      'Consolidare l’ordine corretto delle operazioni sui file in lettura.',
    reorderBlocks: [
      'FILE *fp = fopen("num.dat", "r");',
      'if (fp == NULL) return 1;',
      'int x, s = 0;',
      'while (fscanf(fp, "%d", &x) == 1) {',
      '    s += x;',
      '}',
      'fclose(fp);',
      'printf("%d\\n", s);',
    ],
    hints: [
      'Subito dopo fopen ci va il controllo NULL.',
      'Poi dichiari le variabili per il ciclo while (fscanf(...) == 1).',
      'Chiudi il file con fclose(fp) dopo la chiusura della graffa del while.',
    ],
    solutionCode: `FILE *fp = fopen("num.dat", "r");
if (fp == NULL) return 1;
int x, s = 0;
while (fscanf(fp, "%d", &x) == 1) {
    s += x;
}
fclose(fp);
printf("%d\\n", s);`,
    whyItWorks: {
      stepByStep: [
        'Apertura -> controllo NULL -> inizializzazione -> ciclo fino a EOF -> chiusura -> stampa.',
        'Questo schema si ripete praticamente identico in tutti gli esercizi sui file.',
      ],
      keyStatements: [
        { code: 'fclose(fp);', meaning: 'Va sempre dopo la fine del ciclo di lettura.' },
      ],
      commonMistakes: [
        'Mettere fclose(fp) dentro al ciclo while!',
      ],
      alternativeExample: {
        title: 'Contare e sommare insieme',
        code: `while (fscanf(fp, "%d", &x) == 1) { s += x; n++; }`,
        note: 'Con un solo contatore in più puoi calcolare subito la media.',
      },
    },
    commonErrorsSummary: ['Mettere fclose dentro al ciclo'],
  },
];
