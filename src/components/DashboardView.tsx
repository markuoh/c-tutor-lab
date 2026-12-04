import { ArrowRight, BookMarked, CheckCircle2, ClipboardCheck, Flame, Play, Sparkles, Trophy } from 'lucide-react';
import { getExercisesByModule } from '../data/exercises';
import { Exercise, ModuleDefinition, ProgressState } from '../types/curriculum';
import { getLevelInfo } from '../utils/storage';

interface DashboardViewProps {
  modules: ModuleDefinition[];
  allExercises: Exercise[];
  progress: ProgressState;
  recommendedExercise: Exercise | null;
  onOpenModule: (moduleId: string) => void;
  onOpenExercise: (exerciseId: string) => void;
  onOpenExamSim: () => void;
  onOpenBreviario: () => void;
}

export function DashboardView({
  modules,
  allExercises,
  progress,
  recommendedExercise,
  onOpenModule,
  onOpenExercise,
  onOpenExamSim,
  onOpenBreviario,
}: DashboardViewProps) {
  const completedSet = new Set(progress.completedIds);
  const totalCount = allExercises.length;
  const completedCount = progress.completedIds.length;
  const globalPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const levelInfo = getLevelInfo(progress.xp);

  const lastExercise = progress.lastExerciseId
    ? allExercises.find((e) => e.id === progress.lastExerciseId) ?? null
    : null;
  const continueTarget = lastExercise ?? recommendedExercise;
  const continueModule = continueTarget
    ? modules.find((m) => m.id === continueTarget.moduleId)
    : null;

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Hero & Continue Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#232E42] bg-[#131A26] p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Secondo Parziale · Fondamenti di Informatica</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{modules.length} Moduli</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalCount} Esercizi</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-50 max-w-2xl [text-wrap:balance]">
              Allenati in C passo dopo passo, con verifica immediata.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Esercizi brevi e guidati per costruire sicurezza su cicli, array,
              puntatori, allocazione dinamica, file e simulazioni numeriche fino
              al progetto finale sul moto del razzo.
            </p>
          </div>

          {/* Global Progress Bar */}
          <div className="mt-8 pt-6 border-t border-[#232E42] space-y-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium text-slate-300">
                Avanzamento complessivo
              </span>
              <span className="font-mono text-sm font-semibold text-sky-400 tabular-nums">
                {globalPercent}% ({completedCount}/{totalCount} completati)
              </span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-[#0B0F17] border border-[#1E293B]"
              role="progressbar"
              aria-valuenow={globalPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-sky-500 transition-all duration-300"
                style={{ width: `${globalPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Hero Card: Last Exercise / Continue + Personal KPIs */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#232E42] bg-[#131A26] p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-sky-400">
                {lastExercise ? 'Ultimo esercizio affrontato' : 'Prossimo passo consigliato'}
              </span>
              {continueTarget && completedSet.has(continueTarget.id) && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Completato
                </span>
              )}
            </div>

            {continueTarget ? (
              <div className="space-y-1.5">
                <p className="text-xs text-slate-400">
                  {continueModule?.shortTitle} · Esercizio {continueTarget.order} ·{' '}
                  {continueTarget.difficulty}
                </p>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-100">
                  {continueTarget.title}
                </h2>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {continueTarget.learningObjective}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-300">
                Hai completato tutti gli esercizi disponibili!
              </p>
            )}

            {continueTarget && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenExercise(continueTarget.id)}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{lastExercise ? 'Continua esercizio' : 'Inizia ora'}</span>
                </button>
              </div>
            )}
          </div>

          {/* 3 compact KPI metrics */}
          <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#232E42]">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                <span>Livello {levelInfo.level}</span>
              </div>
              <div className="font-mono text-lg font-semibold text-slate-100 tabular-nums">
                {progress.xp} XP
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>Serie studio</span>
              </div>
              <div className="font-mono text-lg font-semibold text-slate-100 tabular-nums">
                {progress.streakDays} {progress.streakDays === 1 ? 'giorno' : 'giorni'}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Trophy className="h-3.5 w-3.5 text-emerald-400" />
                <span>Badge</span>
              </div>
              <div className="font-mono text-lg font-semibold text-slate-100 tabular-nums">
                {progress.unlockedBadges.length}/8
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Simulation Callout */}
      <section className="rounded-xl border border-[#232E42] bg-[#111927] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <ClipboardCheck className="h-5 w-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
          <div className="space-y-0.5">
            <div className="font-display text-sm sm:text-base font-semibold text-slate-100">
              Simulazione Secondo Parziale (90 min · 5 esercizi misti)
            </div>
            <p className="text-xs text-slate-400">
              Metti alla prova la tua preparazione reale senza suggerimenti su matrici, puntatori, malloc/free, file e deviazione standard.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBreviario}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2A374E] bg-[#182132] px-4 py-2 text-xs font-semibold text-sky-300 hover:border-sky-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Apri Breviario</span>
          </button>
          <button
            type="button"
            onClick={onOpenExamSim}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Avvia simulazione esame</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-100">
              Moduli del percorso
            </h2>
            <p className="text-sm text-slate-400">
              Tutti i moduli sono aperti: scegli l’argomento da ripassare. Dentro ogni
              modulo gli esercizi si sbloccano in sequenza.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const modExercises = getExercisesByModule(mod.id);
            const modTotal = modExercises.length;
            const modDone = modExercises.filter((e) => completedSet.has(e.id)).length;
            const modPercent = modTotal > 0 ? Math.round((modDone / modTotal) * 100) : 0;
            const isCompleted = modTotal > 0 && modDone === modTotal;
            const statusLabel = isCompleted
              ? 'Completato'
              : modDone > 0
              ? 'In corso'
              : 'Da iniziare';

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenModule(mod.id)}
                className={`group text-left flex flex-col justify-between rounded-xl border p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  mod.isFinalProject
                    ? 'border-sky-500/40 bg-[#141E2E] hover:border-sky-400'
                    : 'border-[#232E42] bg-[#131A26] hover:border-slate-500'
                }`}
              >
                <div className="space-y-3">
                  {/* Quiet 1-line kicker metadata with separators */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400 font-mono tabular-nums">
                      Modulo {mod.number} · {modTotal}{' '}
                      {modTotal === 1 ? 'esercizio' : 'esercizi'} · {mod.difficulty}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium whitespace-nowrap shrink-0 ${
                        isCompleted
                          ? 'text-emerald-400'
                          : modDone > 0
                          ? 'text-sky-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {isCompleted && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {statusLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold text-slate-100 group-hover:text-sky-300 transition-colors">
                    {mod.title.replace(/^Modulo \d+ — /, '')}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1F293B] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-300 tabular-nums">
                      {modDone}/{modTotal} completati
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-sky-400 group-hover:translate-x-0.5 transition-transform">
                      <span>{modDone > 0 && !isCompleted ? 'Continua' : 'Apri modulo'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0B0F17]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isCompleted ? 'bg-emerald-500' : 'bg-sky-500'
                      }`}
                      style={{ width: `${modPercent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
