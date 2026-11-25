import { Check, Copy, RotateCcw } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { LanguageMode } from '../types/curriculum';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  language: LanguageMode;
  onReset: () => void;
  placeholder?: string;
  minHeightClass?: string;
}

const C_KEYWORDS = new Set([
  'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'switch',
  'case', 'default', 'sizeof', 'struct', 'typedef', 'const',
]);

const C_TYPES = new Set([
  'int', 'float', 'double', 'char', 'void', 'FILE', 'NULL', 'EOF', 'RAND_MAX',
]);

const PY_KEYWORDS = new Set([
  'import', 'from', 'as', 'def', 'return', 'if', 'else', 'elif', 'for', 'in',
  'while', 'True', 'False', 'None', 'and', 'or', 'not',
]);

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function highlightLine(line: string, language: LanguageMode): string {
  if (!line) return ' ';
  const trimmed = line.trimStart();

  if (language === 'c' && trimmed.startsWith('#')) {
    return `<span class="text-fuchsia-400">${escapeHtml(line)}</span>`;
  }
  if (language === 'python' && trimmed.startsWith('#')) {
    return `<span class="text-slate-500 italic">${escapeHtml(line)}</span>`;
  }

  let out = '';
  let i = 0;

  while (i < line.length) {
    // C single-line comment
    if (language === 'c' && line[i] === '/' && line[i + 1] === '/') {
      out += `<span class="text-slate-500 italic">${escapeHtml(line.slice(i))}</span>`;
      break;
    }
    // Python inline comment
    if (language === 'python' && line[i] === '#') {
      out += `<span class="text-slate-500 italic">${escapeHtml(line.slice(i))}</span>`;
      break;
    }
    // Strings
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\' && j + 1 < line.length) j += 2;
        else j++;
      }
      if (j < line.length) j++;
      out += `<span class="text-emerald-400">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    // Blank placeholder ___
    if (line.slice(i, i + 3) === '___') {
      out += `<span class="rounded bg-amber-500/20 text-amber-300 font-semibold">___</span>`;
      i += 3;
      continue;
    }
    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.xXa-fA-FfL]/.test(line[j])) j++;
      out += `<span class="text-amber-300">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    // Identifiers / keywords
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (language === 'c') {
        if (C_KEYWORDS.has(word)) {
          out += `<span class="text-sky-400 font-medium">${word}</span>`;
        } else if (C_TYPES.has(word)) {
          out += `<span class="text-cyan-300">${word}</span>`;
        } else if (line[j] === '(') {
          out += `<span class="text-indigo-300">${word}</span>`;
        } else {
          out += escapeHtml(word);
        }
      } else {
        if (PY_KEYWORDS.has(word)) {
          out += `<span class="text-sky-400 font-medium">${word}</span>`;
        } else if (line[j] === '(') {
          out += `<span class="text-indigo-300">${word}</span>`;
        } else {
          out += escapeHtml(word);
        }
      }
      i = j;
      continue;
    }

    out += escapeHtml(line[i]);
    i++;
  }
  return out;
}

export function CodeEditor({
  value,
  onChange,
  language,
  onReset,
  placeholder,
  minHeightClass = 'min-h-[300px]',
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = useMemo(() => value.split('\n'), [value]);
  const highlightedHtml = useMemo(
    () => lines.map((l) => highlightLine(l, language)).join('\n'),
    [lines, language]
  );

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = ta.scrollTop;
      highlightRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = value.slice(0, start) + '    ' + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 4;
      });
    } else if (e.key === 'Enter') {
      const start = ta.selectionStart;
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^(\s*)/);
      let indent = indentMatch ? indentMatch[1] : '';
      if (currentLine.trimEnd().endsWith('{') || currentLine.trimEnd().endsWith(':')) {
        indent += '    ';
      }
      if (indent.length > 0) {
        e.preventDefault();
        const end = ta.selectionEnd;
        const next = value.slice(0, start) + '\n' + indent + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          ta.selectionStart = ta.selectionEnd = start + 1 + indent.length;
        });
      }
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="flex flex-col rounded-xl border border-[#232E42] bg-[#0D121C] overflow-hidden">
      {/* Editor toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#232E42] bg-[#131A26] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
          <span>{language === 'c' ? 'main.c' : 'grafico.py'}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{lines.length} righe</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2A374E] bg-[#182132] px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copiato' : 'Copia'}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2A374E] bg-[#182132] px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ripristina</span>
          </button>
        </div>
      </div>

      {/* Code area */}
      <div className={`relative flex ${minHeightClass} max-h-[460px] overflow-hidden`}>
        {/* Line numbers */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 shrink-0 select-none overflow-hidden border-r border-[#1C2536] bg-[#0A0E16] py-3 pr-2.5 text-right font-mono text-[13px] leading-6 text-slate-600 tabular-nums"
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        {/* Highlighted layer + editable textarea */}
        <div className={`relative flex-1 ${minHeightClass} overflow-hidden`}>
          <pre
            ref={highlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-3 font-mono text-[13px] leading-6 text-slate-200"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            placeholder={placeholder}
            aria-label={language === 'c' ? 'Editor codice C' : 'Editor codice Python'}
            className={`code-input relative z-10 h-full ${minHeightClass} w-full resize-none overflow-auto whitespace-pre bg-transparent p-3 font-mono text-[13px] leading-6 text-transparent caret-sky-400 focus:outline-none selection:bg-sky-500/30`}
          />
        </div>
      </div>
    </div>
  );
}
