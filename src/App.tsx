import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppServices } from './app/ServiceContext';
import type { ThemeMode } from './core/types/portfolio';
import { AmbientFieldRenderer } from './infrastructure/canvas/AmbientFieldRenderer';
import { FloatingNavbar, type NavItem } from './presentation/components/FloatingNavbar';
import { Footer } from './presentation/components/Footer';
import { WelcomeLoader } from './presentation/components/WelcomeLoader';
import { AboutSection } from './presentation/sections/AboutSection';
import { ContactSection } from './presentation/sections/ContactSection';
import { ExperienceStatsSection } from './presentation/sections/ExperienceStatsSection';
import { HeroSection } from './presentation/sections/HeroSection';
import { ManifestoSection } from './presentation/sections/ManifestoSection';
import { PortfolioSection } from './presentation/sections/PortfolioSection';
import { ProcessBandSection } from './presentation/sections/ProcessBandSection';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export function App() {
  const { portfolioUseCases, audioService, themeService } = useAppServices();
  const portfolioData = useMemo(() => portfolioUseCases.loadPortfolio(), [portfolioUseCases]);

  const [activeSection, setActiveSection] = useState<string>('home');
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => audioService.isEnabled());
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => themeService.getTheme());

  const ambientHostRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Mount calm Apple warm-light spatial node background field
  useEffect(() => {
    const host = ambientHostRef.current;
    if (!host) return;
    const ambient = new AmbientFieldRenderer();
    ambient.mount(host);
    return () => ambient.dispose();
  }, []);

  // Track active section in navbar using IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Subtle GSAP ambient orb drift & section reveal choreography
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to('.ambient-orb-1', {
        x: 32,
        y: 24,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.ambient-orb-2', {
        x: -28,
        y: -20,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const handleToggleSfx = () => {
    const next = audioService.toggle();
    setSfxEnabled(next);
  };

  const handleToggleTheme = () => {
    const next = themeService.toggle();
    setThemeMode(next);
    audioService.play('click');
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-300"
    >
      <WelcomeLoader brandMark={portfolioData.profile.brandMark} />

      {/* Subtle tactile Swiss editorial paper grain */}
      <div aria-hidden="true" className="editorial-grain" />

      {/* Ultra-subtle neutral pearl ambient depth */}
      <div
        aria-hidden="true"
        className="ambient-orb ambient-orb-1 -top-28 -left-24 h-[460px] w-[460px] bg-[#e4e4e7]/45 dark:bg-white/[0.025]"
      />
      <div
        aria-hidden="true"
        className="ambient-orb ambient-orb-2 top-[38%] -right-28 h-[500px] w-[500px] bg-[#f4f4f5]/55 dark:bg-white/[0.02]"
      />

      {/* Subtle architectural node background canvas */}
      <div ref={ambientHostRef} />

      <FloatingNavbar
        monogram={portfolioData.profile.monogram}
        timezoneLabel={portfolioData.profile.timezoneLabel}
        items={NAV_ITEMS}
        activeSection={activeSection}
        sfxEnabled={sfxEnabled}
        themeMode={themeMode}
        onToggleSfx={handleToggleSfx}
        onToggleTheme={handleToggleTheme}
      />

      <main className="relative z-10">
        <HeroSection profile={portfolioData.profile} />
        <ManifestoSection manifesto={portfolioData.manifesto} />
        <AboutSection profile={portfolioData.profile} />
        <ProcessBandSection steps={portfolioData.processSteps} />
        <ExperienceStatsSection
          education={portfolioData.education}
          experience={portfolioData.experience}
          metrics={portfolioData.metrics}
        />
        <PortfolioSection
          projects={portfolioData.projects}
          skillsInPractice={portfolioData.skillsInPractice}
          certificates={portfolioData.certificates}
          achievements={portfolioData.achievements}
          techStack={portfolioData.techStack}
        />
        <ContactSection profile={portfolioData.profile} />
      </main>

      <Footer
        brandMark={portfolioData.profile.brandMark}
        fullName={`${portfolioData.profile.firstName} ${portfolioData.profile.lastName}`}
      />
    </div>
  );
}

export default App;
