import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Download, Menu, Moon, Sun, X} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {MonogramLogo} from './MonogramLogo';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onDownloadCv,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]'
          : 'bg-[var(--bg-canvas)]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Monogram + Wordmark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[var(--text-primary)] focus-visible:rounded-lg"
          aria-label="Adeel Tarique — Back to top"
        >
          <MonogramLogo className="h-9 w-9 shrink-0" />
          <span className="font-display text-xl font-bold tracking-tight">
            {portfolioConfig.personal.fullName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {portfolioConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[var(--accent-solid)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle & Primary Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-4 text-sm font-semibold whitespace-nowrap text-[var(--accent-on-solid)] transition-colors duration-150 hover:bg-[var(--accent-solid-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-solid)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8"
            >
              {portfolioConfig.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-[var(--border-hairline)] py-3 text-base font-medium transition-colors last:border-b-0 ${
                      isActive
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-solid)]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadCv();
                }}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-solid)] px-5 text-sm font-semibold text-[var(--accent-on-solid)] transition-colors hover:bg-[var(--accent-solid-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
