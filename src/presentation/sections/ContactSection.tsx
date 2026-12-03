import { useState, type FormEvent } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';
import type { ArchitectProfile, SocialPlatform } from '../../core/types/portfolio';
import { TiltCard } from '../components/TiltCard';

interface ContactSectionProps {
  profile: ArchitectProfile;
}

const DIRECT_PHONE_DISPLAY = '0975688272';
const DIRECT_PHONE_HREF = 'tel:+84975688272';

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  const cls = 'h-4 w-4 text-[var(--ink-primary)]';
  switch (platform) {
    case 'github':
      return <Github className={cls} />;
    case 'linkedin':
      return <Linkedin className={cls} />;
    case 'x':
      return <Twitter className={cls} />;
    case 'email':
      return <Mail className={cls} />;
  }
}

export function ContactSection({ profile }: ContactSectionProps) {
  const { portfolioUseCases, audioService } = useAppServices();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message' | 'form', string>>>({});
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fireSubtleConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    void confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.72 },
      colors: ['#050505', '#3f3f46', '#a1a1aa', '#f4f4f5'],
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setReferenceId(null);

    const response = await portfolioUseCases.sendContactMessage({
      name,
      email,
      message,
      honeypot,
    });

    setSubmitting(false);

    if (response.validationError) {
      setErrors(response.validationError);
      return;
    }

    if (response.result?.ok) {
      setReferenceId(response.result.referenceId ?? 'CONFIRMED');
      setName('');
      setEmail('');
      setMessage('');
      audioService.play('success');
      fireSubtleConfetti();
    } else {
      setErrors({
        form: response.result?.errorMessage ?? 'Could not deliver message. Please try again.',
      });
    }
  };

  const handleCopyValue = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      audioService.play('success');
      fireSubtleConfetti();
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2400);
    } catch {
      // Fallback silent ignore if clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10"
    >
      {/* Dual-Tone Editorial Header */}
      <div className="mb-14 flex flex-col justify-between gap-4 border-b editorial-rule pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
            05 // Collaboration
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="text-[var(--ink-primary)]">Start a conversation. </span>
            <span className="text-[var(--ink-muted)]">Let&apos;s build intelligent systems.</span>
          </h2>
        </div>

        <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
          {profile.timezoneLabel}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Contact Form Card */}
        <TiltCard maxTiltDeg={2} className="p-7 sm:p-9 lg:col-span-7">
          <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            Have an AI, ERP, or backend challenge?
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            Share brief project or role context and I&apos;ll reply within 24 hours.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-secondary)] uppercase"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Cooper"
                  className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:ring-2 focus:ring-[var(--ink-primary)]/12 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-secondary)] uppercase"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="mt-2 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:ring-2 focus:ring-[var(--ink-primary)]/12 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-secondary)] uppercase"
              >
                Project / Role Overview
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your AI pipeline, ERP backend, DevOps setup, or engineering opportunity..."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:ring-2 focus:ring-[var(--ink-primary)]/12 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message}</p>
              )}
            </div>

            {errors.form && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.form}
              </div>
            )}

            {referenceId && (
              <div
                role="status"
                className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)]"
              >
                Message received! Reference ID:{' '}
                <span className="font-mono-tech font-bold">{referenceId}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-canvas)] transition-all duration-200 hover:opacity-90 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? 'Sending Inquiry...' : 'Send Message'}</span>
            </button>
          </form>
        </TiltCard>

        {/* Quick Connect Hairline Card */}
        <TiltCard maxTiltDeg={2} className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Direct Channels
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--ink-muted)]">
              <MapPin className="h-4 w-4 text-[var(--ink-primary)]" />
              <span>{profile.timezoneLabel}</span>
            </p>

            <div className="mt-6 divide-y divide-[var(--hairline)] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--bg-canvas)]">
              {profile.socials.map((social) => (
                <div
                  key={social.id}
                  className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-[var(--bg-surface)]/75"
                >
                  <a
                    href={social.href}
                    target={social.platform === 'email' ? undefined : '_blank'}
                    rel={social.platform === 'email' ? undefined : 'noreferrer'}
                    onClick={() => audioService.play('click')}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
                      <PlatformIcon platform={social.platform} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[var(--ink-primary)]">{social.label}</p>
                      <p className="truncate font-mono-tech text-xs text-[var(--ink-muted)]">
                        {social.handle}
                      </p>
                    </div>
                  </a>

                  {social.copyValue ? (
                    <button
                      type="button"
                      onClick={() => handleCopyValue(social.id, social.copyValue!)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] cursor-pointer"
                    >
                      {copiedId === social.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${social.label}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ))}

              {/* Direct Phone Row */}
              <div className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-[var(--bg-surface)]/75">
                <a
                  href={DIRECT_PHONE_HREF}
                  onClick={() => audioService.play('click')}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--bg-surface)]">
                    <Phone className="h-4 w-4 text-[var(--ink-primary)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">Phone</p>
                    <p className="truncate font-mono-tech text-xs text-[var(--ink-muted)]">
                      {DIRECT_PHONE_DISPLAY}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyValue('phone', DIRECT_PHONE_DISPLAY)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] cursor-pointer"
                >
                  {copiedId === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border-l-2 border-[var(--ink-primary)] pl-4">
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink-primary)] uppercase">
              Response SLA
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              Typical reply time is under 12 hours for AI engineering collaborations, ERP &amp; backend systems, DevOps consulting, and full-time roles.
            </p>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
