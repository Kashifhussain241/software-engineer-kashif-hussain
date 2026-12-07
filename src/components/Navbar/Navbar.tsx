import { AnimatePresence, motion } from 'framer-motion';
import { Info, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siGithub } from 'simple-icons';
import { personalInfo } from '../../data/personalInfo';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { Theme } from '../../hooks/useTheme';
import { DigitalClock } from '../DigitalClock/DigitalClock';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'playground', label: 'Playground' },
  { id: 'resources', label: 'Resources' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  const hasEmail = !personalInfo.email.startsWith('[ADD');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInfoOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--grid-border)] bg-[var(--bg-main)]/85 shadow-[var(--shadow-subtle)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-[var(--header-height)] max-w-5xl items-center justify-between gap-3 px-3.5 sm:px-6">
        {/* LEFT: Extreme top-left Clock + Date + Brand */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <DigitalClock />
          <span className="h-5 w-px bg-[var(--grid-border)]" aria-hidden="true" />
          <a
            href="#portfolio"
            className="text-[14px] font-bold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-green)] sm:text-[15px]"
          >
            kashif<span className="text-[var(--accent-green)]">.</span>dev
          </a>
        </div>

        {/* CENTER: Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] transition-colors lg:text-[13px] ${
                  isActive
                    ? 'font-semibold text-[var(--accent-green-deep)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]/70 hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-[var(--radius-sm)] border border-[var(--accent-green)]/25 bg-[var(--accent-green-light)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Info, GitHub, Theme Toggle, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="relative">
            <motion.button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              aria-expanded={infoOpen}
              aria-label="Toggle quick profile information"
              title="Quick profile information"
              animate={
                infoOpen
                  ? undefined
                  : {
                      boxShadow: [
                        '0 0 5px rgba(35, 122, 80, 0.16)',
                        '0 0 11px rgba(35, 122, 80, 0.36)',
                        '0 0 5px rgba(35, 122, 80, 0.16)',
                      ],
                    }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              className={`flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border bg-[var(--bg-surface)] transition-colors duration-200 ${
                infoOpen
                  ? 'border-[var(--accent-green)] bg-[var(--accent-green-light)] text-[var(--accent-green-deep)] shadow-[0_0_12px_rgba(35,122,80,0.4)]'
                  : 'border-[var(--accent-green)]/40 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
            </motion.button>

            <AnimatePresence>
              {infoOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  role="dialog"
                  aria-label="Quick profile information"
                  className="absolute right-0 mt-2 w-64 rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3.5 shadow-[var(--shadow-card)]"
                >
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    {personalInfo.name}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{personalInfo.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent-green)]">
                    {personalInfo.location}
                  </p>
                  <div className="mt-2.5 flex flex-col gap-1.5 border-t border-[var(--grid-border)] pt-2.5 font-mono text-[11px]">
                    <span className="text-[var(--text-secondary)]">
                      Email:{' '}
                      {hasEmail ? (
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="text-[var(--text-primary)] underline decoration-[var(--grid-border)] hover:text-[var(--accent-green)]"
                        >
                          {personalInfo.email}
                        </a>
                      ) : (
                        <span>{personalInfo.email}</span>
                      )}
                    </span>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--text-primary)] transition-colors hover:text-[var(--accent-green)]"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--text-primary)] transition-colors hover:text-[var(--accent-green)]"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub profile"
            animate={{
              boxShadow: [
                '0 0 10px rgba(20, 168, 0, 0.35)',
                '0 0 20px rgba(20, 168, 0, 0.72)',
                '0 0 10px rgba(20, 168, 0, 0.35)',
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[#14A800]/60 bg-[#14A800]/10 text-[#14A800] transition-colors duration-200 hover:border-[#14A800] hover:bg-[#14A800]/15 dark:border-[#22C55E]/60 dark:bg-[#22C55E]/10 dark:text-[#22C55E]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d={siGithub.path} />
            </svg>
          </motion.a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--grid-border)] bg-[var(--bg-surface)] md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col px-4 py-2.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-green-light)] font-semibold text-[var(--accent-green-deep)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
