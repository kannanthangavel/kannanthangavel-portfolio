import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProjectVisualPreview } from '../case-study/ProjectVisualPreview'
import { SpotlightCard } from '../motion/ReactBitsCards'
import { getProjectPov } from '../../data/projects'

export function ProjectCard({ project, index }) {
  const isEven = index % 2 === 1
  const pov = getProjectPov(project.slug)

  return (
    <article
      id={project.id}
      data-reveal
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Text Column */}
      <div
        data-parallax-y={isEven ? 16 : -16}
        className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div
          className={`flex flex-col justify-center ${
            isEven
              ? 'lg:items-end lg:text-right'
              : 'lg:items-start lg:text-left'
          }`}
        >
          <span className="font-display text-4xl sm:text-5xl font-bold text-[#FFFCE1] leading-none">
            {project.number}
          </span>
          <p className="mt-4 text-xs font-medium text-[#BBBAA6]">
            {project.category}
            {project.year ? ` · ${project.year}` : ''}
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            <Link
              to={project.to}
              className="hover:text-[#0AE448] transition-colors"
            >
              {project.title}
            </Link>
          </h2>
          {project.roleLabel && (
            <p className="mt-1.5 text-xs font-semibold text-[#0AE448]">
              Role: {project.roleLabel}
            </p>
          )}
          <p className="mt-3 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed max-w-md">
            {project.description}
          </p>

          {pov && (
            <p className="mt-3 text-[11px] text-[#FFFCE1]/90 leading-relaxed max-w-md border-l-2 pl-3 py-0.5"
              style={{ borderColor: project.accentColor || '#0AE448' }}
            >
              <span className="font-semibold uppercase tracking-wider text-[10px] mr-1.5" style={{ color: project.accentColor || '#0AE448' }}>
                Design POV:
              </span>
              {pov.shortPov}
            </p>
          )}

          <div
            className={`mt-4 flex flex-wrap gap-2 ${
              isEven ? 'lg:justify-end' : 'lg:justify-start'
            }`}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#42433D] bg-[#151817] px-3 py-1 text-[11px] text-[#FFFCE1]/85"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <Link
              to={project.to}
              className="group pill-btn cta-glow inline-flex items-center gap-2 rounded-full bg-[#00BAE2] px-5 py-2.5 text-xs font-semibold text-[#0E100F] hover:brightness-110"
            >
              <span>{project.ctaLabel}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Clickable Thumbnail Column — clean native framing + rounded-[24px] */}
      <div
        data-parallax-y={isEven ? -18 : 18}
        className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <Link
          to={project.to}
          aria-label={`Read ${project.title} case study`}
          data-cursor="project"
          className="project-card-group block rounded-[24px] focus-visible:outline-none"
        >
          <SpotlightCard
            spotlightColor={`${project.accentColor || '#0AE448'}20`}
            className="project-thumb-wrap glow-card rounded-[24px] border border-[#42433D]/55 bg-[#121514] p-1.5 sm:p-2"
          >
            <ProjectVisualPreview project={project} />
          </SpotlightCard>
          <div className="mt-3 flex items-center justify-center">
            <span className="rounded-full border border-[#42433D]/80 bg-[#151817] px-4 py-1 text-[11px] font-medium text-[#FFFCE1]/90 group-hover:border-[#0AE448]/70 group-hover:text-[#0AE448] transition-colors">
              {project.badgeLabel}
            </span>
          </div>
        </Link>
      </div>
    </article>
  )
}
