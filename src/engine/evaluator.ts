import {
  ErrorCategory,
  EvaluationResult,
  ExecutionMode,
  Exercise,
  TestCase,
  TestCaseResult,
} from '../types/curriculum';
import { executeInBrowserSandbox } from './cInterpreter';
import { cleanGccOutput, executeWithRemoteGcc, translateGccDiagnostics } from './gccAdapter';

function detectFormattingOnlyMismatch(
  results: TestCaseResult[]
): { summary: string; detail: string } | null {
  const failed = results.filter((r) => !r.passed);
  if (failed.length === 0) return null;

  const allMatchCompact = failed.every((r) => {
    const actCompact = normalizeOutput(r.actualStdout).replace(/\s+/g, '');
    const expCompact = normalizeOutput(r.expectedStdout).replace(/\s+/g, '');
    return actCompact.length > 0 && actCompact === expCompact;
  });
  if (!allMatchCompact) return null;

  const missingSeparators = failed.some((r) => {
    const actNorm = normalizeOutput(r.actualStdout);
    const expNorm = normalizeOutput(r.expectedStdout);
    return !/[\s\n]/.test(actNorm) && /[\s\n]/.test(expNorm);
  });

  if (missingSeparators) {
    return {
      summary:
        'Ci sei quasi! I numeri e i calcoli sono giusti, ma sono stampati attaccati perché manca \\n per andare a capo (o uno spazio) nella printf.',
      detail:
        'Errore solo di formattazione: prova ad aggiungere \\n per andare a capo (es. printf("%d\\n", ...)) oppure uno spazio.',
    };
  }
  return {
    summary:
      'Ci sei quasi! I valori stampati sono tutti esatti: controlla solo se devi andare a capo (\\n) oppure separarli con spazi.',
    detail:
      'Errore solo di formattazione: confronta "Output atteso" e "Output ottenuto" qui sotto per sistemare solo spazi o a capo.',
  };
}

export function normalizeOutput(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .trim();
}

export function compareOutputs(
  actualRaw: string,
  expectedRaw: string,
  numericTolerance?: number
): boolean {
  const actual = normalizeOutput(actualRaw);
  const expected = normalizeOutput(expectedRaw);
  if (actual === expected) return true;

  if (numericTolerance !== undefined) {
    const aNums = actual.match(/-?\d+(?:\.\d+)?/g);
    const eNums = expected.match(/-?\d+(?:\.\d+)?/g);
    if (aNums && eNums && aNums.length === eNums.length && aNums.length > 0) {
      const allClose = aNums.every((n, idx) => {
        const diff = Math.abs(parseFloat(n) - parseFloat(eNums[idx]));
        return diff <= numericTolerance;
      });
      if (allClose) {
        const stripNums = (s: string) => s.replace(/-?\d+(?:\.\d+)?/g, '#').replace(/\s+/g, ' ');
        if (stripNums(actual) === stripNums(expected)) return true;
      }
    }
  }
  return false;
}

export function stripCComments(source: string): string {
  let out = '';
  let i = 0;
  let inStr = false;
  let inChr = false;
  let inBlock = false;

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];
    if (inBlock) {
      if (ch === '*' && next === '/') {
        inBlock = false;
        i += 2;
      } else {
        if (ch === '\n') out += '\n';
        i++;
      }
      continue;
    }
    if (!inStr && !inChr && ch === '/' && next === '*') {
      inBlock = true;
      i += 2;
      continue;
    }
    if (!inStr && !inChr && ch === '/' && next === '/') {
      while (i < source.length && source[i] !== '\n') i++;
      continue;
    }
    if (ch === '"' && source[i - 1] !== '\\' && !inChr) {
      inStr = !inStr;
    } else if (ch === "'" && source[i - 1] !== '\\' && !inStr) {
      inChr = !inChr;
    }
    out += ch;
    i++;
  }
  return out;
}

