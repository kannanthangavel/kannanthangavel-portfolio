import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Award, Compass, Layers, Sparkles } from 'lucide-react'
import { PROFILE_DATA } from '../data/profile'
import { PROJECTS_DATA, getProjectPov } from '../data/projects'
import { CERTIFICATIONS_DATA } from '../data/experience'
import { AboutBento } from '../components/common/AboutBento'
import { AssetFrame } from '../components/common/AssetFrame'
import { ContactSection } from '../components/common/ContactSection'
import { FlairButton } from '../components/common/FlairButton'
import { SkillsShowcase } from '../components/common/SkillsShowcase'
import { AmbientBackground, RadialGlow, SpotlightCard } from '../components/motion'
import { DesignStatement } from '../components/home/DesignStatement'
import { HeroShowcaseStage } from '../components/home/HeroShowcaseStage'
import { JourneyTimeline } from '../components/home/JourneyTimeline'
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
    defaultTrap: 'Accepting the feature list at face value and styling every requested input.',
    povBet: 'People drop out when high cognitive effort precedes clear value proof. Diagnose hesitation before pixel work.',
    proofSlug: '/projects/careerconnect-ai',
    proofTitle: 'See in CareerConnect Ai Case Study',
  },
  {
    number: '02',
    title: 'Simplify',
    subtitle: 'Reduce cognitive weight',
    description:
      'Order tasks and plain-language labels so the next decision feels obvious.',
    icon: Layers,
    accent: '#00BAE2',
    defaultTrap: 'Hiding critical telemetry behind nested dropdowns just to look "minimalist."',
    povBet: 'Simplicity is removing the wrong questions—never hiding status clarity in outdoor field or B2B buyer flows.',
    proofSlug: '/projects/mobile-motor-controller-app',
    proofTitle: 'See in Motor Controller App Case Study',
  },
  {
    number: '03',
    title: 'Improve',
    subtitle: 'Align with outcomes',
    description:
      'Bridge user comfort with product clarity alongside engineering and stakeholders.',
    icon: Sparkles,
    accent: '#FF8709',
    defaultTrap: 'Designing flagship screens in isolation from development, print, or downstream edge states.',
    povBet: 'Durable product design connects business intent, developer feasibility, and every zero/error state.',
    proofSlug: '/projects/san-technovation-website-redesign',
    proofTitle: 'See in SAN Technovation Case Study',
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
  const [activePillarIdx, setActivePillarIdx] = useState(0)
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
        <AmbientBackground variant="hero" interactive="squares" showGrain spotlight />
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
            {/* Left Editorial Pitch */}
            <div className="lg:col-span-6 text-left">
              <div
                data-hero-action
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#42433D]/70 bg-[#121514] px-3.5 py-1 text-[11px] font-medium text-[#BBBAA6]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448]" aria-hidden="true" />
                <span>UI/UX &amp; Product Designer · Portfolio 2026</span>
              </div>

              <h1
                data-hero-title
                className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.12] tracking-tight text-[#FFFCE1]"
              >
                Design shaped by how{' '}
                <span className="hero-gradient-highlight">
                  real people actually decide.
                </span>
              </h1>

              <p
                data-hero-sub
                className="mt-5 text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-xl"
              >
                {PROFILE_DATA.hero.intro}
              </p>

              <div data-hero-action className="mt-8 flex flex-wrap items-center gap-3.5">
                <FlairButton href="#featured-projects" onClick={scrollToFeatured} variant="primary">
                  <span>{PROFILE_DATA.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </FlairButton>

                <FlairButton onClick={onDownloadResume} variant="outline">
                  <span>{PROFILE_DATA.hero.secondaryCta}</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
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
            <div className="lg:col-span-6">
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

      {/* Personal Philosophy — Scroll-Illuminated Perspective */}
      <DesignStatement />

      {/* Selected Work Showcase */}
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
            {featuredProjects.map((project, idx) => {
              const pov = getProjectPov(project.slug)
              return (
              <div
                key={project.id}
                data-parallax-y={idx % 3 === 1 ? -14 : 12}
              >
                <SpotlightCard
                  spotlightColor={`${project.accentColor || '#0AE448'}1E`}
                  className="rounded-[24px]"
                >
                  <Link
                    to={project.to}
                    data-stagger-item
                    data-cursor="project"
                    className="project-card-group group block rounded-[24px] focus-visible:outline-none"
                  >
                    <div className="project-thumb-wrap glow-card rounded-[24px] overflow-hidden border border-[#42433D]/55 bg-[#121514] p-2.5">
                      <div className="rounded-[18px] overflow-hidden aspect-[1256/844] bg-[#0E100F] flex items-center justify-center relative">
                        <ProjectVisualPreview project={project} contain />
                      </div>
                      <div className="pt-3 px-1.5 pb-1 space-y-2">
                        <div className="flex items-center justify-between gap-2">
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
                        {pov && (
                          <p className="text-[11px] text-[#BBBAA6]/90 leading-snug line-clamp-2 border-t border-[#42433D]/40 pt-2">
                            <span style={{ color: project.accentColor || '#0AE448' }} className="font-semibold">
                              POV:
                            </span>{' '}
                            {pov.shortPov}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </div>
              )
            })}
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

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6" role="tablist" aria-label="Inspect Design POV pillars">
            {PHILOSOPHY_PILLARS.map((pillar, pIdx) => {
              const Icon = pillar.icon
              const isSelected = pIdx === activePillarIdx
              return (
                <div
                  key={pillar.title}
                  data-parallax-y={pIdx === 1 ? -14 : 14}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarIdx(pIdx)}
                    data-stagger-item
                    style={isSelected ? { borderColor: pillar.accent } : undefined}
                    className={`glow-card w-full text-left h-full rounded-2xl border p-6 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#151817]' : 'border-[#42433D]/70 bg-[#121514] hover:border-[#42433D]'
                    }`}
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
                  </button>
                </div>
              )
            })}
          </div>

          {(() => {
            const activePillar = PHILOSOPHY_PILLARS[activePillarIdx]
            return (
              <div
                data-reveal
                className="mb-12 rounded-2xl border border-[#42433D]/75 bg-[#121514] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-4">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#BBBAA6]">
                    Common Trap · {activePillar.number}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {activePillar.defaultTrap}
                  </p>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-[#42433D]/55 lg:pl-6">
                  <p
                    className="text-[10px] font-mono uppercase tracking-[0.18em]"
                    style={{ color: activePillar.accent }}
                  >
                    My Design POV
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#FFFCE1] leading-relaxed">
                    {activePillar.povBet}
                  </p>
                </div>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <Link
                    to={activePillar.proofSlug}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    style={{ color: activePillar.accent }}
                  >
                    <span>{activePillar.proofTitle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )
          })()}

          <div data-reveal>
            <AboutBento variant="home" />
          </div>
        </div>
      </section>

      {/* Design Journey Timeline */}
      <JourneyTimeline />

      {/* Interactive Expertise & Tools Showcase */}
      <SkillsShowcase variant="home" />

      {/* Learning & Growth */}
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
                  <div className="w-full rounded-[20px] overflow-hidden border border-[#42433D]/70 bg-[#151817] aspect-[16/10]">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
