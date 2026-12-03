import { useEffect, useRef, useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import type { KeyMetric, TimelineEntry } from '../../core/types/portfolio';
import { TiltCard } from '../components/TiltCard';

interface ExperienceStatsSectionProps {
  education: TimelineEntry[];
  experience: TimelineEntry[];
  metrics: KeyMetric[];
}

function AnimatedMetricValue({ metric, trigger }: { metric: KeyMetric; trigger: boolean }) {
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setDisplayVal(metric.value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayVal(metric.value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayVal(metric.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [metric.value, trigger]);

  const formatted = metric.decimals
    ? displayVal.toFixed(metric.decimals)
    : Math.round(displayVal).toString();

  return (
    <span>
      {formatted}
      {metric.suffix}
    </span>
  );
}

export function ExperienceStatsSection({
  education,
  experience,
  metrics,
}: ExperienceStatsSectionProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10"
    >
      {/* Dual-Tone Editorial Header */}
      <div className="mb-14 flex flex-col justify-between gap-4 border-b editorial-rule pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
            03 // Track Record
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="text-[var(--ink-primary)]">Experience. </span>
            <span className="text-[var(--ink-muted)]">&amp; academic foundations.</span>
          </h2>
        </div>

        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
          2021 — Present · AI, ERP &amp; Infrastructure
        </p>
      </div>

      {/* 2-Column Editorial Hairline Cards */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left: Education & Specializations */}
        <div>
          <div className="mb-5 flex items-center gap-2.5 border-b editorial-rule pb-3">
            <GraduationCap className="h-4 w-4 text-[var(--ink-primary)]" />
            <h3 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-primary)] uppercase">
              Education &amp; Specializations
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {education.map((entry, idx) => (
              <TiltCard key={entry.id} maxTiltDeg={3} className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[10px] font-semibold text-[var(--ink-subtle)]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-0.5 font-display text-lg font-bold text-[var(--ink-primary)]">
                      {entry.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {entry.organization} ·{' '}
                      <span className="font-normal text-[var(--ink-muted)]">{entry.location}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
                    {entry.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {entry.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Right: Professional Experience */}
        <div>
          <div className="mb-5 flex items-center gap-2.5 border-b editorial-rule pb-3">
            <Briefcase className="h-4 w-4 text-[var(--ink-primary)]" />
            <h3 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-primary)] uppercase">
              Professional Experience
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {experience.map((entry, idx) => (
              <TiltCard key={entry.id} maxTiltDeg={3} className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[10px] font-semibold text-[var(--ink-subtle)]">
                      0{idx + 1}
                    </span>
                    <h4 className="mt-0.5 font-display text-lg font-bold text-[var(--ink-primary)]">
                      {entry.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {entry.organization} ·{' '}
                      <span className="font-normal text-[var(--ink-muted)]">{entry.location}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
                    {entry.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {entry.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>

      {/* Obsidian Dark Contrast Metrics Strip for Natural Visual Rhythm */}
      <div
        ref={statsRef}
        aria-label="Key Architecture Metrics"
        className="mt-14 grid grid-cols-2 divide-x divide-y divide-white/12 overflow-hidden rounded-2xl border border-white/12 bg-[#17191e] text-[#f4f4f4] lg:grid-cols-4 lg:divide-y-0"
      >
        {metrics.map((metric, idx) => (
          <div key={metric.id} className="relative overflow-hidden p-6 sm:p-8">
            <span className="font-mono-tech text-[10px] font-semibold text-[#a1a1aa]">
              0{idx + 1}
            </span>
            <p className="mt-2 font-display text-3xl font-bold text-[#f4f4f4] sm:text-4xl">
              <AnimatedMetricValue metric={metric} trigger={statsVisible} />
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#a1a1aa] sm:text-sm">
              {metric.label}
            </p>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-3 font-display text-6xl font-extrabold tracking-tighter text-white/[0.04] select-none"
            >
              {metric.watermark}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
