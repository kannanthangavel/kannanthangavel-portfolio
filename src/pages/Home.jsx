import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Award } from 'lucide-react'
import { PROFILE_DATA } from '../data/profile'
import { PROJECTS_DATA } from '../data/projects'
import { CERTIFICATIONS_DATA } from '../data/experience'
import { SKILLS_GROUPS } from '../data/skills'
import { AboutBento } from '../components/common/AboutBento'
import { AssetFrame } from '../components/common/AssetFrame'
import { ContactSection } from '../components/common/ContactSection'
import { MagneticWrap } from '../components/common/MagneticWrap'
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

export function Home({ onDownloadResume }) {
  usePageMeta(
    'Kannan Thangavel — UI/UX & Product Designer | Portfolio 2026',
    'Portfolio of Kannan Thangavel, UI/UX and Product Designer transforming complex ideas into clear, purposeful, user-centered digital experiences.',
    '/'
  )

  const pageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
      ScrollTrigger.refresh()
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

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
      {/* Hero Section with Restrained Ambient Glow */}
      <section className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 50% 15%, rgba(10, 228, 72, 0.08), rgba(0, 186, 226, 0.04) 45%, transparent 75%)',
          }}
        />

        <div className="portfolio-container relative z-10 text-center">
          <h1
            data-hero-title
            className="font-display text-[32px] sm:text-[46px] lg:text-[56px] font-semibold leading-[1.15] tracking-tight text-[#FFFCE1] max-w-4xl mx-auto"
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
                className="pill-btn inline-flex items-center justify-center rounded-full border border-[#42433D] bg-[#0E100F] px-7 py-3 text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
              >
                {PROFILE_DATA.hero.primaryCta}
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={onDownloadResume}
                data-hero-action
                style={{
                  background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)',
                }}
                className="pill-btn cta-glow inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-[#0E100F] cursor-pointer"
              >
                {PROFILE_DATA.hero.secondaryCta}
              </button>
            </MagneticWrap>
          </div>

          {/* Refined Scroll Indicator */}
          <div
            data-hero-action
            className="mt-14 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#BBBAA6]/70"
            aria-hidden="true"
          >
            <span>{PROFILE_DATA.hero.scrollLabel}</span>
            <span className="w-[1px] h-9 bg-gradient-to-b from-[#0AE448] to-transparent" />
          </div>
        </div>
      </section>

      {/* Design Statement — One-by-One Heading Sequence */}
      <DesignStatement />

      {/* About Me Preview + Design Philosophy */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="home-about-heading">
        <div className="portfolio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10" data-reveal>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
                {PROFILE_DATA.philosophy.eyebrow}
              </p>
              <h2
                id="home-about-heading"
                className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
              >
                {PROFILE_DATA.philosophy.headline}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                {PROFILE_DATA.philosophy.body}
              </p>
            </div>
          </div>

          <div data-reveal>
            <AboutBento variant="home" />
          </div>
        </div>
      </section>

      {/* Design Journey Timeline */}
      <JourneyTimeline />

      {/* Featured Projects */}
      <section
        id="featured-projects"
        className="section-divider py-16 md:py-24"
        aria-labelledby="featured-projects-heading"
      >
        <div className="portfolio-container">
          <div data-reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2] mb-2">
              {PROFILE_DATA.featuredSection.eyebrow}
            </p>
            <h2
              id="featured-projects-heading"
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
                className="project-card-group group block rounded-[24px] focus-visible:outline-none"
              >
                <div className="project-thumb-wrap glow-card rounded-[24px] overflow-hidden border border-[#42433D]/55 bg-[#121514] p-2">
                  <div className="rounded-[18px] overflow-hidden aspect-[1256/844] bg-[#0E100F] flex items-center justify-center">
                    <ProjectVisualPreview project={project} contain />
                  </div>
                  <div className="pt-2.5 px-1.5 pb-1 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-xs font-medium text-[#FFFCE1] truncate group-hover:text-[#0AE448] transition-colors">
                        {project.title}
                      </span>
                      <span className="block text-[10px] text-[#BBBAA6] truncate">
                        {project.category}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#0E100F] border border-[#42433D] flex items-center justify-center text-[#0AE448] shrink-0 group-hover:border-[#0AE448] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center" data-reveal>
            <MagneticWrap>
              <Link
                to="/projects"
                className="pill-btn inline-flex items-center justify-center rounded-full border border-[#42433D] px-7 py-2.5 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
              >
                Explore All 9 Case Studies
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        className="section-divider py-16 md:py-24 overflow-hidden"
        aria-labelledby="skills-section-heading"
      >
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
              {PROFILE_DATA.skillsSection.eyebrow}
            </p>
            <h2
              id="skills-section-heading"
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
                      <span className="inline-flex items-center rounded-full bg-[#0AE448] px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-[#0E100F] transition-transform duration-200 hover:-translate-y-0.5">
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

      {/* Learning & Growth */}
      <section
        className="section-divider py-16 md:py-24"
        aria-labelledby="learning-heading"
      >
        <div className="portfolio-container">
          <h2
            id="learning-heading"
            data-reveal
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

      <ContactSection />
    </div>
  )
}
