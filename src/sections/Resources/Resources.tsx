import { ArrowUpRight, Download, Eye, FileText } from 'lucide-react';
import { siGithub, siWhatsapp } from 'simple-icons';
import tjSportsScreenshot from '../../assets/images/tjsport.png';
import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { personalInfo } from '../../data/personalInfo';
import { projects } from '../../data/projects';

export function Resources() {
  const featuredProject = projects[1] ?? projects[0];
  const hasWhatsApp = !personalInfo.whatsapp.startsWith('[ADD');

  return (
    <section id="resources" className="px-5 py-10 sm:px-8" aria-labelledby="resources-heading">
      <SectionReveal>
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
              Resources &amp; Connect
            </span>
          </div>
          <h2
            id="resources-heading"
            className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
          >
            Resources &amp; Profiles
          </h2>
        </div>

        <div className="mt-6 space-y-4">
          {/* A. Featured Project Area */}
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--accent-green)]/60 hover:shadow-[var(--shadow-card)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-green)]">
                      RECENT PROJECT
                    </span>
                    <span className="rounded-[var(--radius-sm)] border border-[var(--accent-green)]/25 bg-[var(--accent-green-light)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-green-deep)]">
                      {featuredProject.status}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                    {featuredProject.overview}
                  </p>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-green-deep)] transition-colors hover:text-[var(--accent-green)]"
                  >
                    <span>Explore project details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--grid-border)] bg-[var(--bg-secondary)]/60 p-3.5 lg:col-span-7 lg:border-l lg:border-t-0">
                <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface)] shadow-[var(--shadow-subtle)]">
                  <div className="flex items-center justify-between border-b border-[var(--grid-border)] bg-[var(--bg-main)] px-3 py-1.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[var(--grid-border)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--grid-border)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--grid-border)]" />
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {featuredProject.title}
                    </span>
                    <span className="w-8" aria-hidden="true" />
                  </div>
                  <div className="overflow-hidden bg-[var(--bg-main)]">
                    <img
                      src={tjSportsScreenshot}
                      alt={`${featuredProject.title} application preview`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* B. Social Profile Cards (LinkedIn & GitHub) */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] text-[#0A66C2] transition-transform duration-200 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                    LinkedIn
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                    {personalInfo.linkedinDisplayName}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-green)]" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] text-[var(--text-primary)] transition-transform duration-200 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d={siGithub.path} />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                    GitHub
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                    {personalInfo.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-green)]" />
            </a>
          </div>

          {/* C. Resume Card & D. WhatsApp / Contact Card */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {/* Resume Card */}
            <div className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--accent-green)]/25 bg-[var(--bg-surface-tint)] text-[var(--accent-green-deep)]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                    Resume
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                    Download my professional CV
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Kashif-Hussain-CV.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--accent-green-deep)] bg-[var(--accent-green)] px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--accent-green-deep)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {/* WhatsApp / Contact Card */}
            <div className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-main)] text-[#25D366]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d={siWhatsapp.path} />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                    WhatsApp
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                    Let&apos;s connect
                  </p>
                </div>
              </div>

              <div className="mt-4">
                {hasWhatsApp ? (
                  <a
                    href={personalInfo.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--accent-green-deep)] bg-[var(--accent-green)] px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--accent-green-deep)]"
                  >
                    <span>Contact Me</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-dashed border-[var(--grid-border)] bg-[var(--bg-main)] px-3 py-2">
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {personalInfo.whatsapp}
                    </span>
                    <a
                      href="#contact"
                      className="font-mono text-[11px] font-semibold text-[var(--accent-green)] hover:underline"
                    >
                      Contact Form ↓
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
