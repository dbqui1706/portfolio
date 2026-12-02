import { useEffect, useMemo, useRef, useState } from 'react';
import { calculateManifestoWordProgress } from '../../core/services/editorialScroll';
import type { ManifestoConfig } from '../../core/types/portfolio';

interface ManifestoSectionProps {
  manifesto: ManifestoConfig;
}

/**
 * Soft Porcelain editorial scroll-driven manifesto section.
 * Words progressively illuminate from muted hairline tone to crisp obsidian ink as the visitor scrolls.
 */
export function ManifestoSection({ manifesto }: ManifestoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const words = useMemo(() => manifesto.statement.split(/\s+/), [manifesto.statement]);
  const [scrollProgress, setScrollProgress] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 1;
    }
    return 0.18;
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Starts revealing as section enters lower 86% of viewport, completes around upper 24%
      const startY = vh * 0.86;
      const endY = vh * 0.24;
      const raw = (startY - rect.top) / (startY - endY + rect.height * 0.25);
      const clamped = Math.max(0.08, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering Manifesto"
      data-testid="manifesto-section"
      className="relative z-10 border-y editorial-rule bg-[var(--bg-surface)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[var(--ink-muted)] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" />
          <span>{manifesto.eyebrow}</span>
        </span>

        <p className="mt-8 font-display text-2xl font-semibold leading-[1.32] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
          {words.map((word, idx) => {
            const p = calculateManifestoWordProgress(idx, words.length, scrollProgress);
            const opacity = 0.24 + p * 0.76;
            return (
              <span
                key={`${word}-${idx}`}
                style={{
                  opacity: Number(opacity.toFixed(3)),
                  color: 'var(--ink-primary)',
                }}
                className="inline-block transition-opacity duration-150"
              >
                {word}
                {idx < words.length - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </p>

        <p className="mx-auto mt-8 max-w-xl font-mono-tech text-xs text-[var(--ink-muted)]">
          {manifesto.footnote}
        </p>
      </div>
    </section>
  );
}
