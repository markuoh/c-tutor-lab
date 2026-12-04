// Self-contained sandboxed C subset interpreter for educational exercises.
// No eval() or Function() is used. Runs purely on an explicit AST and virtual memory model.

export interface SandboxExecutionResult {
  success: boolean;
  stdout: string;
  stderr: string;
  exitCode: number;
  errorType?: 'compile' | 'runtime' | 'timeout' | 'memory' | 'unsupported';
  virtualFiles: Record<string, string>;
  memoryWarnings: string[];
}

interface Token {
  type:
    | 'keyword'
    | 'ident'
    | 'number'
    | 'string'
    | 'char'
    | 'op'
    | 'punct'
    | 'eof';
  value: string;
  line: number;
}

const KEYWORDS = new Set([
  'int',
  'float',
  'double',
  'char',
  'void',
  'FILE',
  'const',
  'if',
  'else',
  'for',
  'while',
  'do',
  'return',
  'break',
  'continue',
  'sizeof',
  'NULL',
  'EOF',
  'RAND_MAX',
]);

class InterpreterError extends Error {
  errorType: 'compile' | 'runtime' | 'timeout' | 'memory' | 'unsupported';
  line?: number;
  constructor(
    message: string,
    errorType: 'compile' | 'runtime' | 'timeout' | 'memory' | 'unsupported',
    line?: number
  ) {
    super(message);
    this.errorType = errorType;
    this.line = line;
  }
}

function preprocessC(source: string): { code: string; defines: Record<string, string> } {
  const defines: Record<string, string> = {
    M_PI: '3.14159265358979323846',
  };
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const outLines: string[] = [];
  let inBlockComment = false;

  for (const rawLine of lines) {
    let line = '';
    let i = 0;
    let inStr = false;
    let inChr = false;
    while (i < rawLine.length) {
      if (inBlockComment) {
        if (rawLine[i] === '*' && rawLine[i + 1] === '/') {
          inBlockComment = false;
          i += 2;
        } else {
          i++;
        }
        continue;
      }
      if (!inStr && !inChr && rawLine[i] === '/' && rawLine[i + 1] === '*') {
        inBlockComment = true;
        i += 2;
        continue;
      }
      if (!inStr && !inChr && rawLine[i] === '/' && rawLine[i + 1] === '/') {
        break;
      }
      if (rawLine[i] === '"' && rawLine[i - 1] !== '\\' && !inChr) {
        inStr = !inStr;
      } else if (rawLine[i] === "'" && rawLine[i - 1] !== '\\' && !inStr) {
        inChr = !inChr;
      }
      line += rawLine[i];
      i++;
    }

    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      const defMatch = trimmed.match(/^#\s*define\s+([A-Za-z_]\w*)\s+(.+)$/);
      if (defMatch) {
        defines[defMatch[1]] = defMatch[2].trim();
      }
      outLines.push('');
    } else {
      outLines.push(line);
    }
  }

  let joined = outLines.join('\n');
  for (const [k, v] of Object.entries(defines)) {
    const re = new RegExp(`\\b${k}\\b`, 'g');
    joined = joined.replace(re, v);
  }
  return { code: joined, defines };
}

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;

  while (i < code.length) {
    const ch = code[i];
    if (ch === '\n') {
      line++;
      i++;
      continue;
    }
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    // String literal
    if (ch === '"') {
      i++;
      let val = '';
      while (i < code.length && code[i] !== '"') {
        if (code[i] === '\\' && i + 1 < code.length) {
          const next = code[i + 1];
          if (next === 'n') val += '\n';
          else if (next === 't') val += '\t';
          else if (next === 'r') val += '\r';
          else if (next === '0') val += '\0';
          else val += next;
          i += 2;
        } else {
          if (code[i] === '\n') line++;
          val += code[i];
          i++;
        }
      }
      if (code[i] !== '"') {
        throw new InterpreterError(`Stringa non chiusa alla riga ${line}.`, 'compile', line);
      }
      i++;
      tokens.push({ type: 'string', value: val, line });
      continue;
    }

    // Char literal
    if (ch === "'") {
      i++;
      let val = '';
      if (code[i] === '\\' && i + 1 < code.length) {
        const next = code[i + 1];
        if (next === 'n') val = '\n';
        else if (next === 't') val = '\t';
        else if (next === '0') val = '\0';
        else val = next;
        i += 2;
      } else {
        val = code[i] ?? '';
        i++;
      }
      if (code[i] !== "'") {
        throw new InterpreterError(`Carattere non chiuso alla riga ${line}.`, 'compile', line);
      }
      i++;
      tokens.push({ type: 'char', value: val, line });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(code[i + 1] ?? ''))) {
      let numStr = '';
      let isHex = false;
      if (ch === '0' && (code[i + 1] === 'x' || code[i + 1] === 'X')) {
        isHex = true;
        numStr = '0x';
        i += 2;
        while (i < code.length && /[0-9a-fA-F]/.test(code[i])) {
          numStr += code[i++];
        }
      } else {
        while (i < code.length && /[0-9.]/.test(code[i])) {
          numStr += code[i++];
        }
        if ((code[i] === 'e' || code[i] === 'E') && /[0-9+-]/.test(code[i + 1] ?? '')) {
          numStr += code[i++];
          if (code[i] === '+' || code[i] === '-') numStr += code[i++];
          while (i < code.length && /[0-9]/.test(code[i])) numStr += code[i++];
        }
        if (code[i] === 'f' || code[i] === 'F' || code[i] === 'l' || code[i] === 'L') {
          i++;
        }
      }
      if (!isHex && (numStr.match(/\./g)?.length ?? 0) > 1) {
        throw new InterpreterError(`Numero non valido "${numStr}" alla riga ${line}.`, 'compile', line);
      }
      tokens.push({ type: 'number', value: numStr, line });
      continue;
    }

    // Identifiers & keywords
    if (/[A-Za-z_]/.test(ch)) {
      let id = '';
      while (i < code.length && /[A-Za-z0-9_]/.test(code[i])) {
        id += code[i++];
      }
      tokens.push({
        type: KEYWORDS.has(id) ? 'keyword' : 'ident',
        value: id,
        line,
      });
      continue;
    }

    // Multi-char operators
    const two = code.slice(i, i + 2);
    if (
      ['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '->'].includes(
        two
      )
    ) {
      tokens.push({ type: 'op', value: two, line });
      i += 2;
      continue;
    }

    // Single-char operators
    if ('+-*/%<>=!&|?:'.includes(ch)) {
      tokens.push({ type: 'op', value: ch, line });
      i++;
      continue;
    }

    // Punctuation
    if ('(){}[];,'.includes(ch)) {
      tokens.push({ type: 'punct', value: ch, line });
      i++;
      continue;
    }

    throw new InterpreterError(`Carattere imprevisto '${ch}' alla riga ${line}.`, 'compile', line);
  }

  tokens.push({ type: 'eof', value: '', line });
  return tokens;
}

// Type representation
interface CType {
  base: 'int' | 'float' | 'double' | 'char' | 'void' | 'FILE';
  pointerDepth: number;
  rowCols?: number;
}

function isFloatType(t: CType): boolean {
  return t.pointerDepth === 0 && (t.base === 'float' || t.base === 'double');
}

function sizeOfType(t: CType): number {
  if (t.pointerDepth > 0) return 8;
  switch (t.base) {
    case 'char':
      return 1;
    case 'int':
      return 4;
    case 'float':
      return 4;
    case 'double':
      return 8;
    case 'FILE':
      return 8;
    default:
      return 4;
  }
}

