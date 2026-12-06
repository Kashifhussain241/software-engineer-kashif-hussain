import { useEffect, useState } from 'react';

interface IntroPhrase {
  text: string;
  highlight: string;
}

const PHRASES: IntroPhrase[] = [
  { text: "I'm Kashif.", highlight: 'Kashif.' },
  { text: 'Full-Stack Developer.', highlight: 'Developer.' },
  { text: 'Building Digital Experiences.', highlight: 'Digital' },
  { text: 'Turning Ideas Into Reality.', highlight: 'Reality.' },
];

const TYPE_SPEED_MS = 130;
const DELETE_SPEED_MS = 65;
const HOLD_MS = 2600;
const PAUSE_BEFORE_NEXT_MS = 450;

export function HeroIntroAnimation() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const current = PHRASES[phraseIndex];

  useEffect(() => {
    let timer: number;

    if (!isDeleting && charCount < current.text.length) {
      timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, TYPE_SPEED_MS);
    } else if (!isDeleting && charCount === current.text.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, HOLD_MS);
    } else if (isDeleting && charCount > 0) {
      timer = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, DELETE_SPEED_MS);
    } else if (isDeleting && charCount === 0) {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, PAUSE_BEFORE_NEXT_MS);
    }

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, current.text.length]);

  const typedText = current.text.slice(0, charCount);
  const highlightStart = current.text.indexOf(current.highlight);
  const highlightEnd = highlightStart + current.highlight.length;

  const beforeHighlight =
    highlightStart >= 0 ? typedText.slice(0, Math.min(typedText.length, highlightStart)) : typedText;
  const highlightedPart =
    highlightStart >= 0 && typedText.length > highlightStart
      ? typedText.slice(highlightStart, Math.min(typedText.length, highlightEnd))
      : '';
  const afterHighlight =
    highlightStart >= 0 && typedText.length > highlightEnd ? typedText.slice(highlightEnd) : '';

  return (
    <div
      className="pointer-events-none relative mb-8 flex min-h-[4.25rem] w-full items-center justify-center overflow-hidden px-2 text-center sm:min-h-[5.25rem]"
      aria-live="polite"
      aria-atomic="true"
    >
      <p
        className="font-normal tracking-tight text-[var(--text-primary)]"
        style={{
          fontFamily: "'Silkscreen', monospace",
          fontSize: 'clamp(1.45rem, 3.6vw + 0.5rem, 2.75rem)',
          lineHeight: 1.25,
        }}
      >
        <span>{beforeHighlight}</span>
        {highlightedPart && (
          <span className="text-[var(--accent-green)]">{highlightedPart}</span>
        )}
        <span>{afterHighlight}</span>
        <span
          className="ml-1 inline-block h-[0.95em] w-[2.5px] translate-y-[0.12em] animate-pulse bg-[var(--accent-green)]"
          aria-hidden="true"
        />
      </p>
    </div>
  );
}
