import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS_DATA, PROJECT_STATS } from '../data/projects'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ContactSection } from '../components/common/ContactSection'
import { AmbientBackground, AnimatedDivider } from '../components/motion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'product', label: 'Product Design' },
  { id: 'website', label: 'Website Design' },
  { id: 'brand', label: 'Event & Branding' },
]

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true
  const cat = project.category.toLowerCase()
  if (filterId === 'product') {
    return (
      cat.includes('product design') ||
      cat.includes('mobile app') ||
      cat.includes('ux exploration')
    )
  }
  if (filterId === 'website') {
    return (
      cat.includes('website') ||
      cat.includes('landing page') ||
      cat.includes('hero redesign')
    )
  }
  if (filterId === 'brand') {
    return cat.includes('event') || cat.includes('brand identity')
  }
  return true
}

export function Projects() {
  usePageMeta(
    'Projects — Kannan Thangavel | UI/UX & Product Design',
    "Explore nine individual UI/UX, product, web, and brand case studies by Kannan Thangavel, including CareerConnect Ai, SAN Technovation, and WORLDCon'27.",
    '/projects'
  )

  const pageRef = useRef(null)
  const gridRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const prefersReducedMotion = useReducedMotion()

  const filteredProjects = PROJECTS_DATA.filter((project) =>
    matchesFilter(project, activeCategory)
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return undefined
    const cards = gridRef.current.querySelectorAll('article')
    if (!cards.length) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      )
      ScrollTrigger.refresh()
    }, gridRef)

    return () => ctx.revert()
  }, [activeCategory, prefersReducedMotion])

  return (
    <div ref={pageRef}>
      {/* Projects Hero */}
      <section className="relative overflow-hidden pt-16 pb-14 md:pt-24 md:pb-16 text-center">
        <AmbientBackground variant="cyan" pattern="grid" />

        <div className="portfolio-container relative z-10">
          <p
            data-hero-action
            className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2] mb-3"
          >
            Selected Case Studies · 01 — 09
          </p>
          <h1
            data-hero-title
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FFFCE1] leading-[1.16] max-w-3xl mx-auto"
          >
            Work built to clarify complex choices.
          </h1>

          <p
            data-hero-sub
            className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-2xl mx-auto"
          >
            Each case study breaks down a concrete usability or communication problem—showing how
            research, information hierarchy, and visual restraint lead to clearer interfaces.
          </p>

          <div
            data-hero-action
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#0AE448]"
          >
            {PROJECT_STATS.map((stat) => (
              <span key={stat.label}>{stat.label}</span>
            ))}
          </div>

          {/* Functional Category Filters */}
          <div
            data-hero-action
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-[#42433D]/75 bg-[#121514]/85 p-1.5 backdrop-blur-xs"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id
              const count = PROJECTS_DATA.filter((p) => matchesFilter(p, cat.id)).length
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  data-cursor-label="Filter"
                  className={`pill-btn rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer transition-all ${
                    active
                      ? 'bg-[#0AE448] text-[#0E100F] font-semibold shadow-[0_0_18px_rgba(10,228,72,0.3)]'
                      : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`ml-1.5 font-mono text-[10px] ${active ? 'text-[#0E100F]/80' : 'text-[#BBBAA6]/60'}`}>
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <AnimatedDivider accent="cyan" />

      {/* Alternating Zig-Zag Projects (Each opens its own Case Study page) */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <AmbientBackground variant="mesh" pattern="dots" grain={false} />
        <div ref={gridRef} className="portfolio-container relative z-10 space-y-20 md:space-y-28">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* End of Projects Transition Band */}
      <AnimatedDivider accent="emerald" />
      <section className="relative py-14 md:py-20 text-center overflow-hidden">
        <AmbientBackground variant="emerald" pattern="grid" />
        <div className="portfolio-container relative z-10 max-w-2xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
            Next Step
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]">
            Looking for a designer who thinks past the surface?
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              data-cursor-label="Contact"
              className="pill-btn cta-glow inline-flex items-center gap-2 rounded-full bg-[#0AE448] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0E100F]"
            >
              <span>Visit Contact Page</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/resume"
              data-cursor-label="Resume"
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#42433D] bg-[#121514] px-6 py-2.5 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#00BAE2]"
            >
              <span>Review Full Resume</span>
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
