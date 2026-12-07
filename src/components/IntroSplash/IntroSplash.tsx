import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

const LETTERS = ['K', 'A', 'S', 'H', 'I', 'F'];

interface AmbientParticle {
  top: string;
  left: string;
  size: number;
  color: string;
  opacity: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
  desktopOnly?: boolean;
}

// Positioned around outer edges so the central KASHIF typography stays crisp and readable
const AMBIENT_PARTICLES: AmbientParticle[] = [
  { top: '12%', left: '10%', size: 3, color: '#237A50', opacity: 0.45, dx: 18, dy: -22, duration: 14, delay: 0 },
  { top: '18%', left: '84%', size: 2.5, color: '#202923', opacity: 0.35, dx: -16, dy: 20, duration: 18, delay: 0.4 },
  { top: '28%', left: '16%', size: 2, color: '#656D66', opacity: 0.4, dx: 14, dy: 16, duration: 22, delay: 0.8, desktopOnly: true },
  { top: '24%', left: '72%', size: 3.5, color: '#83A98B', opacity: 0.45, dx: -20, dy: -14, duration: 19, delay: 0.2 },
  { top: '72%', left: '14%', size: 3, color: '#237A50', opacity: 0.4, dx: 22, dy: -18, duration: 16, delay: 0.6 },
  { top: '78%', left: '82%', size: 2.5, color: '#202923', opacity: 0.35, dx: -18, dy: -24, duration: 21, delay: 0.3 },
  { top: '84%', left: '28%', size: 4, color: '#83A98B', opacity: 0.3, dx: 12, dy: -16, duration: 26, delay: 1.0, desktopOnly: true },
  { top: '14%', left: '54%', size: 2, color: '#656D66', opacity: 0.35, dx: -12, dy: 14, duration: 24, delay: 0.5, desktopOnly: true },
  { top: '65%', left: '88%', size: 3, color: '#237A50', opacity: 0.38, dx: -15, dy: 18, duration: 17, delay: 0.9, desktopOnly: true },
  { top: '42%', left: '7%', size: 2.5, color: '#202923', opacity: 0.3, dx: 16, dy: -12, duration: 20, delay: 0.7 },
  { top: '52%', left: '92%', size: 3.5, color: '#83A98B', opacity: 0.35, dx: -14, dy: -18, duration: 25, delay: 1.1, desktopOnly: true },
  { top: '88%', left: '66%', size: 2, color: '#656D66', opacity: 0.35, dx: 15, dy: -14, duration: 23, delay: 0.4 },
];

export function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-main)] px-4 select-none"
          aria-label="Kashif Hussain Full-Stack Developer introduction"
        >
          {/* Ambient Corner Glows & Soft Breathing Orbs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <motion.div
              animate={{
                x: [0, 24, 0],
                y: [0, 18, 0],
                opacity: [0.14, 0.24, 0.14],
              }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#237A50]/20 blur-3xl sm:h-96 sm:w-96"
            />

            <motion.div
              animate={{
                x: [0, -22, 0],
                y: [0, -20, 0],
                opacity: [0.12, 0.22, 0.12],
              }}
              transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#83A98B]/25 blur-3xl sm:h-96 sm:w-96"
            />

            <motion.div
              animate={{
                y: [0, -14, 0],
                opacity: [0.18, 0.35, 0.18],
                scale: [0.95, 1.08, 0.95],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute right-[18%] top-[22%] h-20 w-20 rounded-full bg-[#237A50]/15 blur-2xl"
            />

            {/* Subtle Horizontal Light Sweep */}
            <motion.div
              animate={{ x: ['-110%', '140%'], opacity: [0, 0.35, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#DCEBDD]/30 to-transparent"
            />
          </div>

          {/* Animated Orbital Curves Behind Typography */}
          <svg
            viewBox="0 0 800 500"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Outer subtle static arc */}
            <ellipse
              cx="400"
              cy="250"
              rx="340"
              ry="165"
              fill="none"
              stroke="var(--grid-border)"
              strokeWidth="0.9"
              opacity="0.55"
            />
            {/* Animated emerald highlight segment */}
            <motion.ellipse
              cx="400"
              cy="250"
              rx="340"
              ry="165"
              fill="none"
              stroke="var(--accent-green)"
              strokeWidth="1.1"
              strokeDasharray="90 760"
              opacity="0.4"
              animate={{ strokeDashoffset: [0, -850] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            {/* Inner tilted orbital curve (tablet/desktop) */}
            <g className="hidden md:block" transform="rotate(-12 400 250)">
              <ellipse
                cx="400"
                cy="250"
                rx="265"
                ry="120"
                fill="none"
                stroke="var(--accent-sage)"
                strokeWidth="0.75"
                opacity="0.3"
              />
              <motion.ellipse
                cx="400"
                cy="250"
                rx="265"
                ry="120"
                fill="none"
                stroke="var(--accent-green)"
                strokeWidth="1.2"
                strokeDasharray="65 620"
                opacity="0.45"
                animate={{ strokeDashoffset: [0, 685] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              />
            </g>
          </svg>

          {/* Drifting Ambient Particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {AMBIENT_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: p.opacity * 0.6 }}
                animate={{
                  x: [0, p.dx, 0],
                  y: [0, p.dy, 0],
                  opacity: [p.opacity * 0.5, p.opacity, p.opacity * 0.4],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`absolute rounded-full ${p.desktopOnly ? 'hidden sm:block' : ''}`}
                style={{
                  top: p.top,
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.color,
                }}
              />
            ))}
          </div>

          {/* Central Content Layer — Preserved KASHIF Typography & Animation */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Architectural Double-Outline KASHIF */}
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              {LETTERS.map((char, idx) => (
                <motion.div
                  key={char + idx}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  <svg
                    viewBox="0 0 80 96"
                    className="h-14 w-11 sm:h-20 sm:w-16 md:h-24 md:w-20"
                    aria-hidden="true"
                  >
                    {/* Outer architectural stroke */}
                    <motion.text
                      x="50%"
                      y="76"
                      textAnchor="middle"
                      fill="none"
                      stroke="var(--text-primary)"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                      initial={{ strokeDasharray: 260, strokeDashoffset: 260 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{
                        duration: 0.95,
                        delay: idx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '74px',
                        fontWeight: 800,
                      }}
                    >
                      {char}
                    </motion.text>

                    {/* Inner parallel hairline for double-line blueprint feel */}
                    <motion.text
                      x="50%"
                      y="76"
                      textAnchor="middle"
                      fill="none"
                      stroke="var(--accent-green)"
                      strokeWidth="0.75"
                      strokeLinejoin="round"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.65 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.55 + idx * 0.07,
                        ease: 'easeOut',
                      }}
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '74px',
                        fontWeight: 800,
                        transform: 'scale(0.94)',
                        transformOrigin: '50% 60%',
                      }}
                    >
                      {char}
                    </motion.text>
                  </svg>
                </motion.div>
              ))}
            </div>

            {/* Spaced Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.34em' }}
              transition={{
                duration: 0.7,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 text-center font-mono text-[10px] font-medium uppercase text-[var(--text-primary)] sm:text-xs"
            >
              FULLSTACK DEVELOPER
            </motion.p>

            {/* Enhanced Underline with Soft Emerald Glow & Travelling Pulse */}
            <div className="relative mt-6 h-[1.5px] w-28 overflow-hidden rounded-full" aria-hidden="true">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-green)] to-transparent shadow-[0_0_8px_rgba(35,122,80,0.45)]"
              />
              <motion.span
                animate={{ x: ['-100%', '220%'] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
