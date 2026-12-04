import {
  BadgeDefinition,
  ErrorCategory,
  ErrorRecord,
  ExecutionMode,
  Exercise,
  HistoryEntry,
  ModuleDefinition,
  ProgressState,
} from '../types/curriculum';

const STORAGE_KEY = 'c_tutor_lab_progress_v1';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-step',
    title: 'Primo Programma',
    description: 'Hai completato il tuo primo esercizio su C Tutor Lab.',
    criteriaText: 'Completa 1 esercizio qualsiasi',
  },
  {
    id: 'loop-master',
    title: 'Padrona dei Cicli',
    description: 'Hai completato tutti gli esercizi del Modulo 1 sui cicli.',
    criteriaText: 'Completa il Modulo 1',
  },
  {
    id: 'pointer-whisperer',
    title: 'Vista sulla Memoria',
    description: 'Hai padroneggiato indirizzi, dereferenziazione e puntatori.',
    criteriaText: 'Completa il Modulo 3',
  },
  {
    id: 'heap-architect',
    title: 'Zero Memory Leak',
    description: 'Hai completato il modulo sull’allocazione dinamica e free().',
    criteriaText: 'Completa il Modulo 4',
  },
  {
    id: 'data-pipeline',
    title: 'Dal C ai Grafici',
    description: 'Hai completato sia Gestione File che Python e Grafici.',
    criteriaText: 'Completa i Moduli 5 e 6',
  },
  {
    id: 'streak-3',
    title: 'Costanza di Studio',
    description: 'Hai studiato per almeno 3 giorni diversi.',
    criteriaText: 'Raggiungi una serie di 3 giorni',
  },
  {
    id: 'halfway-hero',
    title: 'Metà Percorso',
    description: 'Hai superato metà degli esercizi dell’intero programma.',
    criteriaText: 'Completa almeno metà degli esercizi',
  },
  {
    id: 'rocket-engineer',
    title: 'Ingegnere del Razzo',
    description: 'Hai completato l’esercizio integrato finale sul moto del razzo.',
    criteriaText: 'Completa il Modulo 8',
  },
];

