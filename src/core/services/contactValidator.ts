import type { ContactSubmissionPayload, ContactValidationResult } from '../types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

/**
 * Validates and sanitizes contact form payloads while catching automated bot submissions via honeypot.
 */
export function validateContactSubmission(payload: ContactSubmissionPayload): ContactValidationResult {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      valid: false,
      errors: {
        form: 'Submission rejected by spam protection.',
      },
    };
  }

  const name = sanitizeText(payload.name);
  const email = payload.email.trim().toLowerCase();
  const message = sanitizeText(payload.message);

  const errors: ContactValidationResult['errors'] = {};

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief overview (at least 10 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: { name, email, message },
  };
}
