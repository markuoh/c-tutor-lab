export interface RemoteCompileResult {
  available: boolean;
  compiled: boolean;
  compilerOutput: string;
  stdout: string;
  stderr: string;
  exitCode: number;
  execTimeMs?: number;
  errorMessage?: string;
}

const GODBOLT_BASE = 'https://godbolt.org/api';
// Verified GCC C compiler IDs on Compiler Explorer (fallback probed dynamically if needed)
let cachedCCompilerId: string | null = 'cg142';

async function resolveCCompilerId(signal: AbortSignal): Promise<string> {
  if (cachedCCompilerId) return cachedCCompilerId;
  try {
    const res = await fetch(`${GODBOLT_BASE}/compilers/c`, {
      headers: { Accept: 'application/json' },
      signal,
    });
    if (res.ok) {
      const list = (await res.json()) as Array<{ id: string; name: string }>;
      const preferred =
        list.find((c) => /^cg14/.test(c.id)) ||
        list.find((c) => /^cg13/.test(c.id)) ||
        list.find((c) => c.id.startsWith('cg')) ||
        list[0];
      if (preferred?.id) {
        cachedCCompilerId = preferred.id;
        return preferred.id;
      }
    }
  } catch {
    // Keep default
  }
  return 'cg142';
}

function joinTextLines(lines: Array<{ text?: string }> | undefined): string {
  if (!Array.isArray(lines)) return '';
  return lines.map((l) => l.text ?? '').join('\n');
}

/**
 * Replaceable remote GCC execution adapter using Compiler Explorer public API.
 * Free, CORS-enabled, no API key required.
 * Note: Subject to public rate-limiting or network availability.
 */
export async function executeWithRemoteGcc(
  code: string,
  stdin: string,
  timeoutMs = 8000
): Promise<RemoteCompileResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const compilerId = await resolveCCompilerId(controller.signal);
    const payload = {
      source: code,
      options: {
        userArguments: '-std=c11 -Wall -Wextra -lm',
        compilerOptions: {
          executorRequest: true,
        },
        executeParameters: {
          args: '',
          stdin,
        },
        filters: {
          binary: false,
          execute: true,
        },
      },
    };

    const response = await fetch(`${GODBOLT_BASE}/compiler/${compilerId}/compile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (response.status === 404 && cachedCCompilerId === 'cg142') {
      cachedCCompilerId = null;
      const fallbackId = await resolveCCompilerId(controller.signal);
      const retry = await fetch(`${GODBOLT_BASE}/compiler/${fallbackId}/compile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!retry.ok) {
        return {
          available: false,
          compiled: false,
          compilerOutput: '',
          stdout: '',
          stderr: '',
          exitCode: -1,
          errorMessage: `Servizio GCC remoto non disponibile (HTTP ${retry.status}).`,
        };
      }
      return parseGodboltResponse(await retry.json());
    }

    if (!response.ok) {
      return {
        available: false,
        compiled: false,
        compilerOutput: '',
        stdout: '',
        stderr: '',
        exitCode: -1,
        errorMessage: `Servizio GCC remoto non disponibile (HTTP ${response.status}).`,
      };
    }

    const data = await response.json();
    return parseGodboltResponse(data);
  } catch (err) {
    const msg =
      err instanceof Error && err.name === 'AbortError'
        ? 'Timeout nella connessione al compilatore GCC remoto.'
        : 'Compilatore GCC remoto non raggiungibile (rete assente o blocco CORS).';
    return {
      available: false,
      compiled: false,
      compilerOutput: '',
      stdout: '',
      stderr: '',
      exitCode: -1,
      errorMessage: msg,
    };
  } finally {
    clearTimeout(timer);
  }
}

interface GodboltExecResponse {
  code?: number;
  stdout?: Array<{ text?: string }>;
  stderr?: Array<{ text?: string }>;
  buildResult?: {
    code?: number;
    stdout?: Array<{ text?: string }>;
    stderr?: Array<{ text?: string }>;
  };
  execResult?: {
    code?: number;
    didExecute?: boolean;
    stdout?: Array<{ text?: string }>;
    stderr?: Array<{ text?: string }>;
    execTime?: number;
  };
}

