import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Braces,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  Maximize2,
  Minimize2,
  Palette,
  Play,
  Redo2,
  Regex,
  Terminal,
  Trash2,
  Undo2,
  Upload,
  Zap,
} from 'lucide-react';
import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';

type Tab = 'json' | 'api' | 'regex' | 'contrast';

const SAMPLE_JSON = `{
  "name": "Kashif Hussain", "role": "Full-Stack Software Engineer",
  "stack": ["React", "TypeScript", "ASP.NET Core", "SQL Server"]
}`;

const MOCK_ENDPOINTS: Record<
  string,
  { method: string; status: number; latencyMs: number; body: unknown }
> = {
  '/api/profile': {
    method: 'GET',
    status: 200,
    latencyMs: 18,
    body: {
      name: 'Kashif Hussain',
      title: 'Full-Stack Software Engineer',
      location: 'Islamabad / Rawalpindi, Pakistan',
      github: 'Kashifhussain241',
    },
  },
  '/api/projects': {
    method: 'GET',
    status: 200,
    latencyMs: 24,
    body: [
      {
        id: 1,
        name: 'DriverDoc Admin Dashboard',
        stack: ['React 19', 'TypeScript', 'ASP.NET Core', 'SQL Server'],
      },
      {
        id: 2,
        name: 'TJ Sports Complex',
        stack: ['React', '.NET 8', 'SQL Server', 'Tailwind CSS'],
      },
    ],
  },
  '/api/health': {
    method: 'GET',
    status: 200,
    latencyMs: 6,
    body: { status: 'healthy', uptime: '99.9%', environment: 'production' },
  },
};

const SWATCH_PRESETS = [
  { name: 'Forest Green', hex: '#237A50' },
  { name: 'Deep Green', hex: '#18583B' },
  { name: 'Sage', hex: '#83A98B' },
  { name: 'Muted Gold', hex: '#B8A77D' },
  { name: 'Charcoal', hex: '#202923' },
];

function getLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

interface JsonValidationResult {
  valid: boolean;
  errorMessage: string | null;
  errorLine: number | null;
  errorCol: number | null;
  parsed: unknown;
}

