import type { IContactGateway } from '../../core/ports/portfolioPorts';
import type { ContactSubmissionPayload, ContactSubmissionResult } from '../../core/types/portfolio';

export interface ContactGatewayConfig {
  endpointUrl?: string;
}

/**
 * Concrete contact gateway adapter.
 * When `endpointUrl` is configured (e.g. Formspree, Web3Forms, or custom API), it POSTs JSON.
 * Otherwise it operates in local preview mode with deterministic confirmation IDs.
 */
export class HttpContactGateway implements IContactGateway {
  private readonly endpointUrl?: string;

  constructor(config: ContactGatewayConfig = {}) {
    this.endpointUrl = config.endpointUrl;
  }

  async submitInquiry(
    payload: Omit<ContactSubmissionPayload, 'honeypot'>
  ): Promise<ContactSubmissionResult> {
    if (this.endpointUrl) {
      try {
        const response = await fetch(this.endpointUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          return {
            ok: false,
            errorMessage: `Delivery service returned HTTP ${response.status}. Please try direct email.`,
          };
        }

        return {
          ok: true,
          referenceId: `MSG-${Date.now().toString(36).toUpperCase()}`,
        };
      } catch {
        return {
          ok: false,
          errorMessage: 'Network error while dispatching message. Please use direct email.',
        };
      }
    }

    // Simulated smooth confirmation for local/placeholder portfolio preview
    await new Promise((resolve) => setTimeout(resolve, 420));
    return {
      ok: true,
      referenceId: `ARCH-${Date.now().toString(36).slice(-6).toUpperCase()}`,
    };
  }
}
