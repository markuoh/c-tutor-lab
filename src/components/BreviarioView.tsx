import { BookMarked, Search, X } from 'lucide-react';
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

export function BreviarioContent({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('');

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

  return (
    <div className="space-y-6">
      {/* Search + Quick Jump */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca subito una regola o simbolo (es. scanf, *p, &N, malloc, subplots, rand, sprintf)..."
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

        {!compact && !query && (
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

      {filteredSections.length === 0 ? (
        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-8 text-center text-sm text-slate-400">
          Nessuna voce trovata per &ldquo;{query}&rdquo;. Prova con parole come <span className="font-mono text-sky-300">scanf</span>, <span className="font-mono text-sky-300">malloc</span>, <span className="font-mono text-sky-300">puntatori</span> o <span className="font-mono text-sky-300">fopen</span>.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredSections.map((sec) => (
            <section
              key={sec.id}
              id={`breviario-${sec.id}`}
              className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 sm:p-6 space-y-4 scroll-mt-20"
            >
              <div className="space-y-1">
                <div className="text-xs font-medium text-sky-400">{sec.badgeText}</div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
                  {sec.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {sec.subtitle}
                </p>
              </div>

              {sec.rules && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sec.rules.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-[#232E42] bg-[#0D121C] p-3.5 space-y-1.5"
                    >
                      <div className="font-mono text-xs font-semibold text-sky-300">
                        {r.title}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{r.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.rows && (
                <div className="overflow-x-auto rounded-lg border border-[#232E42] bg-[#0D121C]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#232E42] bg-[#0B0F17] text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 font-medium">Sintassi / Regola</th>
                        <th className="px-4 py-2.5 font-medium">Cosa fa / Quando usarla</th>
                        <th className="px-4 py-2.5 font-medium">Esempio rapido</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E293B]">
                      {sec.rows.map((row, idx) => (
                        <tr key={idx} className="align-top">
                          <td className="px-4 py-3 font-mono text-sky-300 whitespace-nowrap">
                            {row.syntax}
                          </td>
                          <td className="px-4 py-3 text-slate-300 leading-relaxed min-w-[220px]">
                            {row.meaning}
                          </td>
                          <td className="px-4 py-3 font-mono text-emerald-300 whitespace-pre-wrap min-w-[200px]">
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
                    <div className="text-xs font-semibold text-slate-200">{sec.codeTitle}</div>
                  )}
                  <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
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
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
          <BookMarked className="h-4 w-4" />
          <span>Prontuario tascabile C &amp; Python</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
          Breviario — Tutte le scorciatoie da tenere sotto mano
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Puntatori <code className="font-mono text-sky-300">*</code>, indirizzi{' '}
          <code className="font-mono text-sky-300">&amp;</code>, chiamate di funzioni,{' '}
          <code className="font-mono text-sky-300">malloc/calloc/free</code>, array, file{' '}
          <code className="font-mono text-sky-300">.dat</code> e grafici Python in un’unica pagina di consultazione rapida.
        </p>
      </header>

      <BreviarioContent />
    </main>
  );
}
