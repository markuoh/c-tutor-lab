import { Trophy, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BreviarioView } from './components/BreviarioView';
import { DashboardView } from './components/DashboardView';
import { ExamSimulationView } from './components/ExamSimulationView';
import { ExerciseWorkspace } from './components/ExerciseWorkspace';
import { GeanyGuideView } from './components/GeanyGuideView';
import { ModuleView } from './components/ModuleView';
import { ProgressView } from './components/ProgressView';
import { AppRoute, TopBar } from './components/TopBar';
import { ALL_EXERCISES, getExerciseById, getExercisesByModule } from './data/exercises';
import { MODULES } from './data/modules';
import { ErrorCategory, ExecutionMode, Exercise, ProgressState } from './types/curriculum';
import {
  BADGE_DEFINITIONS,
  getNextRecommendedExercise,
  isExerciseUnlockedInModule,
  loadProgress,
  recordExerciseCompletion,
  recordFailedAttempt,
  resetProgress,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [route, setRoute] = useState<AppRoute>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('mod-0');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('m0-e1');
  const [newlyUnlockedBadgeId, setNewlyUnlockedBadgeId] = useState<string | null>(null);

  // Sync simple hash navigation for GitHub Pages back/forward support
  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash.replace(/^#\/?/, '');
      if (!h || h === 'dashboard') {
        setRoute('dashboard');
      } else if (h.startsWith('module/')) {
        const modId = h.slice('module/'.length);
        if (MODULES.some((m) => m.id === modId)) {
          setSelectedModuleId(modId);
          setRoute('module');
        }
      } else if (h.startsWith('exercise/')) {
        const exId = h.slice('exercise/'.length);
        const ex = getExerciseById(exId);
        if (ex) {
          const modExs = getExercisesByModule(ex.moduleId);
          const currentSaved = loadProgress();
          const unlocked = isExerciseUnlockedInModule(ex, modExs, currentSaved.completedIds);
          if (unlocked) {
            setSelectedModuleId(ex.moduleId);
            setSelectedExerciseId(ex.id);
            setRoute('exercise');
          } else {
            const firstUnlocked =
              modExs.find((mEx) =>
                isExerciseUnlockedInModule(mEx, modExs, currentSaved.completedIds) &&
                !currentSaved.completedIds.includes(mEx.id)
              ) ?? modExs[0];
            if (firstUnlocked) {
              setSelectedModuleId(firstUnlocked.moduleId);
              setSelectedExerciseId(firstUnlocked.id);
              setRoute('exercise');
            }
          }
        }
      } else if (h === 'breviario') {
        setRoute('breviario');
      } else if (h === 'exam') {
        setRoute('exam-sim');
      } else if (h === 'progress') {
        setRoute('progress');
      } else if (h === 'geany') {
        setRoute('geany-guide');
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const navigateTo = (nextRoute: AppRoute, hash?: string) => {
    setRoute(nextRoute);
    if (hash) {
      window.location.hash = hash;
    } else if (nextRoute === 'dashboard') {
      window.location.hash = 'dashboard';
    } else if (nextRoute === 'module') {
      window.location.hash = `module/${selectedModuleId}`;
    } else if (nextRoute === 'exercise') {
      window.location.hash = `exercise/${selectedExerciseId}`;
    } else if (nextRoute === 'breviario') {
      window.location.hash = 'breviario';
    } else if (nextRoute === 'exam-sim') {
      window.location.hash = 'exam';
    } else if (nextRoute === 'progress') {
      window.location.hash = 'progress';
    } else if (nextRoute === 'geany-guide') {
      window.location.hash = 'geany';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    navigateTo('module', `module/${moduleId}`);
  };

  const openExercise = (exerciseId: string) => {
    const ex = getExerciseById(exerciseId);
    if (!ex) return;
    setSelectedModuleId(ex.moduleId);
    setSelectedExerciseId(ex.id);
    setProgress((prev) => {
      const next = { ...prev, lastExerciseId: ex.id };
      saveProgress(next);
      return next;
    });
    navigateTo('exercise', `exercise/${ex.id}`);
  };

  const recommendedExercise = useMemo(
    () => getNextRecommendedExercise(MODULES, ALL_EXERCISES, progress),
    [progress]
  );

  const handleResumeStudy = () => {
    const target =
      (progress.lastExerciseId ? getExerciseById(progress.lastExerciseId) : null) ??
      recommendedExercise ??
      ALL_EXERCISES[0];
    if (target) {
      openExercise(target.id);
    }
  };

  const handleSaveDraft = (exerciseId: string, code: string) => {
    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        draftsByExercise: {
          ...prev.draftsByExercise,
          [exerciseId]: code,
        },
      };
      saveProgress(next);
      return next;
    });
  };

  const handleHintReveal = (exerciseId: string, level: number) => {
    setProgress((prev) => {
      const current = prev.hintsUsedByExercise[exerciseId] ?? 0;
      if (level <= current) return prev;
      const next: ProgressState = {
        ...prev,
        hintsUsedByExercise: {
          ...prev.hintsUsedByExercise,
          [exerciseId]: level,
        },
      };
      saveProgress(next);
      return next;
    });
  };

  const handleExecutionModeChange = (mode: ExecutionMode) => {
    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        preferredExecutionMode: mode,
      };
      saveProgress(next);
      return next;
    });
  };

  const handleExerciseSuccess = (exercise: Exercise) => {
    setProgress((prev) => {
      const prevBadges = new Set(prev.unlockedBadges);
      const next = recordExerciseCompletion(prev, exercise, ALL_EXERCISES);
      const added = next.unlockedBadges.find((b) => !prevBadges.has(b));
      if (added) {
        setNewlyUnlockedBadgeId(added);
      }
      return next;
    });
  };

  const handleExerciseFailure = (
    exerciseId: string,
    errorCategory?: ErrorCategory,
    summary?: string
  ) => {
    setProgress((prev) => recordFailedAttempt(prev, exerciseId, errorCategory, summary));
  };

  const handleImportProgress = (restored: ProgressState) => {
    saveProgress(restored);
    setProgress(restored);
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setNewlyUnlockedBadgeId(null);
  };

  const activeExercise =
    getExerciseById(selectedExerciseId) ?? ALL_EXERCISES[0];
  const activeModule =
    MODULES.find((m) => m.id === activeExercise.moduleId) ?? MODULES[0];

  const unlockedBadgeDef = newlyUnlockedBadgeId
    ? BADGE_DEFINITIONS.find((b) => b.id === newlyUnlockedBadgeId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100">
      <TopBar
        currentRoute={route}
        onNavigate={(r) => navigateTo(r)}
        onResumeStudy={handleResumeStudy}
        hasStarted={progress.completedIds.length > 0 || progress.lastExerciseId !== null}
      />

      {/* Badge Toast Notification */}
      {unlockedBadgeDef && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-emerald-500/50 bg-[#11201F] p-4 shadow-xl print:hidden">
          <div className="flex items-start gap-3">
            <Trophy className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1 flex-1">
              <div className="text-xs font-semibold text-emerald-300">
                Nuovo badge sbloccato!
              </div>
              <div className="font-display text-sm font-bold text-slate-100">
                {unlockedBadgeDef.title}
              </div>
              <p className="text-xs text-slate-300">{unlockedBadgeDef.description}</p>
            </div>
            <button
              type="button"
              aria-label="Chiudi avviso"
              onClick={() => setNewlyUnlockedBadgeId(null)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1">
        {route === 'dashboard' && (
          <DashboardView
            modules={MODULES}
            allExercises={ALL_EXERCISES}
            progress={progress}
            recommendedExercise={recommendedExercise}
            onOpenModule={openModule}
            onOpenExercise={openExercise}
            onOpenExamSim={() => navigateTo('exam-sim', 'exam')}
            onOpenBreviario={() => navigateTo('breviario', 'breviario')}
          />
        )}

        {route === 'module' && (
          <ModuleView
            modules={MODULES}
            selectedModuleId={selectedModuleId}
            progress={progress}
            onSelectModule={openModule}
            onOpenExercise={openExercise}
            onBackDashboard={() => navigateTo('dashboard')}
          />
        )}

        {route === 'exercise' && (
          <ExerciseWorkspace
            exercise={activeExercise}
            moduleDef={activeModule}
            progress={progress}
            onSaveDraft={handleSaveDraft}
            onHintReveal={handleHintReveal}
            onExecutionModeChange={handleExecutionModeChange}
            onSuccess={handleExerciseSuccess}
            onFailure={handleExerciseFailure}
            onBackToModule={openModule}
            onOpenExercise={openExercise}
          />
        )}

        {route === 'breviario' && <BreviarioView />}

        {route === 'exam-sim' && (
          <ExamSimulationView
            preferredMode={progress.preferredExecutionMode}
            onOpenModule={openModule}
          />
        )}

        {route === 'progress' && (
          <ProgressView
            progress={progress}
            modules={MODULES}
            allExercises={ALL_EXERCISES}
            onImportProgress={handleImportProgress}
            onResetAll={handleResetAll}
            onOpenExercise={openExercise}
          />
        )}

        {route === 'geany-guide' && <GeanyGuideView />}
      </div>

      {/* Quiet Footer */}
      <footer className="mt-12 border-t border-[#1C2536] bg-[#090D14] print:hidden">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 px-4 py-5 sm:px-6 lg:px-8 text-xs text-slate-500">
          <span>C Tutor Lab · Laboratorio didattico per Fondamenti di Informatica</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('geany-guide')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Guida Geany & Compilazione
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigateTo('progress')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Esporta / Importa Progressi
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
