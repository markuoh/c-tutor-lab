import { Exercise } from '../../types/curriculum';

export const MODULO_7_EXERCISES: Exercise[] = [
  {
    id: 'm7-e1',
    moduleId: 'mod-7',
    order: 1,
    title: 'Le 6 fasi di una simulazione numerica',
    type: 'concept',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'Qual è il flusso di lavoro standard per progettare una simulazione numerica in C + Python (come macchina di Galton o random walk)?',
    learningObjective:
      'Organizzare mentalmente una simulazione in fasi chiare e modulari prima di iniziare a scrivere codice.',
    conceptOptions: [
      'Scrivere tutto nel main senza array né file, poi copiare a mano i numeri',
      '1. Generazione dati → 2. Memorizzazione (array) → 3. Elaborazione → 4. Statistiche (media, dev. std) → 5. Scrittura su file .dat → 6. Grafico Python',
      'Disegnare prima il grafico in Python e poi generare i dati casuali in C',
      'Allocare memoria senza mai liberarla per velocizzare rand()',
    ],
    correctOptionIndex: 1,
    hints: [
      'Pensa al flusso logico: non puoi calcolare media o grafici prima di aver generato i dati!',
      'Parti sempre dai dati grezzi (generazione + memorizzazione), poi li elabori e ne calcoli le statistiche.',
      'Solo dopo aver salvato il file .dat in C passi a Python per disegnare il grafico finale.',
    ],
    solutionCode: `Generazione → Memorizzazione → Elaborazione → Statistiche → File .dat → Visualizzazione`,
    whyItWorks: {
      stepByStep: [
        'Separare la simulazione in 6 fasi ti impedisce di bloccarti davanti al foglio bianco.',
        'Ogni fase corrisponde a una piccola funzione C ben collaudata (genera, media, devStd, salvaFile).',
      ],
      keyStatements: [
        { code: 'Modularità', meaning: 'Una funzione per generare, una per le statistiche, una per salvare il .dat.' },
      ],
      commonMistakes: [
        'Provare a fare calcolo, statistiche e stampa tutto mescolato in un unico blocco.',
      ],
      alternativeExample: {
        title: 'Struttura tipica di main in simulazione',
        code: `genera(dati, N);\ndouble m = media(dati, N);\ndouble s = devStd(dati, N, m);\nsalvaFile("sim.dat", dati, N);`,
        note: 'Il main diventa leggibile come un indice!',
      },
    },
    commonErrorsSummary: ['Mancanza di separazione tra calcolo, statistiche e I/O'],
  },
  {
    id: 'm7-e2',
    moduleId: 'mod-7',
    order: 2,
    title: 'Numeri casuali in [0, 1) con rand()',
    type: 'complete',
    language: 'c',
    difficulty: 'Base',
    xp: 25,
    description:
      'In C `rand()` restituisce un intero tra `0` e `RAND_MAX`. Completa la formula per trasformarlo in un numero reale `u` compreso nell’intervallo `[0.0, 1.0]` e stampa `1` se tutti e 5 i numeri generati sono in `[0, 1]`.',
    learningObjective:
      'Normalizzare rand() in [0, 1] evitando il troncamento della divisione intera.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    srand(42);
    int ok = 1;
    for (int i = 0; i < 5; i++) {
        double u = (double)___() / ___;
        if (u < 0.0 || u > 1.0) ok = 0;
    }
    printf("Valido: %d\\n", ok);
    return 0;
}
`,
    expectedOutputSummary: 'Valido: 1',
    testCases: [
      { id: 'tc-1', label: 'Intervallo [0, 1]', stdin: '', expectedStdout: 'Valido: 1' },
    ],
    hints: [
      'La funzione generatrice in <stdlib.h> è rand().',
      'Il valore massimo possibile restituito da rand() è la costante RAND_MAX.',
      'Il cast (double)rand() / RAND_MAX è fondamentale: senza (double) sarebbe divisione intera e darebbe quasi sempre 0!',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    srand(42);
    int ok = 1;
    for (int i = 0; i < 5; i++) {
        double u = (double)rand() / RAND_MAX;
        if (u < 0.0 || u > 1.0) ok = 0;
    }
    printf("Valido: %d\\n", ok);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'srand(42) fissa il seme (seed) iniziale per rendere riproducibile la sequenza.',
        '(double)rand() / RAND_MAX mappa gli interi [0, RAND_MAX] in numeri reali [0.0, 1.0].',
      ],
      keyStatements: [
        { code: '(double)rand() / RAND_MAX', meaning: 'Formula base di ogni generatore Monte Carlo o simulazione.' },
      ],
      commonMistakes: [
        'Dimenticare (double) davanti a rand(): rand() / RAND_MAX fra interi fa sempre 0 (tranne nel rarissimo caso rand()==RAND_MAX)!',
      ],
      alternativeExample: {
        title: 'Numero casuale in [a, b]',
        code: `double x = a + (b - a) * ((double)rand() / RAND_MAX);`,
        note: 'Scalando e traslando u ottieni qualsiasi intervallo continuo [a, b].',
      },
    },
    commonErrorsSummary: ['Dimenticare (double) davanti a rand()'],
  },
  {
    id: 'm7-e3',
    moduleId: 'mod-7',
    order: 3,
    title: 'Media campionaria e deviazione standard',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 40,
    description:
      'Leggi `4` misure `double` in un array `v[4]`. Calcola prima la **media campionaria** $\\bar{x}$, poi la **deviazione standard campionaria** $s = \\sqrt{\\frac{1}{N-1}\\sum_{i=0}^{N-1}(v_i - \\bar{x})^2}$ usando `sqrt()` da `<math.h>`. Stampa `Media: <m> Std: <s>` con `%.2f`.',
    learningObjective:
      'Implementare le due statistiche descrittive fondamentali delle misure sperimentali.',
    starterCode: `#include <stdio.h>
#include <math.h>

int main(void) {
    double v[4];
    for (int i = 0; i < 4; i++) scanf("%lf", &v[i]);
    // Calcola media e deviazione standard campionaria (diviso N-1)
    
    return 0;
}
`,
    sampleInput: '10.0 12.0 14.0 16.0',
    expectedOutputSummary: 'Media: 13.00 Std: 2.58',
    testCases: [
      {
        id: 'tc-1',
        label: 'Misure 10, 12, 14, 16',
        stdin: '10.0 12.0 14.0 16.0',
        expectedStdout: 'Media: 13.00 Std: 2.58',
        numericTolerance: 0.02,
      },
      {
        id: 'tc-2',
        label: 'Misure identiche',
        stdin: '5.0 5.0 5.0 5.0',
        expectedStdout: 'Media: 5.00 Std: 0.00',
        numericTolerance: 0.01,
      },
    ],
    hints: [
      'Primo ciclo: calcola media = somma / 4.0.',
      'Secondo ciclo: calcola la somma degli scarti quadratici sq += (v[i] - media) * (v[i] - media);.',
      'Calcola double std = sqrt(sq / 3.0); (cioè N - 1 = 3) e stampa con %.2f.',
    ],
    solutionCode: `#include <stdio.h>
#include <math.h>

int main(void) {
    double v[4];
    double somma = 0.0;
    for (int i = 0; i < 4; i++) {
        scanf("%lf", &v[i]);
        somma += v[i];
    }
    double media = somma / 4.0;
    double sq = 0.0;
    for (int i = 0; i < 4; i++) {
        double diff = v[i] - media;
        sq += diff * diff;
    }
    double std = sqrt(sq / 3.0);
    printf("Media: %.2f Std: %.2f\\n", media, std);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Servono due passaggi sull’array: prima si trova la media, poi gli scarti rispetto ad essa.',
        'Dividere per N - 1 (correzione di Bessel) fornisce la stima non distorta della varianza campionaria.',
        'sqrt() da <math.h> estrae la radice quadrata.',
      ],
      keyStatements: [
        { code: 'sqrt(sq / (N - 1))', meaning: 'Formula della deviazione standard campionaria.' },
      ],
      commonMistakes: [
        'Dimenticare #include <math.h> (e su GCC da terminale ricordare il flag -lm!).',
      ],
      alternativeExample: {
        title: 'Errore sulla media',
        code: `double errMedia = std / sqrt(N);`,
        note: 'Dividendo la deviazione standard per radice di N si ottiene l’incertezza sulla media.',
      },
    },
    commonErrorsSummary: ['Calcolare gli scarti prima di conoscere la media'],
  },
  {
    id: 'm7-e4',
    moduleId: 'mod-7',
    order: 4,
    title: 'Generazione gaussiana (Metodo di Somma Uniforme)',
    type: 'concept',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Un modo semplice e didattico per ottenere una variabile approssimativamente gaussiana con media `0` e varianza `1` partendo da 12 numeri uniformi $u_1, \\dots, u_{12} \\in [0, 1]$ è calcolare $z = \\left(\\sum_{k=1}^{12} u_k\\right) - 6$. Perché funziona?',
    learningObjective:
      'Collegare il Teorema del Limite Centrale alla generazione pratica di misure gaussiane in C.',
    plotPreview: {
      title: 'Distribuzione Gaussiana standard N(0, 1)',
      xLabel: 'z',
      yLabel: 'Densità di probabilità',
      series: [
        {
          label: 'Campana Gaussiana',
          color: '#38BDF8',
          type: 'bar',
          points: [
            { x: -2.5, y: 0.02 },
            { x: -2.0, y: 0.05 },
            { x: -1.5, y: 0.13 },
            { x: -1.0, y: 0.24 },
            { x: -0.5, y: 0.35 },
            { x: 0.0, y: 0.40 },
            { x: 0.5, y: 0.35 },
            { x: 1.0, y: 0.24 },
            { x: 1.5, y: 0.13 },
            { x: 2.0, y: 0.05 },
            { x: 2.5, y: 0.02 },
          ],
        },
      ],
    },
    conceptOptions: [
      'Perché per il Teorema del Limite Centrale la somma di variabili uniformi tende a una gaussiana, e 12 uniformi in [0,1] hanno media 6 e varianza 12 * (1/12) = 1',
      'Perché 12 è il numero massimo consentito da rand() in C',
      'Perché sottrarre 6 rende sempre z positivo',
      'Perché una distribuzione uniforme ha già la forma a campana',
    ],
    correctOptionIndex: 0,
    hints: [
      'Ricorda la proprietà della somma di variabili casuali indipendenti (Teorema del Limite Centrale).',
      'La media di una uniforme su [0,1] è 0.5, quindi la somma di 12 ha media 12 * 0.5 = 6 (sottrarre 6 la centra in 0).',
      'La varianza di una uniforme su [0,1] è 1/12, quindi sommandone 12 si ottiene varianza 12 * (1/12) = 1!',
    ],
    solutionCode: `Teorema del Limite Centrale: somma di 12 U(0,1) meno 6 ha media 0 e deviazione standard 1.`,
    whyItWorks: {
      stepByStep: [
        'Ciascuna uniforme in [0, 1] ha media 1/2 e varianza 1/12.',
        'Sommando 12 numeri indipendenti la media diventa 6 e la varianza 12/12 = 1.',
        'Sottraendo 6 centriamo la campana attorno allo zero: poi basta fare media + sigma * z per qualsiasi misura reale!',
      ],
      keyStatements: [
        { code: 'misura = media_vera + sigma * z;', meaning: 'Trasforma una gaussiana standard in una misura con media e errore desiderati.' },
      ],
      commonMistakes: [
        'Usare un solo rand() pensando che generi errori gaussiani (genera invece errori piatti/uniformi!).',
      ],
      alternativeExample: {
        title: 'Funzione gaussiana semplice in C',
        code: `double randGauss(void) {\n    double s = 0.0;\n    for (int i = 0; i < 12; i++) s += (double)rand() / RAND_MAX;\n    return s - 6.0;\n}`,
        note: 'Facilissima da scrivere in 4 righe durante un esame!',
      },
    },
    commonErrorsSummary: ['Confondere distribuzione uniforme e gaussiana'],
  },
  {
    id: 'm7-e5',
    moduleId: 'mod-7',
    order: 5,
    title: 'Simulare un passo della Macchina di Galton',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Nella macchina di Galton una pallina scende incontrando `P` file di chiodi. Data una sequenza di `P` scelte binarie lette da input (`0` = sinistra, `1` = destra), conta quante volte va a destra: quel conteggio è la cella finale `bin`! Leggi `P`, poi i `P` numeri (`0` o `1`), e incrementa `celle[bin]`, infine stampa `Cella finale: <bin>`.',
    learningObjective:
      'Modellare il conteggio dei rimbalzi della macchina di Galton e l’aggiornamento di un istogramma in array.',
    plotPreview: {
      title: 'Distribuzione Binomiale / Galton',
      xLabel: 'Cella finale (bin)',
      yLabel: 'Conteggio palline',
      series: [
        {
          label: 'Palline per cella',
          color: '#10B981',
          type: 'bar',
          points: [
            { x: 0, y: 1 },
            { x: 1, y: 6 },
            { x: 2, y: 15 },
            { x: 3, y: 20 },
            { x: 4, y: 15 },
            { x: 5, y: 6 },
            { x: 6, y: 1 },
          ],
        },
      ],
    },
    starterCode: `#include <stdio.h>

int main(void) {
    int P;
    scanf("%d", &P);
    int celle[20] = {0};
    int bin = 0;
    // Leggi P valori (0 o 1), aggiorna bin, incrementa celle[bin]
    
    printf("Cella finale: %d\\n", bin);
    return 0;
}
`,
    sampleInput: '6 1 0 1 1 0 1',
    expectedOutputSummary: 'Cella finale: 4',
    testCases: [
      { id: 'tc-1', label: '6 chiodi, 4 a destra', stdin: '6 1 0 1 1 0 1', expectedStdout: 'Cella finale: 4' },
      { id: 'tc-2', label: '4 chiodi, tutti a sinistra', stdin: '4 0 0 0 0', expectedStdout: 'Cella finale: 0' },
    ],
    hints: [
      'Parti da bin = 0: ogni passo a destra aumenta di 1 l’indice della cella finale.',
      'Nel ciclo for da 0 a P-1 leggi scelta e controlla: if (scelta == 1) bin++;.',
      'Alla fine del ciclo incrementa il contatore dell’istogramma con celle[bin]++;.',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int P;
    scanf("%d", &P);
    int celle[20] = {0};
    int bin = 0;
    for (int i = 0; i < P; i++) {
        int scelta;
        scanf("%d", &scelta);
        if (scelta == 1) bin++;
    }
    celle[bin]++;
    printf("Cella finale: %d\\n", bin);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Partendo da bin = 0, ogni scelta == 1 sposta la pallina verso destra di una posizione.',
        'Il numero totale di "1" su P file varia da 0 a P e individua direttamente l’indice nell’array celle.',
        'Ripetendo l’esperimento per migliaia di palline, celle[] disegna una campana binomiale/gaussiana!',
      ],
      keyStatements: [
        { code: 'celle[bin]++;', meaning: 'Aggiorna il contenitore (bin) dell’istogramma in memoria.' },
      ],
      commonMistakes: [
        'Dimenticare di azzerare l’array celle[20] = {0} prima di simulare molte palline.',
      ],
      alternativeExample: {
        title: 'Scelta casuale 50/50 in C',
        code: `if (rand() % 2 == 1) bin++;`,
        note: 'Sostituendo la scanf con rand() % 2 simuli migliaia di palline in un istante.',
      },
    },
    commonErrorsSummary: ['Dimenticare celle[20] = {0}'],
  },
  {
    id: 'm7-e6',
    moduleId: 'mod-7',
    order: 6,
    title: 'Random Walk 1D e posizione finale',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'In un Random Walk 1D una particella parte da `pos = 0`. Leggi `N` passi da input (ciascuno vale `+1` o `-1`), aggiorna la posizione ad ogni passo e stampa la posizione finale e il suo valore assoluto (`abs`) nel formato `Pos: <pos> Dist: <dist>`.',
    learningObjective:
      'Simulare una passeggiata aleatoria unidimensionale (modello base del moto browniano).',
    plotPreview: {
      title: 'Traiettoria Random Walk 1D',
      xLabel: 'Passo t',
      yLabel: 'Posizione x',
      series: [
        {
          label: 'Particella',
          color: '#F59E0B',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 1, y: 1 },
            { x: 2, y: 2 },
            { x: 3, y: 1 },
            { x: 4, y: 0 },
            { x: 5, y: -1 },
            { x: 6, y: -2 },
            { x: 7, y: -1 },
          ],
        },
      ],
    },
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int pos = 0;
    // Leggi N passi (+1 o -1), aggiorna pos, stampa Pos e Dist
    
    return 0;
}
`,
    sampleInput: '5 1 -1 -1 -1 1',
    expectedOutputSummary: 'Pos: -1 Dist: 1',
    testCases: [
      { id: 'tc-1', label: '5 passi', stdin: '5 1 -1 -1 -1 1', expectedStdout: 'Pos: -1 Dist: 1' },
      { id: 'tc-2', label: '4 passi positivi', stdin: '4 1 1 1 -1', expectedStdout: 'Pos: 2 Dist: 2' },
    ],
    hints: [
      'La posizione finale è la somma progressiva dei passi (+1 o -1) partendo da pos = 0.',
      'Ad ogni passo nel ciclo for leggi int passo; scanf("%d", &passo); e fai pos += passo;.',
      'La distanza dall’origine è il valore assoluto abs(pos) (disponibile in <stdlib.h>).',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int pos = 0;
    for (int i = 0; i < N; i++) {
        int passo;
        scanf("%d", &passo);
        pos += passo;
    }
    printf("Pos: %d Dist: %d\\n", pos, abs(pos));
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'pos rappresenta la coordinata cumulativa della particella.',
        'Anche se la media delle posizioni su tanti cammini è 0, la distanza quadratica media cresce proporzionalmente a N!',
      ],
      keyStatements: [
        { code: 'abs(pos)', meaning: 'Valore assoluto per interi (per double si usa invece fabs!).' },
      ],
      commonMistakes: [
        'Usare abs() su un double (troncherebbe i decimali: per float/double serve fabs() di <math.h>).',
      ],
      alternativeExample: {
        title: 'Salvare la traiettoria su file',
        code: `fprintf(fp, "%d %d\\n", i, pos);`,
        note: 'Scrivendo (passo, pos) ottieni subito il grafico della passeggiata in Python.',
      },
    },
    commonErrorsSummary: ['Confondere abs() e fabs()'],
  },
  {
    id: 'm7-e7',
    moduleId: 'mod-7',
    order: 7,
    title: 'Moto Browniano 2D e Legge di Rayleigh',
    type: 'write',
    language: 'c',
    difficulty: 'Intermedio',
    xp: 40,
    description:
      'In un moto browniano 2D una particella termina alle coordinate finali `(x, y)` (due `double` letti da input). La distanza radiale dall’origine $r = \\sqrt{x^2 + y^2}$ segue la **Legge di Rayleigh**. Calcola `r` e stampalo con `%.3f`.',
    learningObjective:
      'Calcolare la distanza euclidea 2D che collega il moto browniano alla distribuzione di Rayleigh.',
    plotPreview: {
      title: 'Distribuzione radiale di Rayleigh',
      xLabel: 'Distanza r',
      yLabel: 'Probabilità P(r)',
      series: [
        {
          label: 'Legge di Rayleigh',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0.0, y: 0.0 },
            { x: 0.5, y: 0.44 },
            { x: 1.0, y: 0.61 },
            { x: 1.5, y: 0.49 },
            { x: 2.0, y: 0.27 },
            { x: 2.5, y: 0.11 },
            { x: 3.0, y: 0.03 },
          ],
        },
      ],
    },
    starterCode: `#include <stdio.h>
