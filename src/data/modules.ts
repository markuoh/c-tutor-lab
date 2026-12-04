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
    theorySummary: {
      overview:
        'Un programma C parte sempre dalla funzione main(). Le variabili conservano i dati in memoria con un tipo preciso (int per gli interi, double per i numeri reali con virgola), mentre le funzioni permettono di spezzare un problema grande in blocchi piccoli, chiari e riutilizzabili.',
      whenToUse:
        'Usa una funzione separata ogni volta che un calcolo o una stampa si ripete più volte o rappresenta un passo logico distinto (es. calcolaArea, stampaTabella).',
      keyConcepts: [
        {
          label: 'Tipi e specificatori',
          detail: 'int usa %d in printf e scanf; double usa %lf in scanf e %.2f (o %f) in printf.',
        },
        {
          label: 'Divisione intera vs reale',
          detail: '5 / 2 in C vale 2! Per ottenere 2.5 almeno uno dei due operandi deve essere double (es. 5.0 / 2 o (double)a / b).',
        },
        {
          label: 'Funzioni e return',
          detail: 'Una funzione che restituisce un risultato usa return valore; una che stampa soltanto usa tipo void.',
        },
        {
          label: 'Variabili locali',
          detail: 'Ogni parametro o variabile dichiarata dentro una funzione è una copia locale indipendente dalle variabili del main.',
        },
      ],
      workedExample: {
        title: 'Funzione con parametro e valore di ritorno',
        code: `#include <stdio.h>

// Funzione che calcola il doppio di un numero reale
double doppio(double x) {
    return 2.0 * x;
}

int main(void) {
    double n;
    scanf("%lf", &n);              // &n passa l'indirizzo per salvare l'input
    double ris = doppio(n);        // chiama la funzione e salva il risultato
    printf("Risultato: %.2f\\n", ris);
    return 0;
}`,
        explanation:
          'main legge n, lo passa per valore a doppio(n) e stampa il valore restituito con 2 decimali.',
      },
      watchOutFor: [
        'Dimenticare & davanti alla variabile in scanf("%d", &x).',
        'Scrivere = (assegnazione) al posto di == (confronto) dentro if(...).',
        'Dimenticare return risultato; in una funzione non void.',
      ],
      extraSections: [
        {
          title: 'Perché il compilatore dice "variabile dichiarata ma non usata" anche se l’hai scritta?',
          content:
            'Questo errore (o warning) succede quasi sempre per uno di questi tre motivi quando si scrivono le prime funzioni:\n1) Hai dichiarato nel main una variabile (es. int N;) e poi DENTRO la funzione hai scritto un’altra dichiarazione int N; invece di usare il parametro ricevuto.\n2) Hai definito la funzione e nel main hai scritto di nuovo il tipo davanti alla chiamata (es. void passo(x, N); invece di passo(x, N);): quella riga diventa una dichiarazione inutile e la funzione non viene chiamata!\n3) Hai scritto solo il calcolo ma non hai salvato o stampato il valore restituito (es. doppio(n); senza ris = doppio(n);).',
          code: `// SBAGLIATO nel main:
int N = 10;
void calcola(N);    // <-- NON chiama la funzione! È una firma sbagliata!

// CORRETTO:
int N = 10;
calcola(N);         // <-- chiamata vera: nessun tipo davanti al nome!`,
        },
        {
          title: 'Ordine delle funzioni e prototipi',
          content:
            'In C il compilatore legge il file dall’alto verso il basso. Se il main chiama input(...) o passo(...) ma quelle funzioni sono scritte SOTTO al main senza un prototipo in cima, il compilatore si blocca o interpreta male i tipi.\nRegola pratica per l’esame: scrivi SEMPRE tutte le funzioni sopra al main, oppure metti i loro prototipi (le sole intestazioni chiuse da ;) subito dopo gli #include.',
          code: `#include <stdio.h>

// Prototipi in cima (terminano con ;)
void input(int *N, double *a);
double media(int *x, int N, double *varianza);

int main(void) {
    ...
}`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'I cicli ripetono un blocco di istruzioni più volte senza doverlo riscrivere. Saper scegliere il ciclo giusto evita bug da conteggio sballato (off-by-one) e loop infiniti.',
      whenToUse:
        'Usa for quando sai già quante ripetizioni fare (es. da 0 a N-1); usa while quando ripeti finché vale una condizione (es. lettura fino a 0 o EOF); usa do-while quando devi eseguire il corpo almeno una volta (es. validazione input).',
      keyConcepts: [
        {
          label: 'for(init; cond; incr)',
          detail: 'Esegue init una volta, poi verifica cond prima di ogni giro e fa incr alla fine del giro.',
        },
        {
          label: 'while(cond)',
          detail: 'Controlla la condizione PRIMA di entrare: se è falsa all’inizio, non esegue mai il corpo.',
        },
        {
          label: 'do { ... } while(cond);',
          detail: 'Esegue il corpo almeno una volta e controlla cond alla fine (nota il ; obbligatorio finale).',
        },
        {
          label: 'Accumulatori e contatori',
          detail: 'Inizializza sempre somma = 0 e count = 0 PRIMA del ciclo, mai dentro!',
        },
      ],
      workedExample: {
        title: 'Validazione input + somma di N valori',
        code: `#include <stdio.h>

int main(void) {
    int n;
    do {
        scanf("%d", &n);           // chiede almeno una volta finché n <= 0
    } while (n <= 0);

    int somma = 0;                 // accumulatore azzerato prima del ciclo
    for (int i = 1; i <= n; i++) { // ripete esattamente n volte
        somma += i;
    }
    printf("%d\\n", somma);
    return 0;
}`,
        explanation:
          'do-while garantisce che n sia positivo, poi for accumula i numeri da 1 a n dentro somma.',
      },
      watchOutFor: [
        'Mettere un punto e virgola subito dopo for(...) o while(...); creando un ciclo vuoto.',
        'Dimenticare di aggiornare la variabile di controllo dentro while (ciclo infinito).',
        'Scrivere i < N quando serviva i <= N (o viceversa).',
      ],
      extraSections: [
        {
          title: 'Validazione dell’input con do-while (come nei compiti di laboratorio)',
          content:
            'Quando la traccia chiede di controllare che i parametri siano validi (es. N > 0, L > 2*R, 0 < a < 1), metti un ciclo do { ... } while (...); con la condizione OPPOSTA a quella valida: finché il numero è sbagliato, lo richiede.',
          code: `do {
    printf("Inserisci N (> 0) e a (0 < a < 1): ");
    scanf("%d %lf", N, a);
} while (*N <= 0 || *a <= 0.0 || *a >= 1.0);`,
        },
        {
          title: 'Cicli while con doppia condizione (tempo massimo o fine partita)',
          content:
            'Nelle simulazioni (come Roulette o camminatori) spesso il ciclo si ferma appena scade il tempo t < T OPPURE si esaurisce il capitale *K > 0. Usa && tra le due condizioni e ricorda di fare t++ a ogni giro.',
          code: `int t = 0;
while (K > 0 && t < T) {
    g = turno(&K, s, t, g);
    c[t] += K;
    t++;
}`,
        },
      ],
    },
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Modulo 2 — Array statici e matrici',
    shortTitle: 'Array Statici',
    description:
      'Dichiarazione, indicizzazione, scansione con cicli, statistiche su vettori (somma, media, massimo, minimo), matrici bidimensionali e passaggio a funzioni.',
    difficulty: 'Base',
    topics: ['Indici 0..N-1', 'Somma e Media', 'Max / Min', 'Matrici 2D', 'Array in funzioni'],
    theorySummary: {
      overview:
        'Un array è una sequenza di celle contigue in memoria tutte dello stesso tipo. Una matrice 2D int m[R][C] è una tabella con R righe e C colonne memorizzata per righe.',
      whenToUse:
        'Usa un array statico quando la dimensione massima è piccola e nota prima di compilare; ricordati di passare sempre anche la lunghezza n quando passi un array a una funzione.',
      keyConcepts: [
        {
          label: 'Indici da 0 a N-1',
          detail: 'Un array int v[5] ha gli indici 0, 1, 2, 3, 4. Accedere a v[5] è fuori dai limiti!',
        },
        {
          label: 'Matrici m[riga][colonna]',
          detail: 'Per visitare tutta una matrice servono due cicli annidati: i per le righe (0..R-1) e j per le colonne (0..C-1).',
        },
        {
          label: 'Massimo e Minimo',
          detail: 'Inizializza max = v[0] (MAI a 0, altrimenti con numeri negativi sbaglieresti!) e scorri da i = 1.',
        },
        {
          label: 'Passaggio a funzioni',
          detail: 'La funzione riceve int v[], int n (per le matrici int m[][C], int righe) perché il C non conserva la lunghezza dell’array.',
        },
      ],
      workedExample: {
        title: 'Funzione che elabora un vettore e matrice 2D',
        code: `#include <stdio.h>

int trovaMax(int v[], int n) {
    int max = v[0];                // parte dal primo elemento
    for (int i = 1; i < n; i++) {
        if (v[i] > max) max = v[i];
    }
    return max;
}

int main(void) {
    int v[4] = {3, 12, 7, 9};
    printf("Max: %d\\n", trovaMax(v, 4)); // si passa il nome v senza []
    return 0;
}`,
        explanation:
          'Nella chiamata trovaMax(v, 4) si scrive solo v senza parentesi quadre e si passa esplicitamente 4 come dimensione.',
      },
      watchOutFor: [
        'Sforare l’array usando i <= N al posto di i < N.',
        'Scrivere printf("%d", v) provando a stampare tutto l’array senza ciclo.',
        'Passare una matrice a una funzione dimenticando di specificare il numero di colonne (int m[][3]).',
      ],
      extraSections: [
        {
          title: 'Coordinate fisiche [-L, +L] vs indici C [0 .. 2L]',
          content:
            'In C gli indici di un array partono SEMPRE da 0: non esistono d[-3] o d[-1] (causano crash / segmentation fault!).\nSe un problema modella posizioni su un segmento di lunghezza 2L (es. camminatori su 2L + 1 caselle), hai due strade pulite:\n• O fai partire x[i] = L e limiti gli spostamenti tra 0 e 2*L, così usi direttamente d[x[i]]++.\n• Oppure se x[i] varia tra -L e +L, accedi sempre con lo spostamento (offset): d[x[i] + L]++.',
          code: `// Esempio: vettore d lungo 2*L + 1 (indici da 0 a 2*L)
for (int i = 0; i < 2 * L + 1; i++) {
    d[i] = 0; // azzeramento obbligatorio prima di contare!
}
for (int i = 0; i < N; i++) {
    d[x[i]]++; // valido se 0 <= x[i] <= 2*L
}`,
        },
        {
          title: 'Controllo ai bordi prima di aggiornare una posizione',
          content:
            'Quando un oggetto non deve uscire dal bordo (0 oppure 2*L), controlla la condizione PRIMA di incrementare o decrementare la cella.',
          code: `if (x[i] > 0 && x[i] < 2 * L) {
    // si muove solo se non ha già toccato i bordi 0 o 2*L
}`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'Un puntatore è una variabile che NON contiene un dato normale (come 10), ma l’INDIRIZZO di memoria (es. 0x1004) in cui vive un’altra variabile. Array e puntatori sono strettamente legati ma NON sono la stessa cosa: un array è un blocco fisso di N celle contigue, mentre un puntatore è una singola variabile modificabile che punta a una cella.',
      whenToUse:
        'Usa un puntatore quando una funzione deve modificare variabili del chiamante (come scambia(&a, &b) o restituire più risultati come min e max insieme) oppure per gestire memoria dinamica.',
      keyConcepts: [
        {
          label: 'Operatore & ("indirizzo di")',
          detail: '&x restituisce l’indirizzo di x in memoria. Si usa per inizializzare int *p = &x; o in scanf("%d", &x).',
        },
        {
          label: 'Operatore * ("valore puntato da")',
          detail: 'Fuori dalla dichiarazione, *p dereferenzia p: legge o modifica il valore dentro la cella puntata da p.',
        },
        {
          label: 'Aritmetica *(p + i)',
          detail: 'Se p punta all’inizio di un array, p + i avanza di i elementi (i * sizeof(tipo) byte!), quindi *(p + i) equivale esattamente a p[i].',
        },
        {
          label: 'Array vs Puntatore',
          detail: 'Il nome v decade all’indirizzo &v[0] quando lo usi o lo passi a una funzione, ma non puoi fare v++ (v è fisso), mentre p++ è valido!',
        },
      ],
      workedExample: {
        title: 'Modificare due variabili del main con una funzione',
        code: `#include <stdio.h>

void raddoppiaESomma(int *a, int *b, int *somma) {
    *a = (*a) * 2;                 // modifica direttamente la cella originale
    *b = (*b) * 2;
    *somma = *a + *b;              // restituisce un terzo risultato via puntatore
}

int main(void) {
    int x = 3, y = 4, s = 0;
    raddoppiaESomma(&x, &y, &s);   // passiamo gli indirizzi con &
    printf("%d %d %d\\n", x, y, s); // stampa: 6 8 14
    return 0;
}`,
        explanation:
          'Passando &x, &y e &s, la funzione può scrivere direttamente nelle variabili del main usando *a, *b e *somma.',
      },
      watchOutFor: [
        'Dereferenziare un puntatore non inizializzato o uguale a NULL (*p = 5 senza aver fatto p = &x).',
        'Confondere int *p = &x (dichiarazione: p riceve l’indirizzo) con *p = 5 (uso: la cella puntata riceve 5).',
        'Scambiare solo le copie locali dentro void scambia(int a, int b) invece di usare int *a, int *b.',
      ],
      extraSections: [
        {
          title: 'La funzione input(...) con puntatori: regola su & e * dentro scanf',
          content:
            'Quasi tutte le tracce del laboratorio iniziano chiedendo una funzione input che modifica più variabili del main usando i puntatori.\nAttenzione alla trappola numero 1: dentro void input(int *N, double *a), i parametri N e a SONO GIÀ INDIRIZZI!\nQuindi dentro scanf NON devi scrivere &N ma direttamente N! E se vuoi controllare il valore inserito dentro while o if, devi scrivere *N e *a.',
          code: `void input(int *N, int *L, int *T, double *a, double *b) {
    do {
        printf("Inserisci N, L, T, a, b: ");
        // N, L, T, a, b sono già puntatori -> NIENTE & qui!
        scanf("%d %d %d %lf %lf", N, L, T, a, b);
    } while (*N <= 0 || *L <= 0 || *T <= 0 || *a <= 0 || *a >= 1 || *b <= 0 || *b >= 1);
}

int main(void) {
    int N, L, T;
    double a, b;
    input(&N, &L, &T, &a, &b); // nel main invece SERVE & per passare gli indirizzi!
}`,
        },
        {
          title: 'Funzioni che modificano un puntatore E restituiscono un valore',
          content:
            'In C una funzione con return restituisce un solo valore. Se deve calcolare DUE cose (es. media e varianza) oppure aggiornare uno stato e restituire un esito (es. turno della roulette o tiro al bersaglio), restituisci il primo risultato con return e scrivi il secondo dentro un parametro puntatore!',
          code: `// Restituisce la media con return e scrive la varianza in *var
double calcolaMedia(int *x, int N, double *var) {
    double s = 0.0;
    for (int i = 0; i < N; i++) s += x[i];
    double m = s / N;

    double sq = 0.0;
    for (int i = 0; i < N; i++) sq += (x[i] - m) * (x[i] - m);
    *var = sq / N;                 // scrive direttamente nella variabile del main
    return m;
}
// Chiamata nel main:
// double m, v;
// m = calcolaMedia(x, N, &v);`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'Un array statico int v[100] vive nello Stack e ha dimensione fissa decisa prima di compilare. Quando la dimensione N dipende dall’input o da un file, oppure quando un array creato in una funzione deve sopravvivere dopo il return, serve la memoria dinamica nello Heap (<stdlib.h>).',
      whenToUse:
        'Scegli malloc(N * sizeof(tipo)) quando riempirai subito tutte le celle (es. con scanf o un ciclo); scegli calloc(N, sizeof(tipo)) quando vuoi che tutte le celle partano già azzerate a 0 (es. istogrammi o contatori).',
      keyConcepts: [
        {
          label: 'Sempre * sizeof(tipo)',
          detail: 'malloc riceve BYTE, non numero di elementi! Per N double devi scrivere (double *)malloc(N * sizeof(double)).',
        },
        {
          label: 'Controllo if (p == NULL)',
          detail: 'Se la RAM disponibile finisce o N <= 0, malloc/calloc restituisce NULL: controlla sempre prima di usare p!',
        },
        {
          label: 'Chiusura con free(p)',
          detail: 'Lo Heap NON si svuota da solo alla fine di una funzione: dimenticare free(p) crea un memory leak (memoria persa).',
        },
        {
          label: 'Dopo free(p)',
          detail: 'Non leggere o scrivere mai *p dopo free(p) (use-after-free); buona norma è impostare p = NULL.',
        },
      ],
      workedExample: {
        title: 'Ciclo di vita completo con malloc, controllo NULL e free',
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int N;
    scanf("%d", &N);
    double *v = (double *)malloc(N * sizeof(double)); // alloca N * 8 byte
    if (v == NULL) return 1;                          // controllo sicurezza

    for (int i = 0; i < N; i++) scanf("%lf", &v[i]);  // si usa come array!
    printf("Ultimo: %.2f\\n", v[N - 1]);

    free(v);                                          // libera lo Heap
    v = NULL;
    return 0;
}`,
        explanation:
          'Si legge prima N, poi si alloca esattamente N * sizeof(double) byte, si verifica NULL, si usa v[i] e alla fine si chiama free(v).',
      },
      watchOutFor: [
        'Scrivere malloc(N) dimenticando * sizeof(tipo): alloca troppi pochi byte e corrompe la memoria.',
        'Chiamare malloc prima di aver letto N da input.',
        'Dimenticare #include <stdlib.h> o dimenticare free(p).',
      ],
      extraSections: [
        {
          title: 'malloc vs calloc nei laboratori (istogrammi e serie temporali)',
          content:
            'Quando prepari un vettore che verrà subito riempito elemento per elemento (es. le posizioni iniziali x[i] = L dei camminatori), usa malloc(N * sizeof(int)).\nQuando invece allochi un vettore di accumulatori o frequenze da incrementare con += o ++ (es. la distribuzione d di 2L + 1 celle oppure il capitale medio c[t] su T turni), usa calloc(2 * L + 1, sizeof(int)): azzera subito tutte le celle a 0 risparmiandoti il ciclo iniziale.',
          code: `int *x = (int *)malloc(N * sizeof(int));
int *d = (int *)calloc(2 * L + 1, sizeof(int));
if (x == NULL || d == NULL) return 1;

for (int i = 0; i < N; i++) x[i] = L; // inizializza le posizioni
// d è già tutto a 0 grazie a calloc!`,
        },
        {
          title: 'Passare un array dinamico a una funzione',
          content:
            'Una volta allocato int *x = malloc(...); nel main, lo passi a qualsiasi funzione esattamente come un array statico: la funzione dichiara int *x (oppure int x[]) e non usa malloc al proprio interno, a meno che non sia proprio una funzione costruttrice.',
          code: `void passo(int *x, int N, int L, double a, double b) { ... }

// Nel main:
passo(x, N, L, a, b); // x è già l'indirizzo iniziale del blocco Heap: niente &x!`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'I dati elaborati da un programma spariscono quando il programma termina, a meno di non salvarli su file (.dat o .txt). In C ogni file aperto è rappresentato da un puntatore FILE *fp.',
      whenToUse:
        'Usa fopen("nome.dat", "w") per creare o sovrascrivere un file con i risultati di un programma C, e fopen("nome.dat", "r") per leggere dati salvati in precedenza.',
      keyConcepts: [
        {
          label: 'Controllo NULL dopo fopen',
          detail: 'In lettura ("r"), se il file non esiste fopen restituisce NULL: controlla sempre if (fp == NULL) return 1;.',
        },
        {
          label: 'fprintf e fscanf',
          detail: 'Funzionano esattamente come printf e scanf, ma hanno fp come primo argomento: fprintf(fp, "%d\\n", x);.',
        },
        {
          label: 'Lettura fino a EOF',
          detail: 'fscanf restituisce il numero di valori letti, oppure EOF (-1) a fine file: while (fscanf(fp, "%lf", &x) == 1) oppure != EOF.',
        },
        {
          label: 'Chiusura fclose(fp)',
          detail: 'Chiude il file e garantisce che tutti i dati nel buffer vengano davvero scritti su disco.',
        },
      ],
      workedExample: {
        title: 'Lettura sicura di un file di numeri fino a EOF',
        code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("dati.dat", "r");
    if (fp == NULL) {
        printf("Impossibile aprire il file\\n");
        return 1;
    }
    double val, somma = 0.0;
    while (fscanf(fp, "%lf", &val) == 1) { // legge finché trova numeri validi
        somma += val;
    }
    fclose(fp);                            // chiusura obbligatoria
    printf("Somma: %.2f\\n", somma);
    return 0;
}`,
        explanation:
          'fopen apre il file in lettura, if (fp == NULL) gestisce l’errore se manca, il ciclo while legge finché fscanf riesce a leggere 1 numero, infine fclose chiude.',
      },
      watchOutFor: [
        'Usare fopen(..., "w") quando volevi leggere: cancella tutto il contenuto precedente del file!',
        'Dimenticare il controllo fp == NULL prima di chiamare fscanf o fprintf.',
        'Dimenticare fclose(fp) prima del return.',
      ],
      extraSections: [
        {
          title: 'Nomi di file dinamici con sprintf (es. roulette-1.dat, roulette-2.dat)',
          content:
            'Se devi creare più file con nomi che cambiano in base a un parametro (es. la strategia s), dichiara una stringa char filename[64]; e costruisci il nome con sprintf(filename, "roulette-%d.dat", s); (con la virgola dopo filename!). Poi passa filename a fopen.',
          code: `char filename[64];
sprintf(filename, "roulette-%d.dat", s);
FILE *fp = fopen(filename, "w");
if (fp == NULL) return 1;
for (int t = 0; t < T; t++) {
    fprintf(fp, "%d %.3f\\n", t, (double)c[t] / R);
}
fclose(fp);`,
        },
        {
          title: 'Scrivere file a più colonne per Python (np.loadtxt)',
          content:
            'Ogni riga scritta con fprintf deve avere lo stesso numero di colonne separate da spazio e terminate da \\n. Ad esempio nel programma Camminatori scrivi tempo, media e varianza su una riga per ogni passo t, e in un secondo file (con un secondo puntatore FILE *fp2) scrivi posizione e probabilità.',
          code: `FILE *fp1 = fopen("camminatori.dat", "w");
if (fp1 == NULL) return 1;
for (int t = 0; t < T; t++) {
    // ... simula e calcola m, var ...
    fprintf(fp1, "%d %f %f\\n", t, m, var);
}
fclose(fp1);`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'Nei laboratori universitari il C calcola velocemente migliaia di numeri salvandoli in un file .dat a colonne, mentre Python con NumPy e Matplotlib legge quel file e produce grafici scientifici leggibili.',
      whenToUse:
        'Usa np.loadtxt(..., unpack=True) per caricare colonne separate; plt.plot per curve continue, plt.errorbar per punti sperimentali con incertezza, plt.hist per distribuzioni e istogrammi.',
      keyConcepts: [
        {
          label: 'Caricamento colonne',
          detail: 'x, y = np.loadtxt("dati.dat", unpack=True) mette automaticamente la 1ª colonna in x e la 2ª in y.',
        },
        {
          label: 'Assi, titolo e legenda',
          detail: 'Ogni grafico d’esame richiede plt.xlabel(...), plt.ylabel(...), e se hai più curve usa label="..." + plt.legend().',
        },
        {
          label: 'Istogrammi normalizzati',
          detail: 'plt.hist(campioni, bins=20, density=True) normalizza l’area a 1 per confrontarla con curve teoriche.',
        },
        {
          label: 'Ordine savefig / show',
          detail: 'Chiama SEMPRE plt.savefig("grafico.pdf") PRIMA di plt.show(), altrimenti salvi un foglio bianco!',
        },
      ],
      workedExample: {
        title: 'Script completo da .dat a grafico PDF',
        code: `import numpy as np
import matplotlib.pyplot as plt

t, y = np.loadtxt("moto.dat", unpack=True) # carica le 2 colonne
plt.plot(t, y, label="Quota simulata")
plt.xlabel("Tempo (s)")
plt.ylabel("Altezza (m)")
plt.legend()
plt.grid(True)
plt.savefig("moto.pdf")                    # PRIMA di show()!
plt.show()`,
        explanation:
          'In meno di dieci righe trasformi un file .dat generato dal tuo programma C in un grafico PDF vettoriale completo.',
      },
      watchOutFor: [
        'Scrivere true o false minuscoli al posto di True e False.',
        'Chiamare plt.savefig() dopo plt.show() (genera PDF vuoto).',
        'Usare ^ al posto di ** per le potenze in Python (es. x**2).',
      ],
      extraSections: [
        {
          title: 'Più grafici affiancati con plt.subplots(1, N)',
          content:
            'Nei fogli del laboratorio il professore usa spesso fig, axes = plt.subplots(1, 3, figsize=(15, 4.5)) per mettere più pannelli nella stessa figura.\nCon più pannelli, i comandi sui singoli riquadri cambiano prefisso: axes[0].plot(...), axes[0].set_title(...), axes[0].set_xlabel(...), axes[0].set_ylabel(...), axes[0].grid(True).\nSe invece hai un solo pannello (fig, axes = plt.subplots()), scrivi direttamente axes.plot(...) senza [0].',
          code: `t, xm, var = np.loadtxt("camminatori.dat", unpack=True)
pos, prob = np.loadtxt("camminatori-distr.dat", unpack=True)

fig, axes = plt.subplots(1, 3, figsize=(15, 4.5))
axes[0].plot(t, xm, color="tab:blue")
axes[0].set_title("Posizione media")
axes[1].plot(t, var, color="tab:orange")
axes[1].set_title("Varianza")
axes[2].bar(pos, prob, width=1.0, color="tab:green")
axes[2].set_title("Distribuzione finale")

plt.tight_layout()
plt.savefig("riassunto.pdf")
plt.show()`,
        },
      ],
    },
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
    theorySummary: {
      overview:
        'Una simulazione numerica ripete un esperimento migliaia di volte al computer usando numeri casuali e leggi fisiche/matematiche, per poi estrarre medie, deviazioni standard e istogrammi.',
      whenToUse:
        'Segui sempre l’ordine modulare: 1. Inizializza srand(...) → 2. Genera/simula i campioni → 3. Accumula in array/istogrammi → 4. Calcola media e deviazione standard (su N-1) → 5. Scrivi su .dat.',
      keyConcepts: [
        {
          label: 'Uniforme [0, 1]',
          detail: '(double)rand() / RAND_MAX evita la divisione intera. Chiama srand(...) una sola volta all’inizio del main.',
        },
        {
          label: 'Gaussiana N(0, 1)',
          detail: 'Somma 12 uniformi in [0,1] e sottrai 6.0 (Teorema del Limite Centrale); poi misura = media + sigma * z.',
        },
        {
          label: 'Deviazione standard campionaria',
          detail: 'Calcola prima la media, poi s = sqrt(sommaScartiQuadrati / (N - 1)). Servono due passaggi o le formule online.',
        },
        {
          label: 'Binning / Istogramma',
          detail: 'Inizializza int hist[K] = {0} (o calloc), calcola bin = (int)(val / ampiezza) e controlla if (bin >= 0 && bin < K).',
        },
      ],
      workedExample: {
        title: 'Generare campioni gaussiani e calcolarne media e std dev',
        code: `#include <stdio.h>
#include <stdlib.h>
#include <math.h>

double randGauss(void) {
    double s = 0.0;
    for (int i = 0; i < 12; i++) s += (double)rand() / RAND_MAX;
    return s - 6.0; // media 0, deviazione standard 1
}

int main(void) {
    srand(123);
    int N = 100;
    double somma = 0.0, v[100];
    for (int i = 0; i < N; i++) {
        v[i] = 10.0 + 2.0 * randGauss(); // media 10, sigma 2
        somma += v[i];
    }
    double media = somma / N;
    printf("Media campionaria: %.2f\\n", media);
    return 0;
}`,
        explanation:
          'randGauss() trasforma 12 numeri uniformi in una distribuzione normale; il main genera 100 misure simulate intorno a 10.0.',
      },
      watchOutFor: [
        'Mettere srand() dentro il ciclo for (genera sempre lo stesso identico numero!).',
        'Scrivere rand() / RAND_MAX senza il cast (double), ottenendo sempre 0.',
        'Scrivere hist[bin]++ senza verificare che bin sia davvero dentro [0, K-1].',
      ],
      extraSections: [
        {
          title: 'Ricette pronte per numeri casuali (probabilità, interi, intervalli [-D, D])',
          content:
            'In quasi tutte le simulazioni servono tre tipi di estrazione casuale (ricorda #include <stdlib.h> e #include <time.h>, e chiama srand(time(NULL)); una volta sola all’inizio del main):\n1) Evento con probabilità p (tra 0 e 1): genera double u = (double)rand() / RAND_MAX; e controlla if (u < p).\n2) Intero tra 0 e 36 (es. Roulette): rand() % 37.\n3) Numero reale nell’intervallo [-D, +D] (es. salto del bersaglio): -D + 2.0 * D * ((double)rand() / RAND_MAX).',
          code: `// 1. Probabilità "a" di restare fermo, "1-a" di muoversi
double u = (double)rand() / RAND_MAX;
if (u >= a) {
    double v = (double)rand() / RAND_MAX;
    if (v < b) pos++;
    else       pos--;
}

// 2. Spostamento casuale continuo in [-D, D]
double dx = -D + 2.0 * D * ((double)rand() / RAND_MAX);`,
        },
        {
          title: 'Varianza della distribuzione (1/N) vs deviazione standard campionaria (1/(N-1))',
          content:
            'Fai attenzione a cosa chiede la traccia:\n• Se chiede la varianza istantanea di N particelle simulate (es. Camminatori: sum((x[i] - x_medio)^2) / N), dividi per N.\n• Se chiede la deviazione standard campionaria sperimentale su un campione di N misure reali, applica la correzione di Bessel dividendo per (N - 1) e poi fai sqrt(...).',
        },
      ],
    },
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
    theorySummary: {
      overview:
        'Il progetto finale riunisce in un unico problema tutti i pilastri del secondo parziale: una funzione dedicata aggiorna lo stato fisico tramite puntatori, un ciclo avanza nel tempo, un array dinamico salva la storia delle quote e al termine la memoria viene liberata.',
      whenToUse:
        'Quando affronti un esercizio completo d’esame, leggi prima i parametri e i tipi, scrivi la funzione di aggiornamento passo-passo su puntatori (*y, *v, *m), verifica i casi limite (massa a secco, suolo y < 0) e poi costruisci il main.',
      keyConcepts: [
        {
          label: 'Stato via puntatori',
          detail: 'aggiornaRazzo(&y, &v, &m, ...) permette a una funzione void di aggiornare insieme quota, velocità e massa.',
        },
        {
          label: 'Metodo di Eulero-Cromer',
          detail: 'Calcola a = F / (*m) - 9.81; aggiorna prima *v = *v + a * dt, poi usa il nuovo *v per *y = *y + (*v) * dt.',
        },
        {
          label: 'Condizioni fisiche al contorno',
          detail: 'Il carburante non può scendere sotto m_secco e la quota *y non può scendere sotto 0.0 (impatto al suolo).',
        },
        {
          label: 'Storico dinamico',
          detail: 'Salva quote[i] = y in un array malloc(N * sizeof(double)), cerca il massimo e infine chiama free(quote).',
        },
      ],
      workedExample: {
        title: 'Aggiornamento passo singolo di posizione e velocità con puntatori',
        code: `void passoMoto(double *y, double *v, double a, double dt) {
    *v = *v + a * dt;              // aggiorna prima la velocità
    *y = *y + (*v) * dt;           // poi aggiorna la quota con la nuova v
    if (*y < 0.0) {                // controllo suolo
        *y = 0.0;
        *v = 0.0;
    }
}`,
        explanation:
          'Questo schema Eulero-Cromer a puntatori è esattamente il cuore della funzione aggiornaRazzo che scriverai nel progetto finale.',
      },
      watchOutFor: [
        'Scalare la massa *m PRIMA di calcolare l’accelerazione a = F / (*m) - 9.81.',
        'Dimenticare * davanti a y, v o m dentro aggiornaRazzo.',
        'Dimenticare il controllo NULL dopo malloc o dimenticare free(quote) alla fine.',
      ],
      extraSections: [
        {
          title: 'Checklist anti-blocco per ogni programma complesso di laboratorio',
          content:
            'Prima di compilare una traccia lunga (Camminatori, Roulette, Bersaglio, Razzo), controlla questi 6 punti nell’ordine:\n1. Prototipi scritti in cima (o funzioni tutte sopra al main).\n2. Variabili dichiarate nel main passate con & solo alle funzioni che devono modificarle (es. input(&N, ...)).\n3. Dentro le funzioni con puntatori: MAI ridichiarare variabili locali con lo stesso nome dei parametri e mai mettere & dentro scanf su un puntatore.\n4. Se usi malloc/calloc, controlla sempre == NULL e verifica che tutti gli indici restino tra 0 e dimensione - 1.\n5. Se usi rand(), metti srand(time(NULL)) una sola volta nel main e usa (double)rand() / RAND_MAX.\n6. Apri il file con fopen, controlla NULL, scrivi le colonne richieste con fprintf e chiudi sempre con fclose.',
        },
      ],
    },
  },
];

