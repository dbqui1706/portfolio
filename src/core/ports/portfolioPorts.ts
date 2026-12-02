import type {
  ContactSubmissionPayload,
  ContactSubmissionResult,
  PortfolioData,
  ProjectItem,
  SfxCue,
  ThemeMode,
} from '../types/portfolio';

/**
 * Abstraction for retrieving portfolio content.
 * Concrete adapters may load from static TypeScript configuration, JSON, or a headless CMS.
 */
export interface IPortfolioContentRepository {
  getPortfolioData(): PortfolioData;
  getProjectBySlug(slug: string): ProjectItem | undefined;
}

/**
 * Abstraction for submitting contact inquiries.
 * Keeps UI decoupled from third-party email providers (Web3Forms, Formspree, custom API).
 */
export interface IContactGateway {
  submitInquiry(payload: Omit<ContactSubmissionPayload, 'honeypot'>): Promise<ContactSubmissionResult>;
}

/**
 * Abstraction for subtle tactile audio cues.
 */
export interface IAudioFeedbackService {
  isEnabled(): boolean;
  setEnabled(enabled: boolean): void;
  toggle(): boolean;
  play(cue: SfxCue): void;
  dispose(): void;
}

/**
 * Abstraction for theme state management (Apple Warm Light default / Titanium Dark mode).
 */
export interface IThemeService {
  getTheme(): ThemeMode;
  setTheme(mode: ThemeMode): void;
  toggle(): ThemeMode;
}

/**
 * Pure physics state snapshot for the 3D interactive lanyard badge.
 */
export interface LanyardPhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotZ: number;
  rotY: number;
  rotX: number;
  vRotZ: number;
  vRotY: number;
  dragging: boolean;
}

/**
 * Abstraction for advancing lanyard pendulum physics independently of WebGL/Three.js.
 */
export interface IPhysicsBadgeSolver {
  getState(): Readonly<LanyardPhysicsState>;
  beginDrag(targetX: number, targetY: number): void;
  moveDrag(targetX: number, targetY: number): void;
  endDrag(): void;
  applyImpulse(ix: number, iy: number): void;
  step(dtSeconds: number): Readonly<LanyardPhysicsState>;
}

/**
 * Lifecycle contract for mounted canvas/WebGL visual renderers.
 */
export interface ICanvasRenderer {
  mount(container: HTMLElement): void;
  setPaused(paused: boolean): void;
  dispose(): void;
}
