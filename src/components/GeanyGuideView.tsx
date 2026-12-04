import { CheckCircle2, Cpu, Laptop, ShieldCheck } from 'lucide-react';

export function GeanyGuideView() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
          Guida all’esecuzione e verifica locale con Geany
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          C Tutor Lab è una web app statica gratuita senza registrazione né API key.
          Qui trovi come funziona l’esecuzione del codice C e come usare Geany sul tuo
          computer quando vuoi compilare in locale.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sky-400">
            <Cpu className="h-4 w-4" />
            <h2 className="font-display text-sm font-semibold text-slate-100">
              1. GCC Online (Compiler Explorer)
            </h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            In modalità Auto, i programmi C vengono inviati all’API pubblica gratuita di
            Compiler Explorer (GCC reale con flag <code className="font-mono">-std=c11 -Wall</code>),
            che compila ed esegue i test case in una sandbox remota sicura.
          </p>
        </div>

        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <h2 className="font-display text-sm font-semibold text-slate-100">
              2. Sandbox Browser Locale
            </h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Se sei offline o per gli esercizi con file <code className="font-mono">.dat</code>{' '}
            del Modulo 5, entra in funzione un interprete C locale scritto in TypeScript
            con memoria virtuale, limiti anti-loop infinito e file virtuali ispezionabili.
          </p>
        </div>

        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-amber-400">
            <Laptop className="h-4 w-4" />
            <h2 className="font-display text-sm font-semibold text-slate-100">
              3. Verifica con Geany
            </h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Puoi selezionare &ldquo;Verifica da Geany&rdquo; in qualsiasi esercizio C:
            copi il codice in Geany, lo compili ed esegui sul tuo PC, poi incolli
            l’output del terminale per controllare automaticamente se torna tutto.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Passaggi rapidi per verificare un esercizio su Geany
        </h2>
        <ol className="space-y-3 text-sm text-slate-300">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-1" />
            <span>
              In Geany crea un nuovo file salvandolo subito con estensione{' '}
              <code className="font-mono text-sky-300">.c</code> (esempio:{' '}
              <code className="font-mono text-sky-300">esercizio.c</code>).
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-1" />
            <span>
              Premi <strong>Copia codice per Geany</strong> nell’esercizio su C Tutor Lab e
              incolla in Geany.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-1" />
            <span>
              Compila con <code className="font-mono text-sky-300">F9</code> (oppure
              Build → Build). Se usi <code className="font-mono">&lt;math.h&gt;</code>,
              verifica nelle opzioni di Build di Geany che ci sia{' '}
              <code className="font-mono text-sky-300">-lm</code>.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-1" />
            <span>
              Esegui con <code className="font-mono text-sky-300">F5</code>, inserisci
              eventuali dati di input mostrati nella scheda dell’esercizio, copia il
              risultato dal terminale e incollalo nella casella di verifica.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
            <span>
              <strong>File <code className="font-mono">.dat</code> (Modulo 5):</strong> se
              testi un programma in locale con <code className="font-mono">fopen("dati.dat", "r")</code>,
              salva il file <code className="font-mono">.dat</code> esattamente nella stessa cartella
              del tuo file <code className="font-mono">.c</code>. Se il programma scrive un file di uscita,
              aprilo e incollane il contenuto nella seconda casella di verifica.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
            <span>
              <strong>Grafici Python (Modulo 6):</strong> l’app verifica sintassi e struttura
              NumPy/Matplotlib; per vedere i PDF generati sul tuo PC salva lo script come{' '}
              <code className="font-mono text-sky-300">grafico.py</code> ed eseguilo da terminale
              con <code className="font-mono text-sky-300">python3 grafico.py</code>.
            </span>
          </li>
        </ol>
      </section>
    </main>
  );
}
