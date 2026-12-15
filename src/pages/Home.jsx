import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Award, Compass, Layers, Sparkles } from 'lucide-react'
import { PROFILE_DATA } from '../data/profile'
import { PROJECTS_DATA } from '../data/projects'
import { CERTIFICATIONS_DATA } from '../data/experience'
import { AboutBento } from '../components/common/AboutBento'
import { AssetFrame } from '../components/common/AssetFrame'
import { ContactSection } from '../components/common/ContactSection'
import { FlairButton } from '../components/common/FlairButton'
import { SkillsShowcase } from '../components/common/SkillsShowcase'
import { AmbientBackground, RadialGlow, SectionDivider } from '../components/motion'
import { DesignStatement } from '../components/home/DesignStatement'
import { HeroShowcaseStage } from '../components/home/HeroShowcaseStage'
import { JourneyTimeline } from '../components/home/JourneyTimeline'
import { KineticRibbon } from '../components/home/KineticRibbon'
import { ProjectVisualPreview } from '../components/case-study/ProjectVisualPreview'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSpotlight } from '../hooks/useSpotlight'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Listen before drawing',
    description:
      'Locate why people hesitate, pause, or leave before choosing interface patterns.',
    icon: Compass,
    accent: '#0AE448',
  },
  {
    number: '02',
    title: 'Simplify',
    subtitle: 'Reduce cognitive weight',
    description:
      'Order tasks and plain-language labels so the next decision feels obvious.',
    icon: Layers,
    accent: '#00BAE2',
  },
  {
    number: '03',
    title: 'Improve',
    subtitle: 'Align with outcomes',
    description:
      'Bridge user comfort with product clarity alongside engineering and stakeholders.',
    icon: Sparkles,
    accent: '#FF8709',
  },
]

const CREDIBILITY_HIGHLIGHTS = [
  { label: '9 End-to-End Case Studies', accent: '#0AE448' },
  { label: 'SAN Technovation · UI/UX Designer', accent: '#00BAE2' },
  { label: 'IBM UX & Accenture Certified', accent: '#FF8709' },
]

