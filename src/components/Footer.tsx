import {ArrowUp} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {getCopyrightYear} from '../utils/portfolioHelpers';
import {MonogramLogo} from './MonogramLogo';

export function Footer() {
  const {personal, navigation} = portfolioConfig;
  const year = getCopyrightYear();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-[var(--text-primary)]"
            >
              <MonogramLogo className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-display text-lg font-bold leading-tight">
                  {personal.fullName}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {personal.heroSubheadline}
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {personal.availability}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Quick Links
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm"
            >
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Contact
            </p>
            <div className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <p>
                <a
                  href={`mailto:${personal.email}`}
                  className="transition-colors hover:text-[var(--accent-ink)] break-all"
                >
                  {personal.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${personal.phoneDisplay.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-[var(--accent-ink)] tabular-nums"
                >
                  {personal.phoneDisplay}
                </a>
              </p>
              <p>{personal.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-muted)] tabular-nums">
            © {year} {personal.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
