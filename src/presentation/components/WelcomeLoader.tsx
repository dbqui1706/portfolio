import { useEffect, useState } from 'react';

interface WelcomeLoaderProps {
  brandMark: string;
}

export function WelcomeLoader({ brandMark }: WelcomeLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'gone'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'gone';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'gone') return;
    const exitTimer = window.setTimeout(() => setPhase('exiting'), 680);
    const removeTimer = window.setTimeout(() => setPhase('gone'), 1100);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden={phase === 'exiting'}
      style={{ backgroundColor: 'var(--bg-canvas)' }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.83,0,0.17,1)] ${
        phase === 'exiting' ? 'pointer-events-none opacity-0 -translate-y-4' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)] animate-pulse" />
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
            Loading Architecture Portfolio
          </span>
        </div>

        <p className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          {brandMark}
        </p>

        <div className="h-0.5 w-48 overflow-hidden rounded-full bg-[var(--hairline)]">
          <div className="animate-loader-bar h-full w-full rounded-full bg-[var(--ink-primary)]" />
        </div>
      </div>
    </div>
  );
}