#include <math.h>

int main(void) {
    double x, y;
    scanf("%lf %lf", &x, &y);
    // Calcola r = sqrt(x*x + y*y) e stampa %.3f
    
    return 0;
}
`,
    sampleInput: '3.0 4.0',
    expectedOutputSummary: '5.000',
    testCases: [
      { id: 'tc-1', label: 'Terna (3, 4)', stdin: '3.0 4.0', expectedStdout: '5.000', numericTolerance: 0.002 },
      { id: 'tc-2', label: 'Punto (1, 1)', stdin: '1.0 1.0', expectedStdout: '1.414', numericTolerance: 0.002 },
    ],
    hints: [
      'Applica il teorema di Pitagora per trovare la distanza r dall’origine (0, 0) al punto (x, y).',
      'La formula in C è double r = sqrt(x * x + y * y); (includendo <math.h>).',
      'Usa %lf in scanf e %.3f in printf.',
    ],
    solutionCode: `#include <stdio.h>
#include <math.h>

int main(void) {
    double x, y;
    scanf("%lf %lf", &x, &y);
    double r = sqrt(x * x + y * y);
    printf("%.3f\\n", r);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'Nel moto browniano 2D, x e y si distribuiscono come gaussiane centrate in 0.',
        'La distanza radiale r = sqrt(x² + y²) è sempre >= 0 e l’istogramma dei suoi valori per migliaia di particelle segue la curva di Rayleigh.',
      ],
      keyStatements: [
        { code: 'sqrt(x * x + y * y)', meaning: 'Più veloce e diretto di pow(x, 2) + pow(y, 2).' },
      ],
      commonMistakes: [
        'Scrivere x^2 in C (in C ^ è lo XOR bit-a-bit, NON l’elevamento a potenza!).',
      ],
      alternativeExample: {
        title: 'Contare quanti finiscono oltre un raggio R',
        code: `if (r > R) oltre++;`,
        note: 'Permette di verificare la frazione di particelle diffuse oltre una soglia.',
      },
    },
    commonErrorsSummary: ['Usare ^ al posto di x * x per il quadrato'],
  },
  {
    id: 'm7-e8',
    moduleId: 'mod-7',
    order: 8,
    title: 'Costruire un istogramma in memoria (binning)',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 45,
    description:
      'Hai `N` misure `double` comprese in `[0.0, 10.0)` e vuoi suddividerle in `5` intervalli (bin) larghi `2.0` ciascuno (`[0,2)`, `[2,4)`, `[4,6)`, `[6,8)`, `[8,10)`). Leggi `N`, poi gli `N` valori, calcola per ognuno `int bin = (int)(val / 2.0);` (con controllo `if (bin >= 0 && bin < 5)`) e stampa i `5` conteggi separati da spazio.',
    learningObjective:
      'Calcolare in C i conteggi di un istogramma pronti da salvare su file .dat.',
    starterCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int hist[5] = {0};
    // Leggi N double, calcola bin e incrementa hist[bin]
    
    for (int i = 0; i < 5; i++) {
        printf("%d ", hist[i]);
    }
    printf("\\n");
    return 0;
}
`,
    sampleInput: '6 0.5 1.9 2.1 5.0 8.5 9.9',
    expectedOutputSummary: '2 1 1 0 2',
    testCases: [
      { id: 'tc-1', label: '6 misure in 5 bin', stdin: '6 0.5 1.9 2.1 5.0 8.5 9.9', expectedStdout: '2 1 1 0 2' },
    ],
    hints: [
      'Leggi ciascun valore con double val; scanf("%lf", &val);.',
      'Calcola int bin = (int)(val / 2.0);.',
      'Controlla sempre if (bin >= 0 && bin < 5) hist[bin]++; per non scrivere mai fuori dall’array!',
    ],
    solutionCode: `#include <stdio.h>

