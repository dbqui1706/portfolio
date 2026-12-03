import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';
import type {
  AchievementItem,
  CertificateItem,
  PortfolioTabKey,
  ProjectItem,
  ProjectStatus,
  SkillPracticeCase,
  TechSkillItem,
} from '../../core/types/portfolio';
import { TiltCard } from '../components/TiltCard';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  skillsInPractice: SkillPracticeCase[];
  certificates: CertificateItem[];
  achievements: AchievementItem[];
  techStack: TechSkillItem[];
}

const TABS: Array<{ key: PortfolioTabKey; label: string }> = [
  { key: 'projects', label: 'Projects' },
  { key: 'skills-practice', label: 'Skills in Practice' },
  { key: 'certificates', label: 'Publications' },
  { key: 'achievements', label: 'Achievements' },
];

function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<ProjectStatus, string> = {
    PRODUCTION:
      'bg-[#050505]/90 text-[#f4f4f4] border-white/15 dark:bg-[#f4f4f4] dark:text-[#050505] dark:border-black/15',
    OPEN_SOURCE:
      'bg-white/92 text-[#050505] border-black/15 dark:bg-[#17191e]/92 dark:text-[#f4f4f4] dark:border-white/15',
    ACTIVE_RND: 'bg-[#27272a]/92 text-[#f4f4f4] border-white/15',
  };
  const labels: Record<ProjectStatus, string> = {
    PRODUCTION: 'PRODUCTION',
    OPEN_SOURCE: 'OPEN SOURCE',
    ACTIVE_RND: 'ACTIVE R&D',
  };

  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider backdrop-blur-sm ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function TechIcon({ iconKey }: { iconKey: string }) {
  const cls = 'h-4 w-4 text-[var(--ink-primary)]';
  switch (iconKey) {
    case 'go':
      return <Terminal className={cls} />;
    case 'rust':
      return <Cpu className={cls} />;
    case 'k8s':
      return <Layers className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'stream':
      return <Zap className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'iac':
      return <GitBranch className={cls} />;
    case 'network':
      return <Network className={cls} />;
    case 'cache':
      return <Server className={cls} />;
    case 'telemetry':
      return <Activity className={cls} />;
    case 'container':
      return <Box className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function PortfolioSection({
  projects,
  skillsInPractice,
  certificates,
  achievements,
  techStack,
}: PortfolioSectionProps) {
  const { audioService, portfolioUseCases } = useAppServices();
  const [activeTab, setActiveTab] = useState<PortfolioTabKey>('projects');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string>(skillsInPractice[0]?.id ?? '');

  const categories = useMemo(() => portfolioUseCases.getProjectCategories(), [portfolioUseCases]);
  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  );

  const activePracticeCase = useMemo(
    () => skillsInPractice.find((c) => c.id === activeCaseId) ?? skillsInPractice[0],
    [skillsInPractice, activeCaseId]
  );

  const handleSelectTab = (tab: PortfolioTabKey) => {
    setActiveTab(tab);
    setSelectedProject(null);
    audioService.play('click');
  };

  return (
    <section
      id="portfolio"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10"
    >
      {/* Dual-Tone Editorial Header + Single-Row 4-Tab Pill Switcher */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b editorial-rule pb-8 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
            04 // Selected Work &amp; Proof
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="text-[var(--ink-primary)]">Portfolio. </span>
            <span className="text-[var(--ink-muted)]">Built for production scale.</span>
          </h2>
        </div>

        {/* Strict Single-Row Segmented 4-Tab Pill Switcher */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="inline-flex max-w-full shrink-0 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-none rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] p-1"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.key)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer sm:px-4 ${
                  isActive
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PROJECTS (GRID OR IN-PAGE ARCHITECTURE DETAIL VIEW) */}
      {activeTab === 'projects' && (
        <div role="tabpanel" aria-label="Projects">
          {selectedProject ? (
            <div
              data-testid="project-detail-view"
              className="editorial-card rounded-2xl p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b editorial-rule pb-5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    audioService.play('click');
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Projects</span>
                </button>

                <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                  <span>Projects</span>
                  <span>/</span>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {selectedProject.title}
                  </span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <StatusBadge status={selectedProject.status} />
                    <span className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold text-[var(--ink-primary)]">
                    {selectedProject.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                    {selectedProject.description}
                  </p>

                  {/* Hairline Impact Metrics */}
                  <div className="mt-6 grid grid-cols-3 divide-x divide-[var(--hairline)] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
                    {selectedProject.impactMetrics.map((m) => (
                      <div key={m.label} className="p-3.5">
                        <p className="font-display text-xl font-bold text-[var(--ink-primary)]">
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7">
                    <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                      Architecture Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.architectureHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                      Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono-tech text-xs font-medium text-[var(--ink-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                      >
                        <span>Visit Live Reference</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {selectedProject.repositoryUrl && (
                      <a
                        href={selectedProject.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="aspect-[16/11] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
                    <img
                      src={selectedProject.previewImageUrl}
                      alt={`${selectedProject.title} editorial visual`}
                      className="h-full w-full object-cover grayscale-[14%] contrast-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat);
                          audioService.play('click');
                        }}
                        className={`rounded-full px-4 py-1.5 font-mono-tech text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                            : 'border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  Showing {filteredProjects.length} of {projects.length} systems
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, idx) => (
                  <TiltCard
                    key={project.id}
                    maxTiltDeg={3.5}
                    className="group flex flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b editorial-rule bg-[var(--bg-surface)]">
                      <img
                        src={project.previewImageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover grayscale-[20%] contrast-[1.04] transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                      <div className="absolute top-3 left-3">
                        <StatusBadge status={project.status} />
                      </div>
                      <span className="absolute top-3 right-3 rounded-full border border-black/10 bg-white/92 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#050505]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="font-mono-tech text-[11px] font-medium text-[var(--ink-muted)]">
                        {project.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--ink-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t editorial-rule pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProject(project);
                            audioService.play('click');
                          }}
                          className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] hover:underline cursor-pointer"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => audioService.play('click')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: SKILLS IN PRACTICE (CASE EVIDENCE SWITCHER + CORE MATRIX) */}
      {activeTab === 'skills-practice' && (
        <div role="tabpanel" aria-label="Skills in Practice" className="space-y-10">
          {activePracticeCase && (
            <div
              data-testid="skills-in-practice-panel"
              className="editorial-card overflow-hidden rounded-2xl"
            >
              <div className="flex flex-col justify-between gap-4 border-b editorial-rule bg-[var(--bg-surface)]/75 p-6 sm:flex-row sm:items-center sm:px-8">
                <div>
                  <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
                    Verified In Production
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)]">
                    Skills in practice.{' '}
                    <span className="text-[var(--ink-muted)]">Select a system.</span>
                  </h3>
                </div>

                {/* Case Study Pill Switcher */}
                <div className="flex flex-wrap gap-1.5">
                  {skillsInPractice.map((item) => {
                    const active = item.id === activePracticeCase.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveCaseId(item.id);
                          audioService.play('click');
                        }}
                        className={`rounded-full px-4 py-1.5 font-mono-tech text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                            : 'border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b editorial-rule pb-6 lg:flex-row lg:items-end">
                  <div>
                    <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                      {activePracticeCase.role}
                    </p>
                    <h4 className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)]">
                      {activePracticeCase.projectTitle}
                    </h4>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {activePracticeCase.summary}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-4 py-2.5">
                    <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                      Measured Outcome
                    </p>
                    <p className="mt-0.5 font-mono-tech text-xs font-bold text-[var(--ink-primary)]">
                      {activePracticeCase.outcome}
                    </p>
                  </div>
                </div>

                {/* 3-Column Applied Skill Breakdown */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-[var(--hairline)]">
                  {activePracticeCase.columns.map((col, idx) => (
                    <div key={col.heading} className={idx > 0 ? 'md:pl-6' : ''}>
                      <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                        0{idx + 1} · {col.heading}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {col.items.map((tech) => (
                          <li
                            key={tech}
                            className="flex items-center gap-2 text-sm font-medium text-[var(--ink-primary)]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Complete Hairline Core Stack Matrix */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                Core AI, Backend &amp; DevOps Matrix
              </h3>
              <span className="font-mono-tech text-xs text-[var(--ink-subtle)]">
                {techStack.length} technologies
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--hairline)] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] sm:grid-cols-3 lg:grid-cols-4">
              {techStack.map((skill) => (
                <div
                  key={skill.id}
                  className="flex flex-col items-start p-5 transition-colors hover:bg-[var(--bg-surface)]/80"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
                    <TechIcon iconKey={skill.iconKey} />
                  </div>
                  <h4 className="mt-3.5 font-display text-sm font-bold text-[var(--ink-primary)]">
                    {skill.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{skill.category}</p>
                  <span className="mt-2.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink-secondary)]">
                    {skill.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PUBLICATIONS & CREDENTIALS */}
      {activeTab === 'certificates' && (
        <div role="tabpanel" aria-label="Publications" className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {certificates.map((cert) => (
            <TiltCard key={cert.id} maxTiltDeg={3} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider text-[var(--ink-primary)]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {cert.accentLabel}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {cert.issuedDate}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">{cert.issuer}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t editorial-rule pt-4">
                <span className="font-mono-tech text-xs text-[var(--ink-subtle)]">
                  REF: {cert.credentialId}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => audioService.play('click')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] hover:underline"
                  >
                    <span>View Reference</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      )}

      {/* TAB 4: ACHIEVEMENTS */}
      {activeTab === 'achievements' && (
        <div role="tabpanel" aria-label="Achievements" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {achievements.map((ach, idx) => (
            <TiltCard key={ach.id} maxTiltDeg={3} className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[var(--ink-subtle)]">
                    0{idx + 1}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
                    <Trophy className="h-4 w-4" />
                  </div>
                </div>
                <span className="rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--ink-primary)]">
                  {ach.metricBadge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-primary)]">
                {ach.title}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                <Award className="h-3.5 w-3.5 text-[var(--ink-primary)]" />
                <span>
                  {ach.organization} · {ach.year}
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {ach.description}
              </p>
            </TiltCard>
          ))}
        </div>
      )}
    </section>
  );
}
