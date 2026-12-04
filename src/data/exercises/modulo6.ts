import { Exercise } from '../../types/curriculum';

export const MODULO_6_EXERCISES: Exercise[] = [
  {
    id: 'm6-e1',
    moduleId: 'mod-6',
    order: 1,
    title: 'Il flusso completo: C → .dat → Python → Grafico',
    type: 'concept',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Perché nei laboratori di Fondamenti di Informatica si usa il linguaggio C per generare un file `.dat` e Python per creare i grafici, invece di fare tutto in un solo programma?',
    learningObjective:
      'Comprendere il ruolo complementare tra il calcolo numerico veloce in C e la visualizzazione scientifica in Python.',
    conceptOptions: [
      'Perché in C non esistono i cicli for per calcolare le funzioni',
      'Il C esegue velocemente i calcoli numerici salvando i risultati su file .dat, mentre Python (NumPy + Matplotlib) legge il file per produrre grafici di qualità',
      'Perché Python non può leggere numeri decimali senza un file generato dal C',
      'Perché Matplotlib funziona solo se compilato con gcc',
    ],
    correctOptionIndex: 1,
    hints: [
      'Pensa ai punti di forza di ciascun linguaggio: C è velocissimo nei calcoli numerici, Python è ottimo per analizzare e disegnare grafici.',
      'Il file .dat fa da ponte tra l’esecuzione del programma C e lo script Python.',
      'NumPy (loadtxt) legge le colonne numeriche dal file .dat e Matplotlib le trasforma in grafici.',
    ],
    solutionCode: `C calcola i dati e li scrive su .dat; Python li carica con loadtxt e li disegna con Matplotlib.`,
    whyItWorks: {
      stepByStep: [
        '1. Il programma C esegue la simulazione o l’elaborazione pesante.',
        '2. Con fprintf salva le colonne di numeri in un file .dat.',
        '3. Lo script Python legge il file .dat con numpy.loadtxt.',
        '4. Matplotlib traccia curve, barre d’errore o istogrammi e li salva in PDF/PNG.',
      ],
      keyStatements: [
        { code: 'C → .dat → Python', meaning: 'Pipeline standard di calcolo scientifico nei laboratori universitari.' },
      ],
      commonMistakes: [
        'Scrivere testo o parole dentro le colonne numeriche del .dat rendendo difficile la lettura a loadtxt.',
      ],
      alternativeExample: {
        title: 'Intestazioni ignorate da loadtxt',
        code: `# tempo altezza\n0.0 0.0\n0.5 1.2`,
        note: 'Le righe che iniziano con # nei file .dat vengono ignorate automaticamente da numpy.loadtxt!',
      },
    },
    commonErrorsSummary: ['Confondere i ruoli di C e Python'],
  },
  {
    id: 'm6-e2',
    moduleId: 'mod-6',
    order: 2,
    title: 'Cosa restituisce numpy.loadtxt',
    type: 'concept',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Hai un file `dati.dat` con 100 righe e 3 colonne di numeri. Esegui `data = np.loadtxt("dati.dat")`. Qual è la forma (`shape`) dell’array `data` e come accedi alla seconda colonna?',
    learningObjective:
      'Capire la struttura bidimensionale restituita da numpy.loadtxt e lo slicing delle colonne.',
    displayCode: `import numpy as np
data = np.loadtxt("dati.dat")`,
    conceptOptions: [
      'Un dizionario Python; seconda colonna data["2"]',
      'Un array NumPy 2D di forma (100, 3); seconda colonna data[:, 1]',
      'Una lista di stringhe; seconda colonna data[1]',
      'Un array 2D di forma (3, 100); seconda colonna data[1, :]',
    ],
    correctOptionIndex: 1,
    hints: [
      'np.loadtxt legge un file tabellare come una matrice bidimensionale (righe × colonne).',
      'In NumPy gli indici partono da 0: la prima dimensione sono le righe (100), la seconda le colonne (3).',
      'Per prendere tutte le righe (:) della seconda colonna (indice 1) si scrive data[:, 1].',
    ],
    solutionCode: `data.shape == (100, 3), seconda colonna: data[:, 1]`,
    whyItWorks: {
      stepByStep: [
        'loadtxt crea una matrice NumPy con righe = righe del file (100) e colonne = valori per riga (3).',
        'I due punti : significano "tutte le righe".',
        'L’indice 1 seleziona la seconda colonna (0 è la prima, 1 la seconda, 2 la terza).',
      ],
      keyStatements: [
        { code: 'data[:, 1]', meaning: 'Estrae l’intera colonna di indice 1 come vettore 1D.' },
      ],
      commonMistakes: [
        'Scrivere data[1] (che prende la seconda RIGA, non la seconda colonna!).',
      ],
      alternativeExample: {
        title: 'Uso di unpack=True',
        code: `x, y, err = np.loadtxt("dati.dat", unpack=True)`,
        note: 'Con unpack=True separi subito ogni colonna in una variabile dedicata!',
      },
    },
    commonErrorsSummary: ['Confondere righe e colonne nello slicing NumPy'],
  },
  {
    id: 'm6-e3',
    moduleId: 'mod-6',
    order: 3,
    title: 'Caricare due colonne con numpy.loadtxt',
    type: 'complete',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa lo script Python per caricare dal file `traiettoria.dat` due colonne (`t` e `y`) usando `unpack=True` e visualizzarne il grafico.',
    learningObjective:
      'Estrarre due colonne da un file .dat con np.loadtxt(..., unpack=True).',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

t, y = np.___("traiettoria.dat", unpack=___)
plt.plot(t, y)
plt.show()
`,
    pythonExpectedTokens: ['np.loadtxt', 'unpack=True', 'plt.plot(t,y)'],
    plotPreview: {
      title: 'Traiettoria y(t)',
      xLabel: 't (s)',
      yLabel: 'y (m)',
      series: [
        {
          label: 'y(t)',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 1, y: 12 },
            { x: 2, y: 20 },
            { x: 3, y: 24 },
            { x: 4, y: 20 },
            { x: 5, y: 10 },
          ],
        },
      ],
    },
    hints: [
      'La funzione di NumPy per caricare file testuali a colonne è loadtxt.',
      'Per separare direttamente le colonne in t e y bisogna impostare unpack=True.',
      'Ricorda la lettera maiuscola in True (in Python i booleani sono True e False).',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

t, y = np.loadtxt("traiettoria.dat", unpack=True)
plt.plot(t, y)
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'np.loadtxt legge il file traiettoria.dat.',
        'unpack=True traspone le colonne così la prima va in t e la seconda in y.',
        'plt.plot(t, y) disegna la curva y in funzione di t.',
      ],
      keyStatements: [
        { code: 't, y = np.loadtxt("traiettoria.dat", unpack=True)', meaning: 'Modo più pulito per leggere file a 2 colonne.' },
      ],
      commonMistakes: [
        'Scrivere unpack=true con la t minuscola (in Python i booleani hanno l’iniziale maiuscola: True).',
      ],
      alternativeExample: {
        title: 'Senza unpack=True',
        code: `dati = np.loadtxt("traiettoria.dat")\nt = dati[:, 0]\ny = dati[:, 1]`,
        note: 'Equivalente al metodo con unpack=True.',
      },
    },
    commonErrorsSummary: ['Scrivere true minuscolo in Python'],
  },
  {
    id: 'm6-e4',
    moduleId: 'mod-6',
    order: 4,
    title: 'Caricare tre colonne (x, y, errore)',
    type: 'complete',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Il file `misure.dat` ha tre colonne: tempo `t`, posizione `x` e incertezza `dx`. Completa il caricamento delle 3 colonne e il grafico con barre d’errore.',
    learningObjective:
      'Leggere 3 colonne da file e passarle a errorbar.',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

t, x, dx = np.loadtxt("misure.dat", ___)
plt.___(t, x, yerr=dx, fmt='o')
plt.show()
`,
    pythonExpectedTokens: ['unpack=True', 'plt.errorbar', 'yerr=dx'],
    plotPreview: {
      title: 'Misure sperimentali con barre d’errore',
      xLabel: 't (s)',
      yLabel: 'x (m)',
      series: [
        {
          label: 'Misure x(t)',
          color: '#10B981',
          type: 'errorbar',
          points: [
            { x: 1, y: 2.1, err: 0.4 },
            { x: 2, y: 4.0, err: 0.5 },
            { x: 3, y: 6.2, err: 0.4 },
            { x: 4, y: 7.9, err: 0.6 },
            { x: 5, y: 10.1, err: 0.5 },
          ],
        },
      ],
    },
    hints: [
      'Anche con 3 colonne puoi spacchettare subito in tre vettori distinti t, x, dx.',
      'Nel primo spazio serve unpack=True per assegnare le tre colonne alle tre variabili.',
      'La funzione Matplotlib che disegna punti con barre d’errore è errorbar (plt.errorbar).',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

t, x, dx = np.loadtxt("misure.dat", unpack=True)
plt.errorbar(t, x, yerr=dx, fmt='o')
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'unpack=True estrae 3 vettori separati: t, x, dx.',
        'plt.errorbar disegna i punti (t, x) con barre verticali lunghe +/- dx grazie a yerr=dx.',
        'fmt=\'o\' disegna i cerchietti sui punti sperimentali senza collegarli forzatamente.',
      ],
      keyStatements: [
        { code: 'plt.errorbar(t, x, yerr=dx, fmt=\'o\')', meaning: 'Funzione standard per grafici di laboratorio con incertezze.' },
      ],
      commonMistakes: [
        'Usare plt.plot invece di plt.errorbar perdendo le barre d’errore.',
      ],
      alternativeExample: {
        title: 'Con titolo e griglia',
        code: `plt.grid(True)\nplt.title("Moto rettilineo")`,
        note: 'plt.grid(True) aggiunge una griglia utile alla lettura.',
      },
    },
    commonErrorsSummary: ['Dimenticare yerr=dx o fmt'],
  },
  {
    id: 'm6-e5',
    moduleId: 'mod-6',
    order: 5,
    title: 'Interpretare uno script pylab',
    type: 'concept',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Cosa produce questo script Python scritto con `pylab`?\n`x = np.linspace(0, 10, 100)`\n`pylab.plot(x, x**2, "r--")`\n`pylab.show()`',
    learningObjective:
      'Riconoscere np.linspace e le stringhe di stile di Matplotlib/pylab ("r--").',
    displayCode: `import numpy as np
import pylab

x = np.linspace(0, 10, 100)
pylab.plot(x, x**2, "r--")
pylab.show()`,
    plotPreview: {
      title: 'Grafico della parabola x²',
      xLabel: 'x',
      yLabel: 'x²',
      series: [
        {
          label: 'y = x²',
          color: '#F43F5E',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 2, y: 4 },
            { x: 4, y: 16 },
            { x: 6, y: 36 },
            { x: 8, y: 64 },
            { x: 10, y: 100 },
          ],
        },
      ],
    },
    conceptOptions: [
      'Un grafico a barre con 10 colonne blu',
      'La parabola y = x² su 100 punti tra 0 e 10 disegnata con una linea rossa tratteggiata',
      'Un istogramma casuale tra 0 e 100',
      'Un errore perché ** non esiste in Python',
    ],
    correctOptionIndex: 1,
    hints: [
      'np.linspace(0, 10, 100) genera 100 valori equispaziati tra 0 e 10.',
      'In Python l’operatore di potenza è ** (quindi x**2 significa x al quadrato).',
      'Nella stringa di formato "r--", r sta per red (rosso) e -- per linea tratteggiata.',
    ],
    solutionCode: `Parabola y = x² tra 0 e 10, linea rossa tratteggiata`,
    whyItWorks: {
      stepByStep: [
        'np.linspace(0, 10, 100) crea 100 punti equidistanti tra 0 e 10.',
        'x**2 calcola il quadrato elemento per elemento su tutto l’array.',
        '"r--" indica colore rosso (r) e stile tratteggiato (--).',
      ],
      keyStatements: [
        { code: 'np.linspace(a, b, N)', meaning: 'Genera N punti equispaziati da a a b inclusi.' },
      ],
      commonMistakes: [
        'Usare ^ al posto di ** in Python per le potenze.',
      ],
      alternativeExample: {
        title: 'Altri stili rapidi',
        code: `"bo"  # pallini blu\n"g-"  # linea continua verde`,
        note: 'Un modo rapidissimo per distinguere più curve nello stesso grafico.',
      },
    },
    commonErrorsSummary: ['Confondere ** con ^ in Python'],
  },
  {
    id: 'm6-e6',
    moduleId: 'mod-6',
    order: 6,
    title: 'Aggiungere etichette agli assi (xlabel e ylabel)',
    type: 'complete',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa lo script aggiungendo le etichette agli assi: `"Tempo (s)"` sull’asse X e `"Altezza (m)"` sull’asse Y.',
    learningObjective:
      'Rendere leggibile un grafico scientifico indicando grandezza e unità di misura sugli assi.',
    starterCode: `import matplotlib.pyplot as plt

t = [0, 1, 2, 3]
h = [0, 15, 22, 18]
plt.plot(t, h)
plt.___("Tempo (s)")
plt.___("Altezza (m)")
plt.show()
`,
    pythonExpectedTokens: ['plt.xlabel("Tempo(s)")', 'plt.ylabel("Altezza(m)")'],
    plotPreview: {
      title: 'Quota nel tempo',
      xLabel: 'Tempo (s)',
      yLabel: 'Altezza (m)',
      series: [
        {
          label: 'Altezza',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 1, y: 15 },
            { x: 2, y: 22 },
            { x: 3, y: 18 },
          ],
        },
      ],
    },
    hints: [
      'Dopo plt.plot(...) puoi personalizzare il nome degli assi prima di plt.show().',
      'I comandi di Matplotlib per i nomi degli assi orizzontale e verticale sono xlabel e ylabel.',
      'Completa le due righe con plt.xlabel("Tempo (s)") e plt.ylabel("Altezza (m)").',
    ],
    solutionCode: `import matplotlib.pyplot as plt

t = [0, 1, 2, 3]
h = [0, 15, 22, 18]
plt.plot(t, h)
plt.xlabel("Tempo (s)")
plt.ylabel("Altezza (m)")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'xlabel imposta il testo sotto l’asse orizzontale.',
        'ylabel imposta il testo ruotato lungo l’asse verticale.',
      ],
      keyStatements: [
        { code: 'plt.xlabel("...") / plt.ylabel("...")', meaning: 'Indispensabili in ogni grafico d’esame o di laboratorio.' },
      ],
      commonMistakes: [
        'Dimenticare le unità di misura tra parentesi nelle etichette.',
      ],
      alternativeExample: {
        title: 'Titolo principale del grafico',
        code: `plt.title("Andamento della quota")`,
        note: 'Completa la presentazione del grafico.',
      },
    },
    commonErrorsSummary: ['Invertire xlabel e ylabel'],
  },
  {
    id: 'm6-e7',
    moduleId: 'mod-6',
    order: 7,
    title: 'Aggiungere una legenda per più curve',
    type: 'complete',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Quando disegni due curve sullo stesso grafico (`sin(x)` e `cos(x)`), serve una legenda. Completa il parametro `label` sulla seconda curva e il comando finale per mostrare la legenda.',
    learningObjective:
      'Associare label=... a ogni chiamata plot() e attivare plt.legend().',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 6.28, 100)
plt.plot(x, np.sin(x), label="Seno")
plt.plot(x, np.cos(x), ___="Coseno")
plt.___()
plt.show()
`,
    pythonExpectedTokens: ['label="Coseno"', 'plt.legend()'],
    plotPreview: {
      title: 'Confronto Seno e Coseno',
      xLabel: 'x (rad)',
      yLabel: 'Ampiezza',
      series: [
        {
          label: 'Seno',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 1.57, y: 1 },
            { x: 3.14, y: 0 },
            { x: 4.71, y: -1 },
            { x: 6.28, y: 0 },
          ],
        },
        {
          label: 'Coseno',
          color: '#F59E0B',
          type: 'line',
          points: [
            { x: 0, y: 1 },
            { x: 1.57, y: 0 },
            { x: 3.14, y: -1 },
            { x: 4.71, y: 0 },
            { x: 6.28, y: 1 },
          ],
        },
      ],
    },
    hints: [
      'Per mostrare una legenda, Matplotlib deve sapere il nome di ciascuna curva.',
      'Ogni plt.plot accetta il parametro nominato label="Nome curva".',
      'Per far apparire il riquadro della legenda devi chiamare plt.legend().',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 6.28, 100)
