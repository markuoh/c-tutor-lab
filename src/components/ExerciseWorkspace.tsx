import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  Loader2,
  Play,
  Terminal,
  X,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import { getAdjacentExercises } from '../data/exercises';
import { evaluateExercise } from '../engine/evaluator';
import {
  ErrorCategory,
  EvaluationResult,
  ExecutionMode,
  Exercise,
  ExerciseType,
  ModuleDefinition,
  ProgressState,
} from '../types/curriculum';
import { BreviarioContent } from './BreviarioView';
import { CodeEditor } from './CodeEditor';
import { MemoryVisualizer } from './MemoryVisualizer';
import { PlotVisualizer } from './PlotVisualizer';

interface ExerciseWorkspaceProps {
  exercise: Exercise;
  moduleDef: ModuleDefinition;
  progress: ProgressState;
  onSaveDraft: (exerciseId: string, code: string) => void;
  onHintReveal: (exerciseId: string, level: number) => void;
  onExecutionModeChange: (mode: ExecutionMode) => void;
  onSuccess: (exercise: Exercise) => void;
  onFailure: (
    exerciseId: string,
    errorCategory?: ErrorCategory,
    summary?: string
  ) => void;
  onBackToModule: (moduleId: string) => void;
  onOpenExercise: (exerciseId: string) => void;
}

const TYPE_LABEL: Record<ExerciseType, string> = {
  write: 'Scrittura codice',
  complete: 'Completamento codice',
  predict: 'Previsione output',
  debug: 'Debugging',
  concept: 'Comprensione concettuale',
  memory: 'Tracciamento memoria',
  reorder: 'Riordino istruzioni',
};

