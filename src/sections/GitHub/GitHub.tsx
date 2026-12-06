import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { ContributionCalendar } from '../../components/ContributionCalendar/ContributionCalendar';
import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { personalInfo } from '../../data/personalInfo';

const GITHUB_USERNAME = personalInfo.githubUsername;

const EARNED_SO_FAR = 1000;
const ANNUAL_GOAL = 10000;
const PROGRESS_PERCENT = Math.round((EARNED_SO_FAR / ANNUAL_GOAL) * 100);

export function GitHub() {
  return (
    <section id="github" className="px-5 py-10 sm:px-8" aria-labelledby="github-heading">
      <SectionReveal>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                Open Source
              </span>
            </div>
            <h2
              id="github-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
            >
              GitHub Contributions
            </h2>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-5">
          <ContributionCalendar username={GITHUB_USERNAME} />
        </div>

        {/* 2026 Earning Goal */}
        <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-green)]/30 bg-[var(--accent-green-light)] text-[var(--accent-green)]">
                <TrendingUp className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-green)]">
                2026 EARNING GOAL
              </span>
            </div>

            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {PROGRESS_PERCENT}% complete
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="relative mt-4 h-3 w-full overflow-hidden rounded-full border border-[var(--grid-border)] bg-[var(--bg-main)]"
            role="progressbar"
            aria-valuenow={EARNED_SO_FAR}
            aria-valuemin={0}
            aria-valuemax={ANNUAL_GOAL}
            aria-label="2026 earning goal progress"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${PROGRESS_PERCENT}%` }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#4ade80]"
            >
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-100%', '220%'] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
              <motion.span
                animate={{ scale: [1, 1.2, 1], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-0.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                aria-hidden="true"
              />
            </motion.div>
          </div>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                Earned so far
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tracking-tight text-[var(--accent-green)] sm:text-xl">
                ${EARNED_SO_FAR.toLocaleString()}
              </p>
            </div>

            <div className="text-right">
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                Annual goal
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tracking-tight text-[var(--accent-green)] sm:text-xl">
                ${ANNUAL_GOAL.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
