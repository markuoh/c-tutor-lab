import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Lock, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getExercisesByModule } from '../data/exercises';
import { ExerciseType, ModuleDefinition, ProgressState } from '../types/curriculum';
import { isExerciseUnlockedInModule } from '../utils/storage';

interface ModuleViewProps {
  modules: ModuleDefinition[];
  selectedModuleId: string;
  progress: ProgressState;
  onSelectModule: (moduleId: string) => void;
  onOpenExercise: (exerciseId: string) => void;
  onBackDashboard: () => void;
}

const TYPE_LABEL: Record<ExerciseType, string> = {
  write: 'Scrittura codice',
  complete: 'Completamento',
  predict: 'Previsione output',
  debug: 'Debugging',
  concept: 'Concetto',
  memory: 'Tracciamento memoria',
  reorder: 'Riordino istruzioni',
};

export function ModuleView({
  modules,
  selectedModuleId,
  progress,
  onSelectModule,
  onOpenExercise,
  onBackDashboard,
}: ModuleViewProps) {
  const mod = modules.find((m) => m.id === selectedModuleId) ?? modules[0];
  const exercises = getExercisesByModule(mod.id);
  const completedSet = new Set(progress.completedIds);
  const doneCount = exercises.filter((e) => completedSet.has(e.id)).length;
  const percent = exercises.length > 0 ? Math.round((doneCount / exercises.length) * 100) : 0;

  const [theoryOpen, setTheoryOpen] = useState(doneCount === 0);

  useEffect(() => {
    setTheoryOpen(doneCount === 0);
  }, [mod.id, doneCount]);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Breadcrumb + Module Selector Strip */}
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={onBackDashboard}
          className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Torna alla panoramica</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {modules.map((m) => {
            const active = m.id === mod.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectModule(m.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'bg-[#131A26] border border-[#232E42] text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                M{m.number} · {m.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Header */}
      <section className="rounded-xl border border-[#232E42] bg-[#131A26] p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs text-slate-400 font-mono tabular-nums">
              Modulo {mod.number} · Difficoltà {mod.difficulty} · {exercises.length}{' '}
              {exercises.length === 1 ? 'esercizio' : 'esercizi'}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
              {mod.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">{mod.description}</p>
            <div className="text-xs text-slate-400">
              Argomenti: {mod.topics.join(' · ')}
            </div>
          </div>

          <div className="min-w-[220px] space-y-2 rounded-lg border border-[#232E42] bg-[#0D121C] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Progresso modulo</span>
              <span className="font-mono font-semibold text-sky-400 tabular-nums">
                {doneCount}/{exercises.length} ({percent}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#182132]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  percent === 100 ? 'bg-emerald-500' : 'bg-sky-500'
                }`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible Quick Theory Guide */}
      {mod.theorySummary && (
        <section className="rounded-xl border border-[#232E42] bg-[#131A26] overflow-hidden">
          <button
            type="button"
            onClick={() => setTheoryOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#182132]/60 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-4 w-4 text-sky-400 shrink-0" />
              <div>
                <h2 className="font-display text-sm sm:text-base font-semibold text-slate-100">
                  Guida teorica rapida — Studia prima di iniziare
                </h2>
                <p className="text-xs text-slate-400">
                  Concetti essenziali, esempio commentato ed errori tipici da evitare in questo modulo
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 shrink-0">
              <span>{theoryOpen ? 'Nascondi teoria' : 'Apri teoria'}</span>
              {theoryOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>

          {theoryOpen && (
            <div className="border-t border-[#1E293B] p-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-lg border border-[#232E42] bg-[#0D121C] p-4 space-y-1.5">
                  <div className="text-xs font-semibold text-sky-400">Cos’è e a cosa serve</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {mod.theorySummary.overview}
                  </p>
                </div>
                <div className="rounded-lg border border-[#232E42] bg-[#0D121C] p-4 space-y-1.5">
                  <div className="text-xs font-semibold text-emerald-400">Quando e perché usarlo</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {mod.theorySummary.whenToUse}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-200">Concetti chiave</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {mod.theorySummary.keyConcepts.map((kc, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-[#232E42] bg-[#0D121C] p-3.5 space-y-1"
                    >
                      <div className="font-mono text-xs font-semibold text-sky-300">
                        {kc.label}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{kc.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-7 space-y-2">
                  <div className="text-xs font-semibold text-slate-200">
                    Esempio commentato: {mod.theorySummary.workedExample.title}
                  </div>
                  <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-4 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
                    {mod.theorySummary.workedExample.code}
                  </pre>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {mod.theorySummary.workedExample.explanation}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-lg border border-amber-500/30 bg-[#191614] p-4 space-y-2">
                  <div className="text-xs font-semibold text-amber-300">
                    Errori tipici da evitare
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-300 leading-relaxed">
                    {mod.theorySummary.watchOutFor.map((warn, idx) => (
                      <li key={idx}>{warn}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {mod.theorySummary.extraSections &&
                mod.theorySummary.extraSections.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-[#1E293B]">
                    <h3 className="text-xs font-semibold text-sky-400">
                      Approfondimenti pratici per i compiti di laboratorio
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {mod.theorySummary.extraSections.map((sec, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-[#232E42] bg-[#0D121C] p-4 space-y-2.5"
                        >
                          <div className="text-xs font-semibold text-slate-100">
                            {sec.title}
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                            {sec.content}
                          </p>
                          {sec.code && (
                            <pre className="rounded-lg border border-[#232E42] bg-[#0B0F17] p-3 font-mono text-[11.5px] text-slate-200 overflow-x-auto leading-relaxed">
                              {sec.code}
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </section>
      )}

      {/* Exercise Sequence List */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Percorso sequenziale del modulo
        </h2>

        <div className="divide-y divide-[#1E293B] rounded-xl border border-[#232E42] bg-[#131A26] overflow-hidden">
          {exercises.map((ex) => {
            const isCompleted = completedSet.has(ex.id);
            const isUnlocked = isExerciseUnlockedInModule(
              ex,
              exercises,
              progress.completedIds
            );
            const attempts = progress.attemptsByExercise[ex.id] || 0;

            return (
              <div
                key={ex.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 transition-colors ${
                  isUnlocked ? 'hover:bg-[#182132]/70' : 'opacity-60 bg-[#0E141F]'
                }`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums ${
                      isCompleted
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                        : isUnlocked
                        ? 'border-sky-500/40 bg-sky-500/10 text-sky-400'
                        : 'border-[#232E42] bg-[#0B0F17] text-slate-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : isUnlocked ? (
                      ex.order
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{TYPE_LABEL[ex.type]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ex.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{ex.xp} XP</span>
                      {attempts > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {attempts} {attempts === 1 ? 'tentativo' : 'tentativi'}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-slate-100">
                      {ex.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1">
                      {ex.learningObjective}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 sm:pl-4">
                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => onOpenExercise(ex.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isCompleted
                          ? 'border border-[#2A374E] bg-[#182132] text-slate-200 hover:border-slate-400'
                          : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <span>Rivedi</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Apri esercizio</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 whitespace-nowrap">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Completa il precedente</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
