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
        <div className="group relative mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--accent-green)]/45 hover:shadow-[var(--shadow-card)] sm:p-6">
          {/* Subtle radial green aura */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(52,211,153,0.12),transparent_72%)]"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#86efac]/70 bg-[#dcfce7]/80 text-[#10b981] transition-transform duration-200 group-hover:scale-105 dark:border-[#22c55e]/35 dark:bg-[#22c55e]/15 dark:text-[#34d399]">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.15em] text-[#10b981] dark:text-[#34d399]">
                  2026 EARNING GOAL
                </span>
              </div>

              <span className="rounded-full border border-[#86efac]/50 bg-[#dcfce7]/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#15803d] dark:border-[#22c55e]/30 dark:bg-[#22c55e]/15 dark:text-[#4ade80]">
                {PROGRESS_PERCENT}% complete
              </span>
            </div>

            {/* Progress Bar with Flowing Glow */}
            <div
              className="relative mt-5 h-3.5 w-full overflow-hidden rounded-full border border-[var(--grid-border)]/70 bg-[var(--bg-main)] shadow-inner"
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
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#6ee7b7] shadow-[0_0_14px_rgba(52,211,153,0.55)]"
              >
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    repeatDelay: 0.7,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
              </motion.div>

              {/* Glowing white tip dot */}
              <motion.span
                initial={{ left: '0%', opacity: 0 }}
                whileInView={{ left: `calc(${PROGRESS_PERCENT}% - 12px)`, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-5 flex items-end justify-between gap-4 border-t border-[var(--grid-border)]/60 pt-4">
              <div>
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  Earned so far
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums tracking-tight text-[#10b981] dark:text-[#34d399] sm:text-2xl">
                  ${EARNED_SO_FAR.toLocaleString()}
                </p>
              </div>

              <div className="text-right">
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  Annual goal
                </p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums tracking-tight text-[#10b981] dark:text-[#34d399] sm:text-2xl">
                  ${ANNUAL_GOAL.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