int main(void) {
    int N;
    scanf("%d", &N);
    int hist[5] = {0};
    for (int i = 0; i < N; i++) {
        double val;
        scanf("%lf", &val);
        int bin = (int)(val / 2.0);
        if (bin >= 0 && bin < 5) {
            hist[bin]++;
        }
    }
    for (int i = 0; i < 5; i++) {
        printf("%d ", hist[i]);
    }
    printf("\\n");
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'val / 2.0 trasforma [0, 10) in [0, 5).',
        'Il cast (int) prende la parte intera: 0, 1, 2, 3 o 4.',
        'Il controllo if (bin >= 0 && bin < 5) previene accessi fuori dai limiti su eventuali valori estremi.',
      ],
      keyStatements: [
        { code: 'int bin = (int)(val / larghezza);', meaning: 'Formula generale di assegnazione al bin di un istogramma.' },
      ],
      commonMistakes: [
        'Non controllare i limiti di bin prima di accedere a hist[bin].',
      ],
      alternativeExample: {
        title: 'Esportare l’istogramma su file .dat',
        code: `for (int i = 0; i < 5; i++) fprintf(fp, "%.1f %d\\n", i * 2.0 + 1.0, hist[i]);`,
        note: 'Scrivendo il centro di ogni bin e il conteggio ottieni subito un grafico a barre pulito in Python.',
      },
    },
    commonErrorsSummary: ['Mancato controllo limiti su bin'],
  },
  {
    id: 'm7-e9',
    moduleId: 'mod-7',
    order: 9,
    title: 'Simulazione completa della Macchina di Galton con rand() e calloc',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 45,
    description:
      'Simula davvero `N` palline che cadono su `P` file di chiodi (`N` e `P` letti da input).\n1. Inizializza `srand(7);` una sola volta.\n2. Alloca dinamicamente con `calloc` un array `celle` di `P + 1` interi (indici `0 .. P`).\n3. Per ciascuna delle `N` palline, fai `P` scelte casuali con `rand() % 2`: se esce `1` incrementa `bin++`, poi incrementa `celle[bin]++`.\n4. Verifica che la somma di tutti gli elementi di `celle` sia uguale a `N`, libera la memoria con `free(celle)` e stampa `Palline simulate: <somma>`!',
    learningObjective:
      'Integrare numeri casuali rand(), allocazione dinamica con calloc e istogramma in una simulazione reale.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N, P;
    scanf("%d %d", &N, &P);
    srand(7);
    // Alloca celle di P+1 int con calloc, simula N palline su P file, verifica somma, libera e stampa
    
    return 0;
}
`,
    sampleInput: '500 6',
    expectedOutputSummary: 'Palline simulate: 500',
    testCases: [
      { id: 'tc-1', label: '500 palline, 6 chiodi', stdin: '500 6', expectedStdout: 'Palline simulate: 500' },
      { id: 'tc-2', label: '100 palline, 4 chiodi', stdin: '100 4', expectedStdout: 'Palline simulate: 100' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\brand\s*\(/,
        message: 'Devi simulare davvero i rimbalzi usando rand() % 2 dentro il doppio ciclo.',
      },
      {
        pattern: /\bcalloc\s*\(/,
        message: 'Alloca l’array celle di dimensione P + 1 usando calloc.',
      },
      {
        pattern: /\bfree\s*\(/,
        message: 'Ricordati di liberare celle con free(celle);.',
      },
    ],
    hints: [
      'Le celle possibili con P file di chiodi sono P + 1 (da 0 a P): int *celle = (int *)calloc(P + 1, sizeof(int));.',
      'Ciclo esterno su k da 0 a N-1 (resetta bin = 0 ogni volta!); ciclo interno su i da 0 a P-1: if (rand() % 2 == 1) bin++;.',
      'Somma poi celle[0..P] in un intero tot, chiama free(celle); e stampa printf("Palline simulate: %d\\n", tot);.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N, P;
    scanf("%d %d", &N, &P);
    srand(7);
    int *celle = (int *)calloc(P + 1, sizeof(int));
    if (celle == NULL) return 1;

    for (int k = 0; k < N; k++) {
        int bin = 0;
        for (int i = 0; i < P; i++) {
            if (rand() % 2 == 1) {
                bin++;
            }
        }
        celle[bin]++;
    }

    int tot = 0;
    for (int i = 0; i <= P; i++) {
        tot += celle[i];
    }
    free(celle);
    printf("Palline simulate: %d\\n", tot);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'calloc(P + 1, sizeof(int)) prepara P + 1 contatori già a 0.',
        'Ogni pallina parte con bin = 0 e compie P rimbalzi indipendenti (rand() % 2).',
        'La somma di tutte le celle deve sempre conservare il numero totale N di palline simulate.',
      ],
      keyStatements: [
        { code: 'calloc(P + 1, sizeof(int))', meaning: 'Con P file i possibili valori di bin vanno da 0 a P inclusi (P + 1 celle!).' },
      ],
      commonMistakes: [
        'Allocare solo P elementi invece di P + 1 (uscirebbe dall’array se una pallina andasse sempre a destra!).',
        'Dimenticare di azzerare bin = 0 all’inizio di ogni pallina.',
      ],
      alternativeExample: {
        title: 'Salvare la distribuzione su galton.dat',
        code: `for (int i = 0; i <= P; i++) fprintf(fp, "%d %d\\n", i, celle[i]);`,
        note: 'Con 2 righe di fprintf esporti l’intera campana binomiale per Python.',
      },
    },
    commonErrorsSummary: ['Allocare P celle invece di P + 1', 'Dimenticare bin = 0 per ogni pallina'],
  },
  {
    id: 'm7-e10',
    moduleId: 'mod-7',
    order: 10,
    title: 'Simulazione gaussiana completa con media, std dev e file .dat',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 50,
    description:
      'Scrivi un programma che simula `N = 200` misure gaussiane attorno a `mu = 10.0` con deviazione standard attesa `sigma = 2.0`:\n1. Scrivi una funzione `double randGauss(void)` (somma di `12` numeri uniformi `(double)rand() / RAND_MAX`, meno `6.0`).\n2. Nel `main` usa `srand(42);`, alloca `double *v = (double *)malloc(N * sizeof(double));`, genera `v[i] = 10.0 + 2.0 * randGauss();`.\n3. Calcola la media campionaria `media` e la deviazione standard campionaria `std` (su `N - 1`).\n4. Salva i 200 valori in `gauss.dat` con `FILE*` e `fclose`, libera `v`, e stampa `1` se `media` è in `[9.0, 11.0]` e `std` in `[1.5, 2.5]`: `Simulazione valida: 1`.',
    learningObjective:
      'Collegare tutte e 6 le fasi di una simulazione numerica in C: generazione gaussiana, array dinamico, statistiche, salvataggio su file e free.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>
#include <math.h>

// Scrivi double randGauss(void)

int main(void) {
    srand(42);
    int N = 200;
    // Alloca v, genera N misure gaussiane, calcola media e std, salva su gauss.dat, libera e verifica
    
    return 0;
}
`,
    expectedOutputSummary: 'Simulazione valida: 1',
    testCases: [
      { id: 'tc-1', label: 'Verifica statistica su 200 campioni', stdin: '', expectedStdout: 'Simulazione valida: 1' },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bdouble\s+randGauss\s*\(/,
        message: 'Definisci e usa la funzione double randGauss(void).',
      },
      {
        pattern: /\bfopen\s*\(/,
        message: 'Salva i campioni generati nel file "gauss.dat" usando fopen/fprintf/fclose.',
      },
      {
        pattern: /\bfclose\s*\(/,
        message: 'Chiudi il file con fclose.',
      },
      {
        pattern: /\bfree\s*\(/,
        message: 'Libera la memoria dinamica con free(v);.',
      },
    ],
    hints: [
      'In randGauss(void): for (int i = 0; i < 12; i++) s += (double)rand() / RAND_MAX; return s - 6.0;.',
      'Calcola prima media = somma / N, poi sq += (v[i] - media) * (v[i] - media) e std = sqrt(sq / (N - 1)).',
      'Scrivi su FILE *fp = fopen("gauss.dat", "w"), chiudi con fclose(fp), chiama free(v) e verifica le soglie.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>
#include <math.h>

double randGauss(void) {
    double s = 0.0;
    for (int i = 0; i < 12; i++) {
        s += (double)rand() / RAND_MAX;
    }
    return s - 6.0;
}

int main(void) {
    srand(42);
    int N = 200;
    double *v = (double *)malloc(N * sizeof(double));
    if (v == NULL) return 1;

    double somma = 0.0;
    for (int i = 0; i < N; i++) {
        v[i] = 10.0 + 2.0 * randGauss();
        somma += v[i];
    }
    double media = somma / N;

    double sq = 0.0;
    for (int i = 0; i < N; i++) {
        double d = v[i] - media;
        sq += d * d;
    }
    double std = sqrt(sq / (N - 1));

    FILE *fp = fopen("gauss.dat", "w");
    if (fp == NULL) {
        free(v);
        return 1;
    }
    for (int i = 0; i < N; i++) {
        fprintf(fp, "%.4f\\n", v[i]);
    }
    fclose(fp);
    free(v);

    int ok = (media >= 9.0 && media <= 11.0 && std >= 1.5 && std <= 2.5);
    printf("Simulazione valida: %d\\n", ok);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'randGauss() usa il Teorema del Limite Centrale con 12 uniformi.',
        '200 campioni bastano affinché la media campionaria stia vicina a 10.0 e la deviazione standard vicina a 2.0.',
        'Il file gauss.dat conserva i dati pronti per plt.hist() in Python.',
      ],
      keyStatements: [
        { code: 'sqrt(sq / (N - 1))', meaning: 'Deviazione standard campionaria corretta.' },
      ],
      commonMistakes: [
        'Dimenticare (double) davanti a rand().',
        'Dimenticare fclose(fp) o free(v) in caso di uscita anticipata.',
      ],
      alternativeExample: {
        title: 'Plot successivo in Python',
        code: `x = np.loadtxt("gauss.dat")\nplt.hist(x, bins=20, density=True)`,
        note: 'Esattamente il collegamento visto nel Modulo 6!',
      },
    },
    commonErrorsSummary: ['Dimenticare (double)rand()', 'Dimenticare fclose o free'],
  },
];
