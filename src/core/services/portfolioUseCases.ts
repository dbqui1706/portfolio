import type { IContactGateway, IPortfolioContentRepository } from '../ports/portfolioPorts';
import type {
  ContactSubmissionPayload,
  ContactSubmissionResult,
  PortfolioData,
  ProjectItem,
} from '../types/portfolio';
import { validateContactSubmission } from './contactValidator';

/**
 * Application use-case layer strictly adhering to Inversion of Control.
 * Depends solely on core ports rather than concrete storage or email SDKs.
 */
export class PortfolioUseCases {
  private readonly contentRepo: IPortfolioContentRepository;
  private readonly contactGateway: IContactGateway;

  constructor(contentRepo: IPortfolioContentRepository, contactGateway: IContactGateway) {
    this.contentRepo = contentRepo;
    this.contactGateway = contactGateway;
  }

  loadPortfolio(): PortfolioData {
    return this.contentRepo.getPortfolioData();
  }

  getProjectDetail(slug: string): ProjectItem | undefined {
    return this.contentRepo.getProjectBySlug(slug);
  }

  filterProjectsByCategory(category: string): ProjectItem[] {
    const { projects } = this.contentRepo.getPortfolioData();
    if (!category || category === 'All') {
      return projects;
    }
    return projects.filter((project) => project.category === category);
  }

  getProjectCategories(): string[] {
    const { projects } = this.contentRepo.getPortfolioData();
    const categories = new Set<string>(['All']);
    for (const project of projects) {
      categories.add(project.category);
    }
    return Array.from(categories);
  }

  async sendContactMessage(
    payload: ContactSubmissionPayload
  ): Promise<{ validationError?: ReturnType<typeof validateContactSubmission>['errors']; result?: ContactSubmissionResult }> {
    const validation = validateContactSubmission(payload);
    if (!validation.valid || !validation.sanitized) {
      return { validationError: validation.errors };
    }

    const result = await this.contactGateway.submitInquiry(validation.sanitized);
    return { result };
  }
}
