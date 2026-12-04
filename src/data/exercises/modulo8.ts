import { Exercise } from '../../types/curriculum';

export const MODULO_8_EXERCISES: Exercise[] = [
  {
    id: 'm8-e1',
    moduleId: 'mod-8',
    order: 1,
    title: 'Progetto Finale (Coding Lab 8): Simulazione del moto del razzo',
    type: 'write',
    language: 'c',
    difficulty: 'Avanzato',
    xp: 120,
    isCapstone: true,
    description: `Progetta e implementa una simulazione numerica completa del moto verticale di un razzo a un solo stadio.

**Modello fisico da implementare:**
- Accelerazione di gravità: \`g = 9.81\` m/s².
- Stato iniziale: quota \`y = 0.0\` m, velocità \`v = 0.0\` m/s.
- Il programma legge da input nell’ordine:
  1. \`m_tot\` (\`double\`): massa totale iniziale in kg (es. \`100.0\`)
  2. \`m_secco\` (\`double\`): massa a vuoto senza carburante in kg (es. \`40.0\`)
  3. \`consumo\` (\`double\`): tasso di consumo carburante in kg/s (es. \`5.0\`)
  4. \`spinta\` (\`double\`): forza di spinta del motore in N (es. \`2000.0\`)
  5. \`dt\` (\`double\`): passo temporale in secondi (es. \`0.5\`)
  6. \`N\` (\`int\`): numero di passi temporali da simulare (es. \`4\`)

**Requisiti di progettazione (come in un vero esame di laboratorio):**
1. Scrivi una funzione \`void aggiornaRazzo(double *y, double *v, double *m, double m_secco, double consumo, double spinta, double dt)\` che avanza di un singolo passo \`dt\`:
   - Se \`*m > m_secco\`, il motore è acceso (\`F = spinta\`) e la massa dopo l’aggiornamento cala di \`consumo * dt\` (senza scendere sotto \`m_secco\`); altrimenti \`F = 0.0\`.
   - Calcola l’accelerazione istantanea: \`a = (F / (*m)) - 9.81\`.
   - Aggiorna velocità e quota con Eulero-Cromer:
     \`*v = *v + a * dt;\`
     \`*y = *y + (*v) * dt;\`
   - Se \`*y < 0.0\` (impatto al suolo), imposta \`*y = 0.0\` e \`*v = 0.0\`.
2. Nel \`main\`, alloca dinamicamente un array \`double *quote\` di dimensione \`N\` con \`malloc\` per salvare la quota \`y\` ad ogni passo \`i = 0 .. N-1\`.
3. Al termine del ciclo, calcola la **quota massima raggiunta** scorrendo l’array \`quote\`, libera la memoria con \`free(quote)\` e stampa su una riga:
   \`QuotaFinale: <y> VelocitaFinale: <v> QuotaMax: <maxY>\` (tutti con 2 decimali \`%.2f\`).`,
    learningObjective:
      'Integrare progettazione di funzioni, puntatori, cicli, allocazione dinamica, array e calcolo numerico in un’unica simulazione coerente.',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

// 1. Progetta qui la funzione aggiornaRazzo con puntatori


int main(void) {
    double m_tot, m_secco, consumo, spinta, dt;
    int N;
    if (scanf("%lf %lf %lf %lf %lf %d", &m_tot, &m_secco, &consumo, &spinta, &dt, &N) != 6) {
        return 1;
    }

    // 2. Alloca dinamicamente l'array delle quote di dimensione N

    // 3. Simula N passi, salva le quote, calcola QuotaMax, libera e stampa

    return 0;
}
`,
    sampleInput: '100.0 40.0 5.0 2000.0 0.5 4',
    expectedOutputSummary: 'QuotaFinale: 26.79 VelocitaFinale: 21.97 QuotaMax: 26.79',
    testCases: [
      {
        id: 'tc-1',
        label: 'Fase di spinta (4 passi, dt=0.5s)',
        stdin: '100.0 40.0 5.0 2000.0 0.5 4',
        expectedStdout: 'QuotaFinale: 26.79 VelocitaFinale: 21.97 QuotaMax: 26.79',
        numericTolerance: 0.03,
      },
      {
        id: 'tc-2',
        label: 'Esaurimento carburante e ricaduta (20 passi, dt=0.5s)',
        stdin: '60.0 50.0 5.0 1500.0 0.5 20',
        expectedStdout: 'QuotaFinale: 0.00 VelocitaFinale: 0.00 QuotaMax: 90.85',
        numericTolerance: 0.15,
      },
    ],
    requiredCodePatterns: [
      {
        pattern: /\bvoid\s+aggiornaRazzo\s*\(/,
        message: 'Devi implementare la funzione void aggiornaRazzo(double *y, double *v, double *m, ...).',
      },
      {
        pattern: /\bmalloc\s*\(/,
        message: 'Alloca dinamicamente l’array quote di dimensione N usando malloc.',
      },
      {
        pattern: /\bfree\s*\(/,
        message: 'Libera la memoria dell’array quote chiamando free(quote); prima di terminare.',
      },
    ],
    plotPreview: {
      title: 'Traiettoria tipica del razzo (salita a spinta + fase balistica)',
      xLabel: 'Tempo (s)',
      yLabel: 'Quota y (m)',
      series: [
        {
          label: 'Quota razzo y(t)',
          color: '#38BDF8',
          type: 'line',
          points: [
            { x: 0.0, y: 0.0 },
            { x: 1.0, y: 11.7 },
            { x: 2.0, y: 40.8 },
            { x: 3.5, y: 79.1 },
            { x: 5.0, y: 90.8 },
            { x: 7.0, y: 75.1 },
            { x: 9.0, y: 20.1 },
            { x: 10.0, y: 0.0 },
          ],
        },
      ],
    },
    hints: [
      'Dentro aggiornaRazzo ricordati di aggiornare *m SOLO DOPO aver calcolato l’accelerazione a = (F / (*m)) - 9.81, e controlla if (*m < m_secco) *m = m_secco;.',
      'Nel main controlla che quote != NULL prima di entrare nel ciclo for (int i = 0; i < N; i++).',
      'Passa gli indirizzi di y, v e m: aggiornaRazzo(&y, &v, &m, m_secco, consumo, spinta, dt); e salva quote[i] = y;.',
    ],
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

void aggiornaRazzo(double *y, double *v, double *m,
                   double m_secco, double consumo, double spinta, double dt) {
    double F = 0.0;
    int motore_acceso = (*m > m_secco);
    if (motore_acceso) {
        F = spinta;
    }

    double a = (F / (*m)) - 9.81;
    *v = *v + a * dt;
    *y = *y + (*v) * dt;

    if (motore_acceso) {
        *m = *m - consumo * dt;
        if (*m < m_secco) {
            *m = m_secco;
        }
    }

    if (*y < 0.0) {
        *y = 0.0;
        *v = 0.0;
    }
}

int main(void) {
    double m_tot, m_secco, consumo, spinta, dt;
    int N;
    if (scanf("%lf %lf %lf %lf %lf %d", &m_tot, &m_secco, &consumo, &spinta, &dt, &N) != 6) {
        return 1;
    }

    double *quote = (double *)malloc(N * sizeof(double));
    if (quote == NULL) {
        return 1;
    }

    double y = 0.0, v = 0.0, m = m_tot;
    for (int i = 0; i < N; i++) {
        aggiornaRazzo(&y, &v, &m, m_secco, consumo, spinta, dt);
        quote[i] = y;
    }

    double maxY = 0.0;
    for (int i = 0; i < N; i++) {
        if (quote[i] > maxY) {
            maxY = quote[i];
        }
    }

    printf("QuotaFinale: %.2f VelocitaFinale: %.2f QuotaMax: %.2f\\n", y, v, maxY);
    free(quote);
    return 0;
}`,
    whyItWorks: {
      stepByStep: [
        'aggiornaRazzo modifica simultaneamente 3 variabili di stato (y, v, m) usando i puntatori *y, *v, *m.',
        'Finché c’è carburante (*m > m_secco), il motore genera spinta e la massa diminuisce linearmente.',
        'L’array dinamico quote[N] conserva l’intera storia delle altitudini per ricavare la quota massima (e potrebbe anche salvarla su un file razzo.dat per Python!).',
        'Alla fine free(quote) rilascia pulitamente tutta la memoria allocata.',
      ],
      keyStatements: [
        { code: 'aggiornaRazzo(&y, &v, &m, ...)', meaning: 'Passaggio per indirizzo dello stato fisico del sistema ad ogni passo temporale.' },
        { code: 'double *quote = (double *)malloc(N * sizeof(double));', meaning: 'Memorizzazione della traiettoria con lunghezza scelta a runtime.' },
      ],
      newConcepts: [
        'Metodo di Eulero-Cromer: aggiorna prima la velocità e usa la nuova velocità per aggiornare la posizione.',
      ],
      commonMistakes: [
        'Dimenticare * davanti a y, v, m dentro aggiornaRazzo.',
        'Lasciare che la massa scenda sotto m_secco o addirittura diventi negativa/zero (causerebbe divisione per zero!).',
        'Dimenticare free(quote) prima del return finale.',
      ],
      alternativeExample: {
        title: 'Esportare la traiettoria del razzo su file .dat',
        code: `FILE *fp = fopen("razzo.dat", "w");\nfor (int i = 0; i < N; i++) fprintf(fp, "%.2f %.2f\\n", (i + 1) * dt, quote[i]);\nfclose(fp);`,
        note: 'Aggiungendo queste 3 righe puoi disegnare subito la parabola di volo del razzo in Python!',
      },
    },
    commonErrorsSummary: [
      'Massa che scende sotto m_secco',
      'Dimenticare * nei parametri puntatore',
      'Dimenticare free(quote)',
    ],
  },
];
