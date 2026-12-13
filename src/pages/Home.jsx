import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, Compass, Layers, Sparkles } from 'lucide-react'
import { PROFILE_DATA } from '../data/profile'
import { PROJECTS_DATA } from '../data/projects'
import { CERTIFICATIONS_DATA } from '../data/experience'
import { SKILLS_GROUPS } from '../data/skills'
import { AboutBento } from '../components/common/AboutBento'
import { AssetFrame } from '../components/common/AssetFrame'
import { ContactSection } from '../components/common/ContactSection'
import { MagneticWrap } from '../components/common/MagneticWrap'
import { AmbientBackground, AnimatedDivider } from '../components/motion'
import { DesignStatement } from '../components/home/DesignStatement'
import { JourneyTimeline } from '../components/home/JourneyTimeline'
import { ProjectVisualPreview } from '../components/case-study/ProjectVisualPreview'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

function FourPointStar() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#FFFCE1]/80"
    >
      <path
        d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Listen before drawing',
    description:
      'Locate why people hesitate, pause, or leave before choosing interface patterns.',
    icon: Compass,
    accent: '#0AE448',
    direction: 'left',
  },
  {
    number: '02',
    title: 'Simplify',
    subtitle: 'Reduce cognitive weight',
    description:
      'Order tasks and plain-language labels so the next decision feels obvious.',
    icon: Layers,
    accent: '#00BAE2',
    direction: 'up',
  },
  {
    number: '03',
    title: 'Improve',
    subtitle: 'Align with outcomes',
    description:
      'Bridge user comfort with product clarity alongside engineering and stakeholders.',
    icon: Sparkles,
    accent: '#FF8709',
    direction: 'right',
  },
]

