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

function parseGodboltResponse(data: GodboltExecResponse): RemoteCompileResult {
  const buildCode = data.buildResult?.code ?? data.code ?? 0;
  const compilerStderr = joinTextLines(data.buildResult?.stderr ?? data.stderr);
  const compilerStdout = joinTextLines(data.buildResult?.stdout);
  const compilerOutput = [compilerStdout, compilerStderr].filter(Boolean).join('\n').trim();

  // Check if execution actually happened
  if (data.execResult) {
    const didCompile = buildCode === 0 && data.execResult.didExecute !== false;
    const execStdout = joinTextLines(data.execResult.stdout);
    const execStderr = joinTextLines(data.execResult.stderr);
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
    stderr: compiled ? joinTextLines(data.stderr) : compilerOutput,
    exitCode: data.code ?? buildCode,
  };
}

export function translateGccDiagnostics(compilerOutput: string): string | undefined {
  if (!compilerOutput.trim()) return undefined;
  const hints: string[] = [];

  if (/expected ';' before/i.test(compilerOutput)) {
    hints.push('Controlla la riga indicata o quella subito precedente: quasi certamente manca un punto e virgola `;`.');
  }
  if (/expected declaration or statement at end of input|expected '}'/i.test(compilerOutput)) {
    hints.push('Sembra mancare una parentesi graffa chiusa `}` da qualche parte nel blocco o nella funzione.');
  }
  if (/undeclared \(first use in this function\)/i.test(compilerOutput)) {
    hints.push('Stai usando una variabile che non è stata dichiarata in questo blocco, oppure hai scritto male il nome.');
  }
  if (/format '%[a-z]+' expects argument of type '[^']+\*', but argument/i.test(compilerOutput)) {
    hints.push('In scanf serve l’indirizzo della variabile (hai dimenticato `&` davanti al nome o stai usando il tipo sbagliato, es. `%lf` per `double`?).');
  }
  if (/lvalue required as left operand/i.test(compilerOutput)) {
    hints.push('Stai provando ad assegnare un valore a qualcosa che non è una cella modificabile (es. `a + b = 5` o `arr = ...`).');
  }
  if (/implicit declaration of function/i.test(compilerOutput)) {
    hints.push('Stai chiamando una funzione non ancora dichiarata sopra `main()` oppure manca un `#include` (`<stdlib.h>` o `<math.h>`).');
  }
  if (/conflicting types for/i.test(compilerOutput)) {
    hints.push('Il prototipo o il tipo restituito della funzione non coincide con la sua definizione.');
  }
  if (/warning:.*control reaches end of non-void function/i.test(compilerOutput)) {
    hints.push('Una funzione non `void` potrebbe terminare senza eseguire `return valore;`.');
  }

  return hints.length > 0 ? hints.slice(0, 2).join(' ') : undefined;
}

