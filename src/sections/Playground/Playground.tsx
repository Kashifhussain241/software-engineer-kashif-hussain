import { AnimatePresence, motion } from 'framer-motion';
import { Braces, Check, Copy, Palette, Play, Regex, RotateCcw, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';

type Tab = 'json' | 'api' | 'regex' | 'contrast';

const SAMPLE_JSON =
  '{"name":"Kashif Hussain","role":"Full-Stack Software Engineer","stack":["React","TypeScript","ASP.NET Core","SQL Server"]}';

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
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function Playground() {
  const [tab, setTab] = useState<Tab>('json');

  // JSON Formatter state
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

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

  const formatJson = (spaces: number) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, spaces));
      setJsonError(null);
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON');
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
    <section id="playground" className="px-5 py-10 sm:px-8" aria-labelledby="playground-heading">
      <SectionReveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                SANDBOX
              </span>
            </div>
            <h2
              id="playground-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
            >
              Playground
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              Interactive developer tools and live UI experiments.
            </p>
          </div>
        </div>

        {/* Window-style Sandbox Container */}
        <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-subtle)]">
          {/* Top Window Bar + Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--grid-border)] bg-[var(--bg-main)] px-3.5 py-2.5">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--grid-border)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--grid-border)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-green)]/60" />
            </div>

            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Playground tools">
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
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                      isActive
                        ? 'border-[var(--accent-green)] bg-[var(--accent-green-light)] text-[var(--accent-green-deep)]'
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
          <div className="p-4 sm:p-5">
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                        jsonError
                          ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                          : 'bg-[var(--accent-green-light)] text-[var(--accent-green-deep)]'
                      }`}
                    >
                      {jsonError ? 'Invalid JSON' : 'Valid JSON'}
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => formatJson(2)}
                        className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
                      >
                        Format
                      </button>
                      <button
                        type="button"
                        onClick={() => formatJson(0)}
                        className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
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
                        className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)]"
                      >
                        {copiedJson ? (
                          <Check className="h-3 w-3 text-[var(--accent-green)]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedJson ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setJsonInput(SAMPLE_JSON);
                          setJsonError(null);
                        }}
                        aria-label="Reset sample JSON"
                        title="Reset sample"
                        className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    rows={6}
                    aria-label="JSON input"
                    className="w-full rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
                  />

                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>{jsonError ? `Error: ${jsonError}` : 'Ready to parse'}</span>
                    <span>{jsonInput.length} chars</span>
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

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => runApiRequest(selectedEndpoint)}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--accent-green-deep)] bg-[var(--accent-green)] px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-[var(--accent-green-deep)]"
                      >
                        <Play className="h-3 w-3" />
                        <span>Send</span>
                      </button>
                    </div>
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
