import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Move, Twitter } from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';
import type { ArchitectProfile, SocialPlatform } from '../../core/types/portfolio';
import { LanyardSceneAdapter } from '../../infrastructure/three/LanyardSceneAdapter';

interface HeroSectionProps {
  profile: ArchitectProfile;
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'x':
      return <Twitter className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
  }
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { audioService, createPhysicsSolver } = useAppServices();
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(profile.roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  const lanyardPortraitUrl =
    profile.portraitDefaultUrl || `${import.meta.env.BASE_URL}assets/portrait-lanyard.jpg`;

  useEffect(() => {
    const roles = profile.roles;
    if (roles.length === 0) return;

    const currentRole = roles[roleIndex % roles.length];
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === currentRole) {
      delay = 2200;
    } else if (isDeleting && typedText === '') {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [profile.roles, roleIndex, typedText, isDeleting]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let adapter: LanyardSceneAdapter | null = null;
    try {
      adapter = new LanyardSceneAdapter({
        badgeConfig: profile.badge,
        portraitUrl: lanyardPortraitUrl,
        physicsSolver: createPhysicsSolver(),
        audioService,
        onDragStateChange: (dragging) => setIsDragging(dragging),
      });
      adapter.mount(host);
    } catch {
      setWebglFailed(true);
    }

    return () => {
      adapter?.dispose();
    };
  }, [profile.badge, lanyardPortraitUrl, audioService, createPhysicsSolver]);

  return (
    <section
      id="home"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl items-stretch px-6 pb-14 lg:px-10 lg:pb-16"
    >
      <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Monochrome Editorial Column (Cleanly Isolated From 3D Lanyard — Zero Overlap) */}
        <div className="flex flex-col items-start justify-center pt-12 pb-2 lg:col-span-6 lg:py-16">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--ink-muted)] opacity-45" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--ink-primary)]" />
            </span>
            <span className="font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
              {profile.availabilityLabel}
            </span>
          </div>

          {/* Dual-Tone Monochrome Editorial Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[4.15rem]">
            <span className="text-[var(--ink-primary)]">{profile.greetingPrefix}</span>
            <br />
            <span className="text-[var(--ink-muted)]">{profile.greetingHighlight}</span>
          </h1>

          {/* Rotating Monospace Typewriter Role */}
          <div className="mt-5 flex min-h-[1.75rem] items-center gap-2 font-mono-tech text-xs font-semibold text-[var(--ink-secondary)] sm:text-sm">
            <span className="text-[var(--ink-subtle)]">//</span>
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="animate-cursor inline-block h-4 w-0.5 bg-[var(--ink-primary)]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-[1.05rem]">
            {profile.heroBio}
          </p>

          {/* Editorial Focus Strip */}
          <div className="mt-6 w-full max-w-xl border-y editorial-rule py-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[var(--ink-subtle)] uppercase">
              Areas of Focus
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--ink-secondary)]">
              {profile.focusAreas.map((area, idx) => (
                <span key={area} className="inline-flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] font-semibold text-[var(--ink-subtle)]">
                    0{idx + 1}
                  </span>
                  <span>{area}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Primary Solid Monochrome Pill CTA & Secondary Hairline Pill CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              onClick={() => audioService.play('click')}
              onMouseEnter={() => audioService.play('hover')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--bg-canvas)] shadow-[0_6px_18px_-10px_rgba(5,5,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_14px_28px_-12px_rgba(5,5,5,0.45)]"
            >
              <span>Explore Systems</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={() => audioService.play('click')}
              onMouseEnter={() => audioService.play('hover')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-7 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
            >
              Start a Conversation
            </a>
          </div>

          {/* Minimal Monochrome Social Row */}
          <div className="mt-9 flex items-center gap-2.5">
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.platform === 'email' ? undefined : '_blank'}
                rel={social.platform === 'email' ? undefined : 'noreferrer'}
                aria-label={social.label}
                title={social.label}
                onClick={() => audioService.play('click')}
                onMouseEnter={() => audioService.play('hover')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
          </div>
        </div>

        {/* Right Interactive Borderless 3D Lanyard Column — Hangs Seamlessly From Top Edge */}
        <div className="relative flex flex-col items-center justify-start lg:col-span-6">
          <div className="relative h-[480px] w-full sm:h-[560px] lg:h-[640px] lg:min-h-[calc(100vh-5rem)]">
            {!webglFailed ? (
              <div
                ref={canvasHostRef}
                data-testid="lanyard-3d-host"
                className="relative h-full w-full select-none"
              />
            ) : (
              <div className="mx-auto mt-12 w-full max-w-[260px] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[#111215] shadow-xl">
                <div className="relative aspect-[5/7] w-full">
                  <img
                    src={lanyardPortraitUrl}
                    alt={profile.badge.fullName}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/70 to-transparent px-5 pt-14 pb-5 text-left">
                    <p className="font-display text-lg font-bold tracking-tight text-[#fbfbfd]">
                      {profile.badge.fullName}
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[11px] font-medium text-[#d4d4d8]">
                      {profile.badge.roleTitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pointer-events-none -mt-5 inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium tracking-[0.02em] text-[var(--ink-subtle)]">
            <Move
              className={`h-3.5 w-3.5 transition-colors duration-200 ${
                isDragging ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-subtle)]'
              }`}
            />
            <span>
              {isDragging ? 'Release to swing pass' : 'Grab & drag the hanging pass'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
