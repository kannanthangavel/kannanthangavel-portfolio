import { Link } from 'react-router-dom'
import { ChevronRight, Compass } from 'lucide-react'
import { ProjectVisualPreview } from './ProjectVisualPreview'
import { AmbientBackground, RadialGlow } from '../motion'
import { getProjectPov } from '../../data/projects'

export function CaseStudyHero({
  project,
  metadata = [],
  eyebrowColor = '#0AE448',
  customVisual = null,
  designPov = null,
}) {
  const activePov = designPov || getProjectPov(project.slug)
  const glowColor =
    eyebrowColor === '#00BAE2'
      ? 'cyan'
      : eyebrowColor === '#FF8709'
      ? 'amber'
      : eyebrowColor === '#F100CB'
      ? 'pink'
      : 'green'

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pb-20 bg-[#0E100F]">
      <AmbientBackground variant="projects" pattern="dots" showGrain />
      <RadialGlow color={glowColor} position="60% 10%" opacity={0.075} />
      <div className="portfolio-container relative z-10">
        <nav
          aria-label="Breadcrumb"
          data-hero-action
          className="mb-8 flex items-center gap-2 text-xs text-[#BBBAA6]"
        >
          <Link to="/projects" className="nav-underline hover:text-[#0AE448] transition-colors">
            Projects
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#FFFCE1] truncate">{project.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p
              data-hero-action
              style={{ color: eyebrowColor }}
              className="text-xs font-semibold tracking-wide"
            >
              {project.category}
            </p>
            <h1
              data-hero-title
              className="mt-2 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#FFFCE1] leading-[1.22] pb-1 break-words"
            >
              {project.title}
            </h1>
            <p
              data-hero-sub
              className="mt-4 text-sm text-[#BBBAA6] leading-relaxed max-w-xl"
            >
              {project.description}
            </p>

            <div data-hero-action className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#42433D] bg-[#151817]/90 px-3 py-1 text-[11px] text-[#FFFCE1]/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6" data-hero-visual data-image-reveal>
            <div className="glow-card rounded-[24px] overflow-hidden border border-[#42433D]/60 bg-[#121514] p-1.5 sm:p-2">
              {customVisual || <ProjectVisualPreview project={project} />}
            </div>
          </div>
        </div>

        {metadata.length > 0 && (
          <div
            data-stagger-group
            className="mt-12 rounded-2xl border border-[#42433D]/80 bg-[#121514] grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#42433D]/60"
          >
            {metadata.map((meta) => (
              <div key={meta.label} data-stagger-item className="p-4 sm:p-5">
                <p className="text-[11px] font-semibold text-[#F100CB]">
                  {meta.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#FFFCE1]">
                  {meta.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {activePov && (
          <div
            data-reveal
            className="mt-6 rounded-2xl border border-[#42433D]/75 bg-[#121514]/95 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
          >
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BBBAA6]">
                <Compass className="w-3.5 h-3.5" style={{ color: eyebrowColor }} aria-hidden="true" />
                <span>Conventional Pattern</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                {activePov.statusQuo}
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#42433D]/60 lg:pl-7">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: eyebrowColor }}
              >
                Design POV Thesis
              </span>
              <h2 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-[#FFFCE1] leading-snug">
                {activePov.thesis}
              </h2>
              <p className="mt-2.5 text-xs text-[#BBBAA6] leading-relaxed">
                <span className="font-semibold text-[#FFFCE1]">Architectural Shift:</span>{' '}
                {activePov.shift}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
