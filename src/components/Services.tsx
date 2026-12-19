import {motion} from 'framer-motion';
import {portfolioConfig} from '../config/portfolio';
import {ServiceIcon} from './Icons';

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              Services
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              WordPress, Elementor Pro &amp; Shopify development services.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            Freelance WordPress and frontend deliverables for startups, agencies, software houses, and international clients.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.04, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-solid)]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-ink)] transition-colors duration-200 group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-on-solid)]">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