plt.plot(x, np.sin(x), label="Seno")
plt.plot(x, np.cos(x), label="Coseno")
plt.legend()
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'label="Seno" e label="Coseno" registrano i nomi delle due serie.',
        'plt.legend() raccoglie tutte le label definite e disegna la legenda nella posizione migliore.',
      ],
      keyStatements: [
        { code: 'plt.legend()', meaning: 'Mostra la legenda solo se hai impostato almeno una label.' },
      ],
      commonMistakes: [
        'Chiamare plt.legend() senza aver messo label= nelle curve (appare un avviso di legenda vuota!).',
      ],
      alternativeExample: {
        title: 'Posizionamento manuale',
        code: `plt.legend(loc="upper right")`,
        note: 'Permette di scegliere l’angolo in cui mettere la legenda.',
      },
    },
    commonErrorsSummary: ['Dimenticare plt.legend()'],
  },
  {
    id: 'm6-e8',
    moduleId: 'mod-6',
    order: 8,
    title: 'Creare un istogramma di misure',
    type: 'complete',
    language: 'python',
    difficulty: 'Intermedio',
    xp: 30,
    description:
      'Hai caricato un array `campioni` da un file `.dat` generato in C. Completa lo script per disegnarne un istogramma diviso in `20` intervalli (`bins`) e normalizzato come densità (`density=True`).',
    learningObjective:
      'Usare plt.hist(dati, bins=..., density=True) per visualizzare distribuzioni statistiche.',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

campioni = np.loadtxt("misure.dat")
plt.___(campioni, ___=20, density=True)
plt.xlabel("Valore")
plt.ylabel("Densità")
plt.show()
`,
    pythonExpectedTokens: ['plt.hist', 'bins=20', 'density=True'],
    plotPreview: {
      title: 'Istogramma delle misure (20 bins)',
      xLabel: 'Valore',
      yLabel: 'Densità',
      series: [
        {
          label: 'Frequenza',
          color: '#38BDF8',
          type: 'bar',
          points: [
            { x: -2.0, y: 0.05 },
            { x: -1.5, y: 0.13 },
            { x: -1.0, y: 0.24 },
            { x: -0.5, y: 0.35 },
            { x: 0.0, y: 0.40 },
            { x: 0.5, y: 0.35 },
            { x: 1.0, y: 0.24 },
            { x: 1.5, y: 0.13 },
            { x: 2.0, y: 0.05 },
          ],
        },
      ],
    },
    hints: [
      'Per visualizzare la distribuzione statistica di tanti campioni si usa un istogramma, non plot().',
      'La funzione per gli istogrammi in Matplotlib si chiama hist (plt.hist).',
      'Il numero di colonne/intervalli si specifica con il parametro bins=20.',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

campioni = np.loadtxt("misure.dat")
plt.hist(campioni, bins=20, density=True)
plt.xlabel("Valore")
plt.ylabel("Densità")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'plt.hist raggruppa i valori dell’array in 20 intervalli contigui.',
        'density=True normalizza le altezze in modo che l’area totale delle barre valga 1 (confrontabile con una curva teorica!).',
      ],
      keyStatements: [
        { code: 'plt.hist(campioni, bins=20, density=True)', meaning: 'Visualizza la distribuzione empirica di dati sperimentali o simulati.' },
      ],
      commonMistakes: [
        'Usare plt.plot su un array di misure casuali invece di plt.hist.',
      ],
      alternativeExample: {
        title: 'Sovrapporre la gaussiana teorica',
        code: `plt.hist(campioni, bins=20, density=True)\nplt.plot(x, gauss(x))`,
        note: 'Grazie a density=True la curva teorica e l’istogramma hanno la stessa scala verticale.',
      },
    },
    commonErrorsSummary: ['Dimenticare density=True quando si confronta con una PDF teorica'],
  },
  {
    id: 'm6-e9',
    moduleId: 'mod-6',
    order: 9,
    title: 'Salvare un grafico in formato PDF',
    type: 'complete',
    language: 'python',
    difficulty: 'Base',
    xp: 25,
    description:
      'Completa lo script affinché salvi il grafico nel file vettoriale `grafico.pdf` **prima** di mostrarlo a schermo.',
    learningObjective:
      'Usare plt.savefig("nome.pdf") prima di plt.show() per non salvare un’immagine bianca.',
    starterCode: `import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [1, 4, 9])
