import { useRef, useEffect } from 'react'
import { PROJECTS_DATA, PROJECT_STATS } from '../data/projects'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ContactSection } from '../components/common/ContactSection'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { gsap } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

export function Projects() {
  usePageMeta(
    'Projects — Kannan Thangavel | UI/UX & Product Design',
    'Explore selected projects and dedicated case studies by Kannan Thangavel across job portals, corporate web redesigns, industrial sites, IoT mobile controls, and WORLDCon’27.',
    '/projects'
  )

  const pageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div ref={pageRef}>
      {/* Header */}
      <section className="pt-16 pb-16 md:pt-24 md:pb-20 text-center">
        <div className="portfolio-container">
          <h1
            data-hero-title
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FFFCE1] leading-[1.18] max-w-3xl mx-auto"
          >
            Designing solutions through thoughtful exploration.
          </h1>

          <p
            data-hero-sub
            className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-2xl mx-auto"
          >
            Explore selected projects that reflect my approach to user experience, product
            thinking, interface design, and visual communication.
          </p>

          <div
            data-hero-action
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#0AE448]"
          >
            {PROJECT_STATS.map((stat) => (
              <span key={stat.label}>{stat.label}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 01 - 09 Alternating Zig-Zag Projects (Each links to its own Case Study page) */}
      <section className="pb-16 md:pb-24">
        <div className="portfolio-container space-y-20 md:space-y-28">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
