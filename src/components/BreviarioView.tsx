import { BookMarked, Check, Copy, Download, FileText, Printer, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ShortcutRow {
  syntax: string;
  meaning: string;
  example: string;
}

interface BreviarioSection {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  rows?: ShortcutRow[];
  rules?: Array<{ title: string; detail: string }>;
  codeTitle?: string;
  code?: string;
  keywords: string;
}

const BREVIARIO_SECTIONS: BreviarioSection[] = [
  {
    id: 'simboli-tipi',
    title: '1. Variabili, Tipi e Simboli Fondamentali',
    subtitle: 'Come dichiarare i dati, quali specificatori usare in scanf/printf e cosa significano i simboli.',
    badgeText: 'Basi & Sintassi',
    keywords: 'int double char file printf scanf %d %lf %.2f simboli == = && || ; {} \\n divisione intera',
    rows: [
      {
        syntax: 'int x = 0;',
        meaning: 'Numero intero (senza virgola). Specificatore: %d in printf e scanf.',
        example: 'scanf("%d", &x);  printf("%d\\n", x);',
      },
      {
        syntax: 'double y = 0.0;',
        meaning: 'Numero reale con virgola. Usa %lf in scanf e %.2f (o %f) in printf!',
        example: 'scanf("%lf", &y);  printf("%.2f\\n", y);',
      },
      {
        syntax: '(double)a / b',
        meaning: 'Forza la divisione con la virgola (altrimenti 5 / 2 in C vale 2!).',
        example: 'double media = (double)somma / n;',
      },
      {
        syntax: '=   vs   ==',
        meaning: '= assegna un valore a destra dentro sinistra; == confronta se due valori sono uguali.',
        example: 'x = 5;   if (x == 5) { ... }',
      },
      {
        syntax: '&&   ||   !',
        meaning: '&& significa E (entrambe vere); || significa O (almeno una vera); ! significa NON.',
        example: 'while (K > 0 && t < T)   if (x <= 0 || x >= 1)',
      },
      {
        syntax: ';   e   { }',
        meaning: '; chiude ogni istruzione (MAI dopo if(...), for(...), while(...)); { } racchiudono un blocco.',
        example: 'for (int i = 0; i < n; i++) { somma += i; }',
      },
      {
        syntax: '\\n',
        meaning: 'Carattere "a capo" dentro printf/fprintf. Senza \\n i numeri escono attaccati sulla stessa riga.',
        example: 'printf("%d\\n", i);',
      },
    ],
  },
  {
    id: 'puntatori-indirizzi',
    title: '2. Puntatori (*) e Indirizzi (&) — Le Regole d’Oro',
    subtitle: 'La bussola definitiva per non confondere mai valore, indirizzo, dichiarazione e scanf.',
    badgeText: 'Puntatori * e &',
    keywords: 'puntatore puntatori * & indirizzo memoria scanf input dereferenziazione NULL',
    rules: [
      {
        title: '&nome  →  "L’indirizzo dove abita la variabile"',
        detail: 'Si usa quando vuoi passare la posizione in memoria di una variabile normale (es. scanf("%d", &x) oppure scambia(&a, &b)).',
      },
      {
        title: 'tipo *p  (nella dichiarazione)  →  "p è una scatola che contiene un indirizzo"',
        detail: 'Qui l’asterisco NON legge il valore: dice solo al compilatore che p conterrà l’indirizzo di una variabile di quel tipo.',
      },
      {
        title: '*p  (nel codice/espressioni)  →  "Vai all’indirizzo dentro p e prendi/cambia il valore"',
        detail: 'Si chiama dereferenziazione: *p = 20; modifica la variabile originale del main puntata da p.',
      },
      {
        title: 'Regola d’oro dentro void input(int *N)',
        detail: 'Dentro input, N è GIÀ un indirizzo! Quindi dentro scanf NON si mette & (scrivi scanf("%d", N);), mentre nei confronti scrivi *N (while (*N <= 0)).',
      },
    ],
    codeTitle: 'Tabella visiva rapida: nel main vs dentro la funzione',
    code: `// NEL MAIN (le variabili sono normali: int N; double a;)
scanf("%d", &N);               // Serve & perché N è un int normale
input(&N, &a);                 // Serve & per passare gli indirizzi alla funzione

// DENTRO LA FUNZIONE (i parametri sono già puntatori: int *N, double *a)
void input(int *N, double *a) {
    do {
        scanf("%d %lf", N, a); // NIENTE &! N e a sono già puntatori!
    } while (*N <= 0 || *a <= 0.0); // Serve * per leggere il valore!
}`,
  },
  {
    id: 'funzioni',
    title: '3. Funzioni: Prototipi, Parametri e Chiamata',
    subtitle: 'Come scrivere funzioni senza ottenere errori di compilazione o "variabile non usata".',
    badgeText: 'Funzioni',
    keywords: 'funzione funzioni prototipo prototipi return void chiamata variabile non usata shadowing',
    rows: [
      {
        syntax: 'Prototipo in cima al file',
        meaning: 'Metti la firma chiusa da ; prima del main (oppure scrivi direttamente tutte le funzioni sopra al main).',
        example: 'double media(int *x, int n, double *var);',
      },
      {
        syntax: 'Chiamata nel main',
        meaning: 'NON riscrivere mai void/int/double davanti al nome quando chiami la funzione!',
        example: 'passo(x, N);   // GIUSTO  |  void passo(x, N); // SBAGLIATO!',
      },
      {
        syntax: 'Restituire 1 valore',
        meaning: 'Usa un tipo diverso da void e termina con return risultato;. Nel main salvalo in una variabile.',
        example: 'double m = calcolaMedia(v, n);',
      },
      {
        syntax: 'Restituire 2+ valori',
        meaning: 'Restituisci uno con return e modifica gli altri tramite puntatori (&var nel main, *var nella funzione).',
        example: 'm = media(x, N, &varianza);',
      },
      {
        syntax: 'Perché esce "unused variable"?',
        meaning: 'Capita se ridichiari int N; dentro la funzione (nascondendo il parametro) o se metti il tipo nella chiamata.',
        example: 'Usa direttamente i parametri ricevuti, senza ridichiararli!',
      },
    ],
  },
  {
    id: 'array-matrici',
    title: '4. Array Statici, Matrici 2D e *(p + i)',
    subtitle: 'Indici validi, passaggio alle funzioni e legame diretto con i puntatori.',
    badgeText: 'Array & Matrici',
    keywords: 'array vettore matrice matrici 2d [][] *(p+i) p[i] indici 0 n-1 passaggio',
    rows: [
      {
        syntax: 'int v[N];',
        meaning: 'Gli indici validi vanno SEMPRE da 0 a N - 1. Mai accedere a v[N] o a indici negativi v[-1]!',
        example: 'for (int i = 0; i < N; i++) { v[i] = 0; }',
      },
      {
        syntax: 'Passaggio array a funzione',
        meaning: 'Nella firma scrivi int v[] (oppure int *v) e passa sempre anche int n. Nella chiamata scrivi solo v.',
        example: 'void azzera(int v[], int n) { ... }  // chiamata: azzera(v, n);',
      },
      {
        syntax: 'Matrice 2D: int m[R][3]',
        meaning: 'Quando passi una matrice a una funzione devi SEMPRE indicare il numero di colonne: int m[][3].',
        example: 'int sommaMat(int m[][3], int righe) { ... m[i][j] ... }',
      },
      {
        syntax: '*(p + i)  ≡  p[i]',
        meaning: 'Scorrere con un puntatore p++ (valido) equivale a v[i]. Attenzione: v++ su un array statico è vietato.',
        example: 'int *p = v;  printf("%d", *(p + 2)); // stampa v[2]',
      },
      {
        syntax: 'Offset per indici negativi',
        meaning: 'Se una posizione fisica va da -L a +L, usa un array lungo 2*L+1 e sposta l’indice: d[pos + L]++.',
        example: 'Oppure lavora direttamente su [0 .. 2*L] partendo da L.',
      },
    ],
  },
  {
    id: 'heap-malloc',
    title: '5. Memoria Dinamica (malloc, calloc, sizeof, free)',
    subtitle: 'I 4 passi obbligatori dello Heap (#include <stdlib.h>).',
    badgeText: 'Heap & Memoria',
    keywords: 'malloc calloc sizeof NULL free memory leak stdlib dinamica heap',
    codeTitle: 'Schema fisso a 4 passi (non sbagli mai se lo segui nell’ordine)',
    code: `#include <stdlib.h>

// 1. ALLOCAZIONE: usa SEMPRE sizeof(tipo)!
int *x = (int *)malloc(N * sizeof(int));         // valori non azzerati (da riempire subito)
int *d = (int *)calloc(2 * L + 1, sizeof(int));  // valori TUTTI a 0 (perfetto per contatori/istogrammi)

// 2. CONTROLLO NULL obbligatorio
if (x == NULL || d == NULL) {
    return 1;
}

// 3. USO NORMALE come qualsiasi array: x[i], d[pos], oppure passa x alle funzioni: passo(x, N);

// 4. LIBERAZIONE obbligatoria alla fine del main
free(x);
free(d);
x = NULL;
d = NULL;`,
  },
  {
    id: 'file-dat',
    title: '6. File .dat in C (fopen, fscanf, fprintf, fclose)',
    subtitle: 'Scrivere tabelle di dati per Python e leggere file di lunghezza sconosciuta.',
    badgeText: 'File FILE*',
    keywords: 'file .dat fopen fclose fprintf fscanf EOF NULL sprintf nome dinamico',
    rows: [
      {
        syntax: 'fopen("dati.dat", "w")',
        meaning: '"w" crea o SOVRASCRIVE un file per scrivere risultati. "r" apre un file esistente per leggerlo.',
        example: 'FILE *fp = fopen("dati.dat", "w");  if (fp == NULL) return 1;',
      },
      {
        syntax: 'fprintf(fp, "%d %f\\n", t, val);',
        meaning: 'Come printf, ma con fp davanti! Separa le colonne con spazi e metti \\n a fine riga.',
        example: 'fprintf(fp, "%d %.3f %.3f\\n", t, media, var);',
      },
      {
        syntax: 'while (fscanf(fp, "%d %lf", &id, &x) == 2)',
        meaning: 'Legge fino a EOF (fine file) controllando di aver letto tutte le colonne della riga. Meglio di !feof(fp).',
        example: 'while (fscanf(fp, "%lf", &val) == 1) { somma += val; }',
      },
      {
        syntax: 'sprintf(nome, "roulette-%d.dat", s);',
        meaning: 'Costruisce dinamicamente una stringa con il nome del file (nota la virgola dopo nome, non il punto!).',
        example: 'char nome[64]; sprintf(nome, "roulette-%d.dat", s); fopen(nome, "w");',
      },
      {
        syntax: 'fclose(fp);',
        meaning: 'Obbligatorio prima di uscire: svuota il buffer e salva davvero i dati su disco.',
        example: 'fclose(fp);',
      },
    ],
  },
  {
    id: 'simulazioni-rand',
    title: '7. Simulazioni Numeriche, rand() e Statistiche',
    subtitle: 'Tutte le formule pronte per probabilità, intervalli continui e deviazione standard.',
    badgeText: 'Simulazioni & rand()',
    keywords: 'rand srand RAND_MAX time null probabilita intervallo -D D media varianza deviazione standard sqrt bessel',
    rows: [
      {
        syntax: 'srand(time(NULL));',
        meaning: 'Va chiamata UNA SOLA VOLTA all’inizio del main (include <stdlib.h> e <time.h>). Mai dentro un ciclo!',
        example: 'srand(time(NULL));',
      },
      {
        syntax: '(double)rand() / RAND_MAX',
        meaning: 'Numero reale uniforme tra 0.0 e 1.0. Il cast (double) è obbligatorio, altrimenti fa sempre 0!',
        example: 'double u = (double)rand() / RAND_MAX;  if (u < prob) { ... }',
      },
      {
        syntax: '-D + 2.0 * D * ((double)rand() / RAND_MAX)',
        meaning: 'Numero reale casuale nell’intervallo [-D, +D] (es. salti casuali del bersaglio o random walk continuo).',
        example: 'double dx = -D + 2.0 * D * ((double)rand() / RAND_MAX);',
      },
      {
        syntax: 'rand() % K',
        meaning: 'Intero casuale tra 0 e K - 1 (es. rand() % 2 per testa/croce; rand() % 37 per la roulette 0..36).',
        example: 'int numero = rand() % 37;',
      },
      {
        syntax: 'Varianza vs Std campionaria',
        meaning: 'Varianza di N particelle: sum((x[i]-m)^2) / N. Deviazione standard campionaria: sqrt(sum((x[i]-m)^2) / (N - 1)).',
        example: 'double std = sqrt(scarti2 / (n - 1));',
      },
    ],
  },
  {
    id: 'python-matplotlib',
    title: '8. Python, NumPy e Matplotlib (Comandi d’Esame)',
    subtitle: 'Da file .dat prodotti in C al grafico PDF senza errori.',
    badgeText: 'Python & Grafici',
    keywords: 'python numpy matplotlib np.loadtxt unpack subplots axes savefig show pdf hist legend',
    codeTitle: 'Modello completo a 1 o più pannelli (subplots)',
    code: `import numpy as np
import matplotlib.pyplot as plt

# Carica colonne separate da spazi dal file .dat generato in C
t, xm, var = np.loadtxt("dati.dat", unpack=True)

# Figura con 2 pannelli affiancati (per 1 solo pannello usa plt.subplots() senza [0])
fig, axes = plt.subplots(1, 2, figsize=(12, 4.5))
axes[0].plot(t, xm, color="tab:blue", label="Media")
axes[0].set_title("Andamento medio")
axes[0].set_xlabel("Tempo t")
axes[0].set_ylabel("Media")
axes[0].legend()
axes[0].grid(True)

axes[1].bar(t, var, width=0.8, color="tab:green")
axes[1].set_title("Distribuzione / Varianza")

plt.tight_layout()
plt.savefig("grafico.pdf")   # SEMPRE PRIMA di show()!
plt.show()`,
  },
];

interface ExamSnippet {
  id: string;
  title: string;
  category: string;
  language: 'C' | 'Python';
  whenToUse: string;
  code: string;
  keywords: string;
}

const PRINTABLE_SNIPPETS: ExamSnippet[] = [
  {
    id: 'kit-input',
    title: '1. Funzione input() con puntatori e validazione do-while',
    category: 'Input & Puntatori',
    language: 'C',
    whenToUse: 'Quando devi leggere parametri dal main verificando che rispettino i vincoli (es. N > 0, 0 < a < 1). Nota: dentro input NON mettere & davanti a N e a nella scanf!',
    keywords: 'input puntatori scanf & * do while validazione parametri',
    code: `void input(int *N, double *a) {
    do {
        printf("Inserisci N (>0) e a (0 < a < 1): ");
        scanf("%d %lf", N, a);   // SENZA & perché N e a sono già indirizzi!
    } while (*N <= 0 || *a <= 0.0 || *a >= 1.0); // * per leggere il valore!
}
// Chiamata nel main:
// int N; double a;
// input(&N, &a);`,
  },
  {
    id: 'kit-media-std',
    title: '2. Media, Varianza (1/N) e Deviazione Standard Campionaria (1/(N-1))',
    category: 'Statistiche C',
    language: 'C',
    whenToUse: 'Restituisci la media con return e salva varianza o deviazione standard via puntatore. Richiede #include <math.h>.',
    keywords: 'media varianza deviazione standard campionaria bessel sqrt math.h',
    code: `#include <math.h>

double calcolaStatistiche(const double v[], int n, double *varianzaPop, double *stdCamp) {
    double somma = 0.0;
    for (int i = 0; i < n; i++) {
        somma += v[i];
    }
    double m = somma / n;

    double scarti2 = 0.0;
    for (int i = 0; i < n; i++) {
        double d = v[i] - m;
        scarti2 += d * d;
    }
    *varianzaPop = scarti2 / n;              // Varianza su N elementi
    *stdCamp = (n > 1) ? sqrt(scarti2 / (n - 1)) : 0.0; // Std campionaria (N - 1)
    return m;
}
// Chiamata: double var, std; double m = calcolaStatistiche(v, n, &var, &std);`,
  },
  {
    id: 'kit-minmax',
    title: '3. Minimo e Massimo di un vettore in un solo ciclo',
    category: 'Array & Puntatori',
    language: 'C',
    whenToUse: 'Quando devi trovare estremi di misure sperimentali senza mai inizializzare a 0 (parti sempre da v[0]!).',
    keywords: 'minimo massimo array vettore puntatori min max',
    code: `void minMax(const double v[], int n, double *min, double *max) {
    *min = v[0];
    *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}
// Chiamata: double mn, mx; minMax(v, n, &mn, &mx);`,
  },
  {
    id: 'kit-scambia-matrice',
    title: '4. Scambio di due variabili (scambia) e passaggio Matrice 2D',
    category: 'Funzioni & Matrici 2D',
    language: 'C',
    whenToUse: 'Schema standard per scambiare due variabili con puntatori e per passare una matrice 2D (seconda dimensione fissa obbligatoria!).',
    keywords: 'scambia swap puntatori matrice 2d colonne int m[][C]',
    code: `void scambia(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

// Per matrici 2D, il numero di colonne (es. 3) va SEMPRE indicato:
double sommaMatrice(int m[][3], int righe) {
    double somma = 0.0;
    for (int i = 0; i < righe; i++) {
        for (int j = 0; j < 3; j++) {
            somma += m[i][j];
        }
    }
    return somma;
}`,
  },
  {
    id: 'kit-heap',
    title: '5. Allocazione dinamica sicura: malloc, calloc, controllo NULL e free',
    category: 'Memoria Dinamica',
    language: 'C',
    whenToUse: 'Usa malloc quando riempirai subito tutti gli elementi; usa calloc quando ti serve tutto già azzerato a 0 (es. somme cumulate o frequenze).',
    keywords: 'malloc calloc sizeof NULL free stdlib.h heap dinamica',
    code: `#include <stdlib.h>

double *dati = (double *)malloc(N * sizeof(double));   // Non azzerato
int *conteggi = (int *)calloc(K, sizeof(int));        // Tutto azzerato a 0

if (dati == NULL || conteggi == NULL) {
    printf("Errore allocazione memoria\\n");
    free(dati);
    free(conteggi);
    return 1;
}

// ... usa dati[i] e conteggi[k] come normali array ...

free(dati);
free(conteggi);
dati = NULL;
conteggi = NULL;`,
  },
  {
    id: 'kit-file-write',
    title: '6. Scrittura file .dat a colonne + nome dinamico con sprintf',
    category: 'File .dat (Scrittura)',
    language: 'C',
    whenToUse: 'Per salvare i dati della simulazione da plottare poi in Python. Se hai più strategie/parametri (es. s = 1..4), genera il nome con sprintf.',
    keywords: 'fopen w fprintf fclose sprintf nome file dinamico .dat',
    code: `char nomeFile[64];
sprintf(nomeFile, "risultati-%d.dat", s); // es. "risultati-1.dat"

FILE *fp = fopen(nomeFile, "w");
if (fp == NULL) {
    printf("Impossibile aprire il file %s\\n", nomeFile);
    return 1;
}

for (int t = 0; t < T; t++) {
    fprintf(fp, "%d %.6f %.6f\\n", t, media[t], var[t]);
}

fclose(fp); // Obbligatorio prima di chiudere il programma!`,
  },
  {
    id: 'kit-file-read',
    title: '7. Lettura file .dat di lunghezza ignota fino a EOF',
    category: 'File .dat (Lettura)',
    language: 'C',
    whenToUse: 'Quando non sai quante righe ha il file di input: controlla sempre che fscanf legga esattamente il numero di colonne della riga (es. == 2), MAI while(!feof(fp)).',
    keywords: 'fopen r fscanf EOF feof fclose lettura file righe ignote',
    code: `FILE *fp = fopen("dati.dat", "r");
if (fp == NULL) {
    printf("File non trovato\\n");
    return 1;
}

int id, nLetti = 0;
double val, somma = 0.0;

while (fscanf(fp, "%d %lf", &id, &val) == 2) {
    somma += val;
    nLetti++;
}
fclose(fp);

double media = (nLetti > 0) ? somma / nLetti : 0.0;`,
  },
  {
    id: 'kit-istogramma',
    title: '8. Conteggio frequenze / Istogramma in K classi',
    category: 'Istogrammi & Simulazioni',
    language: 'C',
    whenToUse: 'Per distribuire misure continue in [min, max) dentro K classi larghe dx = (max - min) / K, controllando sempre i bordi 0 <= bin < K.',
    keywords: 'istogramma classi bin frequenze calloc normalizzazione densita',
    code: `int K = 20;
double minVal = 0.0, maxVal = 10.0;
double dx = (maxVal - minVal) / K;
int *hist = (int *)calloc(K, sizeof(int));
if (hist == NULL) return 1;

// Per ogni misura x generata/letta:
int bin = (int)((x - minVal) / dx);
if (bin >= 0 && bin < K) {
    hist[bin]++;
}

// Stampa su file (centro classe e frequenza normalizzata):
for (int k = 0; k < K; k++) {
    double centro = minVal + (k + 0.5) * dx;
    double freqNorm = (double)hist[k] / N;
    fprintf(fp, "%.4f %.6f\\n", centro, freqNorm);
}
free(hist);`,
  },
  {
    id: 'kit-rand',
    title: '9. Ricette pronte per numeri casuali rand() e srand()',
    category: 'Numeri Casuali',
    language: 'C',
    whenToUse: 'Chiama srand(time(NULL)) UNA sola volta all’inizio del main (#include <stdlib.h> e <time.h>). Usa sempre il cast (double)!',
    keywords: 'rand srand time null RAND_MAX probabilita intervallo -D +D continuo',
    code: `#include <stdlib.h>
#include <time.h>

// Nel main, UNA sola volta:
srand(time(NULL));

// 1) Reale uniforme in [0.0, 1.0]:
double u = (double)rand() / RAND_MAX;

// 2) Evento con probabilità p (es. 0.35):
if ((double)rand() / RAND_MAX < p) { /* succede */ }

// 3) Intero uniforme tra A e B inclusi (es. 0..36 -> rand() % 37):
int dado = 1 + rand() % 6;

// 4) Reale uniforme in [-D, +D] (spostamento casuale simmetrico):
double delta = -D + 2.0 * D * ((double)rand() / RAND_MAX);`,
  },
  {
    id: 'kit-python',
    title: '10. Template Python: np.loadtxt + plt.subplots + savefig prima di show()',
    category: 'Python & Matplotlib',
    language: 'Python',
    whenToUse: 'Modello completo pronto da adattare ai file .dat generati in C. Ricorda: savefig() va SEMPRE chiamato prima di plt.show().',
    keywords: 'python numpy matplotlib np.loadtxt unpack subplots axes bar plot savefig show pdf',
    code: `import numpy as np
import matplotlib.pyplot as plt

# 1. Carica file a colonne (unpack=True separa ogni colonna in un array)
t, media, var = np.loadtxt("risultati.dat", unpack=True)

# 2. Crea figura con 2 grafici affiancati (se 1 solo: fig, ax = plt.subplots())
fig, axes = plt.subplots(1, 2, figsize=(12, 4.5))

axes[0].plot(t, media, color="tab:blue", lw=1.8, label="Media")
axes[0].set_title("Andamento temporale")
axes[0].set_xlabel("Tempo t")
axes[0].set_ylabel("Media")
axes[0].grid(True, alpha=0.3)
axes[0].legend()

axes[1].bar(t, var, width=0.8, color="tab:orange", alpha=0.85)
axes[1].set_title("Varianza / Distribuzione")
axes[1].set_xlabel("Tempo t")
axes[1].grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig("grafico.pdf")   # Prima di show()!
plt.show()`,
  },
];

export function BreviarioContent({
  compact = false,
  activeTab: controlledTab,
  onTabChange,
}: {
  compact?: boolean;
  activeTab?: 'rules' | 'kit';
  onTabChange?: (tab: 'rules' | 'kit') => void;
}) {
  const [internalTab, setInternalTab] = useState<'rules' | 'kit'>('rules');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: 'rules' | 'kit') => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BREVIARIO_SECTIONS;
    return BREVIARIO_SECTIONS.filter((sec) => {
      const haystack = [
        sec.title,
        sec.subtitle,
        sec.keywords,
        ...(sec.rows ?? []).map((r) => `${r.syntax} ${r.meaning} ${r.example}`),
        ...(sec.rules ?? []).map((r) => `${r.title} ${r.detail}`),
        sec.code ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const filteredSnippets = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRINTABLE_SNIPPETS;
    return PRINTABLE_SNIPPETS.filter((s) =>
      `${s.title} ${s.category} ${s.language} ${s.whenToUse} ${s.keywords} ${s.code}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const handleCopySnippet = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard fallback not strictly required
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation between Rules and Printable Exam Kit */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#232E42] pb-3 print:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('rules')}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'rules'
              ? 'bg-sky-500 text-slate-950'
              : 'border border-[#232E42] bg-[#131A26] text-slate-300 hover:text-white'
          }`}
        >
          <BookMarked className="h-3.5 w-3.5" />
          <span>Regole &amp; Scorciatoie (*, &amp;, array)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('kit')}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'kit'
              ? 'bg-emerald-500 text-slate-950'
              : 'border border-[#232E42] bg-[#131A26] text-slate-300 hover:text-white'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Kit Stampabile Esame (Funzioni Standard)</span>
        </button>
      </div>

      {/* Search + Quick Jump */}
      <div className="space-y-3 print:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              activeTab === 'rules'
                ? 'Cerca subito una regola o simbolo (es. scanf, *p, &N, malloc, subplots, rand, sprintf)...'
                : 'Cerca una funzione standard (es. media, std, fopen, fscanf, istogramma, rand, python)...'
            }
            className="w-full rounded-xl border border-[#232E42] bg-[#0B0F17] py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Pulisci ricerca"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!compact && !query && activeTab === 'rules' && (
          <div className="flex flex-wrap gap-2">
            {BREVIARIO_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#breviario-${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(`breviario-${sec.id}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="rounded-lg border border-[#232E42] bg-[#131A26] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400 hover:text-sky-300 transition-colors"
              >
                {sec.badgeText}
              </a>
            ))}
          </div>
        )}
      </div>

      {activeTab === 'kit' ? (
        filteredSnippets.length === 0 ? (
          <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-8 text-center text-sm text-slate-400">
            Nessun blocco trovato per &ldquo;{query}&rdquo;. Prova con <span className="font-mono text-emerald-300">media</span>, <span className="font-mono text-emerald-300">fopen</span>, <span className="font-mono text-emerald-300">rand</span> o <span className="font-mono text-emerald-300">python</span>.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredSnippets.map((snip) => (
              <section
                key={snip.id}
                className="print-avoid-break rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-3 print:border-slate-300 print:bg-white print:p-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 print:text-slate-700">
                      <span className="font-mono">{snip.language}</span>
                      <span>·</span>
                      <span>{snip.category}</span>
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-slate-50 print:text-slate-900">
                      {snip.title}
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed print:text-slate-700">
                      {snip.whenToUse}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopySnippet(snip.id, snip.code)}
                    className="print:hidden inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#0B0F17] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedId === snip.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copiato</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copia</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-xs text-slate-100 overflow-x-auto leading-relaxed print:border-slate-300 print:bg-slate-50 print:text-slate-900 print:p-3">
                  {snip.code}
                </pre>
              </section>
            ))}
          </div>
        )
      ) : filteredSections.length === 0 ? (
        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-8 text-center text-sm text-slate-400">
          Nessuna voce trovata per &ldquo;{query}&rdquo;. Prova con parole come <span className="font-mono text-sky-300">scanf</span>, <span className="font-mono text-sky-300">malloc</span>, <span className="font-mono text-sky-300">puntatori</span> o <span className="font-mono text-sky-300">fopen</span>.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredSections.map((sec) => (
            <section
              key={sec.id}
              id={`breviario-${sec.id}`}
              className="print-avoid-break rounded-xl border border-[#232E42] bg-[#131A26] p-5 sm:p-6 space-y-4 scroll-mt-20 print:border-slate-300 print:bg-white"
            >
              <div className="space-y-1">
                <div className="text-xs font-medium text-sky-400 print:text-slate-700">{sec.badgeText}</div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50 print:text-slate-900">
                  {sec.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed print:text-slate-700">
                  {sec.subtitle}
                </p>
              </div>

              {sec.rules && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sec.rules.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-[#232E42] bg-[#0D121C] p-3.5 space-y-1.5 print:border-slate-300 print:bg-slate-50"
                    >
                      <div className="font-mono text-xs font-semibold text-sky-300 print:text-slate-900">
                        {r.title}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed print:text-slate-700">{r.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.rows && (
                <div className="overflow-x-auto rounded-lg border border-[#232E42] bg-[#0D121C] print:border-slate-300 print:bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#232E42] bg-[#0B0F17] text-slate-400 print:border-slate-300 print:bg-slate-100 print:text-slate-800">
                      <tr>
                        <th className="px-4 py-2.5 font-medium">Sintassi / Regola</th>
                        <th className="px-4 py-2.5 font-medium">Cosa fa / Quando usarla</th>
                        <th className="px-4 py-2.5 font-medium">Esempio rapido</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E293B] print:divide-slate-200">
                      {sec.rows.map((row, idx) => (
                        <tr key={idx} className="align-top">
                          <td className="px-4 py-3 font-mono text-sky-300 whitespace-nowrap print:text-slate-900">
                            {row.syntax}
                          </td>
                          <td className="px-4 py-3 text-slate-300 leading-relaxed min-w-[220px] print:text-slate-800">
                            {row.meaning}
                          </td>
                          <td className="px-4 py-3 font-mono text-emerald-300 whitespace-pre-wrap min-w-[200px] print:text-slate-900">
                            {row.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.code && (
                <div className="space-y-1.5">
                  {sec.codeTitle && (
                    <div className="text-xs font-semibold text-slate-200 print:text-slate-900">{sec.codeTitle}</div>
                  )}
                  <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed print:border-slate-300 print:bg-slate-50 print:text-slate-900">
                    {sec.code}
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export function BreviarioView() {
  const [activeTab, setActiveTab] = useState<'rules' | 'kit'>('rules');

  const handleDownloadKit = () => {
    const content = [
      'C TUTOR LAB - KIT STAMPABILE PER L\'ESAME (FUNZIONI STANDARD C & PYTHON)',
      '========================================================================',
      '',
      ...PRINTABLE_SNIPPETS.flatMap((s) => [
        `=== ${s.title} [${s.language}] ===`,
        `Quando usarlo: ${s.whenToUse}`,
        '',
        s.code,
        '',
        '------------------------------------------------------------------------',
        '',
      ]),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kit_funzioni_standard_esame.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    setActiveTab('kit');
    window.setTimeout(() => {
      window.print();
    }, 80);
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1E293B] pb-5 print:border-slate-300 print:pb-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-400 print:text-slate-700">
            <BookMarked className="h-4 w-4" />
            <span>Prontuario tascabile &amp; Funzioni Standard d&apos;Esame</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50 print:text-slate-900">
            {activeTab === 'kit'
              ? 'Kit Stampabile Esame — Funzioni Standard C & Python'
              : 'Breviario — Tutte le scorciatoie da tenere sotto mano'}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl print:text-slate-700">
            {activeTab === 'kit'
              ? 'Funzioni generiche e riutilizzabili (input con puntatori, media/std, malloc/calloc/free, file .dat, istogrammi, rand e Matplotlib) pronte da stampare e portare con te all’esame.'
              : 'Puntatori *, indirizzi &, chiamate di funzioni, malloc/calloc/free, array, file .dat e grafici Python in un’unica pagina di consultazione rapida.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
          <button
            type="button"
            onClick={handleDownloadKit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#131A26] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400 hover:text-white transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-sky-400" />
            <span>Scarica Kit (.txt)</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Stampa Kit / Salva PDF</span>
          </button>
        </div>
      </header>

      <BreviarioContent activeTab={activeTab} onTabChange={setActiveTab} />
    </main>
  );
}