// AST Nodes
type Expr =
  | { kind: 'num'; value: number; isFloat: boolean; line: number }
  | { kind: 'str'; value: string; line: number }
  | { kind: 'char'; value: number; line: number }
  | { kind: 'var'; name: string; line: number }
  | { kind: 'null'; line: number }
  | { kind: 'eofConst'; line: number }
  | { kind: 'randMax'; line: number }
  | { kind: 'call'; name: string; args: Expr[]; line: number }
  | { kind: 'index'; target: Expr; index: Expr; line: number }
  | { kind: 'unary'; op: string; expr: Expr; prefix: boolean; line: number }
  | { kind: 'cast'; ctype: CType; expr: Expr; line: number }
  | { kind: 'sizeofType'; ctype: CType; line: number }
  | { kind: 'sizeofExpr'; expr: Expr; line: number }
  | { kind: 'binary'; op: string; left: Expr; right: Expr; line: number }
  | { kind: 'ternary'; cond: Expr; thenExpr: Expr; elseExpr: Expr; line: number }
  | { kind: 'assign'; op: string; left: Expr; right: Expr; line: number }
  | { kind: 'initList'; items: Expr[]; line: number };

interface VarDeclItem {
  name: string;
  ctype: CType;
  arraySize?: Expr | null; // null = unsized [], undefined = not array
  arrayCols?: Expr | null; // defined if 2D array [][]
  init?: Expr;
}

type Stmt =
  | { kind: 'block'; stmts: Stmt[]; line: number }
  | { kind: 'empty'; line: number }
  | { kind: 'expr'; expr: Expr; line: number }
  | { kind: 'decl'; items: VarDeclItem[]; line: number }
  | { kind: 'if'; cond: Expr; thenBranch: Stmt; elseBranch?: Stmt; line: number }
  | { kind: 'while'; cond: Expr; body: Stmt; line: number }
  | { kind: 'doWhile'; body: Stmt; cond: Expr; line: number }
  | { kind: 'for'; init?: Stmt; cond?: Expr; incr?: Expr; body: Stmt; line: number }
  | { kind: 'return'; expr?: Expr; line: number }
  | { kind: 'break'; line: number }
  | { kind: 'continue'; line: number };

interface FuncParam {
  name: string;
  ctype: CType;
  isArray?: boolean;
  arrayCols?: number;
}

interface FuncDef {
  name: string;
  returnType: CType;
  params: FuncParam[];
  body: Stmt;
}

interface ProgramAST {
  globals: VarDeclItem[];
  functions: Record<string, FuncDef>;
}

const BASE_TYPES = new Set(['int', 'float', 'double', 'char', 'void', 'FILE']);

class Parser {
  tokens: Token[];
  pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  peek(offset = 0): Token {
    return this.tokens[this.pos + offset] ?? this.tokens[this.tokens.length - 1];
  }

  consume(): Token {
    const t = this.peek();
    if (t.type !== 'eof') this.pos++;
    return t;
  }

  match(val: string): boolean {
    if (this.peek().value === val) {
      this.pos++;
      return true;
    }
    return false;
  }

  expect(val: string, msg?: string): Token {
    const t = this.peek();
    if (t.value !== val) {
      throw new InterpreterError(
        msg ?? `Atteso '${val}' prima di '${t.value || 'EOF'}' alla riga ${t.line}.`,
        'compile',
        t.line
      );
    }
    this.pos++;
    return t;
  }

  isTypeStart(offset = 0): boolean {
    const t = this.peek(offset);
    if (t.value === 'const') return BASE_TYPES.has(this.peek(offset + 1).value);
    return BASE_TYPES.has(t.value);
  }

  parseType(): CType {
    if (this.peek().value === 'const') this.consume();
    const baseTok = this.consume();
    if (!BASE_TYPES.has(baseTok.value)) {
      throw new InterpreterError(
        `Tipo non valido '${baseTok.value}' alla riga ${baseTok.line}.`,
        'compile',
        baseTok.line
      );
    }
    let pointerDepth = 0;
    while (this.match('*')) pointerDepth++;
    return {
      base: baseTok.value as CType['base'],
      pointerDepth,
    };
  }

  parseProgram(): ProgramAST {
    const globals: VarDeclItem[] = [];
    const functions: Record<string, FuncDef> = {};

    while (this.peek().type !== 'eof') {
      if (!this.isTypeStart()) {
        const t = this.peek();
        throw new InterpreterError(
          `Dichiarazione non riconosciuta vicino a '${t.value}' alla riga ${t.line}.`,
          'compile',
          t.line
        );
      }
      const basePos = this.pos;
      const baseType = this.parseType();
      const nameTok = this.peek();
      if (nameTok.type !== 'ident') {
        throw new InterpreterError(
          `Atteso identificatore alla riga ${nameTok.line}.`,
          'compile',
          nameTok.line
        );
      }
      this.consume();

      if (this.peek().value === '(') {
        // Function definition or prototype
        this.consume(); // (
        const params: FuncParam[] = [];
        if (this.peek().value !== ')') {
          if (this.peek().value === 'void' && this.peek(1).value === ')') {
            this.consume();
          } else {
            while (true) {
              const pType = this.parseType();
              let pName = '';
              if (this.peek().type === 'ident') {
                pName = this.consume().value;
              }
              let isArray = false;
              let arrayCols: number | undefined = undefined;
              if (this.match('[')) {
                isArray = true;
                if (this.peek().value !== ']') {
                  this.parseExpr();
                }
                this.expect(']');
                if (this.match('[')) {
                  if (this.peek().value !== ']') {
                    const colExpr = this.parseExpr();
                    if (colExpr.kind === 'num') {
                      arrayCols = Math.max(1, Math.trunc(colExpr.value));
                    }
                  }
                  this.expect(']');
                }
              }
              params.push({
                name: pName,
                ctype: isArray
                  ? {
                      base: pType.base,
                      pointerDepth: pType.pointerDepth + 1,
                      rowCols: arrayCols,
                    }
                  : pType,
                isArray,
                arrayCols,
              });
              if (!this.match(',')) break;
            }
          }
        }
        this.expect(')');
        if (this.match(';')) {
          // Prototype only — skip
          continue;
        }
        const body = this.parseBlock();
        functions[nameTok.value] = {
          name: nameTok.value,
          returnType: baseType,
          params,
          body,
        };
      } else {
        // Global variable declaration(s)
        this.pos = basePos;
        const decl = this.parseDeclStmt();
        globals.push(...decl.items);
      }
    }

    return { globals, functions };
  }

  parseDeclStmt(): Extract<Stmt, { kind: 'decl' }> {
    const line = this.peek().line;
    if (this.peek().value === 'const') this.consume();
    const baseTok = this.consume();
    const base = baseTok.value as CType['base'];
    const items: VarDeclItem[] = [];

    while (true) {
      let pointerDepth = 0;
      while (this.match('*')) pointerDepth++;
      const nameTok = this.consume();
      if (nameTok.type !== 'ident') {
        throw new InterpreterError(
          `Atteso nome variabile alla riga ${nameTok.line}.`,
          'compile',
          nameTok.line
        );
      }
      let arraySize: Expr | null | undefined = undefined;
      let arrayCols: Expr | null | undefined = undefined;
      if (this.match('[')) {
        if (this.peek().value === ']') {
          arraySize = null;
        } else {
          arraySize = this.parseExpr();
        }
        this.expect(']');
        if (this.match('[')) {
          if (this.peek().value === ']') {
            arrayCols = null;
          } else {
            arrayCols = this.parseExpr();
          }
          this.expect(']');
        }
      }
      let init: Expr | undefined = undefined;
      if (this.match('=')) {
        if (this.peek().value === '{') {
          init = this.parseInitList();
        } else {
          init = this.parseAssign();
        }
      }
      items.push({
        name: nameTok.value,
        ctype: { base, pointerDepth },
        arraySize,
        arrayCols,
        init,
      });
      if (!this.match(',')) break;
    }

    this.expect(';', `Manca ';' alla fine della dichiarazione alla riga ${line}.`);
    return { kind: 'decl', items, line };
  }

  parseInitList(): Expr {
    const line = this.peek().line;
    this.expect('{');
    const items: Expr[] = [];
    if (this.peek().value !== '}') {
      while (true) {
        if (this.peek().value === '{') {
          items.push(this.parseInitList());
        } else {
          items.push(this.parseAssign());
        }
        if (!this.match(',')) break;
        if (this.peek().value === '}') break;
      }
    }
    this.expect('}');
    return { kind: 'initList', items, line };
  }

