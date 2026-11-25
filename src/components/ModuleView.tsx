import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Play } from 'lucide-react';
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
