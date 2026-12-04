import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EXAM_EXERCISES, LAB_PARZIALE_EXERCISES } from '../data/examSimulation';
import { evaluateExercise } from '../engine/evaluator';
import { EvaluationResult, ExecutionMode } from '../types/curriculum';
import { CodeEditor } from './CodeEditor';

interface ExamSimulationViewProps {
  preferredMode: ExecutionMode;
  onOpenModule: (moduleId: string) => void;
}

type ExamTrack = 'rapid' | 'lab';
const EXAM_DURATIONS: Record<ExamTrack, number> = {
  rapid: 90 * 60,
  lab: 120 * 60,
};

export function ExamSimulationView({
  preferredMode,
  onOpenModule,
}: ExamSimulationViewProps) {
  const [examTrack, setExamTrack] = useState<ExamTrack>('rapid');
  const [phase, setPhase] = useState<'intro' | 'active' | 'report'>('intro');
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATIONS.rapid);
  const [engineMode, setEngineMode] = useState<ExecutionMode>(
    preferredMode === 'geany-local' ? 'auto' : preferredMode
  );
  const [codes, setCodes] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      [...EXAM_EXERCISES, ...LAB_PARZIALE_EXERCISES].map((ex) => [ex.id, ex.starterCode ?? ''])
    )
  );
  const [results, setResults] = useState<Record<string, EvaluationResult>>({});
  const [isRunning, setIsRunning] = useState(false);
  const [expandedReportSolutions, setExpandedReportSolutions] = useState<Record<string, boolean>>({});

  const activeExercises = examTrack === 'lab' ? LAB_PARZIALE_EXERCISES : EXAM_EXERCISES;

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const startExam = (track: ExamTrack = examTrack) => {
    const list = track === 'lab' ? LAB_PARZIALE_EXERCISES : EXAM_EXERCISES;
    setExamTrack(track);
    setCodes((prev) => ({
      ...prev,
      ...Object.fromEntries(list.map((ex) => [ex.id, ex.starterCode ?? ''])),
    }));
    setResults({});
    setExpandedReportSolutions({});
    setActiveIndex(0);
    setSecondsLeft(EXAM_DURATIONS[track]);
    setPhase('active');
  };

  const currentExamEx = activeExercises[activeIndex] ?? activeExercises[0];
  const currentResult = results[currentExamEx.id];

  const handleVerifyCurrent = async () => {
    setIsRunning(true);
    try {
      const res = await evaluateExercise(
        currentExamEx,
        { code: codes[currentExamEx.id] ?? '' },
        engineMode
      );
      setResults((prev) => ({
        ...prev,
        [currentExamEx.id]: res,
      }));
    } finally {
      setIsRunning(false);
    }
  };

  const handleFinishExam = () => {
    setPhase('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const passedCount = activeExercises.filter((ex) => results[ex.id]?.passed).length;

  if (phase === 'intro') {
    return (
      <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
              <ClipboardCheck className="h-4 w-4" />
              <span>Modalità Esame · Secondo Parziale di Fondamenti di Informatica</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
              Scegli il formato di simulazione d&apos;esame
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Puoi allenarti con i 5 quesiti rapidi per singolo argomento oppure affrontare una{' '}
              <strong className="text-slate-100">Prova Unica stile scheda di laboratorio</strong>{' '}
              con istruzioni dettagliate passo-passo e script Python finale. Suggerimenti e soluzioni restano bloccati fino alla consegna.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Mode 1: Rapid 5 questions */}
            <div className="rounded-xl border border-[#232E42] bg-[#0D121C] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-sky-400">Modalità 1 · Quesiti mirati</span>
                  <span className="font-mono text-slate-400 tabular-nums">90 min · 5 quesiti C</span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-100">
                  Simulazione Rapida per Argomento
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  5 esercizi indipendenti per verificare in 90 minuti tutti i pilastri del parziale:
                </p>
                <ul className="space-y-1 list-disc pl-4 text-xs text-slate-300">
                  {EXAM_EXERCISES.map((ex) => (
                    <li key={ex.id}>{ex.topicTag}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => startExam('rapid')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Inizia Simulazione Rapida (90:00)</span>
              </button>
            </div>

            {/* Mode 2: Lab sheet style */}
            <div className="rounded-xl border border-emerald-500/40 bg-[#0D161A] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-400">Modalità 2 · Stile schede del prof</span>
                  <span className="font-mono text-slate-400 tabular-nums">120 min · C + Python</span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-100">
                  Prova Stile Scheda di Laboratorio
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tracce realistiche con &ldquo;Istruzioni dettagliate&rdquo; numerate (stile Camminatori &amp; Roulette) più lo script Matplotlib finale:
                </p>
                <ul className="space-y-1 list-disc pl-4 text-xs text-slate-300">
                  {LAB_PARZIALE_EXERCISES.map((ex) => (
                    <li key={ex.id}>{ex.topicTag}</li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => startExam('lab')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Inizia Prova Stile Scheda (120:00)</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (phase === 'report') {
    const totalCount = activeExercises.length;
    const ratio = totalCount > 0 ? passedCount / totalCount : 0;
    const verdict =
      ratio >= 0.66
        ? {
            title: 'Pronta per il Secondo Parziale',
            color: 'text-emerald-300 border-emerald-500/40 bg-[#0F1E1C]',
            detail:
              'Ottimo risultato: padroneggi sintassi, memoria dinamica, file e statistiche. Rivedi eventuali dettagli nell’esercizio mancante.',
          }
        : ratio >= 0.34
        ? {
            title: 'Buona base, ripassa i moduli evidenziati',
            color: 'text-amber-300 border-amber-500/40 bg-[#1B1710]',
            detail:
              'Hai già superato alcuni punti chiave, ma ti conviene aprire la teoria ed esercitarti ancora negli argomenti falliti qui sotto prima dell’esame.',
          }
        : {
            title: 'Ripassa teoria ed esercizi guidati prima di ritentare',
            color: 'text-rose-300 border-rose-500/40 bg-[#1D1218]',
            detail:
              'Nessun problema: usa questo report per capire esattamente quale modulo ripassare partendo dalle guide teoriche.',
          };

    return (
      <main className="mx-auto max-w-[1140px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <section className={`rounded-xl border p-6 sm:p-8 space-y-4 ${verdict.color}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wide opacity-80">
                Report finale · {examTrack === 'lab' ? 'Prova Stile Scheda di Laboratorio' : 'Simulazione Rapida'}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                {verdict.title}
              </h1>
              <p className="text-sm text-slate-300 max-w-2xl">{verdict.detail}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B0F17]/80 px-6 py-4 text-center shrink-0">
              <div className="text-xs text-slate-400">Punteggio ottenuto</div>
              <div className="font-mono text-3xl font-bold text-slate-50 tabular-nums">
                {passedCount}/{totalCount}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startExam(examTrack)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#2A374E] bg-[#131A26] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Riprova questa prova da capo</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('intro')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#2A374E] bg-[#0B0F17] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              <span>Cambia formato simulazione</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Dettaglio per argomento e soluzioni commentate
          </h2>

          {activeExercises.map((ex, idx) => {
            const res = results[ex.id];
            const passed = Boolean(res?.passed);
            const openSol = Boolean(expandedReportSolutions[ex.id]);

            return (
              <div
                key={ex.id}
                className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-slate-400 tabular-nums">
                        Quesito {idx + 1}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-sky-400 font-medium">{ex.topicTag}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-100">
                      {ex.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {res
                        ? res.summary
                        : 'Non verificato durante la simulazione.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        passed ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {passed ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Superato
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          Da rivedere
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedReportSolutions((prev) => ({
                          ...prev,
                          [ex.id]: !prev[ex.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#182132] px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{openSol ? 'Nascondi soluzione' : 'Soluzione commentata'}</span>
                    </button>

                    {!passed && (
                      <button
                        type="button"
                        onClick={() => onOpenModule(ex.recommendedModuleId)}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
                      >
                        <span>Ripassa modulo</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {openSol && (
                  <div className="border-t border-[#1E293B] pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-7">
                      <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                        {ex.solutionCode}
                      </pre>
                    </div>
                    <div className="lg:col-span-5 space-y-3 text-xs text-slate-300">
                      <div className="font-semibold text-slate-100">Spiegazione passo passo</div>
                      <ol className="list-decimal pl-4 space-y-1.5 leading-relaxed">
                        {ex.whyItWorks.stepByStep.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                      <div className="font-semibold text-amber-300 pt-1">Errori da evitare</div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-400">
                        {ex.whyItWorks.commonMistakes.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8 space-y-5">
      {/* Top Exam Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#232E42] bg-[#131A26] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {activeExercises.map((ex, idx) => {
            const res = results[ex.id];
            const active = idx === activeIndex;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : res?.passed
                    ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : res
                    ? 'border border-rose-500/40 bg-rose-500/10 text-rose-300'
                    : 'border border-[#232E42] bg-[#0B0F17] text-slate-300 hover:text-white'
                }`}
              >
                <span className="font-mono tabular-nums">Q{idx + 1}</span>
                <span className="hidden md:inline">· {ex.topicTag}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums ${
              secondsLeft === 0
                ? 'border-amber-500/50 bg-amber-500/10 text-amber-300'
                : 'border-[#232E42] bg-[#0B0F17] text-slate-200'
            }`}
          >
            <Clock className="h-3.5 w-3.5 text-sky-400" />
            <span>{secondsLeft === 0 ? '00:00 (tempo scaduto)' : formattedTime}</span>
          </div>

          <button
            type="button"
            onClick={handleFinishExam}
            className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 cursor-pointer whitespace-nowrap"
          >
            Consegna e vedi report
          </button>
        </div>
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-amber-400">
                Quesito {activeIndex + 1} di {activeExercises.length} · {currentExamEx.topicTag}
              </div>
              <h1 className="font-display text-xl font-bold text-slate-50">
                {currentExamEx.title}
              </h1>
            </div>

            <div className="space-y-2 text-sm text-slate-300 leading-relaxed border-t border-[#1E293B] pt-3">
              {currentExamEx.description.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {(currentExamEx.sampleInput || currentExamEx.expectedOutputSummary) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#1E293B]">
                {currentExamEx.sampleInput && (
                  <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1">
                    <div className="text-[11px] font-medium text-slate-400">Input di esempio</div>
                    <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {currentExamEx.sampleInput}
                    </pre>
                  </div>
                )}
                {currentExamEx.expectedOutputSummary && (
                  <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1">
                    <div className="text-[11px] font-medium text-slate-400">Output atteso</div>
                    <pre className="font-mono text-xs text-emerald-300 whitespace-pre-wrap">
                      {currentExamEx.expectedOutputSummary}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {currentExamEx.testCases?.[0]?.virtualInputFiles && (
              <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1.5">
                <div className="text-[11px] font-medium text-sky-400">
                  File virtuale disponibile in esecuzione:
                </div>
                {Object.entries(currentExamEx.testCases[0].virtualInputFiles).map(
                  ([fname, content]) => (
                    <div key={fname} className="space-y-1">
                      <div className="font-mono text-xs text-slate-300">{fname}</div>
                      <pre className="font-mono text-xs text-slate-400 bg-[#131A26] p-2 rounded border border-[#1E293B]">
                        {content}
                      </pre>
                    </div>
                  )
                )}
              </div>
            )}
          </section>

          <div className="rounded-xl border border-[#232E42] bg-[#0F1520] p-4 text-xs text-slate-400">
            In modalità esame suggerimenti e soluzioni restano bloccati fino a quando premi{' '}
            <strong className="text-slate-200">Consegna e vedi report</strong>.
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-4">
            {currentExamEx.language === 'c' ? (
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1E293B]">
                <div className="text-xs text-slate-400">Motore di verifica</div>
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#232E42]">
                  {(
                    [
                      { id: 'auto', label: 'Auto (GCC + Sandbox)' },
                      { id: 'gcc-online', label: 'Solo GCC Online' },
                      { id: 'browser-sandbox', label: 'Sandbox Browser' },
                    ] as Array<{ id: ExecutionMode; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEngineMode(opt.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        engineMode === opt.id
                          ? 'bg-[#182132] text-sky-400 border border-[#2A374E]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pb-3 border-b border-[#1E293B] text-xs text-slate-400">
                Verifica sintattica &amp; comandi richiesti NumPy / Matplotlib
              </div>
            )}

            <CodeEditor
              value={codes[currentExamEx.id] ?? ''}
              onChange={(val) =>
                setCodes((prev) => ({ ...prev, [currentExamEx.id]: val }))
              }
              language={currentExamEx.language}
              onReset={() =>
                setCodes((prev) => ({
                  ...prev,
                  [currentExamEx.id]: currentExamEx.starterCode ?? '',
                }))
              }
              minHeightClass="min-h-[340px]"
            />

            <div className="flex items-center justify-end">
              <button
                type="button"
                disabled={isRunning}
                onClick={handleVerifyCurrent}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60 cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifica in corso...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>Verifica risposta</span>
                  </>
                )}
              </button>
            </div>
          </section>

          {currentResult && (() => {
            const isFormatOnly =
              !currentResult.passed &&
              currentResult.errorCategory === 'Quasi ci siamo (formattazione)';
            return (
            <section
              className={`rounded-xl border p-5 space-y-3 ${
                currentResult.passed
                  ? 'border-emerald-500/40 bg-[#0F1E1C]'
                  : isFormatOnly
                  ? 'border-amber-500/40 bg-[#1B1710]'
                  : 'border-rose-500/40 bg-[#1D1218]'
              }`}
            >
              <div className="flex items-start gap-3">
                {currentResult.passed ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : isFormatOnly ? (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                )}
                <div className="space-y-1">
                  <div className={`text-xs font-semibold ${currentResult.passed ? 'text-emerald-300' : isFormatOnly ? 'text-amber-300' : 'text-rose-300'}`}>
                    {currentResult.passed
                      ? 'Quesito superato'
                      : currentResult.errorCategory ?? 'Verifica fallita'}{' '}
                    · <span className="font-mono text-slate-400">{currentResult.engineLabel}</span>
                  </div>
                  <p className="text-sm text-slate-100">{currentResult.summary}</p>
                  {currentResult.feedbackDetail && (
                    <p className="text-xs text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span>{currentResult.feedbackDetail}</span>
                    </p>
                  )}
                </div>
              </div>

              {currentResult.compilerOutput && (
                <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 font-mono text-xs text-amber-200 whitespace-pre-wrap overflow-x-auto flex items-start gap-2">
                  <Terminal className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{currentResult.compilerOutput}</span>
                </pre>
              )}

              {currentResult.testResults && currentResult.testResults.length > 0 && (
                <div className="space-y-2">
                  {currentResult.testResults.map((tr) => (
                    <div
                      key={tr.testId}
                      className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-slate-200 font-medium">{tr.label}</span>
                        <span className={tr.passed ? 'text-emerald-400' : 'text-rose-400'}>
                          {tr.passed ? 'Superato' : 'Non superato'}
                        </span>
                      </div>
                      {!tr.passed && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
                          <div className="bg-[#131A26] p-2 rounded text-emerald-300">
                            Atteso: {tr.expectedStdout || '(vuoto)'}
                          </div>
                          <div className="bg-[#131A26] p-2 rounded text-rose-300">
                            Ottenuto: {tr.actualStdout || '(vuoto)'}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
            );
          })()}
        </div>
      </div>
    </main>
  );
}
