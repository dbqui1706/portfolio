export type ThemeMode = 'light' | 'dark';

export type ProjectStatus = 'PRODUCTION' | 'ACTIVE_RND' | 'OPEN_SOURCE';

export type PortfolioTabKey = 'projects' | 'skills-practice' | 'certificates' | 'achievements';

export type SocialPlatform = 'github' | 'linkedin' | 'x' | 'email';

export type SfxCue = 'hover' | 'click' | 'grab' | 'release' | 'hudScan' | 'success';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  href: string;
  copyValue?: string;
}

export interface LanyardBadgeConfig {
  strapText: string;
  organization: string;
  department: string;
  roleTitle: string;
  fullName: string;
  clearanceCode: string;
  domainTags: string;
  motto: string;
  backHeadline: string;
  backSpecs: string[];
  accentHex: string;
}

export interface ManifestoConfig {
  eyebrow: string;
  statement: string;
  footnote: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface SkillPracticeCase {
  id: string;
  shortLabel: string;
  projectTitle: string;
  role: string;
  summary: string;
  outcome: string;
  columns: Array<{
    heading: string;
    items: string[];
  }>;
}

export interface ArchitectProfile {
  brandMark: string;
  monogram: string;
  greetingPrefix: string;
  greetingHighlight: string;
  firstName: string;
  lastName: string;
  roles: string[];
  focusAreas: string[];
  heroBio: string;
  aboutBadge: string;
  aboutHeadlinePrefix: string;
  aboutHeadlineName: string;
  aboutParagraphs: string[];
  hudCalloutLabel: string;
  hudMetrics: Array<{ label: string; value: string }>;
  portraitDefaultUrl: string;
  portraitHudUrl: string;
  resumeUrl?: string;
  resumeFileName?: string;
  availabilityLabel: string;
  location: string;
  timezoneLabel: string;
  email: string;
  badge: LanyardBadgeConfig;
  socials: SocialLink[];
}

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  category: 'education' | 'experience';
}

export interface KeyMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  watermark: string;
  decimals?: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  architectureHighlights: string[];
  impactMetrics: Array<{ label: string; value: string }>;
  technologies: string[];
  previewImageUrl: string;
  liveUrl?: string;
  repositoryUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  verifyUrl: string;
  accentLabel: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  metricBadge: string;
}

export interface TechSkillItem {
  id: string;
  name: string;
  category: string;
  proficiency: string;
  iconKey: string;
}

export interface PortfolioData {
  profile: ArchitectProfile;
  manifesto: ManifestoConfig;
  processSteps: ProcessStep[];
  education: TimelineEntry[];
  experience: TimelineEntry[];
  metrics: KeyMetric[];
  projects: ProjectItem[];
  skillsInPractice: SkillPracticeCase[];
  certificates: CertificateItem[];
  achievements: AchievementItem[];
  techStack: TechSkillItem[];
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'message' | 'form', string>>;
  sanitized?: {
    name: string;
    email: string;
    message: string;
  };
}

export interface ContactSubmissionResult {
  ok: boolean;
  referenceId?: string;
  errorMessage?: string;
}
