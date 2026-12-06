import { motion, MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { CursorBubbleEffect } from './components/CursorBubbleEffect/CursorBubbleEffect';
import { Footer } from './components/Footer/Footer';
import { HatchDivider } from './components/HatchDivider/HatchDivider';
import { IntroSplash } from './components/IntroSplash/IntroSplash';
import { Navbar } from './components/Navbar/Navbar';
import { ParticleBackground } from './components/ParticleBackground/ParticleBackground';
import { ProfileHero } from './components/ProfileHero/ProfileHero';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { Experience } from './sections/Experience/Experience';
import { GitHub } from './sections/GitHub/GitHub';
import { Organizations } from './sections/Organizations/Organizations';
import { Playground } from './sections/Playground/Playground';
import { Projects } from './sections/Projects/Projects';
import { Resources } from './sections/Resources/Resources';
import { Skills } from './sections/Skills/Skills';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [showIntro, setShowIntro] = useState(true);

  return (
    <MotionConfig reducedMotion="never">
    <IntroSplash visible={showIntro} onComplete={() => setShowIntro(false)} />

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 14 : 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="viewport-grid-bg relative min-h-screen w-full text-[var(--text-primary)]"
    >
      {/* Skip-to-main for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:border focus:border-[var(--accent-green)] focus:bg-[var(--bg-surface)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-[var(--accent-green)]"
      >
        Skip to main content
      </a>

      <ParticleBackground />
      <CursorBubbleEffect />

      <div className="relative z-10 flex min-h-screen w-full flex-col bg-[var(--bg-main)]/85">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 border-x border-[var(--grid-border)]">
          <ProfileHero />
          <HatchDivider />
          <About />
          <HatchDivider />
          <Skills />
          <HatchDivider />
          <GitHub />
          <HatchDivider />
          <Experience />
          <HatchDivider />
          <Organizations />
          <HatchDivider />
          <Projects />
          <HatchDivider />
          <Playground />
          <HatchDivider />
          <Resources />
          <HatchDivider />
          <Contact />
          <HatchDivider />
        </main>

        <div className="mx-auto w-full max-w-5xl border-x border-[var(--grid-border)]">
          <Footer />
        </div>
      </div>
    </motion.div>
    </MotionConfig>
  );
}

export default App;
