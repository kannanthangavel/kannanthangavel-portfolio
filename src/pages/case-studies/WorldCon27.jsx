import { useRef, useEffect, useState } from 'react'
import { Calendar, Globe, Layers, MapPin, Megaphone, Sparkles, Ticket, FileText, X, Maximize2 } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero'
import { CaseStudyNavigation } from '../../components/case-study/CaseStudyNavigation'
import { ContactSection } from '../../components/common/ContactSection'
import { AssetFrame } from '../../components/common/AssetFrame'
import { AmbientBackground, AnimatedDivider } from '../../components/motion'
import { resolvePortfolioAsset } from '../../utils/assetLoader'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'
import { animateHeroEntrance } from '../../animations/textAnimations'
import { registerScrollReveals } from '../../animations/scrollAnimations'

export function WorldCon27() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'worldcon27')
  const [lightboxSlot, setLightboxSlot] = useState(null)

  usePageMeta(
    "WORLDCon'27 Case Study — Design & Marketing Lead | Kannan Thangavel",
    "Case study for WORLDCon'27 — International Summit on Advanced Coloproctology (March 18–21, 2027, NIMHANS Convention Centre, Bengaluru).",
    '/projects/worldcon27'
  )

  const pageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxSlot(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
    }, pageRef)
    return () => ctx.revert()
  }, [prefersReducedMotion])

  const metadata = [
    { label: 'Event', value: "WORLDCon'27" },
    { label: 'Dates', value: 'March 18–21, 2027' },
    { label: 'Venue', value: 'NIMHANS Convention Centre, Bengaluru' },
    { label: 'Category', value: 'Event Design & Digital Marketing' },
    { label: 'Role', value: 'Design and Marketing Lead' },
  ]

  const responsibilities = [
    {
      icon: Sparkles,
      title: 'Creative Direction & Visual Identity',
      body: 'Establishing a disciplined visual language suited to an international surgical summit—balancing clinical authority with clean hierarchy across web and print.',
    },
    {
      icon: Globe,
      title: 'Website & Communication Experience',
      body: 'Structuring key summit pages, schedule framing, and venue guidance while collaborating closely with developers during layout implementation.',
    },
    {
      icon: Ticket,
      title: 'Delegate Registration Pathways',
      body: 'Clarifying registration steps, dates, and category information so attending doctors and delegates can navigate sign-up decisions smoothly.',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing Approach',
      body: 'Designing coordinated social media announcements, promotional posters, flyers, and brochure communication aligned with key conference milestones.',
    },
  ]

  const collateralSlots = [
    {
      title: 'Conference Website & Schedule UI',
      caption: "Prepared asset slot — add finalized WORLDCon'27 website captures under src/assets/portfolio/worldcon27/website.png",
      src: resolvePortfolioAsset('worldcon27/website.png'),
    },
    {
      title: 'Promotional Posters & Flyers',
      caption: "Prepared asset slot — add finalized WORLDCon'27 poster and flyer exports under src/assets/portfolio/worldcon27/posters.png",
      src: resolvePortfolioAsset('worldcon27/posters.png'),
    },
    {
      title: 'Delegate Registration Flow',
      caption: "Prepared asset slot — add finalized WORLDCon'27 registration screens under src/assets/portfolio/worldcon27/registration.png",
      src: resolvePortfolioAsset('worldcon27/registration.png'),
    },
    {
      title: 'Conference Brochure & Social Creatives',
      caption: "Prepared asset slot — add finalized WORLDCon'27 brochure and social assets under src/assets/portfolio/worldcon27/brochure.png",
      src: resolvePortfolioAsset('worldcon27/brochure.png'),
    },
  ]

  const campaignStages = [
    {
      phase: 'Phase 01 · Identity & Core Announcements',
      focus: 'Visual direction, save-the-date announcements, website architecture, and venue visibility in Bengaluru.',
    },
    {
      phase: 'Phase 02 · Registration & Delegate Information',
      focus: 'Clear registration pathways, program structure, brochure layout, and speaker spotlight templates.',
    },
    {
      phase: 'Phase 03 · Sustained Outreach Toward March 2027',
      focus: 'Coordinated campaign visuals across social channels, flyers, and event communication touchpoints.',
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero
        project={project}
        metadata={metadata}
        eyebrowColor="#00BAE2"
        ambientVariant="amber"
        pattern="dots"
      />

      <AnimatedDivider accent="amber" label="Conference Context" />

      {/* Event Overview & Background */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <AmbientBackground variant="cyan" pattern="grid" />
        <div className="portfolio-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6" data-reveal="left">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Event Introduction &amp; Conference Background
            </p>
            <h2 data-text-reveal className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Aligning an international medical summit across brand, web, and outreach.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              WORLDCon&apos;27 — the International Summit on Advanced Coloproctology — takes place
              March 18–21, 2027 at NIMHANS Convention Centre, Bengaluru. Organizing an international
              medical conference requires clarity across every public touchpoint: from first visual
              impression and social outreach to website orientation and delegate registration.
            </p>
          </div>

          <div
            className="lg:col-span-6 glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716]/95 p-6 space-y-4"
            data-reveal="right"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              Core Communication Goals
            </p>
            <ul className="space-y-3 text-sm text-[#BBBAA6]">
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Keep summit dates (March 18–21, 2027) scannable across every digital and print touchpoint.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Present clear venue identity for NIMHANS Convention Centre, Bengaluru to domestic and international delegates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#00BAE2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Maintain one consistent system across website pages, registration guidance, social posts, posters, and brochures.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <AnimatedDivider accent="cyan" label="My Role" />

      {/* Role & Responsibilities */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <AmbientBackground variant="emerald" pattern="dots" />
        <div className="portfolio-container relative z-10">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              My Role as Design &amp; Marketing Lead
            </p>
            <h2 data-text-reveal className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Connecting creative direction, website UX, and campaign communication.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {responsibilities.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  data-stagger-item
                  className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716]/95 p-6"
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

      <AnimatedDivider accent="amber" label="Campaign Deliverables" />

      {/* Deliverables Showcase with Lightbox Inspection */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <AmbientBackground variant="amber" pattern="grid" />
        <div className="portfolio-container relative z-10">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              Design Deliverables
            </p>
            <h2 data-text-reveal className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Website, Posters, Flyers &amp; Brochure Showcase
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6]">
              Dedicated frames prepared for finalized WORLDCon&apos;27 website captures, promotional
              posters, flyers, and brochure communication. Click any deliverable to inspect full frame.
            </p>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collateralSlots.map((slot) => (
              <figure
                key={slot.title}
                data-stagger-item
                data-parallax="14"
                className="glow-card group rounded-[22px] border border-[#42433D]/70 bg-[#141716] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxSlot(slot)}
                  data-cursor-label="Inspect"
                  className="w-full text-left cursor-pointer focus-visible:outline-none"
                >
                  <div data-image-reveal className="relative overflow-hidden">
                    <AssetFrame
                      src={slot.src}
                      alt={slot.title}
                      aspectClass="aspect-[16/10]"
                      fallbackTitle={slot.title}
                      fallbackSubtitle={slot.caption}
                      className="border-0 rounded-t-[22px]"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0E100F]/80 border border-[#42433D] flex items-center justify-center text-[#FFFCE1] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <figcaption className="p-4 border-t border-[#42433D]/50 flex items-center justify-between gap-2.5">
                    <span className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#00BAE2] shrink-0" aria-hidden="true" />
                      <span className="text-xs sm:text-sm font-medium text-[#FFFCE1] group-hover:text-[#0AE448] transition-colors">
                        {slot.title}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[#BBBAA6]">Inspect</span>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Marketing Approach & Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6" data-reveal="left">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Digital Marketing Approach
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-6">
              Coordinated communication phases leading toward March 2027.
            </h2>

            <div className="space-y-4">
              {campaignStages.map((stage) => (
                <div
                  key={stage.phase}
                  className="glow-card rounded-xl border border-[#42433D]/70 bg-[#141716] p-4"
                >
                  <p className="text-xs font-semibold text-[#0AE448]">{stage.phase}</p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {stage.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal="right">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
                Website &amp; Communication Decisions
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
                Keeping dense conference details calm and easy to navigate.
              </h2>
              <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
                International medical summits bundle scientific tracks, faculty announcements, and
                registration rules together. Separating announcement messaging from registration
                instructions and applying consistent hierarchy across web and print prevented clutter.
              </p>
            </div>

            <div className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
                Learnings &amp; Scope Clarity
              </p>
              <p className="mt-2 text-sm text-[#BBBAA6] leading-relaxed">
                This case study documents branding direction, communication design, and website
                collaboration for WORLDCon&apos;27 without inventing post-event registration figures,
                campaign reach metrics, or attendance numbers. Leading both design and marketing
                showed how tightly conference usability and visual consistency reinforce each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Deliverable Inspection */}
      {lightboxSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="worldcon-lightbox-title"
          onClick={() => setLightboxSlot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl border border-[#42433D] bg-[#141716] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#42433D]/60">
              <h3 id="worldcon-lightbox-title" className="font-display text-sm sm:text-base font-semibold text-[#FFFCE1]">
                {lightboxSlot.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxSlot(null)}
                aria-label="Close deliverable preview"
                className="rounded-full p-1.5 text-[#BBBAA6] hover:text-[#FFFCE1] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <AssetFrame
                src={lightboxSlot.src}
                alt={lightboxSlot.title}
                aspectClass="aspect-[16/10]"
                fallbackTitle={lightboxSlot.title}
                fallbackSubtitle={lightboxSlot.caption}
                className="rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
