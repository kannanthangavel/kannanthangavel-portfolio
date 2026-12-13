import { useRef, useEffect } from 'react'
import { Calendar, Globe, Layers, MapPin, Megaphone, Sparkles, Ticket, FileText } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero'
import { CaseStudyNavigation } from '../../components/case-study/CaseStudyNavigation'
import { ContactSection } from '../../components/common/ContactSection'
import { AssetFrame } from '../../components/common/AssetFrame'
import { resolvePortfolioAsset } from '../../utils/assetLoader'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'
import { animateHeroEntrance } from '../../animations/textAnimations'
import { registerScrollReveals } from '../../animations/scrollAnimations'

export function WorldCon27() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'worldcon27')

  usePageMeta(
    'WORLDCon’27 Case Study — Design & Marketing Lead | Kannan Thangavel',
    'Case study for WORLDCon’27 — International Summit on Advanced Coloproctology (March 18–21, 2027, NIMHANS Convention Centre, Bengaluru).',
    '/projects/worldcon27'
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

  const metadata = [
    { label: 'Event', value: 'WORLDCon’27' },
    { label: 'Dates', value: 'March 18–21, 2027' },
    { label: 'Venue', value: 'NIMHANS Convention Centre, Bengaluru' },
    { label: 'Category', value: 'Event Branding, Web & Marketing' },
    { label: 'Role', value: 'Design and Marketing Lead' },
  ]

  const responsibilities = [
    {
      icon: Sparkles,
      title: 'Branding & Visual Direction',
      body: 'Establishing a cohesive medical-conference identity balancing scientific credibility with clear multi-channel visual hierarchy.',
    },
    {
      icon: Globe,
      title: 'Website Design & Dev Collaboration',
      body: 'Structuring conference pages, speaker & schedule framing, and collaborating with developers on responsive layout implementation.',
    },
    {
      icon: Ticket,
      title: 'Registration Experience',
      body: 'Designing clear delegate registration pathways so medical professionals understand tiers, dates, and steps with minimal friction.',
    },
    {
      icon: Megaphone,
      title: 'Digital & Print Campaigns',
      body: 'Designing social media campaigns, promotional posters, flyers, and conference brochure communication aligned with summit milestones.',
    },
  ]

  const collateralSlots = [
    {
      title: 'Conference Website & Schedule UI',
      caption: 'Asset placeholder — supply WORLDCon’27 website screenshots under src/assets/portfolio/worldcon27/website.png',
      src: resolvePortfolioAsset('worldcon27/website.png'),
    },
    {
      title: 'Promotional Posters & Flyers',
      caption: 'Asset placeholder — supply WORLDCon’27 poster/flyer artwork under src/assets/portfolio/worldcon27/posters.png',
      src: resolvePortfolioAsset('worldcon27/posters.png'),
    },
    {
      title: 'Delegate Registration Flow',
      caption: 'Asset placeholder — supply WORLDCon’27 registration screens under src/assets/portfolio/worldcon27/registration.png',
      src: resolvePortfolioAsset('worldcon27/registration.png'),
    },
    {
      title: 'Conference Brochure & Social Kit',
      caption: 'Asset placeholder — supply WORLDCon’27 brochure/social assets under src/assets/portfolio/worldcon27/brochure.png',
      src: resolvePortfolioAsset('worldcon27/brochure.png'),
    },
  ]

  const campaignStages = [
    {
      phase: 'Phase 01 · Identity & Core Web Presence',
      focus: 'Visual system, event positioning, primary website structure, and venue/date announcements.',
    },
    {
      phase: 'Phase 02 · Registration & Delegate Communication',
      focus: 'Clear registration journey guidance, brochure communication, and scientific session highlights.',
    },
    {
      phase: 'Phase 03 · Multi-Channel Promotional Outreach',
      focus: 'Coordinated social media assets, speaker spotlights, and promotional posters/flyers leading toward March 2027.',
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#00BAE2" />

      {/* Overview & Context */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Project Overview &amp; Background
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Coordinating an international medical summit across brand, web, and delegate outreach.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              WORLDCon’27 — the International Summit on Advanced Coloproctology — takes place
              March 18–21, 2027 at NIMHANS Convention Centre, Bengaluru. An international medical
              conference demands clarity and precision across every touchpoint: from initial brand
              recognition and digital promotion to website navigation and delegate registration.
            </p>
          </div>

          <div
            className="lg:col-span-6 rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 space-y-4"
            data-reveal
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              Project Objectives
            </p>
            <ul className="space-y-3 text-sm text-[#BBBAA6]">
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Communicate key dates (March 18–21, 2027) and venue details unmistakably.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Establish authoritative visual branding tailored for an international medical audience at NIMHANS Convention Centre, Bengaluru.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Unify website experience, delegate registration clarity, posters, flyers, and social campaigns under one design system.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Role & Responsibilities */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              My Role &amp; Responsibilities
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Design and Marketing Lead across digital and print touchpoints.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {responsibilities.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  data-stagger-item
                  className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
                >
                  <Icon className="w-5 h-5 text-[#00BAE2] mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Collateral & Visual Asset Slots */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              Deliverables &amp; Visual Materials
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Website, Posters, Flyers &amp; Brochure Showcase
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6]">
              Dedicated asset slots prepared for finalized WORLDCon’27 website screens, posters,
              flyers, and brochure exports.
            </p>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collateralSlots.map((slot) => (
              <figure
                key={slot.title}
                data-stagger-item
                className="rounded-[22px] border border-[#42433D]/70 bg-[#141716] overflow-hidden"
              >
                <AssetFrame
                  src={slot.src}
                  alt={slot.title}
                  aspectClass="aspect-[16/10]"
                  fallbackTitle={slot.title}
                  fallbackSubtitle={slot.caption}
                  className="border-0 rounded-t-[22px]"
                />
                <figcaption className="p-4 border-t border-[#42433D]/50 flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#00BAE2] shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium text-[#FFFCE1]">
                    {slot.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Timeline & Challenges */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Campaign Timeline
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-6">
              Structured rollout toward March 18–21, 2027.
            </h2>

            <div className="space-y-4">
              {campaignStages.map((stage) => (
                <div
                  key={stage.phase}
                  className="rounded-xl border border-[#42433D]/70 bg-[#141716] p-4"
                >
                  <p className="text-xs font-semibold text-[#0AE448]">{stage.phase}</p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {stage.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
                Challenges &amp; Design Decisions
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
                Balancing dense scientific information with effortless delegate navigation.
              </h2>
              <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
                Medical summits carry large volumes of program dates, institutional affiliations,
                and registration rules. Keeping typography structured, separating promotional
                announcements from registration actions, and maintaining visual consistency across
                social posters and web screens prevented information overload.
              </p>
            </div>

            <div className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
                Scope Distinction &amp; Project Learnings
              </p>
              <p className="mt-2 text-sm text-[#BBBAA6] leading-relaxed">
                This case study distinguishes planned campaign phases, design deliverables, and
                website/development collaboration for the upcoming March 2027 summit without
                claiming post-event delegate counts or conversion metrics. Leading both design and
                marketing reinforced how closely brand identity, web structure, and campaign assets
                depend on each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