export function Home({ onDownloadResume }) {
  usePageMeta(
    'Kannan Thangavel — UI/UX & Product Designer | Portfolio 2026',
    'Portfolio of Kannan Thangavel, UI/UX and Product Designer shaped by business and retail insight—creating clear websites, job portals, and digital products.',
    '/'
  )

  const pageRef = useRef(null)
  const heroGlowRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove: handleSpotlightMove } = useSpotlight()

  useEffect(() => {
    let cleanupParallax
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      cleanupParallax = registerScrollReveals(pageRef.current, prefersReducedMotion)
      ScrollTrigger.refresh()
    }, pageRef)

    return () => {
      if (cleanupParallax) cleanupParallax()
      ctx.revert()
    }
  }, [prefersReducedMotion])

  const handleHeroMove = (e) => {
    if (prefersReducedMotion || !heroGlowRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = ((e.clientX - rect.left) / rect.width) * 100
    const yPct = ((e.clientY - rect.top) / rect.height) * 100
    gsap.to(heroGlowRef.current, {
      background: `radial-gradient(ellipse 52% 48% at ${xPct}% ${yPct}%, rgba(10,228,72,0.095), rgba(0,186,226,0.04) 48%, transparent 78%)`,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    })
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
      {/* Google-Caliber Hero Section — Noise Gradient + Pointer Spotlight + Parallax */}
      <section
        data-hero-section
        onMouseMove={(e) => {
          handleHeroMove(e)
          handleSpotlightMove(e)
        }}
        className="spotlight-surface relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-[#0E100F]"
      >
        <AmbientBackground variant="hero" showGrid showGrain spotlight />
        <div
          ref={heroGlowRef}
          data-hero-parallax="glow"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 48% at 32% 28%, rgba(10,228,72,0.08), rgba(0,186,226,0.035) 48%, transparent 78%)',
          }}
        />

        <div className="portfolio-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Pitch with GSAP Sculptural Windmill + Curly Brace Framing */}
            <div data-hero-parallax="left" className="relative lg:col-span-6 text-left">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div
                  data-hero-action
                  className="inline-flex items-center gap-2 rounded-full border border-[#42433D]/70 bg-[#121514] px-3.5 py-1 text-[11px] font-medium text-[#BBBAA6]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448]" aria-hidden="true" />
                  <span>UI/UX &amp; Product Designer · Portfolio 2026</span>
                </div>

                {/* GSAP 4-Petal Sculptural Gradient Windmill */}
                <span
                  data-hero-action
                  data-parallax-rotate="220"
                  aria-hidden="true"
                  className="hidden sm:inline-flex shrink-0"
                >
                  <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
                    <defs>
                      <linearGradient id="heroWindmillGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FF8709" />
                        <stop offset="100%" stopColor="#FEC5FB" />
                      </linearGradient>
                    </defs>
                    <path d="M8 8C20 8 30 18 30 30H8V8Z" fill="url(#heroWindmillGrad)" />
                    <path d="M56 8C44 8 34 18 34 30H56V8Z" fill="url(#heroWindmillGrad)" />
                    <path d="M8 56C20 56 30 46 30 34H8V56Z" fill="url(#heroWindmillGrad)" />
                    <path d="M56 56C44 56 34 46 34 34H56V56Z" fill="url(#heroWindmillGrad)" />
                  </svg>
                </span>
              </div>

              <div className="relative">
                <h1
                  data-hero-title
                  className="font-display text-[34px] sm:text-[46px] lg:text-[54px] font-semibold leading-[1.1] tracking-tight text-[#FFFCE1]"
                >
                  Design shaped by how{' '}
                  <span className="hero-gradient-highlight">
                    real people actually decide.
                  </span>
                </h1>

                {/* Subtle GSAP Kinetic Wave Ribbon Motif */}
                <svg
                  width="54"
                  height="26"
                  viewBox="0 0 54 26"
                  fill="none"
                  aria-hidden="true"
                  data-parallax-rotate="-60"
                  className="hidden sm:block absolute -bottom-2 right-2 pointer-events-none opacity-85"
                >
                  <defs>
                    <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="54" y2="26" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F7BDF8" />
                      <stop offset="55%" stopColor="#9D95FF" />
                      <stop offset="100%" stopColor="#2F3CC0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 20C10 6 16 6 22 20C28 6 34 6 40 20C44 10 48 10 50 18"
                    stroke="url(#heroWaveGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Manifesto Framed by GSAP Curly Braces { ... } */}
              <div data-hero-sub className="mt-6 flex items-stretch gap-3 max-w-xl">
                <svg width="12" height="100%" viewBox="0 0 12 72" preserveAspectRatio="none" fill="none" aria-hidden="true" className="text-[#FFFCE1]/75 shrink-0 w-3">
                  <path d="M11 2C6 2 5 6 5 14V28C5 33 2 36 1 36C2 36 5 39 5 44V58C5 66 6 70 11 70" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <p className="text-sm sm:text-base text-[#BBBAA6] leading-relaxed py-0.5">
                  {PROFILE_DATA.hero.intro}
                </p>
                <svg width="12" height="100%" viewBox="0 0 12 72" preserveAspectRatio="none" fill="none" aria-hidden="true" className="text-[#FFFCE1]/75 shrink-0 w-3">
                  <path d="M1 2C6 2 7 6 7 14V28C7 33 10 36 11 36C10 36 7 39 7 44V58C7 66 6 70 1 70" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </div>

              <div data-hero-action className="mt-8 flex flex-wrap items-center gap-3.5">
                <FlairButton href="#featured-projects" onClick={scrollToFeatured} variant="primary">
                  <span>{PROFILE_DATA.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </FlairButton>

                <FlairButton onClick={onDownloadResume} variant="outline">
                  <span>{PROFILE_DATA.hero.secondaryCta}</span>
                  <ArrowDown className="w-4 h-4 rounded-full border border-current p-0.5" aria-hidden="true" />
                </FlairButton>
              </div>

              {/* Factual Credibility Strip */}
              <div
                data-hero-action
                className="mt-8 pt-6 border-t border-[#42433D]/45 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium text-[#BBBAA6]"
              >
                {CREDIBILITY_HIGHLIGHTS.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Interactive Live Case Study Stage */}
            <div data-hero-parallax="right" className="lg:col-span-6">
              <HeroShowcaseStage />
            </div>
          </div>

          <div
            data-hero-action
            className="mt-12 flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#BBBAA6]"
            aria-hidden="true"
          >
            <span>{PROFILE_DATA.hero.scrollLabel}</span>
            <span className="w-[1.5px] h-8 bg-gradient-to-b from-[#0AE448] to-transparent scroll-line-pulse" />
          </div>
        </div>
      </section>

      {/* GSAP Scroll-Scrubbed Dual Typography Ribbon */}
      <KineticRibbon />

      {/* Personal Story — Pinned Business-to-Design Narrative */}
      <DesignStatement />

      {/* Selected Work Showcase */}
      <SectionDivider />
      <section
        id="featured-projects"
        onMouseMove={handleSpotlightMove}
        className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
        aria-labelledby="featured-projects-heading"
      >
        <AmbientBackground variant="projects" pattern="diagonal" showGrain spotlight />
        <div className="portfolio-container relative z-10">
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 lg:py-4"
          >
            {featuredProjects.map((project, idx) => (
              <div
                key={project.id}
                data-parallax-y={idx % 3 === 1 ? -22 : 18}
              >
                <Link
                  to={project.to}
                  data-stagger-item
                  data-scale-in
                  data-cursor="project"
                  className="project-card-group group block rounded-[24px] focus-visible:outline-none"
                >
                  <div className="project-thumb-wrap glow-card rounded-[24px] overflow-hidden border border-[#42433D]/55 bg-[#121514] p-2.5">
                    <div
                      data-image-reveal
                      className="rounded-[18px] overflow-hidden aspect-[1256/844] bg-[#0E100F] flex items-center justify-center relative"
                    >
                      <div data-parallax-img className="w-full h-full flex items-center justify-center">
                        <ProjectVisualPreview project={project} contain />
                      </div>
                    </div>
                    <div className="pt-3 px-1.5 pb-1 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-xs font-medium text-[#FFFCE1] truncate group-hover:text-[#0AE448] transition-colors">
                          {project.title}
                        </span>
                        <span className="block text-[10px] text-[#BBBAA6] truncate">
                          <span className="font-mono font-semibold text-[#0AE448]">{project.number}</span> · {project.category} · {project.year}
                        </span>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[#0E100F] border border-[#42433D] flex items-center justify-center text-[#0AE448] shrink-0 group-hover:border-[#0AE448] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center" data-reveal>
            <FlairButton to="/projects" variant="outline">
              <span>Explore All 9 Case Studies</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </FlairButton>
          </div>
        </div>
      </section>

      {/* Design Philosophy + About Bento */}
      <SectionDivider />
      <section
        onMouseMove={handleSpotlightMove}
        className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
        aria-labelledby="home-about-heading"
      >
        <AmbientBackground variant="philosophy" pattern="dots" showGrain spotlight />
        <RadialGlow color="cyan" position="80% 15%" opacity={0.05} />
        <div className="portfolio-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12" data-reveal>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
                {PROFILE_DATA.philosophy.eyebrow}
              </p>
              <h2
                id="home-about-heading"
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

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {PHILOSOPHY_PILLARS.map((pillar, pIdx) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  data-parallax-y={pIdx === 1 ? -14 : 14}
                >
                  <div
                    data-stagger-item
                    className="glow-card h-full rounded-2xl border border-[#42433D]/70 bg-[#121514] p-6"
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
                </div>
              )
            })}
          </div>

          <div data-reveal data-scale-in>
            <AboutBento variant="home" />
          </div>
        </div>
      </section>

      {/* Design Journey Timeline */}
      <SectionDivider />
      <JourneyTimeline />

      {/* Interactive GSAP-Style Expertise & Tools Showcase */}
      <SectionDivider />
      <SkillsShowcase variant="home" />

      {/* Learning & Growth */}
      <SectionDivider />
      <section
        onMouseMove={handleSpotlightMove}
        className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
        aria-labelledby="learning-heading"
      >
        <AmbientBackground variant="learning" pattern="diagonal" showGrain spotlight />
        <div className="portfolio-container relative z-10">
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
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:py-2"
          >
            {CERTIFICATIONS_DATA.map((cert, cIdx) => (
              <div
                key={cert.issuer}
                data-parallax-y={cIdx === 1 ? -18 : 16}
              >
                <article
                  data-stagger-item
                  className="flex flex-col items-center text-center"
                >
                  <div
                    data-image-reveal
                    data-scale-in
                    className="w-full rounded-[20px] overflow-hidden border border-[#42433D]/70 bg-[#151817] aspect-[16/10]"
                  >
                    {cert.imageSrc ? (
                      <div data-parallax-img className="w-full h-full">
                        <AssetFrame
                          src={cert.imageSrc}
                          alt={`${cert.issuer} — ${cert.title}`}
                          aspectClass="aspect-[16/10]"
                          fallbackTitle={cert.issuer}
                          fallbackSubtitle={`${cert.title} (${cert.year})`}
                          className="border-0"
                        />
                      </div>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
