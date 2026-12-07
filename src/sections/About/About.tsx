import { motion } from 'framer-motion';
import {
  SectionReveal,
  staggerContainer,
  staggerItem,
} from '../../components/MotionPrimitives/MotionPrimitives';
import { personalInfo } from '../../data/personalInfo';

export function About() {
  return (
    <section id="about" className="px-5 py-10 sm:px-8 sm:py-12" aria-labelledby="about-heading">
      <SectionReveal>
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                ABOUT
              </span>
            </div>
            <h2
              id="about-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(1.625rem, 2vw + 0.9rem, 2.125rem)', lineHeight: 1.18 }}
            >
              About Me
            </h2>
          </div>

          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            01 / INTRODUCTION
          </span>
        </div>

        {/* Two-Column Editorial Introduction */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-7 lg:gap-8">
          <div className="max-w-[60ch] space-y-5 md:col-span-7">
            <p className="text-[15.5px] font-medium leading-[1.78] text-[var(--text-primary)] sm:text-[16.5px]">
              {personalInfo.aboutParagraphs[0]}
            </p>
            <p className="text-[14.5px] font-normal leading-[1.78] text-[var(--text-secondary)] sm:text-[15.5px]">
              {personalInfo.aboutParagraphs[1]}
            </p>
          </div>

          <aside
            aria-label="Developer Profile Details"
            className="md:col-span-5"
          >
            <div className="divide-y divide-[var(--grid-border)] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)]/85 shadow-[var(--shadow-subtle)]">
              {personalInfo.profileDetails.map((detail) => {
                const isStack = detail.label === 'PRIMARY STACK';
                return (
                  <div
                    key={detail.index}
                    className="group px-4 py-3.5 transition-all duration-200 hover:bg-[var(--bg-surface-tint)]/45 sm:px-5"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      <span className="text-[var(--accent-gold)]">{detail.index}</span> — {detail.label}
                    </p>
                    {isStack ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {detail.value.split(' · ').map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[var(--accent-green)]/40"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-green-deep)]">
                        {detail.value}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Core Focus — Six Capabilities */}
        <div className="mt-10 border-t border-[var(--grid-border)] pt-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  CORE FOCUS
                </p>
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                Areas of software engineering and development I focus on.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              {personalInfo.coreFocusCapabilities.length} capabilities
            </span>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
          >
            {personalInfo.coreFocusCapabilities.map((cap) => (
              <motion.article
                key={cap.index}
                variants={staggerItem}
                className="group flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)]/85 p-4 transition-all duration-[250ms] ease-out hover:-translate-y-1 hover:border-[var(--accent-green)]/55 hover:bg-[var(--bg-surface)] hover:shadow-[var(--shadow-card)] sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-green)] transition-transform duration-[250ms] ease-out group-hover:scale-125"
                        aria-hidden="true"
                      />
                      <h3 className="text-[15px] font-bold tracking-[-0.015em] text-[var(--text-primary)] transition-colors duration-[250ms] group-hover:text-[var(--accent-green-deep)]">
                        {cap.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)]">
                      {cap.index}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] font-normal leading-[1.65] text-[var(--text-secondary)]">
                    {cap.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </SectionReveal>
    </section>
  );
}