function stripPythonCommentsAndCheckSyntax(source: string): {
  stripped: string;
  syntaxError?: string;
} {
  let out = '';
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  const stack: string[] = [];

  while (i < source.length) {
    const ch = source[i];
    if (inSingle) {
      if (ch === '\\' && i + 1 < source.length) {
        out += ch + source[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inSingle = false;
      else if (ch === '\n') {
        return { stripped: out, syntaxError: 'Stringa con apice singolo non chiusa prima di andare a capo.' };
      }
      out += ch;
      i++;
      continue;
    }
    if (inDouble) {
      if (ch === '\\' && i + 1 < source.length) {
        out += ch + source[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inDouble = false;
      else if (ch === '\n') {
        return { stripped: out, syntaxError: 'Stringa con virgolette doppie non chiusa prima di andare a capo.' };
      }
      out += ch;
      i++;
      continue;
    }

    if (ch === '#') {
      while (i < source.length && source[i] !== '\n') i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
    } else if (ch === '"') {
      inDouble = true;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch === ')' || ch === ']' || ch === '}') {
      const expected = ch === ')' ? '(' : ch === ']' ? '[' : '{';
      if (stack.pop() !== expected) {
        return { stripped: out, syntaxError: `Parentesi '${ch}' chiusa senza apertura corrispondente.` };
      }
    }
    out += ch;
    i++;
  }

  if (inSingle || inDouble) {
    return { stripped: out, syntaxError: 'C’è una stringa aperta e mai chiusa nello script Python.' };
  }
  if (stack.length > 0) {
    return { stripped: out, syntaxError: `C’è una parentesi '${stack[stack.length - 1]}' aperta e mai chiusa.` };
  }
  return { stripped: out };
}

function classifyError(
  errorType?: 'compile' | 'runtime' | 'timeout' | 'memory' | 'unsupported'
): ErrorCategory {
  switch (errorType) {
    case 'compile':
      return 'Errore di compilazione';
    case 'timeout':
      return 'Ciclo infinito o timeout';
    case 'memory':
      return 'Errore di memoria';
    default:
      return 'Output non corrispondente';
  }
}

export interface SubmissionPayload {
  code?: string;
  prediction?: string;
  selectedOption?: number;
  memoryAnswers?: number[];
  reorderedBlocks?: string[];
  geanyPastedOutput?: string;
  geanyPastedFileContent?: string;
}

export async function evaluateExercise(
  exercise: Exercise,
  payload: SubmissionPayload,
  mode: ExecutionMode
): Promise<EvaluationResult> {
  // 1. Conceptual multiple-choice
  if (exercise.type === 'concept') {
    const correct = payload.selectedOption === exercise.correctOptionIndex;
    return {
      passed: correct,
      engineUsed: 'static-check',
      engineLabel: 'Verifica concettuale',
      summary: correct
        ? 'Risposta esatta! Hai colto il concetto chiave.'
        : 'La risposta selezionata non è quella corretta. Rileggi il ragionamento e riprova.',
      errorCategory: correct ? undefined : 'Risposta non corretta',
    };
  }

  // 2. Output prediction
  if (exercise.type === 'predict') {
    const expected = exercise.expectedPrediction ?? '';
    const actual = payload.prediction ?? '';
    if (!actual.trim()) {
      return {
        passed: false,
        engineUsed: 'static-check',
        engineLabel: 'Verifica previsione output',
        summary: 'Scrivi prima l’output che ti aspetti di vedere sullo schermo.',
        errorCategory: 'Sintassi incompleta',
      };
    }
    const passed = compareOutputs(actual, expected, 0.01);
    return {
      passed,
      engineUsed: 'static-check',
      engineLabel: 'Verifica previsione output',
      summary: passed
        ? 'Previsione esatta! Hai tracciato correttamente l’esecuzione del programma.'
        : 'L’output previsto non coincide ancora con quello reale del programma.',
      errorCategory: passed ? undefined : 'Output non corrispondente',
      testResults: [
        {
          testId: 'predict-1',
          label: 'Output previsto',
          passed,
          stdin: exercise.sampleInput ?? '',
          expectedStdout: expected,
          actualStdout: actual,
        },
      ],
    };
  }

  // 3. Memory tracing
  if (exercise.type === 'memory') {
    const questions = exercise.memoryQuestions ?? [];
    const answers = payload.memoryAnswers ?? [];
    if (answers.length < questions.length || answers.some((a) => a < 0)) {
      return {
        passed: false,
        engineUsed: 'static-check',
        engineLabel: 'Verifica tracciamento memoria',
        summary: 'Rispondi a tutte le domande sullo stato della memoria prima di verificare.',
        errorCategory: 'Sintassi incompleta',
      };
    }
    const wrongIdx = questions.findIndex((q, i) => answers[i] !== q.correctIndex);
    const passed = wrongIdx === -1;
    return {
      passed,
      engineUsed: 'static-check',
      engineLabel: 'Verifica tracciamento memoria',
      summary: passed
        ? 'Tracciamento perfetto! Hai seguito correttamente indirizzi e puntatori.'
        : `Controlla meglio la domanda ${wrongIdx + 1}: osserva le frecce nel diagramma della memoria.`,
      errorCategory: passed ? undefined : 'Risposta non corretta',
    };
  }

  // 4. Instruction reordering
  if (exercise.type === 'reorder') {
    const expected = exercise.reorderBlocks ?? [];
    const actual = payload.reorderedBlocks ?? [];
    const passed =
      actual.length === expected.length &&
      expected.every((line, i) => normalizeOutput(actual[i] ?? '') === normalizeOutput(line));
    return {
      passed,
      engineUsed: 'static-check',
      engineLabel: 'Verifica ordine istruzioni',
      summary: passed
        ? 'Sequenza corretta! Il flusso logico delle istruzioni è nell’ordine giusto.'
        : 'L’ordine di alcune istruzioni non è ancora corretto. Controlla dichiarazioni, condizioni e chiusura dei blocchi.',
      errorCategory: passed ? undefined : 'Risposta non corretta',
    };
  }

  // 5. Python exercises (Modulo 6): comment-stripped token & syntax verification
  if (exercise.language === 'python') {
    const code = payload.code ?? '';
    if (!code.trim()) {
      return {
        passed: false,
        engineUsed: 'static-check',
        engineLabel: 'Verifica sintassi Python',
        summary: 'L’editor è vuoto. Scrivi o completa lo script Python prima di verificarlo.',
        errorCategory: 'Sintassi incompleta',
      };
    }
    if (code.includes('___')) {
      return {
        passed: false,
        engineUsed: 'static-check',
        engineLabel: 'Verifica sintassi Python',
        summary: 'Ci sono ancora segnaposti "___" da completare nel codice.',
        errorCategory: 'Sintassi incompleta',
      };
    }
    const { stripped, syntaxError } = stripPythonCommentsAndCheckSyntax(code);
    if (syntaxError) {
      return {
        passed: false,
        engineUsed: 'static-check',
        engineLabel: 'Verifica sintassi Python',
        summary: syntaxError,
        errorCategory: 'Errore di compilazione',
      };
    }

    const expectedTokens = exercise.pythonExpectedTokens ?? [];
    const normalizePy = (s: string) =>
      s.replace(/'/g, '"').replace(/\s+/g, '').replace(/numpy\./g, 'np.');
    const compactCode = normalizePy(stripped);
    const missing = expectedTokens.filter((tok) => !compactCode.includes(normalizePy(tok)));

    let reqFailure: string | undefined;
    if (exercise.requiredCodePatterns) {
      for (const req of exercise.requiredCodePatterns) {
        if (!req.pattern.test(stripped)) {
          reqFailure = req.message;
          break;
        }
      }
    }

    const passed = missing.length === 0 && !reqFailure;
    return {
      passed,
      engineUsed: 'static-check',
      engineLabel: 'Verifica codice Python (Controllo strutturale)',
      summary: passed
        ? 'Script Python valido! Tutti i comandi NumPy/Matplotlib richiesti sono al posto giusto.'
        : reqFailure ??
          'Mancano ancora alcuni elementi richiesti nello script Python (es. funzione di lettura, salvataggio o etichetta asse).',
      errorCategory: passed ? undefined : 'Output non corrispondente',
      feedbackDetail: passed
        ? undefined
        : reqFailure
        ? undefined
        : `Verifica di aver incluso correttamente: ${missing.slice(0, 2).join(', ')}`,
    };
  }

  // 6. C Code Exercises (write / complete / debug)
  const code = payload.code ?? '';
  if (!code.trim()) {
    return {
      passed: false,
      engineUsed: 'browser-sandbox',
      engineLabel: 'Controllo codice',
      summary: 'L’editor è vuoto. Scrivi o completa il programma C prima di verificarlo.',
      errorCategory: 'Sintassi incompleta',
    };
  }

  if (code.includes('___')) {
    return {
      passed: false,
      engineUsed: 'browser-sandbox',
      engineLabel: 'Controllo codice',
      summary: 'Hai lasciato dei segnaposti "___" da completare nel codice C.',
      errorCategory: 'Sintassi incompleta',
    };
  }

  const strippedC = stripCComments(code);
  if (exercise.requiredCodePatterns) {
    for (const req of exercise.requiredCodePatterns) {
      if (!req.pattern.test(strippedC)) {
        return {
          passed: false,
          engineUsed: 'static-check',
          engineLabel: 'Verifica requisiti didattici',
          summary: req.message,
          errorCategory: 'Risposta non corretta',
        };
      }
    }
  }

  // Geany Local Mode: compare pasted output from Geany against test case 0 (+ virtual file if any)
  if (mode === 'geany-local') {
    const pasted = payload.geanyPastedOutput ?? '';
    const tc = exercise.testCases?.[0];
    if (!tc) {
      return {
        passed: true,
        engineUsed: 'geany-local',
        engineLabel: 'Verifica manuale da Geany',
        summary: 'Esercizio segnato come verificato in locale con Geany.',
      };
    }
    if (!pasted.trim()) {
      return {
        passed: false,
        engineUsed: 'geany-local',
        engineLabel: 'Verifica output da Geany',
        summary: 'Incolla l’output ottenuto dal terminale di Geany per confrontarlo con il test atteso.',
        errorCategory: 'Sintassi incompleta',
      };
    }
    let passed = compareOutputs(pasted, tc.expectedStdout, tc.numericTolerance);
    if (passed && tc.expectedVirtualFile) {
      const fileContent = payload.geanyPastedFileContent ?? '';
      if (!fileContent.trim()) {
        return {
          passed: false,
          engineUsed: 'geany-local',
          engineLabel: 'Verifica output da Geany',
          summary: `Incolla anche il contenuto del file "${tc.expectedVirtualFile.filename}" generato dal tuo programma in locale.`,
          errorCategory: 'Sintassi incompleta',
        };
      }
      passed = compareOutputs(fileContent, tc.expectedVirtualFile.content, tc.numericTolerance);
      if (!passed) {
        return {
          passed: false,
          engineUsed: 'geany-local',
          engineLabel: 'Verifica file da Geany',
          summary: `L’output su schermo torna, ma il contenuto del file "${tc.expectedVirtualFile.filename}" non corrisponde a quello atteso.`,
          errorCategory: 'Output non corrispondente',
        };
      }
    }
    const geanyTestResult: TestCaseResult = {
      testId: tc.id,
      label: tc.label,
      passed,
      stdin: tc.stdin,
      expectedStdout: tc.expectedStdout,
      actualStdout: pasted,
    };
    const geanyFmt = passed ? null : detectFormattingOnlyMismatch([geanyTestResult]);
    return {
      passed,
      engineUsed: 'geany-local',
      engineLabel: 'Verifica output da Geany',
      summary: passed
        ? 'L’output copiato da Geany corrisponde al risultato atteso!'
        : geanyFmt
        ? geanyFmt.summary
        : 'L’output copiato da Geany differisce dal risultato atteso per il test di riferimento.',
      errorCategory: passed
        ? undefined
        : geanyFmt
        ? 'Quasi ci siamo (formattazione)'
        : 'Output non corrispondente',
      feedbackDetail: geanyFmt?.detail,
      testResults: [geanyTestResult],
    };
  }

  const testCases: TestCase[] = exercise.testCases ?? [
    {
      id: 'default',
      label: 'Test principale',
      stdin: exercise.sampleInput ?? '',
      expectedStdout: exercise.expectedOutputSummary ?? '',
    },
  ];

  const usesVirtualFiles = testCases.some(
    (t) => Boolean(t.virtualInputFiles) || Boolean(t.expectedVirtualFile)
  );

  // Try GCC Online first when mode === 'auto' (unless virtual .dat files are required) or mode === 'gcc-online'
  if ((mode === 'auto' && !usesVirtualFiles) || mode === 'gcc-online') {
    const firstProbe = await executeWithRemoteGcc(code, testCases[0].stdin);
    if (firstProbe.available) {
      if (!firstProbe.compiled) {
        const compilerOut = cleanGccOutput(firstProbe.compilerOutput || firstProbe.stderr);
        const friendlyHint = translateGccDiagnostics(compilerOut);
        return {
          passed: false,
          engineUsed: 'gcc-online',
          engineLabel: 'GCC Online (Compiler Explorer)',
          summary:
            friendlyHint ??
            'Il codice non compila con GCC. Controlla gli errori segnalati qui sotto.',
          errorCategory: 'Errore di compilazione',
          compilerOutput: compilerOut,
          feedbackDetail: friendlyHint
            ? 'Correggi il codice nel punto indicato qui sotto e premi di nuovo Verifica.'
            : undefined,
        };
      }

      const results: TestCaseResult[] = [];
      for (let i = 0; i < testCases.length; i++) {
        const tc = testCases[i];
        const exec = i === 0 ? firstProbe : await executeWithRemoteGcc(code, tc.stdin);
        if (!exec.available) {
          return {
            passed: false,
            engineUsed: 'gcc-online',
            engineLabel: 'GCC Online (Compiler Explorer)',
            summary: exec.errorMessage ?? 'Connessione interrotta durante i test.',
            errorCategory: 'Servizio non raggiungibile',
          };
        }
        const passed =
          exec.compiled &&
          exec.exitCode === 0 &&
          compareOutputs(exec.stdout, tc.expectedStdout, tc.numericTolerance);

        results.push({
          testId: tc.id,
          label: tc.label,
          passed,
          stdin: tc.stdin,
          expectedStdout: tc.expectedStdout,
          actualStdout: exec.stdout,
          stderr: exec.stderr || exec.compilerOutput,
        });
      }

      const allPassed = results.every((r) => r.passed);
      const fmtMismatch = allPassed ? null : detectFormattingOnlyMismatch(results);
      const gccWarningHint = cleanGccOutput(firstProbe.compilerOutput)
        ? translateGccDiagnostics(firstProbe.compilerOutput)
        : undefined;
      return {
        passed: allPassed,
        engineUsed: 'gcc-online',
        engineLabel: 'GCC Online (Compiler Explorer)',
        summary: allPassed
          ? `Tutti i ${results.length} test case sono stati superati con GCC reale!`
          : fmtMismatch
          ? fmtMismatch.summary
          : 'Il programma compila, ma alcuni test case producono un output diverso da quello atteso.',
        errorCategory: allPassed
          ? undefined
          : fmtMismatch
          ? 'Quasi ci siamo (formattazione)'
          : 'Output non corrispondente',
        compilerOutput: cleanGccOutput(firstProbe.compilerOutput) || undefined,
        testResults: results,
        feedbackDetail: allPassed
          ? undefined
          : fmtMismatch?.detail ?? gccWarningHint,
      };
    }

    if (mode === 'gcc-online') {
      return {
        passed: false,
        engineUsed: 'gcc-online',
        engineLabel: 'GCC Online (non raggiungibile)',
        summary:
          firstProbe.errorMessage ??
          'Il servizio GCC remoto non risponde. Puoi passare a "Sandbox Browser" o verificare con Geany.',
        errorCategory: 'Servizio non raggiungibile',
      };
    }
  }

  // Browser Sandbox execution
  const results: TestCaseResult[] = [];
  let lastVirtualFiles: Record<string, string> = {};
  let firstErrorType: 'compile' | 'runtime' | 'timeout' | 'memory' | 'unsupported' | undefined;
  let firstStderr = '';
  const allWarnings: string[] = [];

  for (const tc of testCases) {
    const res = executeInBrowserSandbox(code, tc.stdin, tc.virtualInputFiles);
    lastVirtualFiles = res.virtualFiles;
    allWarnings.push(...res.memoryWarnings);

    if (!res.success && !firstErrorType) {
      firstErrorType = res.errorType;
      firstStderr = res.stderr;
    }

    let outputMatches =
      res.success && compareOutputs(res.stdout, tc.expectedStdout, tc.numericTolerance);

    if (res.success && tc.expectedVirtualFile) {
      const actualFile = res.virtualFiles[tc.expectedVirtualFile.filename] ?? '';
      const fileMatches = compareOutputs(
        actualFile,
        tc.expectedVirtualFile.content,
        tc.numericTolerance
      );
      outputMatches = outputMatches && fileMatches;
    }

    results.push({
      testId: tc.id,
      label: tc.label,
      passed: outputMatches,
      stdin: tc.stdin,
      expectedStdout: tc.expectedStdout,
      actualStdout: res.stdout,
      stderr: res.stderr,
      virtualFiles: res.virtualFiles,
    });
  }

  const uniqueWarnings = Array.from(new Set(allWarnings));
  const hasMemoryWarnings = uniqueWarnings.length > 0;
  const allPassed = results.every((r) => r.passed) && !firstErrorType && !hasMemoryWarnings;
  const sandboxFmt =
    !allPassed && !firstErrorType && !hasMemoryWarnings
      ? detectFormattingOnlyMismatch(results)
      : null;

  return {
    passed: allPassed,
    engineUsed: 'browser-sandbox',
    engineLabel: usesVirtualFiles
      ? 'Sandbox C Locale (File Virtuali .dat)'
      : mode === 'auto'
      ? 'Sandbox C Locale (Fallback offline)'
      : 'Sandbox C Locale',
    summary: allPassed
      ? `Tutti i ${results.length} test case superati nella Sandbox C locale!`
      : firstErrorType === 'compile'
      ? firstStderr || 'Errore di sintassi o compilazione rilevato nel codice C.'
      : firstErrorType === 'timeout'
      ? 'Esecuzione interrotta: possibile ciclo infinito.'
      : firstErrorType === 'memory'
      ? 'Problema nell’uso di puntatori, memoria dinamica o file.'
      : hasMemoryWarnings
      ? 'Il risultato è giusto, ma il programma non ha liberato la memoria con free() o chiuso il file con fclose().'
      : sandboxFmt
      ? sandboxFmt.summary
      : 'Alcuni test case non producono ancora l’output o il file atteso.',
    errorCategory: allPassed
      ? undefined
      : hasMemoryWarnings && !firstErrorType
      ? 'Errore di memoria'
      : sandboxFmt
      ? 'Quasi ci siamo (formattazione)'
      : classifyError(firstErrorType),
    compilerOutput: firstStderr || undefined,
    testResults: results,
    virtualFilesCreated: lastVirtualFiles,
    feedbackDetail:
      uniqueWarnings.length > 0
        ? uniqueWarnings.join(' ')
        : sandboxFmt?.detail,
  };
}