export function cleanGccOutput(raw: string): string {
  if (!raw) return '';
  return raw
    // Strip ANSI escape codes (both real ESC \x1b[...] and stripped bracket artifacts like [01m[K)
    .replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')
    .replace(/\[(?:[0-9]{1,2}(?:;[0-9]{1,2})*)?m\[K/g, '')
    .replace(/\[[0-9]{1,2}(?:;[0-9]{1,2})*m/g, '')
    .replace(/\[m(?=\s|$|['":\]])/g, '')
    .replace(/(-W[A-Za-z0-9-]+)\[K/g, '$1')
    .replace(/<source>:(\d+):(\d+):/g, 'Riga $1 (col. $2):')
    .replace(/<source>:(\d+):/g, 'Riga $1:')
    .replace(/<source>:/g, 'Nel tuo codice:')
    .trim();
}

function parseGodboltResponse(data: GodboltExecResponse): RemoteCompileResult {
  const buildCode = data.buildResult?.code ?? data.code ?? 0;
  const compilerStderr = joinTextLines(data.buildResult?.stderr ?? data.stderr);
  const compilerStdout = joinTextLines(data.buildResult?.stdout);
  const compilerOutput = cleanGccOutput(
    [compilerStdout, compilerStderr].filter(Boolean).join('\n')
  );

  // Check if execution actually happened
  if (data.execResult) {
    const didCompile = buildCode === 0 && data.execResult.didExecute !== false;
    const execStdout = joinTextLines(data.execResult.stdout);
    const execStderr = cleanGccOutput(joinTextLines(data.execResult.stderr));
    return {
      available: true,
      compiled: didCompile,
      compilerOutput,
      stdout: execStdout,
      stderr: execStderr,
      exitCode: data.execResult.code ?? buildCode,
      execTimeMs: data.execResult.execTime,
    };
  }

  // Fallback shape when build failed or execResult is flattened
  const compiled = buildCode === 0;
  return {
    available: true,
    compiled,
    compilerOutput,
    stdout: compiled ? joinTextLines(data.stdout) : '',
    stderr: compiled ? cleanGccOutput(joinTextLines(data.stderr)) : compilerOutput,
    exitCode: data.code ?? buildCode,
  };
}

export function translateGccDiagnostics(rawOutput: string): string | undefined {
  const compilerOutput = cleanGccOutput(rawOutput);
  if (!compilerOutput) return undefined;
  const hints: string[] = [];

  const didYouMeanMatch = compilerOutput.match(
    /implicit declaration of function '([^']+)'(?:;\s*did you mean '([^']+)')?/i
  );
  if (didYouMeanMatch) {
    const usedFn = didYouMeanMatch[1];
    const suggestedFn = didYouMeanMatch[2];
    if (usedFn === 'print' && (suggestedFn === 'printf' || !suggestedFn)) {
      hints.push(
        'Ehi, guarda che in C si usa printf, non print! print esiste in Python, ma in C per stampare devi scrivere printf(...).'
      );
    } else if (suggestedFn) {
      hints.push(
        `La funzione '${usedFn}' non esiste in C: forse volevi scrivere '${suggestedFn}'?`
      );
    } else if (/^(malloc|calloc|realloc|free|rand|srand|exit|abs)$/.test(usedFn)) {
      hints.push(
        `Hai usato '${usedFn}', ma manca #include <stdlib.h> in cima al programma.`
      );
    } else if (/^(sqrt|pow|fabs|sin|cos|exp|log)$/.test(usedFn)) {
      hints.push(
        `Hai usato '${usedFn}', ma manca #include <math.h> in cima al programma.`
      );
    } else {
      hints.push(
        `Stai chiamando '${usedFn}' prima che sia stata dichiarata sopra al main(), oppure ne hai scritto male il nome.`
      );
    }
  }

  if (/expected ';' before/i.test(compilerOutput)) {
    hints.push('Controlla la riga indicata o quella subito sopra: quasi certamente manca un punto e virgola `;`.');
  }
  if (/expected declaration or statement at end of input|expected '}'/i.test(compilerOutput)) {
    hints.push('Manca una parentesi graffa chiusa `}` da qualche parte nel blocco o nella funzione.');
  }
  const undeclaredMatch = compilerOutput.match(/'([^']+)' undeclared \(first use/i);
  if (undeclaredMatch) {
    hints.push(
      `La variabile '${undeclaredMatch[1]}' non è stata ancora dichiarata in questa funzione, oppure hai scritto male il nome.`
    );
  }
  const unusedMatch = compilerOutput.match(
    /(?:unused variable|unused parameter|variable '([^']+)' set but not used)[^']*(?:'([^']+)')?/i
  );
  if (unusedMatch) {
    const varName = unusedMatch[1] || unusedMatch[2];
    hints.push(
      varName
        ? `Hai dichiarato '${varName}' ma poi non la usi nei calcoli o nelle stampe (controlla di non averla ridichiarata per sbaglio dentro la funzione!).`
        : 'Hai dichiarato una variabile che non viene poi usata nei calcoli o nelle stampe.'
    );
  }
  if (/is used uninitialized/i.test(compilerOutput)) {
    hints.push('Stai leggendo una variabile prima di averle dato un valore iniziale (es. somma = 0; oppure hai dimenticato & nella chiamata).');
  }
  if (/format '%[a-z]+' expects argument of type '[^']+\*', but argument/i.test(compilerOutput)) {
    hints.push('In scanf serve l’indirizzo della variabile: controlla di aver messo `&` (oppure di non averlo messo per sbaglio su un puntatore!) e il tipo giusto (`%lf` per `double`).');
  }
  if (/too few arguments to function|too many arguments to function/i.test(compilerOutput)) {
    hints.push('Stai passando un numero diverso di argomenti rispetto a quelli richiesti dalla firma della funzione.');
  }
  if (/called object '[^']+' is not a function/i.test(compilerOutput)) {
    hints.push('Hai usato lo stesso nome sia per una variabile sia per una funzione: cambia uno dei due nomi.');
  }
  if (/lvalue required as left operand/i.test(compilerOutput)) {
    hints.push('Stai provando ad assegnare un valore a qualcosa che non è modificabile (es. `a + b = 5` o `arr = ...`).');
  }
  if (/conflicting types for/i.test(compilerOutput)) {
    hints.push('Il prototipo o il tipo restituito della funzione non coincide con la sua definizione.');
  }
  if (/warning:.*control reaches end of non-void function/i.test(compilerOutput)) {
    hints.push('Una funzione non `void` potrebbe terminare senza eseguire `return valore;`.');
  }

  return hints.length > 0 ? hints.slice(0, 2).join(' ') : undefined;
}