function validateJson(input: string): JsonValidationResult {
  if (!input.trim()) {
    return {
      valid: false,
      errorMessage: 'Empty input — enter or upload JSON',
      errorLine: 1,
      errorCol: 1,
      parsed: null,
    };
  }
  try {
    const parsed = JSON.parse(input);
    return { valid: true, errorMessage: null, errorLine: null, errorCol: null, parsed };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Invalid JSON';
    let errorLine: number | null = null;
    let errorCol: number | null = null;

    const lineColMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineColMatch) {
      errorLine = Number(lineColMatch[1]);
      errorCol = Number(lineColMatch[2]);
    } else {
      const posMatch = msg.match(/position\s+(\d+)/i);
      if (posMatch) {
        const pos = Math.min(Number(posMatch[1]), input.length);
        const before = input.slice(0, pos);
        const lines = before.split('\n');
        errorLine = lines.length;
        errorCol = lines[lines.length - 1].length + 1;
      }
    }

    return { valid: false, errorMessage: msg, errorLine, errorCol, parsed: null };
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(2)} KB`;
}

function highlightJsonLine(line: string): ReactNode[] {
  const tokenRegex =
    /("(?:\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const isKey = Boolean(match[2]);

    let className = 'text-[var(--accent-gold)]';
    if (isKey) {
      className = 'font-medium text-[#1D4ED8] dark:text-[#60A5FA]';
    } else if (token.startsWith('"')) {
      className = 'text-[#B91C1C] dark:text-[#F87171]';
    }

    parts.push(
      <span key={`${match.index}-${token}`} className={className}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [' '];
}

export function Playground() {
  const [tab, setTab] = useState<Tab>('json');

  // JSON Formatter state
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [history, setHistory] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [copiedJson, setCopiedJson] = useState(false);
  const [expandedEditor, setExpandedEditor] = useState(false);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const highlightRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // API Explorer state
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('/api/profile');
  const [apiLoading, setApiLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(MOCK_ENDPOINTS['/api/profile']);
  const [copiedApi, setCopiedApi] = useState(false);

  // Regex Tester state
  const [regexPattern, setRegexPattern] = useState('\\b[A-Z][a-zA-Z0-9]+');
  const [regexFlags, setRegexFlags] = useState('g');
  const [regexText, setRegexText] = useState(
    'Kashif builds React, TypeScript, and ASP.NET Core applications with SQL Server.'
  );

  // Color & Contrast state
  const [pickedColor, setPickedColor] = useState('#237A50');

  const jsonValidation = useMemo(() => validateJson(jsonInput), [jsonInput]);
  const jsonLines = useMemo(() => jsonInput.split('\n'), [jsonInput]);
  const jsonBytes = useMemo(() => new Blob([jsonInput]).size, [jsonInput]);

  const updateJsonWithHistory = (nextValue: string) => {
    setHistory((prev) => [...prev.slice(-24), jsonInput]);
    setRedoStack([]);
    setJsonInput(nextValue);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, jsonInput]);
    setJsonInput(previous);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setHistory((prev) => [...prev, jsonInput]);
    setJsonInput(next);
  };

  const formatJson = (spaces: number) => {
    if (!jsonValidation.valid) return;
    const formatted = JSON.stringify(jsonValidation.parsed, null, spaces);
    if (formatted !== jsonInput) {
      updateJsonWithHistory(formatted);
    }
  };

  const handleUploadJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateJsonWithHistory(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonInput], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'playground-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateCursorPosition = () => {
    const el = textareaRef.current;
    if (!el) return;
    const pos = el.selectionStart ?? 0;
    const before = el.value.slice(0, pos);
    const lines = before.split('\n');
    setCursorPos({
      line: lines.length,
      col: lines[lines.length - 1].length + 1,
    });
  };

  const syncScroll = (target: HTMLTextAreaElement) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = target.scrollTop;
    }
    if (highlightRef.current) {
      highlightRef.current.scrollTop = target.scrollTop;
      highlightRef.current.scrollLeft = target.scrollLeft;
    }
  };

  const handleEditorKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      formatJson(2);
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = `${jsonInput.slice(0, start)}  ${jsonInput.slice(end)}`;
      updateJsonWithHistory(next);
      window.requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
        updateCursorPosition();
      });
      return;
    }

    if (e.key === 'Enter') {
      const el = e.currentTarget;
      const start = el.selectionStart;
      const lineStart = jsonInput.lastIndexOf('\n', start - 1) + 1;
      const currentLine = jsonInput.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      const indent = indentMatch ? indentMatch[0] : '';
      if (indent.length > 0) {
        e.preventDefault();
        const end = el.selectionEnd;
        const next = `${jsonInput.slice(0, start)}\n${indent}${jsonInput.slice(end)}`;
        updateJsonWithHistory(next);
        window.requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 1 + indent.length;
          updateCursorPosition();
        });
      }
    }
  };

  const copyText = (text: string, onSuccess: () => void) => {
    navigator.clipboard?.writeText(text).then(onSuccess).catch(() => {});
  };

  const runApiRequest = (endpoint: string) => {
    setSelectedEndpoint(endpoint);
    setApiLoading(true);
    window.setTimeout(() => {
      setApiResponse(MOCK_ENDPOINTS[endpoint]);
      setApiLoading(false);
    }, 180);
  };

  const regexResult = useMemo(() => {
    if (!regexPattern) return { matches: [] as string[], error: null as string | null };
    try {
      const safeFlags = regexFlags.includes('g') ? regexFlags : `${regexFlags}g`;
      const re = new RegExp(regexPattern, safeFlags);
      const matches = Array.from(regexText.matchAll(re)).map((m) => m[0]);
      return { matches, error: null };
    } catch (err) {
      return {
        matches: [],
        error: err instanceof Error ? err.message : 'Invalid pattern',
      };
    }
  }, [regexPattern, regexFlags, regexText]);

  const contrastOnCream = getContrastRatio(pickedColor, '#F7F5EF');
  const contrastOnWhite = getContrastRatio(pickedColor, '#FFFFFF');

  const TABS: { id: Tab; label: string; icon: typeof Braces }[] = [
    { id: 'json', label: 'JSON Formatter', icon: Braces },
    { id: 'api', label: 'API Explorer', icon: Terminal },
    { id: 'regex', label: 'Regex Tester', icon: Regex },
    { id: 'contrast', label: 'Color & Contrast', icon: Palette },
  ];

  return (
    <section id="playground" className="px-5 py-10 sm:px-8 sm:py-12" aria-labelledby="playground-heading">
      <SectionReveal>
        {/* Header matching reference */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                SANDBOX
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2.5">
              <h2
                id="playground-heading"
                className="font-bold tracking-[-0.03em] text-[var(--text-primary)]"
                style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
              >
                Playground
              </h2>
              <span className="rounded-full border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-green)] shadow-[var(--shadow-subtle)]">
                v2.0
              </span>
            </div>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              Interactive developer tools and live UI experiments.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--grid-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-subtle)]">
            <Code2 className="h-3.5 w-3.5 text-[var(--accent-green)]" />
            <span>Powerful JSON tools at your fingertips</span>
          </div>
        </div>

        {/* Window-style Sandbox Container */}
        <div className="mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
          {/* Top Window Bar + Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--grid-border)] bg-[var(--bg-main)]/75 px-4 py-2.5">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Playground tools">
              {TABS.map((t) => {
                const Icon = t.icon;
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTab(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? 'border-[var(--accent-green)]/45 bg-[var(--accent-green-light)]/70 text-[var(--accent-green-deep)] shadow-[var(--shadow-subtle)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tool Body */}
          <div className="p-3.5 sm:p-4">
            <AnimatePresence mode="wait">
              {tab === 'json' && (
                <motion.div
                  key="json"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-3"
                >
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* Left group: Status pill + File actions */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border px-2.5 py-1 text-xs font-medium ${
                          jsonValidation.valid
                            ? 'border-[var(--accent-green)]/30 bg-[var(--accent-green-light)]/60 text-[var(--accent-green-deep)]'
                            : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                        }`}
                      >
                        {jsonValidation.valid ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-green)]" />
                        ) : (
                          <AlertCircle className="h-3.5 w-3.5" />
                        )}
                        <span>{jsonValidation.valid ? 'Valid JSON' : 'Invalid JSON'}</span>
                      </span>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".json,application/json"
                        onChange={handleUploadJson}
                        className="hidden"
                        aria-label="Upload JSON file"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--grid-border)] hover:bg-[var(--bg-main)]"
                      >
                        <Upload className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                        <span>Upload</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadJson}
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--grid-border)] hover:bg-[var(--bg-main)]"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                        <span>Download</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => updateJsonWithHistory('')}
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--grid-border)] hover:bg-[var(--bg-main)]"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                        <span>Clear</span>
                      </button>
                    </div>

                    {/* Right group: Format, Minify, Copy, Undo, Redo, Expand */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => formatJson(2)}
                        disabled={!jsonValidation.valid}
                        title="Format JSON (Ctrl+Enter)"
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Play className="h-3 w-3" />
                        <span>Format</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => formatJson(0)}
                        disabled={!jsonValidation.valid}
                        className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        Minify
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          copyText(jsonInput, () => {
                            setCopiedJson(true);
                            window.setTimeout(() => setCopiedJson(false), 1500);
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)]"
                      >
                        {copiedJson ? (
                          <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                        )}
                        <span>{copiedJson ? 'Copied' : 'Copy'}</span>
                      </button>

                      <span className="mx-0.5 hidden h-4 w-px bg-[var(--grid-border)] sm:inline-block" />

                      <button
                        type="button"
                        onClick={handleUndo}
                        disabled={history.length === 0}
                        title="Undo"
                        aria-label="Undo"
                        className="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-main)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Undo2 className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={handleRedo}
                        disabled={redoStack.length === 0}
                        title="Redo"
                        aria-label="Redo"
                        className="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-main)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Redo2 className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedEditor((prev) => !prev)}
                        aria-pressed={expandedEditor}
                        title={expandedEditor ? 'Collapse editor' : 'Expand editor'}
                        aria-label={expandedEditor ? 'Collapse editor' : 'Expand editor'}
                        className="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-main)]"
                      >
                        {expandedEditor ? (
                          <Minimize2 className="h-3.5 w-3.5" />
                        ) : (
                          <Maximize2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Syntax-Highlighted Editor with Line Numbers & Floating Cursor Pill */}
                  <div
                    className={`relative flex overflow-hidden rounded-[var(--radius-md)] border bg-[var(--bg-main)] transition-colors ${
                      jsonValidation.valid
                        ? 'border-[var(--grid-border)] focus-within:border-[var(--accent-green)]'
                        : 'border-red-500/60 focus-within:border-red-500'
                    }`}
                  >
                    {/* Line Numbers Gutter */}
                    <div
                      ref={gutterRef}
                      aria-hidden="true"
                      className="select-none overflow-hidden border-r border-[var(--accent-green)]/30 bg-[var(--bg-secondary)]/45 px-3 py-3 text-right font-mono text-xs leading-[1.65] text-[var(--text-secondary)]"
                    >
                      {jsonLines.map((_, idx) => {
                        const lineNum = idx + 1;
                        const isErrorLine = jsonValidation.errorLine === lineNum;
                        return (
                          <div
                            key={lineNum}
                            className={
                              isErrorLine
                                ? 'rounded bg-red-500/15 px-1 font-semibold text-red-600 dark:text-red-400'
                                : ''
                            }
                          >
                            {lineNum}
                          </div>
                        );
                      })}
                    </div>

                    {/* Editor Overlay Container */}
                    <div
                      className="relative flex-1 overflow-hidden"
                      style={{ minHeight: expandedEditor ? '320px' : '180px' }}
                    >
                      {/* Floating Cursor Pill */}
                      <span
                        className="pointer-events-none absolute right-2.5 top-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--grid-border)] bg-[var(--bg-surface)]/95 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] shadow-[var(--shadow-subtle)]"
                        aria-hidden="true"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
                        <span>
                          Ln {cursorPos.line}, Col {cursorPos.col}
                        </span>
                      </span>

                      {/* Syntax Highlight Layer */}
                      <div
                        ref={highlightRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre p-3 font-mono text-xs leading-[1.65] text-[var(--text-primary)]"
                      >
                        {jsonLines.map((line, idx) => (
                          <div key={idx}>{highlightJsonLine(line)}</div>
                        ))}
                      </div>

                      {/* Transparent Textarea Layer */}
                      <textarea
                        ref={textareaRef}
                        value={jsonInput}
                        onChange={(e) => {
                          updateJsonWithHistory(e.target.value);
                          updateCursorPosition();
                        }}
                        onScroll={(e) => syncScroll(e.currentTarget)}
                        onClick={updateCursorPosition}
                        onKeyUp={updateCursorPosition}
                        onKeyDown={handleEditorKeyDown}
                        spellCheck={false}
                        aria-label="JSON editor"
                        style={{ minHeight: expandedEditor ? '320px' : '180px' }}
                        className="relative z-10 h-full w-full resize-y overflow-x-auto whitespace-pre bg-transparent p-3 font-mono text-xs leading-[1.65] text-transparent caret-[var(--text-primary)] selection:bg-[var(--accent-green)]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Bottom Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          jsonValidation.valid
                            ? 'bg-[var(--accent-green-light)]/70 text-[var(--accent-green-deep)]'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400'
                        }`}
                      >
                        {jsonValidation.valid ? (
                          <CheckCircle2 className="h-3 w-3 text-[var(--accent-green)]" />
                        ) : (
                          <AlertCircle className="h-3 w-3" />
                        )}
                        <span>{jsonValidation.valid ? 'Valid JSON' : 'Invalid JSON'}</span>
                      </span>

                      <span className="border-l border-[var(--grid-border)] pl-3">
                        Lines: {jsonLines.length}
                      </span>
                      <span className="border-l border-[var(--grid-border)] pl-3">
                        Characters: {jsonInput.length}
                      </span>
                      <span className="border-l border-[var(--grid-border)] pl-3">
                        Size: {formatBytes(jsonBytes)}
                      </span>
                      <span className="hidden border-l border-[var(--grid-border)] pl-3 sm:inline">
                        UTF-8
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {jsonValidation.valid ? (
                        <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                          <Zap className="h-3 w-3 text-[var(--accent-green)]" />
                          <span>Ready to parse</span>
                        </span>
                      ) : (
                        <span className="text-red-600 dark:text-red-400">
                          {jsonValidation.errorLine && jsonValidation.errorCol
                            ? `Ln ${jsonValidation.errorLine}, Col ${jsonValidation.errorCol}`
                            : 'Syntax error'}
                        </span>
                      )}
                      <span className="border-l border-[var(--grid-border)] pl-3">
                        {jsonInput.length} chars
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {tab === 'api' && (
                <motion.div
                  key="api"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {Object.keys(MOCK_ENDPOINTS).map((endpoint) => (
                        <button
                          key={endpoint}
                          type="button"
                          onClick={() => runApiRequest(endpoint)}
                          className={`rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            selectedEndpoint === endpoint
                              ? 'border-[var(--accent-green)] bg-[var(--accent-green-light)] font-medium text-[var(--accent-green-deep)]'
                              : 'border-[var(--grid-border)] bg-[var(--bg-main)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          GET {endpoint}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => runApiRequest(selectedEndpoint)}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--accent-green-deep)] bg-[var(--accent-green)] px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-[var(--accent-green-deep)]"
                    >
                      <Play className="h-3 w-3" />
                      <span>Send</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-3 py-1.5 font-mono text-[11px]">
                    <span className="text-[var(--accent-green)]">
                      {apiLoading
                        ? 'Fetching...'
                        : `${apiResponse.status} OK · ${apiResponse.latencyMs}ms`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(JSON.stringify(apiResponse.body, null, 2), () => {
                          setCopiedApi(true);
                          window.setTimeout(() => setCopiedApi(false), 1500);
                        })
                      }
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      {copiedApi ? (
                        <Check className="h-3 w-3 text-[var(--accent-green)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedApi ? 'Copied' : 'Copy JSON'}</span>
                    </button>
                  </div>

                  <pre className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    {JSON.stringify(apiResponse.body, null, 2)}
                  </pre>
                </motion.div>
              )}

              {tab === 'regex' && (
                <motion.div
                  key="regex"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="regex-pattern"
                        className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Pattern
                      </label>
                      <input
                        id="regex-pattern"
                        type="text"
                        value={regexPattern}
                        onChange={(e) => setRegexPattern(e.target.value)}
                        className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="regex-flags"
                        className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Flags
                      </label>
                      <input
                        id="regex-flags"
                        type="text"
                        value={regexFlags}
                        onChange={(e) => setRegexFlags(e.target.value)}
                        className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="regex-text"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Test String
                    </label>
                    <textarea
                      id="regex-text"
                      rows={3}
                      value={regexText}
                      onChange={(e) => setRegexText(e.target.value)}
                      className="mt-1 w-full rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-2.5 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
                    />
                  </div>

                  <div className="rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-3">
                    {regexResult.error ? (
                      <p className="font-mono text-xs text-red-600 dark:text-red-400">
                        {regexResult.error}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {regexResult.matches.length} match
                          {regexResult.matches.length === 1 ? '' : 'es'} found
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {regexResult.matches.map((match, idx) => (
                            <span
                              key={`${match}-${idx}`}
                              className="rounded-[var(--radius-sm)] border border-[var(--accent-green)]/30 bg-[var(--accent-green-light)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-green-deep)]"
                            >
                              {match}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {tab === 'contrast' && (
                <motion.div
                  key="contrast"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={pickedColor}
                        onChange={(e) => setPickedColor(e.target.value)}
                        aria-label="Pick a color"
                        className="h-9 w-11 cursor-pointer rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-0.5"
                      />
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase text-[var(--text-primary)]">
                          {pickedColor}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          Click a preset or pick any color
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {SWATCH_PRESETS.map((s) => (
                        <button
                          key={s.hex}
                          type="button"
                          onClick={() => setPickedColor(s.hex)}
                          title={`${s.name} (${s.hex})`}
                          className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-1 font-mono text-[10px] transition-colors ${
                            pickedColor.toUpperCase() === s.hex
                              ? 'border-[var(--accent-green)] bg-[var(--accent-green-light)] text-[var(--accent-green-deep)]'
                              : 'border-[var(--grid-border)] bg-[var(--bg-main)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: s.hex }}
                          />
                          <span>{s.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className="rounded-[var(--radius-md)] border border-[var(--grid-border)] p-4"
                      style={{ backgroundColor: '#F7F5EF' }}
                    >
                      <p className="text-sm font-bold" style={{ color: pickedColor }}>
                        Sample Text on Cream (#F7F5EF)
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#202923]">
                        Contrast: {contrastOnCream.toFixed(2)}:1 ·{' '}
                        {contrastOnCream >= 4.5 ? 'WCAG AA Pass' : 'Large Text / UI'}
                      </p>
                    </div>

                    <div
                      className="rounded-[var(--radius-md)] border border-[var(--grid-border)] p-4"
                      style={{ backgroundColor: '#FFFFFF' }}
                    >
                      <p className="text-sm font-bold" style={{ color: pickedColor }}>
                        Sample Text on White (#FFFFFF)
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#202923]">
                        Contrast: {contrastOnWhite.toFixed(2)}:1 ·{' '}
                        {contrastOnWhite >= 4.5 ? 'WCAG AA Pass' : 'Large Text / UI'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
