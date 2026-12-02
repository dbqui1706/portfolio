import type { IContactGateway } from '../../core/ports/portfolioPorts';
import type { ContactSubmissionPayload, ContactSubmissionResult } from '../../core/types/portfolio';

export interface ContactGatewayOptions {
  endpointUrl?: string;
}

/**
 * Contact gateway adapter.
 * Defaults to a deterministic local confirmation response when no external endpoint is configured;
 * set VITE_CONTACT_ENDPOINT (e.g. Formspree or Web3Forms) to send real emails without touching UI code.
 */
export class MockContactGateway implements IContactGateway {
  private readonly endpointUrl?: string;

  constructor(options: ContactGatewayOptions = {}) {
    this.endpointUrl = options.endpointUrl;
  }

  async submitInquiry(
    payload: Omit<ContactSubmissionPayload, 'honeypot'>
  ): Promise<ContactSubmissionResult> {
    if (this.endpointUrl) {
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
          errorMessage: 'Unable to send your message right now. Please try direct email instead.',
        };
      }

      return {
        ok: true,
        referenceId: `INQ-${Date.now().toString(36).toUpperCase()}`,
      };
    }

    // Simulated smooth delivery latency for local portfolio preview
    await new Promise((resolve) => window.setTimeout(resolve, 420));
    return {
      ok: true,
      referenceId: `ARCH-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    };
  }
}
