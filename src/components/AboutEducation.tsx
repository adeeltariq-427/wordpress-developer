import {motion} from 'framer-motion';
import {GraduationCap, MapPin} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';

export function AboutEducation() {
  const {about, education, personal} = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* About Me */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              About Me
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              WordPress &amp; CMS Developer in Pakistan focused on clean, fast web builds.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-[1.75] text-[var(--text-secondary)]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-6 text-sm font-medium text-[var(--text-primary)]">
              {personal.availability}
            </p>
          </motion.div>

          {/* Education Block */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-[var(--accent-ink)]">
                    Education
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-ink)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)]">
                  {education.degree}
                </h3>

                <p className="mt-2 text-base font-medium text-[var(--text-secondary)]">
                  {education.institution}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{education.location}</span>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--border-hairline)] pt-5 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[var(--text-muted)]">
                  Cumulative GPA
                </span>
                <span className="font-display text-3xl font-extrabold tracking-tight text-[var(--accent-ink)] tabular-nums">
                  {education.cgpa}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