plt.___("grafico.pdf")
plt.show()
`,
    pythonExpectedTokens: ['plt.savefig("grafico.pdf")', 'plt.show()'],
    hints: [
      'Matplotlib permette di esportare il grafico direttamente in PDF vettoriale.',
      'La funzione per salvare su file un grafico Matplotlib si chiama savefig (plt.savefig).',
      'Va sempre chiamata PRIMA di plt.show(), altrimenti show() svuota la figura.',
    ],
    solutionCode: `import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [1, 4, 9])
plt.savefig("grafico.pdf")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'plt.savefig("grafico.pdf") riconosce automaticamente dall’estensione .pdf che deve creare un PDF vettoriale.',
        'Chiamarlo prima di plt.show() assicura che la figura sia ancora attiva in memoria.',
      ],
      keyStatements: [
        { code: 'plt.savefig("grafico.pdf")', meaning: 'Esporta il grafico in qualità vettoriale (non sgrana mai nello zoom).' },
      ],
      commonMistakes: [
        'Mettere plt.savefig() DOPO plt.show(): produce un file PDF completamente bianco!',
      ],
      alternativeExample: {
        title: 'Salvataggio PNG ad alta risoluzione',
        code: `plt.savefig("grafico.png", dpi=300)`,
        note: 'Puoi cambiare facilmente formato cambiando estensione.',
      },
    },
    commonErrorsSummary: ['Chiamare savefig dopo plt.show()'],
  },
  {
    id: 'm6-e10',
    moduleId: 'mod-6',
    order: 10,
    title: 'Riordina uno script completo di analisi dati',
    type: 'reorder',
    language: 'python',
    difficulty: 'Base',
    xp: 30,
    description:
      'Metti nell’ordine esatto le righe dello script Python che carica due colonne da `dati.dat`, disegna il grafico con etichette, lo salva in PDF e lo visualizza.',
    learningObjective:
      'Ricordare la sequenza esatta: import → loadtxt → plot → etichette → savefig → show.',
    reorderBlocks: [
      'import numpy as np',
      'import matplotlib.pyplot as plt',
      'x, y = np.loadtxt("dati.dat", unpack=True)',
      'plt.plot(x, y, label="Dati")',
      'plt.xlabel("x")',
      'plt.legend()',
      'plt.savefig("risultato.pdf")',
      'plt.show()',
    ],
    hints: [
      'Le istruzioni import vanno sempre in cima.',
      'Prima di plottare devi caricare x e y con loadtxt.',
      'savefig va prima di plt.show()!',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt
x, y = np.loadtxt("dati.dat", unpack=True)
plt.plot(x, y, label="Dati")
plt.xlabel("x")
plt.legend()
plt.savefig("risultato.pdf")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        '1. Import delle librerie.',
        '2. Caricamento dei dati dal file .dat.',
        '3. Costruzione del grafico, etichette e legenda.',
        '4. Salvataggio su PDF e visualizzazione finale con show().',
      ],
      keyStatements: [
        { code: 'plt.savefig(...) prima di plt.show()', meaning: 'Ordine critico in Matplotlib.' },
      ],
      commonMistakes: [
        'Chiamare plt.legend() prima di plt.plot(...).',
        'Chiamare plt.savefig() dopo plt.show().',
      ],
      alternativeExample: {
        title: 'Script minimo per il laboratorio',
        code: `import numpy as np, matplotlib.pyplot as plt\nx, y = np.loadtxt("dati.dat", unpack=True)\nplt.plot(x, y); plt.savefig("out.pdf"); plt.show()`,
        note: 'In 4 righe passi dal file C al PDF pronto per la relazione.',
      },
    },
    commonErrorsSummary: ['Ordine sbagliato tra savefig e show'],
  },
  {
    id: 'm6-e11',
    moduleId: 'mod-6',
    order: 11,
    title: 'Scrivere uno script completo: da .dat a PDF',
    type: 'write',
    language: 'python',
    difficulty: 'Intermedio',
    xp: 35,
    description:
      'Scrivi da zero uno script Python che:\n1. Carica due colonne `t` e `y` da `"traiettoria.dat"` usando `np.loadtxt(..., unpack=True)`\n2. Disegna la curva `plt.plot(t, y)`\n3. Imposta le etichette `plt.xlabel("Tempo (s)")` e `plt.ylabel("Quota (m)")`\n4. Salva il grafico in `"traiettoria.pdf"` prima di `plt.show()`.',
    learningObjective:
      'Scrivere autonomamente uno script Python completo di lettura dati e salvataggio grafico.',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

# Scrivi qui il caricamento, grafico, etichette, savefig e show
`,
    pythonExpectedTokens: [
      'np.loadtxt("traiettoria.dat",unpack=True)',
      'plt.plot(',
      'plt.xlabel(',
      'plt.ylabel(',
      'plt.savefig("traiettoria.pdf")',
      'plt.show()',
    ],
    requiredCodePatterns: [
      {
        pattern: /savefig[\s\S]*plt\.show/,
        message: 'Attenzione all’ordine: plt.savefig("traiettoria.pdf") deve stare PRIMA di plt.show()!',
      },
    ],
    plotPreview: {
      title: 'Traiettoria salvata in traiettoria.pdf',
      xLabel: 'Tempo (s)',
      yLabel: 'Quota (m)',
      series: [
        {
          label: 'y(t)',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0, y: 0 },
            { x: 1, y: 18 },
            { x: 2, y: 26 },
            { x: 3, y: 21 },
            { x: 4, y: 8 },
          ],
        },
      ],
    },
    hints: [
      'Inizia caricando le due colonne: t, y = np.loadtxt("traiettoria.dat", unpack=True).',
      'Disegna e aggiungi le etichette con plt.plot(t, y), plt.xlabel("Tempo (s)") e plt.ylabel("Quota (m)").',
      'Chiudi con plt.savefig("traiettoria.pdf") seguito da plt.show().',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

t, y = np.loadtxt("traiettoria.dat", unpack=True)
plt.plot(t, y)
plt.xlabel("Tempo (s)")
plt.ylabel("Quota (m)")
plt.savefig("traiettoria.pdf")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'np.loadtxt(..., unpack=True) separa subito tempo e quota.',
        'plt.plot + xlabel + ylabel costruiscono un grafico chiaro con unità di misura.',
        'plt.savefig prima di plt.show esporta il PDF prima che la finestra venga chiusa.',
      ],
      keyStatements: [
        { code: 'plt.savefig("traiettoria.pdf")', meaning: 'Va sempre prima di plt.show().' },
      ],
      commonMistakes: [
        'Mettere savefig dopo plt.show(), salvando un PDF vuoto.',
      ],
      alternativeExample: {
        title: 'Aggiungere la griglia',
        code: `plt.grid(True)`,
        note: 'Aiuta a leggere i valori numerici sul grafico.',
      },
    },
    commonErrorsSummary: ['Ordine invertito tra savefig e show'],
  },
  {
    id: 'm6-e12',
    moduleId: 'mod-6',
    order: 12,
    title: 'Scrivere uno script per istogramma con legenda e PDF',
    type: 'write',
    language: 'python',
    difficulty: 'Avanzato',
    xp: 40,
    description:
      'Scrivi uno script Python che:\n1. Carica un vettore `campioni` da `"campioni.dat"` con `np.loadtxt("campioni.dat")`\n2. Disegna l’istogramma con `plt.hist(campioni, bins=15, density=True, label="Dati")`\n3. Mostra la legenda (`plt.legend()`), imposta `plt.xlabel("Valore")`, salva in `"istogramma.pdf"` e chiama `plt.show()`.',
    learningObjective:
      'Produrre un istogramma normalizzato completo di legenda e salvataggio PDF pronto per una simulazione.',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

# Carica campioni.dat, crea l'istogramma normalizzato e salva in istogramma.pdf
`,
    pythonExpectedTokens: [
      'np.loadtxt("campioni.dat")',
      'plt.hist(',
      'bins=15',
      'density=True',
      'plt.legend()',
      'plt.xlabel(',
      'plt.savefig("istogramma.pdf")',
      'plt.show()',
    ],
    requiredCodePatterns: [
      {
        pattern: /savefig[\s\S]*plt\.show/,
        message: 'Chiama plt.savefig("istogramma.pdf") PRIMA di plt.show().',
      },
    ],
    plotPreview: {
      title: 'Istogramma normalizzato (15 bins)',
      xLabel: 'Valore',
      yLabel: 'Densità',
      series: [
        {
          label: 'Dati',
          color: '#10B981',
          type: 'bar',
          points: [
            { x: -2.0, y: 0.06 },
            { x: -1.3, y: 0.16 },
            { x: -0.6, y: 0.33 },
            { x: 0.0, y: 0.40 },
            { x: 0.6, y: 0.33 },
            { x: 1.3, y: 0.16 },
            { x: 2.0, y: 0.06 },
          ],
        },
      ],
    },
    hints: [
      'Prima riga: campioni = np.loadtxt("campioni.dat").',
      'Istogramma: plt.hist(campioni, bins=15, density=True, label="Dati").',
      'Poi plt.xlabel("Valore"), plt.legend(), plt.savefig("istogramma.pdf") e plt.show().',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

campioni = np.loadtxt("campioni.dat")
plt.hist(campioni, bins=15, density=True, label="Dati")
plt.xlabel("Valore")
plt.legend()
plt.savefig("istogramma.pdf")
plt.show()`,
    whyItWorks: {
      stepByStep: [
        'Quando il file .dat ha una sola colonna, np.loadtxt restituisce direttamente un array 1D.',
        'density=True permette di confrontare le barre con una funzione di densità di probabilità.',
        'label="Dati" + plt.legend() mostrano la legenda dell’istogramma.',
      ],
      keyStatements: [
        { code: 'density=True', meaning: 'Normalizza l’area totale dell’istogramma a 1.' },
      ],
      commonMistakes: [
        'Dimenticare label= dentro plt.hist() quando poi si chiama plt.legend().',
      ],
      alternativeExample: {
        title: 'Trasparenza e bordi alle barre',
        code: `plt.hist(campioni, bins=15, density=True, edgecolor="black", alpha=0.7)`,
        note: 'Rende più nette le singole colonne dell’istogramma.',
      },
    },
    commonErrorsSummary: ['Dimenticare density=True o mettere savefig dopo show'],
  },
];