  parseBlock(): Extract<Stmt, { kind: 'block' }> {
    const line = this.peek().line;
    this.expect('{');
    const stmts: Stmt[] = [];
    while (this.peek().value !== '}' && this.peek().type !== 'eof') {
      stmts.push(this.parseStmt());
    }
    this.expect('}', `Manca '}' di chiusura blocco iniziato alla riga ${line}.`);
    return { kind: 'block', stmts, line };
  }

  parseStmt(): Stmt {
    const t = this.peek();
    if (t.value === '{') return this.parseBlock();
    if (this.match(';')) return { kind: 'empty', line: t.line };

    if (this.isTypeStart()) {
      return this.parseDeclStmt();
    }

    if (this.match('if')) {
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      const thenBranch = this.parseStmt();
      let elseBranch: Stmt | undefined;
      if (this.match('else')) {
        elseBranch = this.parseStmt();
      }
      return { kind: 'if', cond, thenBranch, elseBranch, line: t.line };
    }

    if (this.match('while')) {
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      const body = this.parseStmt();
      return { kind: 'while', cond, body, line: t.line };
    }

    if (this.match('do')) {
      const body = this.parseStmt();
      this.expect('while');
      this.expect('(');
      const cond = this.parseExpr();
      this.expect(')');
      this.expect(';');
      return { kind: 'doWhile', body, cond, line: t.line };
    }

    if (this.match('for')) {
      this.expect('(');
      let init: Stmt | undefined;
      if (this.peek().value !== ';') {
        if (this.isTypeStart()) {
          init = this.parseDeclStmt();
        } else {
          const e = this.parseExpr();
          this.expect(';');
          init = { kind: 'expr', expr: e, line: t.line };
        }
      } else {
        this.consume(); // ;
      }
      let cond: Expr | undefined;
      if (this.peek().value !== ';') {
        cond = this.parseExpr();
      }
      this.expect(';');
      let incr: Expr | undefined;
      if (this.peek().value !== ')') {
        incr = this.parseExpr();
      }
      this.expect(')');
      const body = this.parseStmt();
      return { kind: 'for', init, cond, incr, body, line: t.line };
    }

    if (this.match('return')) {
      let expr: Expr | undefined;
      if (this.peek().value !== ';') {
        expr = this.parseExpr();
      }
      this.expect(';', `Manca ';' dopo return alla riga ${t.line}.`);
      return { kind: 'return', expr, line: t.line };
    }

    if (this.match('break')) {
      this.expect(';');
      return { kind: 'break', line: t.line };
    }

    if (this.match('continue')) {
      this.expect(';');
      return { kind: 'continue', line: t.line };
    }

    const expr = this.parseExpr();
    this.expect(';', `Manca ';' alla fine dell'istruzione alla riga ${t.line}.`);
    return { kind: 'expr', expr, line: t.line };
  }

  parseExpr(): Expr {
    let left = this.parseAssign();
    while (this.match(',')) {
      const right = this.parseAssign();
      left = { kind: 'binary', op: ',', left, right, line: left.line };
    }
    return left;
  }

  parseAssign(): Expr {
    const left = this.parseTernary();
    const op = this.peek().value;
    if (['=', '+=', '-=', '*=', '/=', '%='].includes(op)) {
      this.consume();
      const right = this.parseAssign();
      return { kind: 'assign', op, left, right, line: left.line };
    }
    return left;
  }

  parseTernary(): Expr {
    const cond = this.parseOr();
    if (this.match('?')) {
      const thenExpr = this.parseExpr();
      this.expect(':');
      const elseExpr = this.parseTernary();
      return { kind: 'ternary', cond, thenExpr, elseExpr, line: cond.line };
    }
    return cond;
  }

  parseOr(): Expr {
    let left = this.parseAnd();
    while (this.match('||')) {
      const right = this.parseAnd();
      left = { kind: 'binary', op: '||', left, right, line: left.line };
    }
    return left;
  }

  parseAnd(): Expr {
    let left = this.parseEq();
    while (this.match('&&')) {
      const right = this.parseEq();
      left = { kind: 'binary', op: '&&', left, right, line: left.line };
    }
    return left;
  }

