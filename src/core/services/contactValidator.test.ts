import { describe, expect, it } from 'vitest';
import { validateContactSubmission } from './contactValidator';

describe('validateContactSubmission', () => {
  it('accepts valid payload and sanitizes angle brackets and whitespace', () => {
    const result = validateContactSubmission({
      name: '  <Alex> Chen  ',
      email: '  ALEX@Example.COM ',
      message: '  We are scaling a distributed <Kafka> cluster to 100K RPS.  ',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.sanitized).toEqual({
      name: 'Alex Chen',
      email: 'alex@example.com',
      message: 'We are scaling a distributed Kafka cluster to 100K RPS.',
    });
  });

  it('returns field-specific errors for invalid input', () => {
    const result = validateContactSubmission({
      name: 'A',
      email: 'not-an-email',
      message: 'Too short',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it('rejects submissions when the honeypot trap field is populated', () => {
    const result = validateContactSubmission({
      name: 'Legit Name',
      email: 'legit@example.com',
      message: 'This looks valid except for the bot honeypot field.',
      honeypot: 'http://spam.bot',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.form).toMatch(/spam/i);
  });
});
