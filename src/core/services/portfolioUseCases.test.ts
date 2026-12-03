import { describe, expect, it, vi } from 'vitest';
import type { IContactGateway, IPortfolioContentRepository } from '../ports/portfolioPorts';
import { PORTFOLIO_CONFIG } from '../../infrastructure/data/portfolio.config';
import { PortfolioUseCases } from './portfolioUseCases';

function createMockRepo(): IPortfolioContentRepository {
  return {
    getPortfolioData: () => PORTFOLIO_CONFIG,
    getProjectBySlug: (slug: string) => PORTFOLIO_CONFIG.projects.find((p) => p.slug === slug),
  };
}

describe('PortfolioUseCases (IoC isolation)', () => {
  it('filters projects by category and lists unique categories starting with All', () => {
    const mockGateway: IContactGateway = {
      submitInquiry: vi.fn(),
    };
    const useCases = new PortfolioUseCases(createMockRepo(), mockGateway);

    const categories = useCases.getProjectCategories();
    expect(categories[0]).toBe('All');
    expect(categories).toContain('AI & LLMs');

    const aiLlmProjects = useCases.filterProjectsByCategory('AI & LLMs');
    expect(aiLlmProjects.length).toBeGreaterThan(0);
    expect(aiLlmProjects.every((p) => p.category === 'AI & LLMs')).toBe(true);
  });

  it('does not invoke contact gateway when validation fails', async () => {
    const submitInquiry = vi.fn();
    const useCases = new PortfolioUseCases(createMockRepo(), { submitInquiry });

    const outcome = await useCases.sendContactMessage({
      name: 'X',
      email: 'bad',
      message: 'short',
    });

    expect(outcome.validationError).toBeDefined();
    expect(submitInquiry).not.toHaveBeenCalled();
  });

  it('invokes injected contact gateway with sanitized data when valid', async () => {
    const submitInquiry = vi.fn().mockResolvedValue({
      ok: true,
      referenceId: 'ARCH-TEST01',
    });
    const useCases = new PortfolioUseCases(createMockRepo(), { submitInquiry });

    const outcome = await useCases.sendContactMessage({
      name: '  Elena Park ',
      email: 'ELENA@CLOUD.IO',
      message: 'Looking for a Principal Cloud Architect for multi-region Kubernetes migration.',
    });

    expect(outcome.validationError).toBeUndefined();
    expect(outcome.result).toEqual({ ok: true, referenceId: 'ARCH-TEST01' });
    expect(submitInquiry).toHaveBeenCalledWith({
      name: 'Elena Park',
      email: 'elena@cloud.io',
      message: 'Looking for a Principal Cloud Architect for multi-region Kubernetes migration.',
    });
  });
});
