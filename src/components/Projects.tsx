import {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight, ExternalLink, Github, MessageCircle} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {buildWhatsappUrl, isValidExternalUrl} from '../utils/portfolioHelpers';

export function Projects() {
  const {projectsSection, projects, personal} = portfolioConfig;
  const [backdropError, setBackdropError] = useState(false);

  const sampleRequestUrl = buildWhatsappUrl(
    personal.whatsappNumber,
    projectsSection.whatsappMessage,
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              {projectsSection.title}
            </h2>
          </div>

          <p className="text-sm font-semibold text-[var(--accent-ink)]">
            {projectsSection.status}
          </p>
        </div>

        {/* Empty-by-default honest showcase, expandable once real projects are added to config */}
        {projects.length === 0 ? (
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="mt-12 grid items-stretch overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:grid-cols-12"
          >
            {/* Visual Studio Framing */}
            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[380px]">
              {!backdropError ? (
                <img
                  src={personal.portfolioBackdropImage}
                  alt={personal.portfolioBackdropAlt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--bg-elevated)] p-10">
                  <span className="font-display text-3xl font-bold text-[var(--text-muted)]">
                    AT
                  </span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/15 lg:to-black/55"
                aria-hidden="true"
              />
            </div>

            {/* Request Samples Content */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Portfolio Showcase
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Private demos &amp; project walkthroughs on request.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {projectsSection.description}
              </p>

              <ul
                aria-label="Project focus areas"
                className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-xs font-medium text-[var(--text-secondary)] sm:grid-cols-2"
              >
                {projectsSection.focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={sampleRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[var(--accent-solid)] px-6 text-sm font-semibold whitespace-nowrap text-[var(--accent-on-solid)] transition-all duration-150 hover:bg-[var(--accent-solid-hover)] hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {projectsSection.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${personal.email}?subject=${encodeURIComponent('Request for Project Portfolio Samples')}`}
                  className="inline-flex h-12 items-center text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  Or request via email
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                {project.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[var(--accent-ink)]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                    {project.technologies.length > 0 && (
                      <p className="mt-4 text-xs text-[var(--text-muted)]">
                        {project.technologies.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-[var(--border-hairline)] pt-4">
                    {isValidExternalUrl(project.liveUrl) && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] hover:underline"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {isValidExternalUrl(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        GitHub
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
