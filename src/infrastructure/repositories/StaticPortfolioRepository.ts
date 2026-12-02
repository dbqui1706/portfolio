import type { IPortfolioContentRepository } from '../../core/ports/portfolioPorts';
import type { PortfolioData, ProjectItem } from '../../core/types/portfolio';
import { PORTFOLIO_CONFIG } from '../data/portfolio.config';

/**
 * Concrete repository reading portfolio content from the centralized static configuration.
 */
export class StaticPortfolioRepository implements IPortfolioContentRepository {
  private readonly data: PortfolioData;

  constructor(data: PortfolioData = PORTFOLIO_CONFIG) {
    this.data = data;
  }

  getPortfolioData(): PortfolioData {
    return this.data;
  }

  getProjectBySlug(slug: string): ProjectItem | undefined {
    return this.data.projects.find((project) => project.slug === slug);
  }
}