  parseEq(): Expr {
    let left = this.parseRel();
    while (this.peek().value === '==' || this.peek().value === '!=') {
      const op = this.consume().value;
      const right = this.parseRel();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  parseRel(): Expr {
    let left = this.parseAdd();
    while (['<', '<=', '>', '>='].includes(this.peek().value)) {
      const op = this.consume().value;
      const right = this.parseAdd();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  parseAdd(): Expr {
    let left = this.parseMul();
    while (this.peek().value === '+' || this.peek().value === '-') {
      const op = this.consume().value;
      const right = this.parseMul();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  parseMul(): Expr {
    let left = this.parseUnary();
    while (['*', '/', '%'].includes(this.peek().value)) {
      const op = this.consume().value;
      const right = this.parseUnary();
      left = { kind: 'binary', op, left, right, line: left.line };
    }
    return left;
  }

  parseUnary(): Expr {
    const t = this.peek();
    // Cast expression: (type) expr
    if (t.value === '(' && this.isTypeStart(1)) {
      const saved = this.pos;
      this.consume(); // (
      const ctype = this.parseType();
      if (this.match(')')) {
        const expr = this.parseUnary();
        return { kind: 'cast', ctype, expr, line: t.line };
      }
      this.pos = saved;
    }

    if (t.value === 'sizeof') {
      this.consume();
      if (this.match('(')) {
        if (this.isTypeStart()) {
          const ctype = this.parseType();
          this.expect(')');
          return { kind: 'sizeofType', ctype, line: t.line };
        }
        const expr = this.parseExpr();
        this.expect(')');
        return { kind: 'sizeofExpr', expr, line: t.line };
      }
      const expr = this.parseUnary();
      return { kind: 'sizeofExpr', expr, line: t.line };
    }

    if (['++', '--', '+', '-', '!', '*', '&'].includes(t.value)) {
      const op = this.consume().value;
      const expr = this.parseUnary();
      return { kind: 'unary', op, expr, prefix: true, line: t.line };
    }

    return this.parsePostfix();
  }

  parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (true) {
      if (this.match('(')) {
        if (expr.kind !== 'var') {
          throw new InterpreterError(`Chiamata non valida alla riga ${expr.line}.`, 'compile', expr.line);
        }
        const args: Expr[] = [];
        if (this.peek().value !== ')') {
          while (true) {
            args.push(this.parseAssign());
            if (!this.match(',')) break;
          }
        }
        this.expect(')');
        expr = { kind: 'call', name: expr.name, args, line: expr.line };
      } else if (this.match('[')) {
        const index = this.parseExpr();
        this.expect(']');
        expr = { kind: 'index', target: expr, index, line: expr.line };
      } else if (this.peek().value === '++' || this.peek().value === '--') {
        const op = this.consume().value;
        expr = { kind: 'unary', op, expr, prefix: false, line: expr.line };
      } else {
        break;
      }
    }
    return expr;
  }

  parsePrimary(): Expr {
    const t = this.peek();
    if (this.match('(')) {
      const e = this.parseExpr();
      this.expect(')');
      return e;
    }
    if (t.type === 'number') {
      this.consume();
      const isFloat = t.value.includes('.') || t.value.includes('e') || t.value.includes('E');
      const val = t.value.startsWith('0x') || t.value.startsWith('0X')
        ? parseInt(t.value, 16)
        : Number(t.value);
      return { kind: 'num', value: val, isFloat, line: t.line };
    }
    if (t.type === 'string') {
      this.consume();
      // Merge adjacent string literals in C
      let val = t.value;
      while (this.peek().type === 'string') {
        val += this.consume().value;
      }
      return { kind: 'str', value: val, line: t.line };
    }
    if (t.type === 'char') {
      this.consume();
      return { kind: 'char', value: t.value.charCodeAt(0) || 0, line: t.line };
    }
    if (t.value === 'NULL') {
      this.consume();
      return { kind: 'null', line: t.line };
    }
    if (t.value === 'EOF') {
      this.consume();
      return { kind: 'eofConst', line: t.line };
    }
    if (t.value === 'RAND_MAX') {
      this.consume();
      return { kind: 'randMax', line: t.line };
    }
    if (t.type === 'ident') {
      this.consume();
      return { kind: 'var', name: t.value, line: t.line };
    }
    throw new InterpreterError(
      `Espressione inattesa '${t.value || 'EOF'}' alla riga ${t.line}.`,
      'compile',
      t.line
    );
  }
}

// Runtime Values & Virtual Memory
interface RuntimeVal {
  num: number;
  ctype: CType;
  strVal?: string; // for string literals
}

interface HeapBlock {
  baseAddr: number;
  count: number;
  bytesRequested: number;
  elemSize: number;
  freed: boolean;
}

interface VarBinding {
  addr: number;
  ctype: CType;
  isArray: boolean;
  arrayCount?: number;
  arrayCols?: number;
}

class ControlSignal {
  type: 'return' | 'break' | 'continue';
  value?: RuntimeVal;
  constructor(type: 'return' | 'break' | 'continue', value?: RuntimeVal) {
    this.type = type;
    this.value = value;
  }
}

interface OpenFileHandle {
  filename: string;
  mode: 'r' | 'w' | 'a';
  readCursor: number;
  closed: boolean;
}

class VirtualMachine {
  ast: ProgramAST;
  memory = new Map<number, number>(); // slotAddr -> numeric value
  nextStackAddr = 0x1000;
  nextHeapAddr = 0x20000;
  heapBlocks: HeapBlock[] = [];
  scopes: Array<Record<string, VarBinding>> = [];
  stdout = '';
  stderr = '';
  stdinTokens: string[];
  stdinIdx = 0;
  steps = 0;
  maxSteps = 140000;
  startTime = Date.now();
  maxTimeMs = 1500;
  randState = 1;
  virtualFiles: Record<string, string>;
  fileHandles = new Map<number, OpenFileHandle>();
  nextFileAddr = 0x50000;
  stringPool = new Map<number, string>();
  nextStringAddr = 0x80000;

  constructor(ast: ProgramAST, stdin: string, virtualInputFiles?: Record<string, string>) {
    this.ast = ast;
    this.stdinTokens = stdin.trim() === '' ? [] : stdin.trim().split(/\s+/);
    this.virtualFiles = { ...(virtualInputFiles ?? {}) };
  }

  tick(line?: number): void {
    this.steps++;
    if (this.steps > this.maxSteps || Date.now() - this.startTime > this.maxTimeMs) {
      throw new InterpreterError(
        `Limite di esecuzione superato (possibile ciclo infinito${
          line ? ` vicino alla riga ${line}` : ''
        }).`,
        'timeout',
        line
      );
    }
  }

  pushScope(): void {
    this.scopes.push({});
  }

  popScope(): void {
    this.scopes.pop();
  }

  declareVar(name: string, binding: VarBinding): void {
    this.scopes[this.scopes.length - 1][name] = binding;
  }

  lookupVar(name: string, line: number): VarBinding {
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      if (name in this.scopes[i]) {
        return this.scopes[i][name];
      }
    }
    throw new InterpreterError(
      `Variabile o identificatore '${name}' non dichiarato (riga ${line}).`,
      'compile',
      line
    );
  }

  allocStackSlots(count: number, initZero = false): number {
    const base = this.nextStackAddr;
    this.nextStackAddr += Math.max(1, count) + 1; // +1 guard slot
    if (initZero) {
      for (let i = 0; i < count; i++) {
        this.memory.set(base + i, 0);
      }
    }
    return base;
  }

  checkAddressAccess(addr: number, line: number, accessType?: CType): void {
    if (addr === 0) {
      throw new InterpreterError(
        `Dereferenziazione di puntatore NULL alla riga ${line}.`,
        'memory',
        line
      );
    }
    if (addr >= 0x20000 && addr < 0x50000) {
      const block = this.heapBlocks.find(
        (b) => addr >= b.baseAddr && addr < b.baseAddr + b.count + 2
      );
      if (!block) {
        throw new InterpreterError(
          `Accesso a memoria dinamica non valida alla riga ${line}.`,
          'memory',
          line
        );
      }
      if (block.freed) {
        throw new InterpreterError(
          `Accesso a memoria già liberata con free() (use-after-free) alla riga ${line}.`,
          'memory',
          line
        );
      }
      const elemBytes = accessType ? sizeOfType(accessType) : 1;
      const idx = addr - block.baseAddr;
      if (idx < 0 || addr >= block.baseAddr + block.count) {
        throw new InterpreterError(
          `Accesso fuori dai limiti dell'array dinamico alla riga ${line}.`,
          'memory',
          line
        );
      }
      if ((idx + 1) * elemBytes > block.bytesRequested) {
        throw new InterpreterError(
          `Memoria dinamica insufficiente per accedere all'elemento [${idx}] alla riga ${line} (allocati ${block.bytesRequested} byte, servono ${(idx + 1) * elemBytes} byte; hai usato sizeof?).`,
          'memory',
          line
        );
      }
    }
    if (!this.memory.has(addr)) {
      if (addr < 0x1000 || addr >= this.nextStackAddr) {
        if (addr < 0x20000) {
          throw new InterpreterError(
            `Accesso a puntatore non inizializzato o indirizzo non valido (riga ${line}).`,
            'memory',
            line
          );
        }
      }
    }
  }

  readMem(addr: number, line: number, accessType?: CType): number {
    this.checkAddressAccess(addr, line, accessType);
    return this.memory.get(addr) ?? 0;
  }

  writeMem(addr: number, val: number, ctype: CType, line: number): number {
    this.checkAddressAccess(addr, line, ctype);
    const coerced = this.coerce(val, ctype);
    this.memory.set(addr, coerced);
    return coerced;
  }

  coerce(val: number, ctype: CType): number {
    if (ctype.pointerDepth > 0) return Math.trunc(val);
    if (ctype.base === 'int') return Math.trunc(val);
    if (ctype.base === 'char') return ((Math.trunc(val) & 0xff) << 24) >> 24;
    return val;
  }

  run(): SandboxExecutionResult {
    try {
      this.pushScope(); // global scope
      for (const g of this.ast.globals) {
        this.execVarDecl(g, 0);
      }
      const mainFn = this.ast.functions['main'];
      if (!mainFn) {
        throw new InterpreterError('Funzione main() non trovata.', 'compile');
      }
      const ret = this.callUserFunc(mainFn, [], 0);
      this.popScope();

      // Check unclosed files or unfreed heap blocks
      const memoryWarnings: string[] = [];
      const leaked = this.heapBlocks.filter((b) => !b.freed);
      if (leaked.length > 0) {
        memoryWarnings.push(
          `Attenzione: ${leaked.length} blocco/i di memoria dinamica non liberati con free().`
        );
      }
      for (const fh of this.fileHandles.values()) {
        if (!fh.closed) {
          memoryWarnings.push(`Attenzione: il file "${fh.filename}" non è stato chiuso con fclose().`);
        }
      }

      return {
        success: true,
        stdout: this.stdout,
        stderr: this.stderr,
        exitCode: ret?.num ?? 0,
        virtualFiles: this.virtualFiles,
        memoryWarnings,
      };
    } catch (err) {
      if (err instanceof InterpreterError) {
        const typeMap: Record<InterpreterError['errorType'], SandboxExecutionResult['errorType']> = {
          compile: 'compile',
          runtime: 'runtime',
          timeout: 'timeout',
          memory: 'memory',
          unsupported: 'unsupported',
        };
        return {
          success: false,
          stdout: this.stdout,
          stderr: err.message,
          exitCode: 1,
          errorType: typeMap[err.errorType],
          virtualFiles: this.virtualFiles,
          memoryWarnings: [],
        };
      }
      return {
        success: false,
        stdout: this.stdout,
        stderr: err instanceof Error ? err.message : 'Errore imprevisto di esecuzione.',
        exitCode: 1,
        errorType: 'runtime',
        virtualFiles: this.virtualFiles,
        memoryWarnings: [],
      };
    }
  }

  callUserFunc(fn: FuncDef, args: RuntimeVal[], line: number): RuntimeVal | undefined {
    this.tick(line);
    this.pushScope();
    for (let i = 0; i < fn.params.length; i++) {
      const p = fn.params[i];
      const argVal = args[i] ?? { num: 0, ctype: p.ctype };
      if (p.name) {
        const addr = this.allocStackSlots(1, false);
        this.memory.set(addr, this.coerce(argVal.num, p.ctype));
        this.declareVar(p.name, { addr, ctype: p.ctype, isArray: false });
      }
    }
    try {
      this.execStmt(fn.body);
    } catch (sig) {
      if (sig instanceof ControlSignal && sig.type === 'return') {
        this.popScope();
        return sig.value;
      }
      this.popScope();
      throw sig;
    }
    this.popScope();
    return undefined;
  }

  execStmt(stmt: Stmt): void {
    this.tick(stmt.line);
    switch (stmt.kind) {
      case 'empty':
        return;
      case 'block': {
        this.pushScope();
        try {
          for (const s of stmt.stmts) {
            this.execStmt(s);
          }
        } finally {
          this.popScope();
        }
        return;
      }
      case 'expr':
        this.evalExpr(stmt.expr);
        return;
      case 'decl':
        for (const item of stmt.items) {
          this.execVarDecl(item, stmt.line);
        }
        return;
      case 'if': {
        const c = this.evalExpr(stmt.cond).num;
        if (c !== 0) {
          this.execStmt(stmt.thenBranch);
        } else if (stmt.elseBranch) {
          this.execStmt(stmt.elseBranch);
        }
        return;
      }
      case 'while': {
        while (true) {
          this.tick(stmt.line);
          if (this.evalExpr(stmt.cond).num === 0) break;
          try {
            this.execStmt(stmt.body);
          } catch (sig) {
            if (sig instanceof ControlSignal) {
              if (sig.type === 'break') break;
              if (sig.type === 'continue') continue;
            }
            throw sig;
          }
        }
        return;
      }
      case 'doWhile': {
        do {
          this.tick(stmt.line);
          try {
            this.execStmt(stmt.body);
          } catch (sig) {
            if (sig instanceof ControlSignal) {
              if (sig.type === 'break') break;
              if (sig.type === 'continue') {
                // proceed to condition check
              } else {
                throw sig;
              }
            } else {
              throw sig;
            }
          }
        } while (this.evalExpr(stmt.cond).num !== 0);
        return;
      }
      case 'for': {
        this.pushScope();
        try {
          if (stmt.init) this.execStmt(stmt.init);
          while (true) {
            this.tick(stmt.line);
            if (stmt.cond && this.evalExpr(stmt.cond).num === 0) break;
            try {
              this.execStmt(stmt.body);
            } catch (sig) {
              if (sig instanceof ControlSignal) {
                if (sig.type === 'break') break;
                if (sig.type === 'continue') {
                  if (stmt.incr) this.evalExpr(stmt.incr);
                  continue;
                }
              }
              throw sig;
            }
            if (stmt.incr) this.evalExpr(stmt.incr);
          }
        } finally {
          this.popScope();
        }
        return;
      }
      case 'return': {
        const val = stmt.expr ? this.evalExpr(stmt.expr) : undefined;
        throw new ControlSignal('return', val);
      }
      case 'break':
        throw new ControlSignal('break');
      case 'continue':
        throw new ControlSignal('continue');
    }
  }

  execVarDecl(item: VarDeclItem, line: number): void {
    if (item.arrayCols !== undefined) {
      let cols = 0;
      if (item.arrayCols !== null) {
        cols = Math.max(1, Math.trunc(this.evalExpr(item.arrayCols).num));
      } else if (item.init?.kind === 'initList' && item.init.items[0]?.kind === 'initList') {
        cols = Math.max(1, item.init.items[0].items.length);
      } else {
        cols = 1;
      }

      const rowVals: number[] = [];
      let inferredRows = 1;
      if (item.init?.kind === 'initList') {
        const hasNestedRows = item.init.items.some((e) => e.kind === 'initList');
        if (hasNestedRows) {
          inferredRows = item.init.items.length;
          for (const rowExpr of item.init.items) {
            if (rowExpr.kind === 'initList') {
              for (let c = 0; c < cols; c++) {
                rowVals.push(
                  c < rowExpr.items.length ? this.evalExpr(rowExpr.items[c]).num : 0
                );
              }
            } else {
              rowVals.push(this.evalExpr(rowExpr).num);
              for (let c = 1; c < cols; c++) rowVals.push(0);
            }
          }
        } else {
          for (const e of item.init.items) {
            rowVals.push(this.evalExpr(e).num);
          }
          inferredRows = Math.max(1, Math.ceil(rowVals.length / cols));
        }
      }

      const rows =
        item.arraySize === null || item.arraySize === undefined
          ? Math.max(1, inferredRows)
          : Math.max(1, Math.trunc(this.evalExpr(item.arraySize).num));
      const totalCount = rows * cols;
      const base = this.allocStackSlots(totalCount, true);
      for (let i = 0; i < Math.min(totalCount, rowVals.length); i++) {
        this.memory.set(base + i, this.coerce(rowVals[i], item.ctype));
      }
      this.declareVar(item.name, {
        addr: base,
        ctype: {
          base: item.ctype.base,
          pointerDepth: item.ctype.pointerDepth + 1,
          rowCols: cols,
        },
        isArray: true,
        arrayCount: totalCount,
        arrayCols: cols,
      });
      return;
    }

    if (item.arraySize !== undefined) {
      let count = 0;
      const initVals: number[] = [];
      if (item.init?.kind === 'initList') {
        for (const e of item.init.items) {
          initVals.push(this.evalExpr(e).num);
        }
      } else if (item.init?.kind === 'str') {
        for (let k = 0; k < item.init.value.length; k++) {
          initVals.push(item.init.value.charCodeAt(k));
        }
        initVals.push(0);
      }
      if (item.arraySize === null) {
        count = Math.max(1, initVals.length);
      } else {
        count = Math.max(1, Math.trunc(this.evalExpr(item.arraySize).num));
      }
      const base = this.allocStackSlots(count, true);
      for (let i = 0; i < Math.min(count, initVals.length); i++) {
        this.memory.set(base + i, this.coerce(initVals[i], item.ctype));
      }
      this.declareVar(item.name, {
        addr: base,
        ctype: { base: item.ctype.base, pointerDepth: item.ctype.pointerDepth + 1 },
        isArray: true,
        arrayCount: count,
      });
      return;
    }

    const addr = this.allocStackSlots(1, false);
    this.memory.set(addr, 0);
    // Declare before evaluating initializer so idioms like `int *p = malloc(sizeof *p);` resolve cleanly
    this.declareVar(item.name, { addr, ctype: item.ctype, isArray: false });
    if (item.init) {
      const val = this.evalExpr(item.init);
      this.memory.set(addr, this.coerce(val.num, item.ctype));
    }
    void line;
  }

  resolveLValueAddress(expr: Expr): { addr: number; ctype: CType } {
    if (expr.kind === 'var') {
      const b = this.lookupVar(expr.name, expr.line);
      if (b.isArray) {
        throw new InterpreterError(
          `Non è possibile assegnare direttamente all'array '${expr.name}' (riga ${expr.line}).`,
          'compile',
          expr.line
        );
      }
      return { addr: b.addr, ctype: b.ctype };
    }
    if (expr.kind === 'unary' && expr.op === '*') {
      const ptrVal = this.evalExpr(expr.expr);
      if (ptrVal.ctype.pointerDepth <= 0) {
        throw new InterpreterError(
          `Impossibile dereferenziare un valore non puntatore (riga ${expr.line}).`,
          'compile',
          expr.line
        );
      }
      return {
        addr: Math.trunc(ptrVal.num),
        ctype: { base: ptrVal.ctype.base, pointerDepth: ptrVal.ctype.pointerDepth - 1 },
      };
    }
    if (expr.kind === 'index') {
      const baseVal = this.evalExpr(expr.target);
      if (baseVal.ctype.rowCols !== undefined) {
        throw new InterpreterError(
          `Impossibile assegnare direttamente a una riga di matrice alla riga ${expr.line}.`,
          'compile',
          expr.line
        );
      }
      const idx = Math.trunc(this.evalExpr(expr.index).num);
      const addr = Math.trunc(baseVal.num) + idx;
      return {
        addr,
        ctype: {
          base: baseVal.ctype.base,
          pointerDepth: Math.max(0, baseVal.ctype.pointerDepth - 1),
        },
      };
    }
    throw new InterpreterError(
      `Espressione non assegnabile alla riga ${expr.line}.`,
      'compile',
      expr.line
    );
  }

  evalExpr(expr: Expr): RuntimeVal {
    this.tick(expr.line);
    switch (expr.kind) {
      case 'num':
        return {
          num: expr.value,
          ctype: { base: expr.isFloat ? 'double' : 'int', pointerDepth: 0 },
        };
      case 'char':
        return { num: expr.value, ctype: { base: 'char', pointerDepth: 0 } };
      case 'null':
        return { num: 0, ctype: { base: 'void', pointerDepth: 1 } };
      case 'eofConst':
        return { num: -1, ctype: { base: 'int', pointerDepth: 0 } };
      case 'randMax':
        return { num: 32767, ctype: { base: 'int', pointerDepth: 0 } };
      case 'str': {
        const addr = this.nextStringAddr++;
        this.stringPool.set(addr, expr.value);
        return { num: addr, ctype: { base: 'char', pointerDepth: 1 }, strVal: expr.value };
      }
      case 'var': {
        const b = this.lookupVar(expr.name, expr.line);
        if (b.isArray) {
          return { num: b.addr, ctype: b.ctype };
        }
        return { num: this.readMem(b.addr, expr.line, b.ctype), ctype: b.ctype };
      }
      case 'index': {
        const baseVal = this.evalExpr(expr.target);
        const idx = Math.trunc(this.evalExpr(expr.index).num);
        if (baseVal.ctype.rowCols !== undefined) {
          return {
            num: Math.trunc(baseVal.num) + idx * baseVal.ctype.rowCols,
            ctype: { base: baseVal.ctype.base, pointerDepth: baseVal.ctype.pointerDepth },
          };
        }
        const addr = Math.trunc(baseVal.num) + idx;
        const elemType: CType = {
          base: baseVal.ctype.base,
          pointerDepth: Math.max(0, baseVal.ctype.pointerDepth - 1),
        };
        return { num: this.readMem(addr, expr.line, elemType), ctype: elemType };
      }
      case 'cast': {
        const val = this.evalExpr(expr.expr);
        return { num: this.coerce(val.num, expr.ctype), ctype: expr.ctype };
      }
      case 'sizeofType':
        return { num: sizeOfType(expr.ctype), ctype: { base: 'int', pointerDepth: 0 } };
      case 'sizeofExpr': {
        if (expr.expr.kind === 'var') {
          const b = this.lookupVar(expr.expr.name, expr.line);
          if (b.isArray && b.arrayCount) {
            return {
              num:
                b.arrayCount *
                sizeOfType({ base: b.ctype.base, pointerDepth: b.ctype.pointerDepth - 1 }),
              ctype: { base: 'int', pointerDepth: 0 },
            };
          }
          return { num: sizeOfType(b.ctype), ctype: { base: 'int', pointerDepth: 0 } };
        }
        if (expr.expr.kind === 'unary' && expr.expr.op === '*' && expr.expr.expr.kind === 'var') {
          const b = this.lookupVar(expr.expr.expr.name, expr.line);
          if (b.ctype.pointerDepth > 0) {
            return {
              num: sizeOfType({ base: b.ctype.base, pointerDepth: b.ctype.pointerDepth - 1 }),
              ctype: { base: 'int', pointerDepth: 0 },
            };
          }
        }
        const v = this.evalExpr(expr.expr);
        return { num: sizeOfType(v.ctype), ctype: { base: 'int', pointerDepth: 0 } };
      }
      case 'unary': {
        if (expr.op === '&') {
          const lv = this.resolveLValueAddress(expr.expr);
          return {
            num: lv.addr,
            ctype: { base: lv.ctype.base, pointerDepth: lv.ctype.pointerDepth + 1 },
          };
        }
        if (expr.op === '*') {
          const lv = this.resolveLValueAddress(expr);
          return { num: this.readMem(lv.addr, expr.line, lv.ctype), ctype: lv.ctype };
        }
        if (expr.op === '++' || expr.op === '--') {
          const lv = this.resolveLValueAddress(expr.expr);
          const oldVal = this.readMem(lv.addr, expr.line);
          const delta = expr.op === '++' ? 1 : -1;
          const newVal = this.writeMem(lv.addr, oldVal + delta, lv.ctype, expr.line);
          return { num: expr.prefix ? newVal : oldVal, ctype: lv.ctype };
        }
        const v = this.evalExpr(expr.expr);
        if (expr.op === '+') return v;
        if (expr.op === '-') return { num: -v.num, ctype: v.ctype };
        if (expr.op === '!') return { num: v.num === 0 ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
        throw new InterpreterError(`Operatore unario non supportato '${expr.op}'.`, 'compile', expr.line);
      }
      case 'assign': {
        const lv = this.resolveLValueAddress(expr.left);
        const rhs = this.evalExpr(expr.right);
        let newVal = rhs.num;
        if (expr.op !== '=') {
          const cur = this.readMem(lv.addr, expr.line);
          if (expr.op === '+=') newVal = cur + rhs.num;
          else if (expr.op === '-=') newVal = cur - rhs.num;
          else if (expr.op === '*=') newVal = cur * rhs.num;
          else if (expr.op === '/=') {
            if (rhs.num === 0) throw new InterpreterError('Divisione per zero.', 'runtime', expr.line);
            newVal = isFloatType(lv.ctype) ? cur / rhs.num : Math.trunc(cur / rhs.num);
          } else if (expr.op === '%=') {
            if (rhs.num === 0) throw new InterpreterError('Modulo per zero.', 'runtime', expr.line);
            newVal = Math.trunc(cur) % Math.trunc(rhs.num);
          }
        }
        const written = this.writeMem(lv.addr, newVal, lv.ctype, expr.line);
        return { num: written, ctype: lv.ctype };
      }
      case 'ternary': {
        const c = this.evalExpr(expr.cond);
        return c.num !== 0 ? this.evalExpr(expr.thenExpr) : this.evalExpr(expr.elseExpr);
      }
      case 'binary': {
        if (expr.op === ',') {
          this.evalExpr(expr.left);
          return this.evalExpr(expr.right);
        }
        if (expr.op === '&&') {
          const l = this.evalExpr(expr.left);
          if (l.num === 0) return { num: 0, ctype: { base: 'int', pointerDepth: 0 } };
          const r = this.evalExpr(expr.right);
          return { num: r.num !== 0 ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
        }
        if (expr.op === '||') {
          const l = this.evalExpr(expr.left);
          if (l.num !== 0) return { num: 1, ctype: { base: 'int', pointerDepth: 0 } };
          const r = this.evalExpr(expr.right);
          return { num: r.num !== 0 ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
        }

        const l = this.evalExpr(expr.left);
        const r = this.evalExpr(expr.right);
        const anyFloat = isFloatType(l.ctype) || isFloatType(r.ctype);
        const resType: CType =
          l.ctype.pointerDepth > 0
            ? l.ctype
            : r.ctype.pointerDepth > 0
            ? r.ctype
            : { base: anyFloat ? 'double' : 'int', pointerDepth: 0 };

        switch (expr.op) {
          case '+':
            return { num: l.num + r.num, ctype: resType };
          case '-':
            return { num: l.num - r.num, ctype: resType };
          case '*':
            return { num: l.num * r.num, ctype: resType };
          case '/':
            if (r.num === 0) {
              throw new InterpreterError(`Divisione per zero alla riga ${expr.line}.`, 'runtime', expr.line);
            }
            return {
              num: anyFloat ? l.num / r.num : Math.trunc(l.num / r.num),
              ctype: resType,
            };
          case '%':
            if (r.num === 0) {
              throw new InterpreterError(`Modulo per zero alla riga ${expr.line}.`, 'runtime', expr.line);
            }
            return {
              num: Math.trunc(l.num) % Math.trunc(r.num),
              ctype: { base: 'int', pointerDepth: 0 },
            };
          case '==':
            return { num: l.num === r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          case '!=':
            return { num: l.num !== r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          case '<':
            return { num: l.num < r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          case '<=':
            return { num: l.num <= r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          case '>':
            return { num: l.num > r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          case '>=':
            return { num: l.num >= r.num ? 1 : 0, ctype: { base: 'int', pointerDepth: 0 } };
          default:
            throw new InterpreterError(`Operatore non supportato '${expr.op}'.`, 'compile', expr.line);
        }
      }
      case 'call':
        return this.evalCall(expr.name, expr.args, expr.line);
      case 'initList':
        throw new InterpreterError('Lista di inizializzazione fuori da dichiarazione.', 'compile', expr.line);
    }
  }

  formatPrintf(fmt: string, argVals: RuntimeVal[]): string {
    let out = '';
    let argIdx = 0;
    let i = 0;
    while (i < fmt.length) {
      if (fmt[i] !== '%') {
        out += fmt[i++];
        continue;
      }
      if (fmt[i + 1] === '%') {
        out += '%';
        i += 2;
        continue;
      }
      i++; // skip %
      let zeroPad = false;
      let leftAlign = false;
      while (fmt[i] === '0' || fmt[i] === '-' || fmt[i] === '+' || fmt[i] === ' ') {
        if (fmt[i] === '0') zeroPad = true;
        if (fmt[i] === '-') leftAlign = true;
        i++;
      }
      let widthStr = '';
      while (i < fmt.length && /[0-9]/.test(fmt[i])) widthStr += fmt[i++];
      let precStr = '';
      if (fmt[i] === '.') {
        i++;
        while (i < fmt.length && /[0-9]/.test(fmt[i])) precStr += fmt[i++];
      }
      if (fmt[i] === 'l' || fmt[i] === 'h') i++;
      const spec = fmt[i++] ?? '';
      const val = argVals[argIdx++] ?? { num: 0, ctype: { base: 'int', pointerDepth: 0 } };
      let formatted = '';

      if (spec === 'd' || spec === 'i' || spec === 'u') {
        formatted = String(Math.trunc(val.num));
      } else if (spec === 'f' || spec === 'F' || spec === 'g') {
        const prec = precStr !== '' ? parseInt(precStr, 10) : 6;
        formatted = spec === 'g' ? String(Number(val.num.toPrecision(prec || 6))) : val.num.toFixed(prec);
      } else if (spec === 'c') {
        formatted = String.fromCharCode(Math.trunc(val.num));
      } else if (spec === 's') {
        formatted = this.readCString(val);
      } else if (spec === 'p' || spec === 'x' || spec === 'X') {
        const hex = Math.max(0, Math.trunc(val.num)).toString(16);
        formatted = spec === 'p' ? `0x${hex}` : spec === 'X' ? hex.toUpperCase() : hex;
      } else {
        formatted = '%' + spec;
      }

      const width = widthStr ? parseInt(widthStr, 10) : 0;
      if (width > formatted.length) {
        const padChar = zeroPad && !leftAlign ? '0' : ' ';
        const pad = padChar.repeat(width - formatted.length);
        formatted = leftAlign ? formatted + pad : pad + formatted;
      }
      out += formatted;
    }
    return out;
  }

  readCString(val: RuntimeVal): string {
    if (val.strVal !== undefined) return val.strVal;
    if (this.stringPool.has(val.num)) return this.stringPool.get(val.num)!;
    let s = '';
    const cur = Math.trunc(val.num);
    for (let k = 0; k < 512; k++) {
      const c = this.memory.get(cur + k) ?? 0;
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s;
  }

  evalCall(name: string, argExprs: Expr[], line: number): RuntimeVal {
    const intRet = (num: number): RuntimeVal => ({
      num,
      ctype: { base: 'int', pointerDepth: 0 },
    });
    const dblRet = (num: number): RuntimeVal => ({
      num,
      ctype: { base: 'double', pointerDepth: 0 },
    });

    if (name === 'printf') {
      const vals = argExprs.map((a) => this.evalExpr(a));
      const fmt = vals[0]?.strVal ?? '';
      const text = this.formatPrintf(fmt, vals.slice(1));
      this.stdout += text;
      return intRet(text.length);
    }

    if (name === 'sprintf' || name === 'snprintf') {
      const vals = argExprs.map((a) => this.evalExpr(a));
      const destAddr = Math.trunc(vals[0]?.num ?? 0);
      if (destAddr === 0) {
        throw new InterpreterError(`${name}() su puntatore NULL alla riga ${line}.`, 'memory', line);
      }
      const isSn = name === 'snprintf';
      const maxLen = isSn ? Math.max(0, Math.trunc(vals[1]?.num ?? 0)) : 512;
      const fmtIdx = isSn ? 2 : 1;
      const fmt = vals[fmtIdx] ? this.readCString(vals[fmtIdx]) : '';
      const text = this.formatPrintf(fmt, vals.slice(fmtIdx + 1));
      const limit = isSn ? Math.max(0, maxLen - 1) : text.length;
      const slice = text.slice(0, limit);
      for (let k = 0; k < slice.length; k++) {
        this.memory.set(destAddr + k, slice.charCodeAt(k));
      }
      this.memory.set(destAddr + slice.length, 0);
      return intRet(text.length);
    }

    if (name === 'scanf') {
      const fmtVal = this.evalExpr(argExprs[0]);
      const fmt = fmtVal.strVal ?? '';
      const specs = Array.from(fmt.matchAll(/%[lh]*([diufcs])/g)).map((m) => m[1]);
      let matched = 0;
      for (let idx = 0; idx < specs.length; idx++) {
        if (this.stdinIdx >= this.stdinTokens.length) {
          return intRet(matched === 0 ? -1 : matched);
        }
        const ptrVal = this.evalExpr(argExprs[idx + 1]);
        const targetAddr = Math.trunc(ptrVal.num);
        const token = this.stdinTokens[this.stdinIdx++];
        const spec = specs[idx];
        if (spec === 'd' || spec === 'i' || spec === 'u') {
          const parsed = parseInt(token, 10);
          if (Number.isNaN(parsed)) break;
          this.writeMem(targetAddr, parsed, { base: 'int', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 'f') {
          const parsed = parseFloat(token);
          if (Number.isNaN(parsed)) break;
          this.writeMem(targetAddr, parsed, { base: 'double', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 'c') {
          this.writeMem(targetAddr, token.charCodeAt(0) || 0, { base: 'char', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 's') {
          for (let k = 0; k < token.length; k++) {
            this.memory.set(targetAddr + k, token.charCodeAt(k));
          }
          this.memory.set(targetAddr + token.length, 0);
          matched++;
        }
      }
      return intRet(matched);
    }

    if (name === 'malloc' || name === 'calloc') {
      const vals = argExprs.map((a) => this.evalExpr(a));
      const isCalloc = name === 'calloc';
      const totalBytes = isCalloc
        ? Math.trunc(vals[0]?.num ?? 0) * Math.trunc(vals[1]?.num ?? 4)
        : Math.trunc(vals[0]?.num ?? 0);
      if (totalBytes <= 0) {
        return { num: 0, ctype: { base: 'void', pointerDepth: 1 } };
      }
      const slotCount = Math.max(1, totalBytes);
      const baseAddr = this.nextHeapAddr;
      this.nextHeapAddr += slotCount + 8;
      this.heapBlocks.push({
        baseAddr,
        count: slotCount,
        bytesRequested: totalBytes,
        elemSize: 1,
        freed: false,
      });
      for (let i = 0; i < slotCount; i++) {
        this.memory.set(baseAddr + i, 0);
      }
      return { num: baseAddr, ctype: { base: 'void', pointerDepth: 1 } };
    }

    if (name === 'free') {
      const ptr = Math.trunc(this.evalExpr(argExprs[0]).num);
      if (ptr === 0) return { num: 0, ctype: { base: 'void', pointerDepth: 0 } };
      const block = this.heapBlocks.find((b) => b.baseAddr === ptr);
      if (!block) {
        throw new InterpreterError(
          `free() chiamata su un indirizzo non allocato dinamicamente (riga ${line}).`,
          'memory',
          line
        );
      }
      if (block.freed) {
        throw new InterpreterError(`Doppio free() rilevato alla riga ${line}.`, 'memory', line);
      }
      block.freed = true;
      return { num: 0, ctype: { base: 'void', pointerDepth: 0 } };
    }

    if (name === 'fopen') {
      const fnVal = this.evalExpr(argExprs[0]);
      const modeVal = this.evalExpr(argExprs[1]);
      const filename = this.readCString(fnVal) || 'output.dat';
      const modeStr = (this.readCString(modeVal) || 'r').trim();
      const mode: 'r' | 'w' | 'a' = modeStr.startsWith('w')
        ? 'w'
        : modeStr.startsWith('a')
        ? 'a'
        : 'r';

      if (mode === 'r' && !(filename in this.virtualFiles)) {
        return { num: 0, ctype: { base: 'FILE', pointerDepth: 1 } }; // NULL
      }
      if (mode === 'w') {
        this.virtualFiles[filename] = '';
      } else if (mode === 'a' && !(filename in this.virtualFiles)) {
        this.virtualFiles[filename] = '';
      }

      const handleAddr = this.nextFileAddr++;
      this.fileHandles.set(handleAddr, {
        filename,
        mode,
        readCursor: 0,
        closed: false,
      });
      return { num: handleAddr, ctype: { base: 'FILE', pointerDepth: 1 } };
    }

    if (name === 'fclose') {
      const fpAddr = Math.trunc(this.evalExpr(argExprs[0]).num);
      const fh = this.fileHandles.get(fpAddr);
      if (!fh || fh.closed) {
        throw new InterpreterError(`fclose() su FILE* non valido alla riga ${line}.`, 'memory', line);
      }
      fh.closed = true;
      return intRet(0);
    }

    if (name === 'fprintf') {
      const fpAddr = Math.trunc(this.evalExpr(argExprs[0]).num);
      const fh = this.fileHandles.get(fpAddr);
      if (!fh || fh.closed) {
        throw new InterpreterError(`fprintf() su FILE* non aperto o NULL (riga ${line}).`, 'memory', line);
      }
      const vals = argExprs.slice(1).map((a) => this.evalExpr(a));
      const fmt = vals[0]?.strVal ?? '';
      const text = this.formatPrintf(fmt, vals.slice(1));
      this.virtualFiles[fh.filename] = (this.virtualFiles[fh.filename] ?? '') + text;
      return intRet(text.length);
    }

    if (name === 'fscanf') {
      const fpAddr = Math.trunc(this.evalExpr(argExprs[0]).num);
      const fh = this.fileHandles.get(fpAddr);
      if (!fh || fh.closed) {
        throw new InterpreterError(`fscanf() su FILE* non aperto o NULL (riga ${line}).`, 'memory', line);
      }
      const content = (this.virtualFiles[fh.filename] ?? '').trim();
      const tokens = content === '' ? [] : content.split(/\s+/);
      const fmtVal = this.evalExpr(argExprs[1]);
      const fmt = fmtVal.strVal ?? '';
      const specs = Array.from(fmt.matchAll(/%[lh]*([diufcs])/g)).map((m) => m[1]);
      let matched = 0;
      for (let idx = 0; idx < specs.length; idx++) {
        if (fh.readCursor >= tokens.length) {
          return intRet(matched === 0 ? -1 : matched);
        }
        const ptrVal = this.evalExpr(argExprs[idx + 2]);
        const targetAddr = Math.trunc(ptrVal.num);
        const token = tokens[fh.readCursor++];
        const spec = specs[idx];
        if (spec === 'd' || spec === 'i' || spec === 'u') {
          const parsed = parseInt(token, 10);
          if (Number.isNaN(parsed)) break;
          this.writeMem(targetAddr, parsed, { base: 'int', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 'f') {
          const parsed = parseFloat(token);
          if (Number.isNaN(parsed)) break;
          this.writeMem(targetAddr, parsed, { base: 'double', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 'c') {
          this.writeMem(targetAddr, token.charCodeAt(0) || 0, { base: 'char', pointerDepth: 0 }, line);
          matched++;
        } else if (spec === 's') {
          for (let k = 0; k < token.length; k++) {
            this.memory.set(targetAddr + k, token.charCodeAt(k));
          }
          this.memory.set(targetAddr + token.length, 0);
          matched++;
        }
      }
      return intRet(matched);
    }

    // Math & stdlib helpers
    const args = argExprs.map((a) => this.evalExpr(a));
    switch (name) {
      case 'sqrt':
        return dblRet(Math.sqrt(args[0]?.num ?? 0));
      case 'pow':
        return dblRet(Math.pow(args[0]?.num ?? 0, args[1]?.num ?? 0));
      case 'fabs':
        return dblRet(Math.abs(args[0]?.num ?? 0));
      case 'abs':
        return intRet(Math.abs(Math.trunc(args[0]?.num ?? 0)));
      case 'sin':
        return dblRet(Math.sin(args[0]?.num ?? 0));
      case 'cos':
        return dblRet(Math.cos(args[0]?.num ?? 0));
      case 'tan':
        return dblRet(Math.tan(args[0]?.num ?? 0));
      case 'exp':
        return dblRet(Math.exp(args[0]?.num ?? 0));
      case 'log':
        return dblRet(Math.log(args[0]?.num ?? 1));
      case 'floor':
        return dblRet(Math.floor(args[0]?.num ?? 0));
      case 'ceil':
        return dblRet(Math.ceil(args[0]?.num ?? 0));
      case 'round':
        return dblRet(Math.round(args[0]?.num ?? 0));
      case 'srand':
        this.randState = Math.trunc(args[0]?.num ?? 1) || 1;
        return { num: 0, ctype: { base: 'void', pointerDepth: 0 } };
      case 'rand': {
        this.randState = (this.randState * 1103515245 + 12345) & 0x7fffffff;
        return intRet((this.randState >> 16) & 32767);
      }
      case 'time':
        return intRet(1700000000);
      case 'perror': {
        const msg = args[0]?.strVal ?? 'Errore';
        this.stderr += `${msg}: No such file or directory\n`;
        return { num: 0, ctype: { base: 'void', pointerDepth: 0 } };
      }
    }

    const userFn = this.ast.functions[name];
    if (userFn) {
      return this.callUserFunc(userFn, args, line) ?? intRet(0);
    }

    if (name === 'print') {
      throw new InterpreterError(
        "Ehi, guarda che in C si usa 'printf', non 'print'! print esiste in Python, ma in C per stampare devi scrivere printf(...).",
        'compile',
        line
      );
    }

    throw new InterpreterError(
      `Funzione '${name}' non definita o non supportata nella sandbox locale (usa GCC Online o Geany).`,
      'unsupported',
      line
    );
  }
}

export function executeInBrowserSandbox(
  source: string,
  stdin: string,
  virtualInputFiles?: Record<string, string>
): SandboxExecutionResult {
  try {
    const { code } = preprocessC(source);
    const tokens = tokenize(code);
    const parser = new Parser(tokens);
    const ast = parser.parseProgram();
    const vm = new VirtualMachine(ast, stdin, virtualInputFiles);
    return vm.run();
  } catch (err) {
    if (err instanceof InterpreterError) {
      return {
        success: false,
        stdout: '',
        stderr: err.message,
        exitCode: 1,
        errorType: err.errorType,
        virtualFiles: virtualInputFiles ?? {},
        memoryWarnings: [],
      };
    }
    return {
      success: false,
      stdout: '',
      stderr: err instanceof Error ? err.message : 'Errore durante la lettura del codice C.',
      exitCode: 1,
      errorType: 'compile',
      virtualFiles: virtualInputFiles ?? {},
      memoryWarnings: [],
    };
  }
}
