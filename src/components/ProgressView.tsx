import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Flame,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
  Upload,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import {
  Exercise,
  ModuleDefinition,
  ProgressState,
} from '../types/curriculum';
import {
  BADGE_DEFINITIONS,
  exportProgressJson,
  getLevelInfo,
  parseImportedProgressJson,
} from '../utils/storage';

interface ProgressViewProps {
  progress: ProgressState;
  modules: ModuleDefinition[];
  allExercises: Exercise[];
  onImportProgress: (next: ProgressState) => void;
  onResetAll: () => void;
  onOpenExercise: (exerciseId: string) => void;
}

export function ProgressView({
  progress,
  modules,
  allExercises,
  onImportProgress,
  onResetAll,
  onOpenExercise,
}: ProgressViewProps) {
  const levelInfo = getLevelInfo(progress.xp);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalAttempts = Object.values(progress.attemptsByExercise).reduce(
    (acc, n) => acc + n,
    0
  );
  const completedSet = new Set(progress.completedIds);
  const unlockedBadgeSet = new Set(progress.unlockedBadges);

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'c-tutor-lab-progressi.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const validIds = new Set(allExercises.map((ex) => ex.id));
    const restored = parseImportedProgressJson(text, validIds);
    if (!restored) {
      setImportFeedback({
        ok: false,
        msg: 'File non valido. Assicurati di selezionare un file JSON esportato da C Tutor Lab.',
      });
    } else {
      onImportProgress(restored);
      setImportFeedback({
        ok: true,
        msg: `Progressi importati con successo (${restored.completedIds.length} esercizi completati).`,
      });
    }
    e.target.value = '';
  };

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
            Progressi personali e badge
          </h1>
          <p className="text-sm text-slate-400">
            Tutti i dati vengono salvati localmente sul tuo browser. Puoi esportarli in
            JSON per trasferirli su un altro dispositivo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg border border-[#232E42] bg-[#131A26] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-sky-400" />
            <span>Esporta JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#232E42] bg-[#131A26] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 text-emerald-400" />
            <span>Importa JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Azzera progressi</span>
          </button>
        </div>
      </header>

      {importFeedback && (
        <div
          className={`rounded-xl border p-4 text-sm ${
            importFeedback.ok
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
          }`}
        >
          {importFeedback.msg}
        </div>
      )}

      {/* Confirmation Banner/Modal for Reset (no window.confirm) */}
      {confirmReset && (
        <div className="rounded-xl border border-rose-500/40 bg-[#1F1218] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-100">
                Confermi di voler azzerare tutti i progressi?
              </div>
              <p className="text-xs text-slate-300">
                Verranno rimossi XP, badge, bozze salvate e cronologia da questo browser.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-rose-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-rose-400 cursor-pointer"
            >
              Sì, azzera tutto
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-[#232E42] bg-[#131A26] px-4 py-2 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
            >
              Annulla
            </button>
          </div>
        </div>
      )}

      {/* Personal Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Livello {levelInfo.level} · {levelInfo.title}</span>
          </div>
          <div className="font-mono text-2xl font-bold text-slate-100 tabular-nums">
            {progress.xp} XP
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            Prossimo livello a {levelInfo.nextLevelXp} XP
          </div>
        </div>

        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>Esercizi risolti</span>
          </div>
          <div className="font-mono text-2xl font-bold text-slate-100 tabular-nums">
            {progress.completedIds.length}/{allExercises.length}
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            {Math.round((progress.completedIds.length / allExercises.length) * 100)}% del
            percorso
          </div>
        </div>

        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>Serie di studio</span>
          </div>
          <div className="font-mono text-2xl font-bold text-slate-100 tabular-nums">
            {progress.streakDays} {progress.streakDays === 1 ? 'giorno' : 'giorni'}
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            {progress.studyDates.length} giorni totali attivi
          </div>
        </div>

        <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Trophy className="h-3.5 w-3.5 text-sky-400" />
            <span>Tentativi effettuati</span>
          </div>
          <div className="font-mono text-2xl font-bold text-slate-100 tabular-nums">
            {totalAttempts}
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            Badge sbloccati: {progress.unlockedBadges.length}/8
          </div>
        </div>
      </section>

      {/* Parziale Readiness by Module */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Prontezza per il Parziale (copertura per modulo)
          </h2>
          <span className="text-xs text-slate-400">
            Punta ad almeno l’80% su ogni modulo chiave prima dell’esame
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {modules.map((mod) => {
            const modExs = allExercises.filter((e) => e.moduleId === mod.id);
            const done = modExs.filter((e) => completedSet.has(e.id)).length;
            const pct = modExs.length > 0 ? Math.round((done / modExs.length) * 100) : 0;
            return (
              <div
                key={mod.id}
                className="rounded-xl border border-[#232E42] bg-[#131A26] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-200 truncate">
                    M{mod.number} · {mod.shortTitle}
                  </span>
                  <span className="font-mono text-slate-300 tabular-nums shrink-0">
                    {done}/{modExs.length} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0B0F17]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      pct >= 80 ? 'bg-emerald-500' : pct > 0 ? 'bg-sky-500' : 'bg-slate-700'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exercises with Errors to Review */}
      {(() => {
        const errorEntries = allExercises
          .map((ex) => {
            const err = progress.errorsByExercise?.[ex.id];
            const attempts = progress.attemptsByExercise[ex.id] || 0;
            const isCompleted = completedSet.has(ex.id);
            if (!err && !(attempts > 1 && !isCompleted)) return null;
            return { ex, err, attempts, isCompleted };
          })
          .filter((item): item is NonNullable<typeof item> => item !== null)
          .sort((a, b) => {
            if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
            return (b.err?.wrongCount ?? b.attempts) - (a.err?.wrongCount ?? a.attempts);
          })
          .slice(0, 8);

        if (errorEntries.length === 0) return null;

        return (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-100">
              Ripassa i tuoi errori
            </h2>
            <div className="divide-y divide-[#1E293B] rounded-xl border border-[#232E42] bg-[#131A26] overflow-hidden">
              {errorEntries.map(({ ex, err, attempts, isCompleted }) => {
                const mod = modules.find((m) => m.id === ex.moduleId);
                return (
                  <div
                    key={ex.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span>{mod ? `M${mod.number} · ${mod.shortTitle}` : ex.moduleId}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-300">
                          {err?.lastCategory ?? 'Tentativi multipli'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {err ? `${err.wrongCount} errori` : `${attempts} tentativi`}
                        </span>
                        {isCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-400">Poi risolto</span>
                          </>
                        )}
                      </div>
                      <div className="font-display text-sm font-semibold text-slate-100">
                        {ex.title}
                      </div>
                      {err?.lastMessage && (
                        <p className="text-xs text-slate-400 line-clamp-1">{err.lastMessage}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenExercise(ex.id)}
                      className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isCompleted ? 'Ripassa' : 'Riprova ora'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Obiettivi e Badge
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGE_DEFINITIONS.map((b) => {
            const unlocked = unlockedBadgeSet.has(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-xl border p-4 space-y-2 ${
                  unlocked
                    ? 'border-emerald-500/40 bg-[#111D1E]'
                    : 'border-[#232E42] bg-[#101622] opacity-70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-display text-sm font-semibold ${
                      unlocked ? 'text-emerald-300' : 'text-slate-300'
                    }`}
                  >
                    {b.title}
                  </span>
                  {unlocked ? (
                    <Trophy className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {unlocked ? b.description : b.criteriaText}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* History Table */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Cronologia esercizi completati
        </h2>

        {progress.history.length === 0 ? (
          <div className="rounded-xl border border-[#232E42] bg-[#131A26] p-8 text-center space-y-2">
            <p className="text-sm text-slate-300">
              Non hai ancora completato nessun esercizio.
            </p>
            <p className="text-xs text-slate-400">
              Appena completerai il primo esercizio, vedrai qui data, tentativi ed XP
              guadagnati.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#232E42] bg-[#131A26]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#232E42] bg-[#0E1420] text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Esercizio</th>
                  <th className="px-4 py-3 font-medium">Modulo</th>
                  <th className="px-4 py-3 font-medium text-right">Tentativi</th>
                  <th className="px-4 py-3 font-medium text-right">XP</th>
                  <th className="px-4 py-3 font-medium text-right">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]">
                {progress.history.map((item, idx) => {
                  const mod = modules.find((m) => m.id === item.moduleId);
                  return (
                    <tr
                      key={`${item.exerciseId}-${idx}`}
                      className="hover:bg-[#182132]/60 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onOpenExercise(item.exerciseId)}
                          className="font-medium text-sky-400 hover:underline text-left cursor-pointer"
                        >
                          {item.exerciseTitle}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {mod ? `M${mod.number} · ${mod.shortTitle}` : item.moduleId}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-300">
                        {item.attemptsUsed}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-emerald-400">
                        +{item.xpEarned}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-400">
                        {new Date(item.completedAt).toLocaleDateString('it-IT')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