export function Home({ onDownloadResume }) {
  usePageMeta(
    'Kannan Thangavel — UI/UX & Product Designer | Portfolio 2026',
    'Portfolio of Kannan Thangavel, UI/UX and Product Designer shaped by business and retail insight—creating clear websites, job portals, and digital products.',
    '/'
  )

  const pageRef = useRef(null)
  const heroSpotlightRef = useRef(null)
  const heroFloatRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
      ScrollTrigger.refresh()
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const handleHeroPointerMove = (e) => {
    if (prefersReducedMotion) return
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = ((e.clientX - rect.left) / rect.width) * 100
    const yPct = ((e.clientY - rect.top) / rect.height) * 100
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 14

    if (heroSpotlightRef.current) {
      gsap.to(heroSpotlightRef.current, {
        background: `radial-gradient(circle 420px at ${xPct}% ${yPct}%, rgba(10, 228, 72, 0.13), rgba(0, 186, 226, 0.06) 45%, transparent 75%)`,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
    if (heroFloatRef.current) {
      gsap.to(heroFloatRef.current, {
        x: dx,
        y: dy,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }

  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured).slice(0, 6)

  const scrollToFeatured = (e) => {
    e.preventDefault()
    const el = document.getElementById('featured-projects')
    if (el) {
      if (window.__portfolioLenis) {
        window.__portfolioLenis.scrollTo(el, { offset: -32 })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div ref={pageRef}>
      {/* Hero Section — Editorial Composition with Architectural Grid & Pointer Halo */}
      <section
        onMouseMove={handleHeroPointerMove}
        className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-24"
      >
        <AmbientBackground variant="mesh" pattern="grid" />

        {/* Pointer-responsive subtle radial halo */}
        <div
          ref={heroSpotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle 420px at 50% 25%, rgba(10, 228, 72, 0.11), rgba(0, 186, 226, 0.05) 45%, transparent 75%)',
          }}
        />

        {/* Subtle Abstract Wireframe Composition in Background */}
        <div
          ref={heroFloatRef}
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-0 top-12 mx-auto max-w-[1240px] h-[360px]"
        >
          <div className="absolute left-6 top-6 w-48 rounded-2xl border border-[#42433D]/35 bg-[#121514]/55 p-3.5 backdrop-blur-xs opacity-60">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#0AE448] mb-2">
              <span>USER FLOW</span>
              <span>01</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-3/4 rounded bg-[#FFFCE1]/25" />
              <div className="h-1.5 w-1/2 rounded bg-[#00BAE2]/40" />
            </div>
          </div>

          <div className="absolute right-6 bottom-8 w-52 rounded-2xl border border-[#42433D]/35 bg-[#121514]/55 p-3.5 backdrop-blur-xs opacity-60">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#00BAE2] mb-2">
              <span>CLARITY AUDIT</span>
              <span>99/100</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-5 rounded bg-[#0AE448]/20 border border-[#0AE448]/30" />
              <div className="h-5 rounded bg-[#00BAE2]/20 border border-[#00BAE2]/30" />
              <div className="h-5 rounded bg-[#FFFCE1]/10" />
            </div>
          </div>
        </div>

        <div className="portfolio-container relative z-10 text-center">
          <div
            data-hero-action
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#42433D]/70 bg-[#121514]/85 px-4 py-1 text-[11px] font-medium text-[#BBBAA6]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448]" aria-hidden="true" />
            <span>UI/UX &amp; Product Designer · Tamil Nadu, India</span>
          </div>

          <h1
            data-hero-title
            className="font-display text-[32px] sm:text-[46px] lg:text-[58px] font-semibold leading-[1.13] tracking-tight text-[#FFFCE1] max-w-4xl mx-auto"
          >
            {PROFILE_DATA.hero.headline}
          </h1>

          <p
            data-hero-sub
            className="mt-6 text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-2xl mx-auto"
          >
            {PROFILE_DATA.hero.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticWrap>
              <a
                href="#featured-projects"
                onClick={scrollToFeatured}
                data-hero-action
                data-cursor-label="Explore"
                className="pill-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#42433D] bg-[#0E100F] px-7 py-3 text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
              >
                <span>{PROFILE_DATA.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={onDownloadResume}
                data-hero-action
                data-cursor-label="Download"
                style={{
                  background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)',
                }}
                className="pill-btn cta-glow inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-[#0E100F] cursor-pointer"
              >
                {PROFILE_DATA.hero.secondaryCta}
              </button>
            </MagneticWrap>
          </div>

          {/* Scroll indicator that draws vertically into the Story Timeline */}
          <div
            data-hero-action
            className="mt-14 flex flex-col items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.22em] text-[#BBBAA6]/75"
            aria-hidden="true"
          >
            <span>{PROFILE_DATA.hero.scrollLabel}</span>
            <span className="w-[1.5px] h-12 bg-gradient-to-b from-[#0AE448] via-[#00BAE2]/60 to-transparent scroll-line-pulse" />
          </div>
        </div>
      </section>

      {/* Personal Story — Pinned Business-to-Design Narrative */}
      <DesignStatement />

      {/* Selected Work Showcase */}
      <section
        id="featured-projects"
        className="relative overflow-hidden py-16 md:py-24"
        aria-labelledby="featured-projects-heading"
      >
        <AmbientBackground variant="cyan" pattern="grid" />

        <div className="portfolio-container relative z-10">
          <div data-reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2] mb-2">
              {PROFILE_DATA.featuredSection.eyebrow}
            </p>
            <h2
              id="featured-projects-heading"
              data-text-reveal
              className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {PROFILE_DATA.featuredSection.headline}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
              {PROFILE_DATA.featuredSection.body}
            </p>
          </div>

          <div
            data-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={project.to}
                data-stagger-item
                data-cursor-label="View Case Study"
                className="project-card-group group block rounded-[24px] focus-visible:outline-none"
              >
                <div className="project-thumb-wrap glow-card rounded-[24px] overflow-hidden border border-[#42433D]/55 bg-[#121514]/90 p-2.5 backdrop-blur-xs">
                  <div
                    data-image-reveal
                    className="rounded-[18px] overflow-hidden aspect-[1256/844] bg-[#0E100F] flex items-center justify-center relative"
                  >
                    <ProjectVisualPreview project={project} contain />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-2.5 rounded-full bg-[#0E100F]/85 border border-[#42433D]/80 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#FFFCE1]"
                    >
                      {project.number}
                    </span>
                  </div>
                  <div className="pt-3 px-1.5 pb-1 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-xs font-medium text-[#FFFCE1] truncate group-hover:text-[#0AE448] transition-colors">
                        {project.title}
                      </span>
                      <span className="block text-[10px] text-[#BBBAA6] truncate">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#0E100F] border border-[#42433D] flex items-center justify-center text-[#0AE448] shrink-0 group-hover:border-[#0AE448] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center" data-reveal>
            <MagneticWrap>
              <Link
                to="/projects"
                data-cursor-label="All Projects"
                className="pill-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#42433D] bg-[#121514] px-7 py-3 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
              >
                <span>Explore All 9 Case Studies</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>

      <AnimatedDivider accent="cyan" label="Design Philosophy" />

      {/* Design Philosophy — Understand, Simplify, Improve + About Bento */}
      <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="home-about-heading">
        <AmbientBackground variant="emerald" pattern="dots" />

        <div className="portfolio-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12" data-reveal>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
                {PROFILE_DATA.philosophy.eyebrow}
              </p>
              <h2
                id="home-about-heading"
                data-text-reveal
                className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
              >
                Good design is more than how it looks.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                {PROFILE_DATA.philosophy.body}
              </p>
            </div>
          </div>

          {/* Three Principles with connecting scroll-drawn axis */}
          <div className="relative mb-12">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-8 right-8 top-6 h-[1px] bg-[#42433D]/55"
            >
              <div
                data-draw-line="x"
                className="h-full w-full origin-left bg-gradient-to-r from-[#0AE448] via-[#00BAE2] to-[#FF8709]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
              {PHILOSOPHY_PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    data-reveal={pillar.direction}
                    className="glow-card rounded-2xl border border-[#42433D]/70 bg-[#121514]/90 p-6 backdrop-blur-xs"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        style={{ color: pillar.accent, backgroundColor: `${pillar.accent}1A` }}
                        className="w-9 h-9 rounded-full flex items-center justify-center border border-white/10"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#BBBAA6]/80">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#FFFCE1]">
                      {pillar.title}
                    </h3>
                    <p
                      style={{ color: pillar.accent }}
                      className="text-[11px] font-medium mt-0.5"
                    >
                      {pillar.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          <div data-reveal>
            <AboutBento variant="home" />
          </div>
        </div>
      </section>

      <AnimatedDivider accent="mixed" label="Career Journey" />

      {/* Design Journey Timeline */}
      <JourneyTimeline />

      <AnimatedDivider accent="emerald" label="Expertise & Tools" />

      {/* Skills Section */}
      <section
        className="relative overflow-hidden py-16 md:py-24"
        aria-labelledby="skills-section-heading"
      >
        <AmbientBackground variant="amber" pattern="grid" />

        <div className="portfolio-container relative z-10">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
              {PROFILE_DATA.skillsSection.eyebrow}
            </p>
            <h2
              id="skills-section-heading"
              data-text-reveal
              className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {PROFILE_DATA.skillsSection.headline}
            </h2>
          </div>

          <div className="space-y-8" data-stagger-group>
            {SKILLS_GROUPS.map((group) => (
              <div key={group.category} data-stagger-item>
                <h3 className="text-sm font-medium text-[#BBBAA6] mb-3.5">
                  {group.category}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  {group.items.map((skill, index) => (
                    <div key={skill} className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#0AE448] px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-[#0E100F] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(10,228,72,0.28)]">
                        {skill}
                      </span>
                      {index < group.items.length - 1 && <FourPointStar />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedDivider accent="cyan" label="Verified Learning" />

      {/* Learning & Growth */}
      <section
        className="relative overflow-hidden py-16 md:py-24"
        aria-labelledby="learning-heading"
      >
        <AmbientBackground variant="cyan" pattern="dots" />

        <div className="portfolio-container relative z-10">
          <h2
            id="learning-heading"
            data-text-reveal
            className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFCE1]"
          >
            Learning &amp; Growth
          </h2>
          <p data-reveal className="mt-2 text-sm text-[#BBBAA6] mb-10">
            I treat continuous learning the same way I approach design: deliberately and in practice.
          </p>

          <div
            data-stagger-group
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {CERTIFICATIONS_DATA.map((cert) => (
              <article
                key={cert.issuer}
                data-stagger-item
                className="flex flex-col items-center text-center"
              >
                <div
                  data-image-reveal
                  className="w-full rounded-[20px] overflow-hidden border border-[#42433D]/70 bg-[#151817] aspect-[16/10]"
                >
                  {cert.imageSrc ? (
                    <AssetFrame
                      src={cert.imageSrc}
                      alt={`${cert.issuer} — ${cert.title}`}
                      aspectClass="aspect-[16/10]"
                      fallbackTitle={cert.issuer}
                      fallbackSubtitle={`${cert.title} (${cert.year})`}
                      className="border-0"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] p-4 flex items-center justify-center">
                      <div className="w-full h-full rounded-xl bg-white border border-[#CBD5E1] shadow-sm p-4 flex flex-col justify-between text-left text-[#191919]">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                            Verified Credential
                          </span>
                          <span className="w-7 h-7 rounded-full bg-[#0AE448]/15 text-[#059669] flex items-center justify-center">
                            <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-[#0E100F]">
                            {cert.issuer}
                          </p>
                          <p className="text-[11px] text-[#475569] mt-0.5">{cert.title}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2 text-[10px] text-[#64748B]">
                          <span>Kannan Thangavel</span>
                          <span className="font-semibold text-[#059669]">{cert.year}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[#FFFCE1]">
                  {cert.issuer}
                </h3>
                <p className="mt-1 text-xs text-[#BBBAA6]">{cert.title}</p>
                <p className="mt-1 text-[11px] font-medium text-[#0AE448]">
                  {cert.year}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AnimatedDivider accent="mixed" label="Start a Conversation" />

      <ContactSection />
    </div>
  )
}
