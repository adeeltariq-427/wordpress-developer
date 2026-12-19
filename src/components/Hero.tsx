import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowDownRight, ArrowRight, Download, User} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {getNextTitleIndex} from '../utils/portfolioHelpers';

interface HeroProps {
  onDownloadCv: () => void;
}

export function Hero({onDownloadCv}: HeroProps) {
  const {personal} = portfolioConfig;
  const [titleIndex, setTitleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTitleIndex((prev) => getNextTitleIndex(prev, personal.animatedTitles.length));
    }, 2800);
    return () => window.clearInterval(timer);
  }, [personal.animatedTitles.length]);

  const currentAnimatedTitle = personal.animatedTitles[titleIndex];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-24 overflow-x-clip border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & Actions */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[var(--accent-ink)]">
              {personal.professionalTitle}
              <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
                ·
              </span>
              <span className="text-[var(--text-secondary)]">{personal.location}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[clamp(2.55rem,5.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              {personal.heroHeadline}
            </h1>

            <div className="mt-4 space-y-1 font-display tracking-[-0.015em]">
              <p className="text-[clamp(1.55rem,2.8vw,2.2rem)] font-bold leading-tight text-[var(--text-secondary)]">
                {personal.heroSubheadline}
              </p>
              <div
                className="relative flex min-h-[1.3em] items-center overflow-hidden text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold text-[var(--accent-ink)]"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentAnimatedTitle}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -10}}
                    transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                    className="inline-block whitespace-nowrap"
                  >
                    {currentAnimatedTitle}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {personal.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-6 text-sm font-semibold whitespace-nowrap text-[var(--accent-on-solid)] transition-all duration-150 hover:bg-[var(--accent-solid-hover)] hover:-translate-y-0.5"
              >
                Hire Me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-sm font-semibold whitespace-nowrap text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </button>

              <a
                href="#projects"
                className="inline-flex h-12 items-center gap-1.5 px-0 sm:px-3 text-sm font-semibold whitespace-nowrap text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-ink)]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Studio Portrait Frame */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-md flex-1 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:max-w-none">
              {/* Subtle corner framing marks */}
              <div
                className="pointer-events-none absolute top-4 left-4 z-10 h-5 w-5 border-t-2 border-l-2 border-[#F5C518]/80"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-4 right-4 z-10 h-5 w-5 border-r-2 border-b-2 border-[#F5C518]/80"
                aria-hidden="true"
              />

              {!imageError ? (
                <img
                  src={personal.profileImage}
                  alt={personal.profileImageAlt}
                  width={900}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[4/5] w-full object-cover object-top lg:aspect-auto lg:h-full lg:min-h-[440px] lg:max-h-[540px]"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-[var(--bg-elevated)] p-8 text-center lg:h-full lg:min-h-[440px]">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-ink)]">
                    <User className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {personal.fullName}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {personal.professionalTitle}
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient caption scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pt-16 pb-5">
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {personal.fullName}
                </p>
                <p className="text-xs text-zinc-300">
                  {personal.availabilityShort} · Remote Worldwide
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Facts Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.about.highlights.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-[var(--text-muted)]">
                {item.label}
              </p>
              <p className="mt-1 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
