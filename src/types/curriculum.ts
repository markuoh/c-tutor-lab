export type Difficulty = 'Base' | 'Intermedio' | 'Avanzato';

export type ExerciseType =
  | 'write'    // A. Scrittura del codice
  | 'complete' // B. Completamento del codice
  | 'predict'  // C. Previsione dell'output
  | 'debug'    // D. Debugging
  | 'concept'  // E. Comprensione concettuale
  | 'memory'   // F. Tracciamento della memoria
  | 'reorder'; // G. Riordino delle istruzioni

export type LanguageMode = 'c' | 'python';

export type ExecutionMode = 'auto' | 'gcc-online' | 'browser-sandbox' | 'geany-local';

export interface TestCase {
  id: string;
  label: string;
  stdin: string;
  expectedStdout: string;
  /** Optional tolerance for numeric outputs (e.g. floats) */
  numericTolerance?: number;
  /** Optional pre-existing virtual files for Modulo 5 (FILE* reading) */
  virtualInputFiles?: Record<string, string>;
  /** Optional expected generated file content for Modulo 5 (FILE* writing) */
  expectedVirtualFile?: {
    filename: string;
    content: string;
  };
}

export interface MemoryNode {
  id: string;
  name: string;
  type: string;
  address: string;
  value: string;
  zone: 'stack' | 'heap';
  pointsToId?: string | null; // target node id, null = NULL, undefined = non-pointer
  isFreed?: boolean;
  isUninitialized?: boolean;
}

export interface MemoryDiagramSpec {
  title: string;
  caption: string;
  nodes: MemoryNode[];
}

export interface MemoryTraceQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface PlotPreviewSeries {
  label: string;
  color: string;
  type: 'line' | 'scatter' | 'errorbar' | 'bar';
  points: Array<{ x: number; y: number; err?: number }>;
}

export interface PlotPreviewSpec {
  title: string;
  xLabel: string;
  yLabel: string;
  series: PlotPreviewSeries[];
}

export interface WhyItWorks {
  stepByStep: string[];
  keyStatements: Array<{ code: string; meaning: string }>;
  newConcepts?: string[];
  commonMistakes: string[];
  alternativeExample: {
    title: string;
    code: string;
    note: string;
  };
}

export interface CodeRequirement {
  pattern: RegExp;
  message: string;
}

export interface ModuleTheorySummary {
  overview: string;
  whenToUse: string;
  keyConcepts: Array<{ label: string; detail: string }>;
  workedExample: {
    title: string;
    code: string;
    explanation: string;
  };
  watchOutFor: string[];
  extraSections?: Array<{
    title: string;
    content: string;
    code?: string;
  }>;
}

export interface Exercise {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  type: ExerciseType;
  language: LanguageMode;
  difficulty: Difficulty;
  xp: number;
  description: string;
  learningObjective: string;
  starterCode?: string;
  /** Displayed code snippet for predict/concept/memory exercises */
  displayCode?: string;
  sampleInput?: string;
  expectedOutputSummary?: string;
  /** Used for write / complete / debug */
  testCases?: TestCase[];
  /** Structural patterns (checked on comment-stripped code) to ensure core learning goal is practiced */
  requiredCodePatterns?: CodeRequirement[];
  /** Used for predict */
  expectedPrediction?: string;
  /** Used for concept */
  conceptOptions?: string[];
  correctOptionIndex?: number;
  /** Used for memory */
  memoryDiagram?: MemoryDiagramSpec;
  memoryQuestions?: MemoryTraceQuestion[];
  /** Used for reorder */
  reorderBlocks?: string[]; // Given in correct order; UI deterministically shuffles per exercise id
  /** Used for Python/Simulation exercises (visual output preview) */
  plotPreview?: PlotPreviewSpec;
  /** For Modulo 6 Python completion/conceptual checks without C compiler */
  pythonExpectedTokens?: string[];
  /** Exactly 3 progressive hints */
  hints: [string, string, string];
  solutionCode: string;
  whyItWorks: WhyItWorks;
  commonErrorsSummary: string[];
  /** True for Modulo 8 final project where solution is explicitly gated */
  isCapstone?: boolean;
  /** Hint for Geany local testing */
  geanySupported?: boolean;
}

export interface ModuleDefinition {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  difficulty: Difficulty;
  topics: string[];
  isFinalProject?: boolean;
  theorySummary?: ModuleTheorySummary;
}

export interface TestCaseResult {
  testId: string;
  label: string;
  passed: boolean;
  stdin: string;
  expectedStdout: string;
  actualStdout: string;
  stderr?: string;
  virtualFiles?: Record<string, string>;
}

export type ErrorCategory =
  | 'Errore di compilazione'
  | 'Ciclo infinito o timeout'
  | 'Errore di memoria'
  | 'Quasi ci siamo (formattazione)'
  | 'Output non corrispondente'
  | 'Sintassi incompleta'
  | 'Risposta non corretta'
  | 'Servizio non raggiungibile';

export interface EvaluationResult {
  passed: boolean;
  engineUsed: 'gcc-online' | 'browser-sandbox' | 'geany-local' | 'static-check';
  engineLabel: string;
  summary: string;
  errorCategory?: ErrorCategory;
  compilerOutput?: string;
  testResults?: TestCaseResult[];
  virtualFilesCreated?: Record<string, string>;
  /** Helpful non-punitive message */
  feedbackDetail?: string;
}

export interface HistoryEntry {
  exerciseId: string;
  exerciseTitle: string;
  moduleId: string;
  completedAt: string; // ISO string
  attemptsUsed: number;
  xpEarned: number;
}

export interface ErrorRecord {
  lastCategory: ErrorCategory;
  lastMessage: string;
  wrongCount: number;
  updatedAt: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
}

export interface ProgressState {
  version: number;
  completedIds: string[];
  attemptsByExercise: Record<string, number>;
  draftsByExercise: Record<string, string>;
  hintsUsedByExercise: Record<string, number>;
  errorsByExercise?: Record<string, ErrorRecord>;
  lastExerciseId: string | null;
  xp: number;
  streakDays: number;
  studyDates: string[]; // YYYY-MM-DD local dates
  unlockedBadges: string[];
  history: HistoryEntry[];
  preferredExecutionMode: ExecutionMode;
}
