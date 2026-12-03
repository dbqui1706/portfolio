import { ArrowUpRight, Download } from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';
import type { ArchitectProfile } from '../../core/types/portfolio';

interface AboutSectionProps {
  profile: ArchitectProfile;
}

/**
 * Calm, magazine-grade monochrome editorial About section.
 * Asymmetric 2-column split pairing a natural studio portrait with engineering story
 * and a 1px-hairline operating facts strip — zero HUD overlays or gimmicks.
 */
export function AboutSection({ profile }: AboutSectionProps) {
  const { audioService } = useAppServices();
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const facts = [
    {
      label: 'Current Role',
      value: 'Full In Vietnam · ERP & AI Digital Transformation',
    },
    {
      label: 'Education & Research',
      value: 'Nong Lam Univ · GPA 3.31 · 10/10 Thesis',
    },
    {
      label: 'Primary Focus',
      value: profile.focusAreas.slice(0, 2).join(' · '),
    },
    {
      label: 'Operating Principle',
      value: `“${profile.badge.motto}”`,
    },
  ];

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32"
    >
      {/* Editorial Section Header */}
      <div className="mb-14 flex flex-col justify-between gap-4 border-b editorial-rule pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
            01 // About
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="text-[var(--ink-primary)]">About Me. </span>
            <span className="text-[var(--ink-muted)]">Engineering with calm precision.</span>
          </h2>
        </div>

        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
          {profile.timezoneLabel}
        </p>
      </div>

      {/* Asymmetric 2-Column Editorial Split */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Clean Natural Editorial Portrait + Crisp High-Contrast Caption */}
        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={profile.portraitHudUrl}
                alt={`${fullName} — AI Engineer, Backend and DevOps`}
                className="h-full w-full object-cover object-center grayscale-[15%] contrast-[1.03] transition-transform duration-700 ease-out hover:scale-[1.02] hover:grayscale-0"
              />
            </div>
          </div>

          <figcaption className="mt-4 flex flex-col gap-1 border-t editorial-rule pt-3.5 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-xs font-semibold text-[var(--ink-primary)]">
              {fullName} — AI Engineer · ERP &amp; DevOps
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              {profile.location}
            </span>
          </figcaption>
        </figure>

        {/* Right Column: Human Editorial Story + 1px Hairline Key Facts */}
        <div className="flex flex-col lg:col-span-7 lg:pt-2">
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
            {profile.aboutBadge}
          </span>

          <h3 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            {profile.aboutHeadlinePrefix} {profile.aboutHeadlineName}
          </h3>

          <div className="mt-6 space-y-5">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-[1.78] text-[var(--ink-secondary)] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* 1px-Hairline Key Facts & Operating Principle Strip */}
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t editorial-rule pt-8 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="border-l border-[var(--hairline-strong)] pl-4">
                <dt className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Clean Monochrome Navigation & Resume Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t editorial-rule pt-8">
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                data-testid="download-resume-btn"
                onClick={() => audioService.play('click')}
                onMouseEnter={() => audioService.play('hover')}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-all duration-200 hover:opacity-90"
              >
                <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            )}

            <a
              href="#portfolio"
              onClick={() => audioService.play('click')}
              onMouseEnter={() => audioService.play('hover')}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              onClick={() => audioService.play('click')}
              onMouseEnter={() => audioService.play('hover')}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-semibold text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink-primary)]"
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