function deterministicShuffle(blocks: string[], seedId: string): string[] {
  const arr = [...blocks];
  let hash = 0;
  for (let i = 0; i < seedId.length; i++) {
    hash = (hash * 31 + seedId.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Ensure it's not accidentally already identical when length > 1
  if (arr.length > 1 && arr.every((v, idx) => v === blocks[idx])) {
    const tmp = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = tmp;
  }
  return arr;
}

function FormattedProse({ text }: { text: string }) {
  const paragraphs = text.split('\n');
  const renderInline = (line: string) => {
    const tokens = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith('`') && tok.endsWith('`')) {
        return (
          <code
            key={i}
            className="rounded bg-[#182132] border border-[#2A374E] px-1.5 py-0.5 font-mono text-[12.5px] text-sky-300"
          >
            {tok.slice(1, -1)}
          </code>
        );
      }
      if (tok.startsWith('**') && tok.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-100">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{tok}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-2 text-sm text-slate-300 leading-relaxed">
      {paragraphs.map((p, idx) =>
        p.trim() === '' ? (
          <div key={idx} className="h-1" />
        ) : (
          <p key={idx}>{renderInline(p)}</p>
        )
      )}
    </div>
  );
}

export function ExerciseWorkspace({
  exercise,
  moduleDef,
  progress,
  onSaveDraft,
  onHintReveal,
  onExecutionModeChange,
  onSuccess,
  onFailure,
  onBackToModule,
  onOpenExercise,
}: ExerciseWorkspaceProps) {
  const isAlreadyCompleted = progress.completedIds.includes(exercise.id);
  const { prev, next } = getAdjacentExercises(exercise);

  // Workbench states reset cleanly when exercise.id changes
  const initialCode =
    progress.draftsByExercise[exercise.id] ?? exercise.starterCode ?? '';
  const [code, setCode] = useState(initialCode);
  const [prediction, setPrediction] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | undefined>(undefined);
  const [memoryAnswers, setMemoryAnswers] = useState<number[]>(() =>
    (exercise.memoryQuestions ?? []).map(() => -1)
  );
  const [reorderedBlocks, setReorderedBlocks] = useState<string[]>(() =>
    exercise.reorderBlocks
      ? deterministicShuffle(exercise.reorderBlocks, exercise.id)
      : []
  );
  const [geanyPastedOutput, setGeanyPastedOutput] = useState('');
  const [geanyPastedFileContent, setGeanyPastedFileContent] = useState('');

  const [revealedHints, setRevealedHints] = useState<number>(
    progress.hintsUsedByExercise[exercise.id] ?? 0
  );
  const [showSolution, setShowSolution] = useState(false);
  const [solutionConfirm, setSolutionConfirm] = useState(false);
  const [whyOpen, setWhyOpen] = useState(isAlreadyCompleted);
  const [isRunning, setIsRunning] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [justSolved, setJustSolved] = useState(false);
  const [copiedGeany, setCopiedGeany] = useState(false);
  const [breviarioOpen, setBreviarioOpen] = useState(false);

  useEffect(() => {
    setCode(progress.draftsByExercise[exercise.id] ?? exercise.starterCode ?? '');
    setPrediction('');
    setSelectedOption(undefined);
    setMemoryAnswers((exercise.memoryQuestions ?? []).map(() => -1));
    setReorderedBlocks(
      exercise.reorderBlocks
        ? deterministicShuffle(exercise.reorderBlocks, exercise.id)
        : []
    );
    setGeanyPastedOutput('');
    setGeanyPastedFileContent('');
    setRevealedHints(progress.hintsUsedByExercise[exercise.id] ?? 0);
    setShowSolution(false);
    setSolutionConfirm(false);
    setWhyOpen(progress.completedIds.includes(exercise.id));
    setEvaluation(null);
    setJustSolved(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    onSaveDraft(exercise.id, nextCode);
  };

  const handleResetCode = () => {
    const starter = exercise.starterCode ?? '';
    setCode(starter);
    onSaveDraft(exercise.id, starter);
    setEvaluation(null);
  };

  const handleRevealNextHint = () => {
    const nextLevel = Math.min(3, revealedHints + 1);
    setRevealedHints(nextLevel);
    onHintReveal(exercise.id, nextLevel);
  };

  const handleVerify = async () => {
    setIsRunning(true);
    setJustSolved(false);
    try {
      const res = await evaluateExercise(
        exercise,
        {
          code,
          prediction,
          selectedOption,
          memoryAnswers,
          reorderedBlocks,
          geanyPastedOutput,
          geanyPastedFileContent,
        },
        progress.preferredExecutionMode
      );
      setEvaluation(res);
      if (res.passed) {
        onSuccess(exercise);
        setJustSolved(true);
        setWhyOpen(true);
      } else {
        onFailure(exercise.id, res.errorCategory, res.summary);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const moveBlock = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= reorderedBlocks.length) return;
    const copy = [...reorderedBlocks];
    const tmp = copy[index];
    copy[index] = copy[target];
    copy[target] = tmp;
    setReorderedBlocks(copy);
  };

  const copyForGeany = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedGeany(true);
      setTimeout(() => setCopiedGeany(false), 1800);
    } catch {
      // Ignore
    }
  };

  const sampleVirtualInputFiles = useMemo(() => {
    const first = exercise.testCases?.find((t) => t.virtualInputFiles);
    return first?.virtualInputFiles ?? null;
  }, [exercise.testCases]);

  const isCodeType =
    exercise.type === 'write' ||
    exercise.type === 'complete' ||
    exercise.type === 'debug';

  const attempts = progress.attemptsByExercise[exercise.id] || 0;
  const hintTitles = [
    'Suggerimento 1 · Concetto',
    'Suggerimento 2 · Parte da controllare',
    'Suggerimento 3 · Spiegazione dettagliata',
  ];

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8 space-y-5">
      {/* Exercise Subheader */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onBackToModule(moduleDef.id)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{moduleDef.shortTitle}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono text-slate-300 tabular-nums">
              Esercizio {exercise.order}
            </span>
            <span aria-hidden="true">·</span>
            <span>{TYPE_LABEL[exercise.type]}</span>
            <span aria-hidden="true">·</span>
            <span>{exercise.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{exercise.xp} XP</span>
            {attempts > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tentativi: {attempts}</span>
              </>
            )}
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
            {exercise.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isAlreadyCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mr-2">
              <CheckCircle2 className="h-4 w-4" />
              Completato
            </span>
          )}
          <button
            type="button"
            onClick={() => setBreviarioOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#182132] px-3 py-2 text-xs font-medium text-sky-300 hover:border-sky-400 cursor-pointer whitespace-nowrap"
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Breviario</span>
          </button>
          {prev && (
            <button
              type="button"
              onClick={() => onOpenExercise(prev.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#232E42] bg-[#131A26] px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Precedente</span>
            </button>
          )}
          {next && (isAlreadyCompleted || justSolved) && (
            <button
              type="button"
              onClick={() => onOpenExercise(next.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 cursor-pointer whitespace-nowrap"
            >
              <span>Successivo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Split IDE Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PANE: Problem Statement, Visualizers, Hints, WhyItWorks, Solution */}
        <div className="lg:col-span-5 space-y-5">
          {/* Task description */}
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-sky-400">
                Obiettivo didattico
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {exercise.learningObjective}
              </p>
            </div>

            <div className="pt-3 border-t border-[#1E293B]">
              <FormattedProse text={exercise.description} />
            </div>

            {(exercise.sampleInput || exercise.expectedOutputSummary) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#1E293B]">
                {exercise.sampleInput !== undefined && exercise.sampleInput !== '' && (
                  <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1">
                    <div className="text-[11px] font-medium text-slate-400">
                      Input di esempio (stdin)
                    </div>
                    <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {exercise.sampleInput}
                    </pre>
                  </div>
                )}
                {exercise.expectedOutputSummary && (
                  <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1">
                    <div className="text-[11px] font-medium text-slate-400">
                      Output atteso
                    </div>
                    <pre className="font-mono text-xs text-emerald-300 whitespace-pre-wrap">
                      {exercise.expectedOutputSummary}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* Pre-populated virtual .dat files for Modulo 5 */}
            {sampleVirtualInputFiles && (
              <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-sky-400">
                  <FileText className="h-3.5 w-3.5" />
                  <span>File virtuale già presente per il test</span>
                </div>
                {Object.entries(sampleVirtualInputFiles).map(([fname, content]) => (
                  <div key={fname} className="space-y-1">
                    <div className="font-mono text-xs text-slate-300">{fname}</div>
                    <pre className="font-mono text-xs text-slate-400 bg-[#131A26] p-2 rounded border border-[#1E293B] overflow-x-auto">
                      {content}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Conceptual Memory Visualizer (Modulo 3 & 4) */}
          {exercise.memoryDiagram && (
            <MemoryVisualizer diagram={exercise.memoryDiagram} />
          )}

          {/* Plot Preview (Modulo 6, 7, 8) */}
          {exercise.plotPreview && <PlotVisualizer spec={exercise.plotPreview} />}

          {/* Progressive 3-Level Hints */}
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-400" />
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  Suggerimenti progressivi ({revealedHints}/3)
                </h3>
              </div>

              {revealedHints < 3 && (
                <button
                  type="button"
                  onClick={handleRevealNextHint}
                  className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {revealedHints === 0
                    ? 'Chiedi suggerimento'
                    : `Livello ${revealedHints + 1}`}
                </button>
              )}
            </div>

            {revealedHints === 0 ? (
              <p className="text-xs text-slate-400">
                Prova prima da sola. Se ti blocchi puoi sbloccare un suggerimento alla
                volta senza penalità.
              </p>
            ) : (
              <div className="space-y-2.5">
                {exercise.hints.slice(0, revealedHints).map((hint, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#232E42] bg-[#0D121C] p-3 space-y-1"
                  >
                    <div className="text-[11px] font-semibold text-amber-300">
                      {hintTitles[idx]}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{hint}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Post-Completion or Revealed Solution "Perché funziona" */}
          {(isAlreadyCompleted || justSolved || showSolution) && (
            <section className="rounded-xl border border-emerald-500/30 bg-[#111D1E] overflow-hidden">
              <button
                type="button"
                onClick={() => setWhyOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer hover:bg-emerald-500/5 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <h3 className="font-display text-sm font-semibold text-emerald-300">
                    Perché funziona
                  </h3>
                </div>
                {whyOpen ? (
                  <ChevronUp className="h-4 w-4 text-emerald-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-emerald-400" />
                )}
              </button>

              {whyOpen && (
                <div className="border-t border-emerald-500/20 px-5 py-4 space-y-4 text-xs text-slate-300">
                  <div className="space-y-1.5">
                    <div className="font-semibold text-slate-100">
                      Ragionamento passo per passo
                    </div>
                    <ol className="list-decimal pl-4 space-y-1 text-slate-300 leading-relaxed">
                      {exercise.whyItWorks.stepByStep.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-semibold text-slate-100">
                      Istruzioni fondamentali
                    </div>
                    <div className="space-y-1.5">
                      {exercise.whyItWorks.keyStatements.map((ks, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-2.5"
                        >
                          <code className="font-mono text-[12px] text-sky-300">
                            {ks.code}
                          </code>
                          <p className="mt-1 text-slate-400">{ks.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {exercise.whyItWorks.newConcepts &&
                    exercise.whyItWorks.newConcepts.length > 0 && (
                      <div className="space-y-1">
                        <div className="font-semibold text-slate-100">
                          Concetti nuovi da ricordare
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300">
                          {exercise.whyItWorks.newConcepts.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                  <div className="space-y-1">
                    <div className="font-semibold text-slate-100">Errori comuni</div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-400">
                      {exercise.whyItWorks.commonMistakes.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-semibold text-slate-100">
                      Esempio alternativo: {exercise.whyItWorks.alternativeExample.title}
                    </div>
                    <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 font-mono text-[12px] text-slate-200 overflow-x-auto">
                      {exercise.whyItWorks.alternativeExample.code}
                    </pre>
                    <p className="text-slate-400">
                      {exercise.whyItWorks.alternativeExample.note}
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Explicit Opt-in Full Solution Reveal (NEVER shown by default) */}
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-400">
                Soluzione di riferimento
              </span>

              {(exercise.isCapstone || attempts === 0) &&
              !isAlreadyCompleted &&
              !justSolved &&
              !showSolution ? (
                solutionConfirm ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowSolution(true);
                        setWhyOpen(true);
                      }}
                      className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400 cursor-pointer"
                    >
                      Conferma: mostra soluzione
                    </button>
                    <button
                      type="button"
                      onClick={() => setSolutionConfirm(false)}
                      className="rounded-lg border border-[#232E42] px-2.5 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                    >
                      Annulla
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSolutionConfirm(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#182132] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>
                      {exercise.isCapstone
                        ? 'Mostra soluzione finale'
                        : 'Mostra soluzione completa'}
                    </span>
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !showSolution;
                    setShowSolution(nextVal);
                    if (nextVal) setWhyOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A374E] bg-[#182132] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  {showSolution ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Nascondi soluzione</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Mostra soluzione completa</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {solutionConfirm && !showSolution && (
              <p className="text-xs text-amber-300">
                {exercise.isCapstone
                  ? 'Questo è il progetto integrato finale: prova almeno a impostarlo prima di guardare la soluzione.'
                  : 'Fai almeno 1 tentativo (o sblocca un suggerimento) prima di guardare la soluzione, così fissi meglio il ragionamento.'}
              </p>
            )}

            {showSolution && (
              <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3.5 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                {exercise.solutionCode}
              </pre>
            )}
          </section>
        </div>

        {/* RIGHT PANE: Interactive Workbench + Verification + Output Console */}
        <div className="lg:col-span-7 space-y-5">
          <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-4">
            {/* Engine selector for executable C exercises */}
            {isCodeType && exercise.language === 'c' && (
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1E293B]">
                <div className="text-xs text-slate-400">Motore di verifica</div>
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#232E42]">
                  {(
                    [
                      { id: 'auto', label: 'Auto (GCC + Sandbox)' },
                      { id: 'gcc-online', label: 'Solo GCC Online' },
                      { id: 'browser-sandbox', label: 'Sandbox Browser' },
                      { id: 'geany-local', label: 'Verifica da Geany' },
                    ] as Array<{ id: ExecutionMode; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onExecutionModeChange(opt.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        progress.preferredExecutionMode === opt.id
                          ? 'bg-[#182132] text-sky-400 border border-[#2A374E]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 1. Code Editor Workbench (write / complete / debug) */}
            {isCodeType && (
              <CodeEditor
                value={code}
                onChange={handleCodeChange}
                language={exercise.language}
                onReset={handleResetCode}
                minHeightClass={exercise.isCapstone ? 'min-h-[380px]' : 'min-h-[290px]'}
              />
            )}

            {/* Geany Local Verification Box */}
            {isCodeType &&
              exercise.language === 'c' &&
              progress.preferredExecutionMode === 'geany-local' && (
                <div className="rounded-xl border border-sky-500/30 bg-[#0D1522] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-sky-300">
                      Workflow locale con Geany
                    </div>
                    <button
                      type="button"
                      onClick={copyForGeany}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#2A374E] bg-[#182132] px-2.5 py-1 text-xs text-slate-200 hover:border-sky-400 cursor-pointer"
                    >
                      {copiedGeany ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedGeany ? 'Codice copiato!' : 'Copia codice per Geany'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    1. Copia il codice in Geany, compila (F9) ed esegui (F5).{' '}
                    {exercise.testCases?.[0]?.stdin
                      ? `Inserisci questo input: "${exercise.testCases[0].stdin}".`
                      : 'Questo esercizio non richiede input da tastiera.'}
                    <br />
                    2. Incolla qui sotto l’output stampato dal terminale di Geany e premi
                    &ldquo;Verifica soluzione&rdquo;.
                  </p>
                  <textarea
                    value={geanyPastedOutput}
                    onChange={(e) => setGeanyPastedOutput(e.target.value)}
                    rows={3}
                    placeholder="Incolla qui l'output ottenuto in Geany..."
                    className="w-full rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                  {exercise.testCases?.[0]?.expectedVirtualFile && (
                    <div className="space-y-1.5 pt-1">
                      <label className="block text-xs text-sky-300">
                        Incolla anche il contenuto generato nel file{' '}
                        <code className="font-mono">
                          {exercise.testCases[0].expectedVirtualFile.filename}
                        </code>
                        :
                      </label>
                      <textarea
                        value={geanyPastedFileContent}
                        onChange={(e) => setGeanyPastedFileContent(e.target.value)}
                        rows={3}
                        placeholder={`Incolla qui il contenuto di ${exercise.testCases[0].expectedVirtualFile.filename}...`}
                        className="w-full rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

            {/* 2. Output Prediction Workbench */}
            {exercise.type === 'predict' && (
              <div className="space-y-4">
                {exercise.displayCode && (
                  <pre className="rounded-xl border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-[13px] text-slate-200 overflow-x-auto leading-relaxed">
                    {exercise.displayCode}
                  </pre>
                )}
                <div className="space-y-1.5">
                  <label
                    htmlFor="predict-output"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Scrivi esattamente cosa stampa il programma:
                  </label>
                  <textarea
                    id="predict-output"
                    value={prediction}
                    onChange={(e) => setPrediction(e.target.value)}
                    rows={4}
                    placeholder="Esempio: 10 20"
                    className="w-full rounded-xl border border-[#232E42] bg-[#0B0F17] p-3.5 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 3. Concept Multiple Choice Workbench */}
            {exercise.type === 'concept' && (
              <div className="space-y-4">
                {exercise.displayCode && (
                  <pre className="rounded-xl border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-[13px] text-slate-200 overflow-x-auto leading-relaxed">
                    {exercise.displayCode}
                  </pre>
                )}
                <div className="space-y-2.5">
                  {(exercise.conceptOptions ?? []).map((opt, idx) => {
                    const selected = selectedOption === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOption(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'border-sky-400 bg-sky-500/10 text-slate-50'
                            : 'border-[#232E42] bg-[#0D121C] text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${
                            selected
                              ? 'border-sky-400 bg-sky-400 text-slate-950 font-bold'
                              : 'border-slate-600 text-slate-400'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. Memory Tracing Workbench */}
            {exercise.type === 'memory' && (
              <div className="space-y-4">
                {exercise.displayCode && (
                  <pre className="rounded-xl border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-[13px] text-slate-200 overflow-x-auto leading-relaxed">
                    {exercise.displayCode}
                  </pre>
                )}
                <div className="space-y-4">
                  {(exercise.memoryQuestions ?? []).map((mq, qIdx) => (
                    <div
                      key={qIdx}
                      className="rounded-xl border border-[#232E42] bg-[#0D121C] p-4 space-y-2.5"
                    >
                      <div className="text-xs font-semibold text-slate-200">
                        {qIdx + 1}. {mq.prompt}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {mq.options.map((opt, oIdx) => {
                          const chosen = memoryAnswers[qIdx] === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => {
                                const copy = [...memoryAnswers];
                                copy[qIdx] = oIdx;
                                setMemoryAnswers(copy);
                              }}
                              className={`rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors cursor-pointer ${
                                chosen
                                  ? 'border-sky-400 bg-sky-500/15 text-sky-200 font-semibold'
                                  : 'border-[#232E42] bg-[#131A26] text-slate-300 hover:border-slate-500'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Instruction Reorder Workbench */}
            {exercise.type === 'reorder' && (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-400">
                  Usa le frecce per spostare le istruzioni dall’alto verso il basso
                  nell’ordine corretto:
                </p>
                <div className="space-y-2">
                  {reorderedBlocks.map((line, idx) => (
                    <div
                      key={`${idx}-${line}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#232E42] bg-[#0D121C] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-slate-500 tabular-nums w-4">
                          {idx + 1}.
                        </span>
                        <code className="font-mono text-xs sm:text-[13px] text-slate-200 truncate">
                          {line}
                        </code>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          aria-label="Sposta su"
                          disabled={idx === 0}
                          onClick={() => moveBlock(idx, -1)}
                          className="rounded border border-[#232E42] bg-[#182132] p-1.5 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Sposta giù"
                          disabled={idx === reorderedBlocks.length - 1}
                          onClick={() => moveBlock(idx, 1)}
                          className="rounded border border-[#232E42] bg-[#182132] p-1.5 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Verify Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-xs text-slate-400">
                {exercise.language === 'python'
                  ? 'Verifica strutturale sintassi NumPy / Matplotlib'
                  : isCodeType
                  ? 'I test case vengono eseguiti realmente con timeout anti-loop.'
                  : 'Ricevi un feedback immediato sulla tua risposta.'}
              </div>

              <button
                type="button"
                disabled={isRunning}
                onClick={handleVerify}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Esecuzione in corso...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>Verifica soluzione</span>
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Evaluation Console & Feedback */}
          {evaluation && (() => {
            const isFormatOnly =
              !evaluation.passed &&
              evaluation.errorCategory === 'Quasi ci siamo (formattazione)';
            return (
            <motion.section
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`rounded-xl border p-5 space-y-4 ${
                evaluation.passed
                  ? 'border-emerald-500/40 bg-[#0F1E1C]'
                  : isFormatOnly
                  ? 'border-amber-500/40 bg-[#1B1710]'
                  : 'border-rose-500/40 bg-[#1D1218]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  {evaluation.passed ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : isFormatOnly ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          evaluation.passed
                            ? 'text-emerald-300'
                            : isFormatOnly
                            ? 'text-amber-300'
                            : 'text-rose-300'
                        }`}
                      >
                        {evaluation.passed
                          ? 'Soluzione corretta'
                          : evaluation.errorCategory ?? 'Verifica fallita'}
                      </span>
                      <span className="text-slate-500" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400 font-mono">
                        {evaluation.engineLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-100 leading-relaxed">{evaluation.summary}</p>
                    {evaluation.feedbackDetail && (
                      <p className="text-xs text-amber-300 flex items-center gap-1.5 pt-1">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        <span>{evaluation.feedbackDetail}</span>
                      </p>
                    )}
                  </div>
                </div>

                {evaluation.passed && next && (
                  <button
                    type="button"
                    onClick={() => onOpenExercise(next.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Prossimo esercizio</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Compiler output if any */}
              {evaluation.compilerOutput && (
                <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Diagnostica compilatore / esecuzione</span>
                  </div>
                  <pre className="font-mono text-xs text-amber-200 whitespace-pre-wrap overflow-x-auto">
                    {evaluation.compilerOutput}
                  </pre>
                </div>
              )}

              {/* Per-test case results */}
              {evaluation.testResults && evaluation.testResults.length > 0 && (
                <div className="space-y-2.5">
                  {evaluation.testResults.map((tr) => (
                    <div
                      key={tr.testId}
                      className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-200">{tr.label}</span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            tr.passed ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {tr.passed ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Superato
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5" />
                              Non superato
                            </>
                          )}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div>
                          <div className="text-[11px] text-slate-500 mb-1">
                            Output atteso
                          </div>
                          <pre className="rounded bg-[#131A26] p-2 font-mono text-emerald-300 whitespace-pre-wrap">
                            {tr.expectedStdout || '(vuoto)'}
                          </pre>
                        </div>
                        <div>
                          <div className="text-[11px] text-slate-500 mb-1">
                            Output ottenuto
                          </div>
                          <pre
                            className={`rounded bg-[#131A26] p-2 font-mono whitespace-pre-wrap ${
                              tr.passed ? 'text-slate-200' : 'text-rose-300'
                            }`}
                          >
                            {tr.actualStdout || '(vuoto)'}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Virtual .dat files created (Modulo 5) */}
              {evaluation.virtualFilesCreated &&
                Object.keys(evaluation.virtualFilesCreated).length > 0 && (
                  <div className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-sky-400">
                      <FileText className="h-3.5 w-3.5" />
                      <span>Contenuto file virtuali (.dat)</span>
                    </div>
                    {Object.entries(evaluation.virtualFilesCreated).map(
                      ([filename, content]) => (
                        <div key={filename} className="space-y-1">
                          <div className="font-mono text-xs text-slate-300">
                            {filename}
                          </div>
                          <pre className="rounded bg-[#131A26] p-2 font-mono text-xs text-slate-200 overflow-x-auto">
                            {content || '(file vuoto)'}
                          </pre>
                        </div>
                      )
                    )}
                  </div>
                )}
            </motion.section>
            );
          })()}
        </div>
      </div>

      {/* Quick Breviario Modal / Slide-over (non-destructive) */}
      {breviarioOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Breviario rapido C e Python"
        >
          <div className="relative flex h-full w-full max-w-3xl flex-col border-l border-[#232E42] bg-[#0B0F17] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#232E42] bg-[#131A26] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <BookMarked className="h-4 w-4 text-sky-400" />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-100">
                    Breviario rapido C &amp; Python
                  </h2>
                  <p className="text-xs text-slate-400">
                    Consulta le regole senza perdere il codice che stai scrivendo
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBreviarioOpen(false)}
                aria-label="Chiudi Breviario"
                className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <BreviarioContent compact />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