export function getTodayLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const unique = Array.from(new Set(dates)).sort().reverse();
  const today = getTodayLocalDate();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(
    yesterdayDate.getMonth() + 1
  ).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  if (unique[0] !== today && unique[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  let current = new Date(unique[0] + 'T12:00:00');
  for (let i = 1; i < unique.length; i++) {
    const prev = new Date(current);
    prev.setDate(prev.getDate() - 1);
    const expectedStr = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(prev.getDate()).padStart(2, '0')}`;
    if (unique[i] === expectedStr) {
      streak++;
      current = prev;
    } else {
      break;
    }
  }
  return streak;
}

export function getDefaultProgress(): ProgressState {
  return {
    version: 1,
    completedIds: [],
    attemptsByExercise: {},
    draftsByExercise: {},
    hintsUsedByExercise: {},
    errorsByExercise: {},
    lastExerciseId: null,
    xp: 0,
    streakDays: 0,
    studyDates: [],
    unlockedBadges: [],
    history: [],
    preferredExecutionMode: 'auto',
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const defaults = getDefaultProgress();
    const studyDates = Array.isArray(parsed.studyDates)
      ? parsed.studyDates.filter((d): d is string => typeof d === 'string')
      : [];
    return {
      ...defaults,
      ...parsed,
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds.filter((id): id is string => typeof id === 'string')
        : [],
      attemptsByExercise:
        parsed.attemptsByExercise && typeof parsed.attemptsByExercise === 'object'
          ? parsed.attemptsByExercise
          : {},
      draftsByExercise:
        parsed.draftsByExercise && typeof parsed.draftsByExercise === 'object'
          ? parsed.draftsByExercise
          : {},
      hintsUsedByExercise:
        parsed.hintsUsedByExercise && typeof parsed.hintsUsedByExercise === 'object'
          ? parsed.hintsUsedByExercise
          : {},
      errorsByExercise:
        parsed.errorsByExercise && typeof parsed.errorsByExercise === 'object'
          ? parsed.errorsByExercise
          : {},
      studyDates,
      streakDays: computeStreak(studyDates),
      unlockedBadges: Array.isArray(parsed.unlockedBadges)
        ? parsed.unlockedBadges.filter((b): b is string => typeof b === 'string')
        : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      preferredExecutionMode: parsed.preferredExecutionMode || 'auto',
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgress(): ProgressState {
  const fresh = getDefaultProgress();
  saveProgress(fresh);
  return fresh;
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const thresholds = [
    { level: 1, xp: 0, title: 'Principiante C' },
    { level: 2, xp: 150, title: 'Esploratrice di Cicli' },
    { level: 3, xp: 400, title: 'Analista di Array' },
    { level: 4, xp: 750, title: 'Navigatrice di Puntatori' },
    { level: 5, xp: 1200, title: 'Architetta della Memoria' },
    { level: 6, xp: 1750, title: 'Ricercatrice Numerica' },
    { level: 7, xp: 2400, title: 'Pronta per il Parziale' },
  ];

  let current = thresholds[0];
  let next = thresholds[1];

  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i].xp) {
      current = thresholds[i];
      next = thresholds[i + 1] ?? {
        level: thresholds[i].level + 1,
        xp: thresholds[i].xp + 700,
        title: 'Maestra di Fondamenti',
      };
    }
  }

  const span = Math.max(1, next.xp - current.xp);
  const gained = Math.max(0, xp - current.xp);
  const progressPercent = Math.min(100, Math.round((gained / span) * 100));

  return {
    level: current.level,
    title: current.title,
    currentLevelXp: current.xp,
    nextLevelXp: next.xp,
    progressPercent,
  };
}

export function evaluateUnlockedBadges(
  state: ProgressState,
  allExercises: Exercise[]
): string[] {
  const completed = new Set(state.completedIds);
  const badges = new Set(state.unlockedBadges);

  const byModule = (modId: string) =>
    allExercises.filter((e) => e.moduleId === modId);
  const isModuleDone = (modId: string) => {
    const list = byModule(modId);
    return list.length > 0 && list.every((e) => completed.has(e.id));
  };

  if (completed.size >= 1) badges.add('first-step');
  if (isModuleDone('mod-1')) badges.add('loop-master');
  if (isModuleDone('mod-3')) badges.add('pointer-whisperer');
  if (isModuleDone('mod-4')) badges.add('heap-architect');
  if (isModuleDone('mod-5') && isModuleDone('mod-6')) badges.add('data-pipeline');
  if (state.streakDays >= 3 || state.studyDates.length >= 3) badges.add('streak-3');
  if (completed.size >= Math.ceil(allExercises.length / 2)) badges.add('halfway-hero');
  if (isModuleDone('mod-8')) badges.add('rocket-engineer');

  return Array.from(badges);
}

export function recordExerciseCompletion(
  prev: ProgressState,
  exercise: Exercise,
  allExercises: Exercise[]
): ProgressState {
  const alreadyCompleted = prev.completedIds.includes(exercise.id);
  const today = getTodayLocalDate();
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today];
  const streakDays = computeStreak(studyDates);

  const attempts = (prev.attemptsByExercise[exercise.id] || 0) + 1;
  const completedIds = alreadyCompleted
    ? prev.completedIds
    : [...prev.completedIds, exercise.id];

  const xpEarned = alreadyCompleted ? 0 : exercise.xp;
  const xp = prev.xp + xpEarned;

  const historyEntry: HistoryEntry = {
    exerciseId: exercise.id,
    exerciseTitle: exercise.title,
    moduleId: exercise.moduleId,
    completedAt: new Date().toISOString(),
    attemptsUsed: attempts,
    xpEarned,
  };

  const nextState: ProgressState = {
    ...prev,
    completedIds,
    attemptsByExercise: {
      ...prev.attemptsByExercise,
      [exercise.id]: attempts,
    },
    lastExerciseId: exercise.id,
    xp,
    studyDates,
    streakDays,
    history: alreadyCompleted ? prev.history : [historyEntry, ...prev.history].slice(0, 150),
  };

  nextState.unlockedBadges = evaluateUnlockedBadges(nextState, allExercises);
  saveProgress(nextState);
  return nextState;
}

export function recordFailedAttempt(
  prev: ProgressState,
  exerciseId: string,
  errorCategory?: ErrorCategory,
  errorMessage?: string
): ProgressState {
  const today = getTodayLocalDate();
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today];
  const prevErr = prev.errorsByExercise?.[exerciseId];
  const nextErrors: Record<string, ErrorRecord> = {
    ...(prev.errorsByExercise ?? {}),
    [exerciseId]: {
      lastCategory: errorCategory ?? 'Output non corrispondente',
      lastMessage: errorMessage ?? 'Verifica non superata',
      wrongCount: (prevErr?.wrongCount ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    },
  };
  const nextState: ProgressState = {
    ...prev,
    lastExerciseId: exerciseId,
    studyDates,
    streakDays: computeStreak(studyDates),
    attemptsByExercise: {
      ...prev.attemptsByExercise,
      [exerciseId]: (prev.attemptsByExercise[exerciseId] || 0) + 1,
    },
    errorsByExercise: nextErrors,
  };
  saveProgress(nextState);
  return nextState;
}

export function isExerciseUnlockedInModule(
  exercise: Exercise,
  moduleExercises: Exercise[],
  completedIds: string[]
): boolean {
  const sorted = [...moduleExercises].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((e) => e.id === exercise.id);
  if (idx <= 0) return true;
  const previous = sorted[idx - 1];
  return completedIds.includes(previous.id) || completedIds.includes(exercise.id);
}

export function getNextRecommendedExercise(
  modules: ModuleDefinition[],
  allExercises: Exercise[],
  progress: ProgressState
): Exercise | null {
  if (progress.lastExerciseId) {
    const last = allExercises.find((e) => e.id === progress.lastExerciseId);
    if (last && !progress.completedIds.includes(last.id)) {
      return last;
    }
    if (last) {
      const modList = allExercises
        .filter((e) => e.moduleId === last.moduleId)
        .sort((a, b) => a.order - b.order);
      const nextInMod = modList.find((e) => !progress.completedIds.includes(e.id));
      if (nextInMod) return nextInMod;
    }
  }

  for (const mod of modules) {
    const modList = allExercises
      .filter((e) => e.moduleId === mod.id)
      .sort((a, b) => a.order - b.order);
    const pending = modList.find((e) => !progress.completedIds.includes(e.id));
    if (pending) return pending;
  }

  return allExercises[0] ?? null;
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(
    {
      app: 'C Tutor Lab',
      exportedAt: new Date().toISOString(),
      progress: state,
    },
    null,
    2
  );
}

const VALID_MODES = new Set<ExecutionMode>([
  'auto',
  'gcc-online',
  'browser-sandbox',
  'geany-local',
]);

export function parseImportedProgressJson(
  raw: string,
  validExerciseIds?: Set<string>
): ProgressState | null {
  try {
    const parsed = JSON.parse(raw);
    const candidate = parsed?.progress ?? parsed;
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return null;
    if (!Array.isArray(candidate.completedIds)) return null;

    const defaults = getDefaultProgress();
    const studyDates = Array.isArray(candidate.studyDates)
      ? candidate.studyDates.filter(
          (d: unknown): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
        )
      : [];

    const rawCompleted = candidate.completedIds.filter(
      (x: unknown): x is string =>
        typeof x === 'string' && (!validExerciseIds || validExerciseIds.has(x))
    );
    const completedIds = Array.from(new Set<string>(rawCompleted));

    const sanitizeNumRecord = (obj: unknown): Record<string, number> => {
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
      const out: Record<string, number> = {};
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
          out[k] = v;
        }
      }
      return out;
    };

    const sanitizeStrRecord = (obj: unknown): Record<string, string> => {
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === 'string') out[k] = v;
      }
      return out;
    };

    const history: HistoryEntry[] = Array.isArray(candidate.history)
      ? candidate.history
          .filter(
            (item: unknown): item is HistoryEntry =>
              Boolean(item) &&
              typeof item === 'object' &&
              typeof (item as HistoryEntry).exerciseId === 'string' &&
              typeof (item as HistoryEntry).exerciseTitle === 'string' &&
              typeof (item as HistoryEntry).moduleId === 'string' &&
              typeof (item as HistoryEntry).completedAt === 'string' &&
              !Number.isNaN(Date.parse((item as HistoryEntry).completedAt)) &&
              typeof (item as HistoryEntry).attemptsUsed === 'number' &&
              typeof (item as HistoryEntry).xpEarned === 'number'
          )
          .slice(0, 150)
      : [];

    const errorsByExercise: Record<string, ErrorRecord> = {};
    if (
      candidate.errorsByExercise &&
      typeof candidate.errorsByExercise === 'object' &&
      !Array.isArray(candidate.errorsByExercise)
    ) {
      for (const [k, v] of Object.entries(candidate.errorsByExercise)) {
        if (
          v &&
          typeof v === 'object' &&
          typeof (v as ErrorRecord).lastCategory === 'string' &&
          typeof (v as ErrorRecord).lastMessage === 'string' &&
          typeof (v as ErrorRecord).wrongCount === 'number' &&
          typeof (v as ErrorRecord).updatedAt === 'string'
        ) {
          errorsByExercise[k] = v as ErrorRecord;
        }
      }
    }

    const modeCandidate = candidate.preferredExecutionMode;
    const preferredExecutionMode: ExecutionMode =
      typeof modeCandidate === 'string' && VALID_MODES.has(modeCandidate as ExecutionMode)
        ? (modeCandidate as ExecutionMode)
        : 'auto';

    const restored: ProgressState = {
      ...defaults,
      completedIds,
      attemptsByExercise: sanitizeNumRecord(candidate.attemptsByExercise),
      draftsByExercise: sanitizeStrRecord(candidate.draftsByExercise),
      hintsUsedByExercise: sanitizeNumRecord(candidate.hintsUsedByExercise),
      errorsByExercise,
      lastExerciseId:
        typeof candidate.lastExerciseId === 'string' &&
        (!validExerciseIds || validExerciseIds.has(candidate.lastExerciseId))
          ? candidate.lastExerciseId
          : null,
      xp:
        typeof candidate.xp === 'number' && Number.isFinite(candidate.xp)
          ? Math.max(0, Math.trunc(candidate.xp))
          : 0,
      studyDates,
      streakDays: computeStreak(studyDates),
      unlockedBadges: Array.isArray(candidate.unlockedBadges)
        ? candidate.unlockedBadges.filter((b: unknown): b is string => typeof b === 'string')
        : [],
      history,
      preferredExecutionMode,
    };
    return restored;
  } catch {
    return null;
  }
}
