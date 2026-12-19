import {motion} from 'framer-motion';
import {Briefcase, CheckCircle2, MapPin} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--accent-ink)]">
            Professional Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
          >
            Hands-on delivery inside a software house environment.
          </h2>
        </div>

        <div className="mt-12 space-y-8">
          {portfolioConfig.experience.map((item) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-10"
            >
              <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-ink)]">
                    <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.company}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {item.employmentType}
                    <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
                      ·
                    </span>
                    {item.period}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {item.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]"
                      aria-hidden="true"
                    />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
