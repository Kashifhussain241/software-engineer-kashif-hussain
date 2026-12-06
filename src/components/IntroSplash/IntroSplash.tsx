import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

const LETTERS = ['K', 'A', 'S', 'H', 'I', 'F'];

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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-main)] px-4 select-none"
          aria-label="Kashif Hussain Full-Stack Developer introduction"
        >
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

          {/* Subtle progress line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 h-[1.5px] w-28 origin-left bg-gradient-to-r from-[var(--accent-green)] to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

