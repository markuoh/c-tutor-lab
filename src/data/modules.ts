import { ModuleDefinition } from '../types/curriculum';

export const MODULES: ModuleDefinition[] = [
  {
    id: 'mod-0',
    number: 0,
    title: 'Modulo 0 — Ripasso delle basi e funzioni',
    shortTitle: 'Basi e Funzioni',
    description:
      'Variabili, tipi fondamentali, input/output con printf e scanf, condizioni if/else e progettazione di funzioni con parametri e return.',
    difficulty: 'Base',
    topics: [
      'Variabili e tipi',
      'printf e scanf',
      'if / else',
      'Funzioni e void',
      'Variabili locali',
    ],
  },
  {
    id: 'mod-1',
    number: 1,
    title: 'Modulo 1 — Cicli',
    shortTitle: 'Cicli',
    description:
      'Iterazione con for, while e do-while, contatori, validazione dell’input, condizioni di uscita e individuazione di cicli infiniti.',
    difficulty: 'Base',
    topics: ['for', 'while', 'do-while', 'Contatori', 'Validazione input'],
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Modulo 2 — Array statici',
    shortTitle: 'Array Statici',
    description:
      'Dichiarazione, indicizzazione, scansione con cicli, statistiche su vettori (somma, media, massimo, minimo), prodotto scalare e passaggio a funzioni.',
    difficulty: 'Base',
    topics: ['Indici', 'Somma e Media', 'Max / Min', 'Prodotto scalare', 'Array in funzioni'],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Modulo 3 — Puntatori',
    shortTitle: 'Puntatori',
    description:
      'Indirizzi di memoria, operatori & e *, dereferenziazione, passaggio per indirizzo (scambia), aritmetica dei puntatori e legame con gli array.',
    difficulty: 'Intermedio',
    topics: ['Indirizzi &', 'Dereferenziazione *', 'Passaggio indirizzo', 'scambia()', '*(p+i)'],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Modulo 4 — Allocazione dinamica',
    shortTitle: 'Allocazione Dinamica',
    description:
      'Memoria heap con malloc, calloc e free, uso di sizeof, controllo NULL, array di dimensione N definita a runtime e prevenzione di memory leak.',
    difficulty: 'Intermedio',
    topics: ['malloc / calloc', 'free()', 'sizeof', 'Controllo NULL', 'Ciclo di vita Heap'],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Modulo 5 — Gestione dei file',
    shortTitle: 'Gestione File',
    description:
      'Puntatori FILE*, apertura con fopen in lettura e scrittura, controllo NULL, fprintf, fscanf fino a EOF, chiusura fclose e file .dat a colonne.',
    difficulty: 'Intermedio',
    topics: ['FILE*', 'fopen / fclose', 'fprintf / fscanf', 'EOF', 'File .dat'],
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'Modulo 6 — Python e grafici',
    shortTitle: 'Python e Grafici',
    description:
      'Collegamento tra dati prodotti in C e visualizzazione scientifica in Python con numpy.loadtxt, matplotlib/pylab, barre d’errore e salvataggio PDF.',
    difficulty: 'Intermedio',
    topics: ['numpy.loadtxt', 'plot e errorbar', 'Etichette e legenda', 'Istogrammi', 'savefig PDF'],
  },
  {
    id: 'mod-7',
    number: 7,
    title: 'Modulo 7 — Simulazioni numeriche',
    shortTitle: 'Simulazioni Numeriche',
    description:
      'Flusso di programmazione delle simulazioni: numeri casuali, misure gaussiane, media e deviazione standard, macchina di Galton, random walk e legge di Rayleigh.',
    difficulty: 'Avanzato',
    topics: ['rand() / srand()', 'Media e StdDev', 'Macchina di Galton', 'Random Walk', 'Rayleigh'],
  },
  {
    id: 'mod-8',
    number: 8,
    title: 'Modulo 8 — Esercizio integrato finale',
    shortTitle: 'Moto del Razzo',
    description:
      'Progetto conclusivo stile Coding Lab (Lezione 8): simulazione numerica del moto verticale di un razzo integrando funzioni, cicli, array, puntatori e calcolo.',
    difficulty: 'Avanzato',
    topics: ['Progettazione', 'Integrazione numerica', 'Puntatori e Array', 'Simulazione completa'],
    isFinalProject: true,
  },
];
