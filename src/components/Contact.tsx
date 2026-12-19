import {useState, type FormEvent} from 'react';
import {motion} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {
  buildMailtoUrl,
  buildWhatsappUrl,
  formatContactEmailBody,
  hasValidationErrors,
  isValidExternalUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioHelpers';

interface DraftSummary {
  mailtoUrl: string;
  whatsappUrl: string;
  plainText: string;
}

export function Contact() {
  const {personal, social, contact} = portfolioConfig;

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [draft, setDraft] = useState<DraftSummary | null>(null);
  const [copied, setCopied] = useState(false);

  const hasLinkedin = isValidExternalUrl(social.linkedin);
  const hasGithub = isValidExternalUrl(social.github);
  const directWhatsappUrl = buildWhatsappUrl(
    personal.whatsappNumber,
    contact.whatsappGreeting,
  );

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[field];
        return next;
      });
    }
    if (draft) {
      setDraft(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setDraft(null);
      return;
    }

    const emailBody = formatContactEmailBody(values);
    const mailtoUrl = buildMailtoUrl(personal.email, values.subject, emailBody);
    const whatsappUrl = buildWhatsappUrl(
      personal.whatsappNumber,
      `Hello Adeel,\n\nSubject: ${values.subject.trim()}\n${emailBody}`,
    );

    setErrors({});
    setCopied(false);
    setDraft({
      mailtoUrl,
      whatsappUrl,
      plainText: `To: ${personal.email}\nSubject: ${values.subject.trim()}\n\n${emailBody}`,
    });

    // Open the user's configured email client via an anchor click (safe inside iframes)
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Details */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--accent-ink)]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
              >
                {contact.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {contact.description}
              </p>

              <address className="mt-9 space-y-5 border-t border-[var(--border-hairline)] pt-7 not-italic">
                <a
                  href={`mailto:${personal.email}`}
                  className="group flex items-start gap-4 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--accent-ink)] transition-colors group-hover:border-[var(--accent-solid)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      Direct Email
                    </p>
                    <p className="mt-0.5 text-sm font-semibold break-all">
                      {personal.email}
                    </p>
                  </div>
                </a>

                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--accent-ink)] transition-colors group-hover:border-[var(--accent-solid)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      Phone / WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold tabular-nums">
                      {personal.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--accent-ink)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      {personal.location} (Remote Worldwide)
                    </p>
                  </div>
                </div>
              </address>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {hasLinkedin && (
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Adeel Tarique on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {hasGithub && (
                  <a
                    href={social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Adeel Tarique on GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Email-based Contact Form */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10"
            >
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Prepares an email directly to {personal.email} in your email app — no third-party form backend required.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`mt-2 h-11 w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors ${
                      errors.name
                        ? 'border-red-500'
                        : 'border-[var(--border-hairline)] focus:border-[var(--accent-solid)]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 h-11 w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-[var(--border-hairline)] focus:border-[var(--accent-solid)]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="WordPress project, frontend role, or collaboration"
                  className={`mt-2 h-11 w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors ${
                    errors.subject
                      ? 'border-red-500'
                      : 'border-[var(--border-hairline)] focus:border-[var(--accent-solid)]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share a brief overview of your project, role, or timeline..."
                  className={`mt-2 w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors resize-y ${
                    errors.message
                      ? 'border-red-500'
                      : 'border-[var(--border-hairline)] focus:border-[var(--accent-solid)]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-6 text-sm font-semibold whitespace-nowrap text-[var(--accent-on-solid)] transition-all duration-150 hover:bg-[var(--accent-solid-hover)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
                <p className="text-xs text-[var(--text-muted)]">
                  Opens your default email client to complete sending.
                </p>
              </div>

              {/* Honest Email Draft Handoff State (never fakes server delivery) */}
              {draft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[var(--accent-solid)]/50 bg-[var(--bg-elevated)] p-5"
                >
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Your email draft is ready — not sent yet.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    If your email app did not open automatically, use one of the direct options below to send your message to Adeel.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={draft.mailtoUrl}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-3.5 text-xs font-semibold text-[var(--accent-on-solid)] hover:bg-[var(--accent-solid-hover)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Email App
                    </a>

                    <a
                      href={draft.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-solid)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Send via WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-solid)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
