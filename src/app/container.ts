import type {
  IAudioFeedbackService,
  IContactGateway,
  IPhysicsBadgeSolver,
  IPortfolioContentRepository,
  IThemeService,
} from '../core/ports/portfolioPorts';
import { LanyardPhysicsSolver } from '../core/services/lanyardPhysics';
import { PortfolioUseCases } from '../core/services/portfolioUseCases';
import { WebAudioSfxAdapter } from '../infrastructure/audio/WebAudioSfxAdapter';
import { MockContactGateway } from '../infrastructure/contact/MockContactGateway';
import { StaticPortfolioRepository } from '../infrastructure/repositories/StaticPortfolioRepository';
import { BrowserThemeAdapter } from '../infrastructure/theme/BrowserThemeAdapter';

export interface AppServices {
  contentRepository: IPortfolioContentRepository;
  contactGateway: IContactGateway;
  portfolioUseCases: PortfolioUseCases;
  audioService: IAudioFeedbackService;
  themeService: IThemeService;
  createPhysicsSolver: () => IPhysicsBadgeSolver;
}

/**
 * Application Composition Root (Inversion of Control bootstrap).
 * Concrete infrastructure adapters are instantiated here and injected into UI/use-cases via interfaces.
 */
export function createAppServices(overrides: Partial<AppServices> = {}): AppServices {
  const contentRepository = overrides.contentRepository ?? new StaticPortfolioRepository();
  const contactGateway =
    overrides.contactGateway ??
    new MockContactGateway({
      endpointUrl: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
    });
  const portfolioUseCases =
    overrides.portfolioUseCases ?? new PortfolioUseCases(contentRepository, contactGateway);
  const audioService = overrides.audioService ?? new WebAudioSfxAdapter(true);
  const themeService = overrides.themeService ?? new BrowserThemeAdapter('light');
  const createPhysicsSolver = overrides.createPhysicsSolver ?? (() => new LanyardPhysicsSolver());

  return {
    contentRepository,
    contactGateway,
    portfolioUseCases,
    audioService,
    themeService,
    createPhysicsSolver,
  };
}
