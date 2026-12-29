import { useRef, useEffect } from 'react'
import { ArrowRight, Compass, Factory, ShieldCheck } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero'
import { CaseStudyNavigation } from '../../components/case-study/CaseStudyNavigation'
import { CaseStudyTradeoffsSection } from '../../components/case-study/CaseStudyTradeoffsSection'
import { ProjectGallery } from '../../components/case-study/ProjectGallery'
import { ContactSection } from '../../components/common/ContactSection'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'
import { animateHeroEntrance } from '../../animations/textAnimations'
import { registerScrollReveals } from '../../animations/scrollAnimations'

export function VplsWebsiteDesign() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'vpls-website-design')

  usePageMeta(
    'VPLS Website Design — Case Study | Kannan Thangavel',
    'Case study for Vetri Pipeline Systems (vpls.in) website design: industrial service architecture, visual credibility, and quote inquiry flow.',
    '/projects/vpls-website-design'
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
    { label: 'Role', value: 'UI/UX Designer' },
    { label: 'Client', value: 'Vetri Pipeline Systems' },
    { label: 'Domain', value: 'vpls.in · Industrial' },
    { label: 'Focus', value: 'Service Clarity & Leads' },
    { label: 'Deliverable', value: 'Responsive Web UI' },
  ]

  const flowSteps = [
    'Hero & Core Credibility',
    'What We Build (Service Tabs)',
    'Quality & Partnership Proof',
    'Contact Us / Get Quote',
  ]

  const galleryItems = [
    {
      title: 'Industrial Strength Built to Last',
      caption:
        'Paired crisp white editorial framing with high-energy safety orange (#FF8709) CTAs and real plant imagery to elevate trust.',
      visual: (
        <div className="rounded-xl bg-[#FFF7ED] p-4 text-[#191919] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#191919]">VPLS · vpls.in</span>
            <span className="rounded-md bg-[#FF8709] text-white px-2.5 py-0.5 text-[10px] font-semibold">
              Contact Us
            </span>
          </div>
          <div className="rounded-lg bg-white p-3 border border-[#FED7AA] space-y-1.5">
            <p className="text-xs font-bold text-[#191919]">Industrial strength built to last</p>
            <p className="text-[11px] text-[#4B5563]">
              Vetri Pipeline Systems delivers precision engineering and reliable industrial solutions.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Structured Six-Service Exploration',
      caption:
        'Organized Fabrication & Erection, Pipeline Systems, Insulation & Refractory Works, Boiler & Heater Service, and Support Services into clean interactive tabs.',
      visual: (
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          {[
            'Fabrication & Erection',
            'Pipeline Systems',
            'Insulation & Refractory',
            'Boiler & Heater Service',
          ].map((svc) => (
            <div
              key={svc}
              className="rounded-lg bg-[#191D1B] border border-[#FF8709]/40 p-2.5 text-[#FFFCE1]"
            >
              {svc}
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#FF8709" />

      {/* Target Users & Goals */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              Target Users &amp; Goals
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Helping industrial buyers evaluate engineering capability fast.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Factory,
                title: 'Immediate Scope Clarity',
                body: 'Procurement teams can scan fabrication, pipeline erection, and boiler capabilities within the first fold.',
              },
              {
                icon: ShieldCheck,
                title: 'Quality & Safety Focus',
                body: 'Clear capability callout cards highlight engineering standards, operational readiness, and end-to-end project execution.',
              },
              {
                icon: Compass,
                title: 'Direct Quote Workflow',
                body: 'Dual Contact Us and Get Quote CTAs reduce friction for project-specific engineering inquiries.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  data-stagger-item
                  className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
                >
                  <Icon className="w-5 h-5 text-[#FF8709] mb-3" aria-hidden="true" />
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

      {/* User Flow */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            Core Visitor User Flow
          </h2>
          <div
            data-stagger-group
            className="flex flex-col md:flex-row items-stretch md:items-center gap-3"
          >
            {flowSteps.map((step, i) => (
              <div key={step} data-stagger-item className="flex items-center gap-3 flex-1">
                <div className="w-full rounded-xl border border-[#FF8709]/40 bg-[#141716] p-4">
                  <span className="text-[11px] font-bold text-[#FF8709]">
                    Step 0{i + 1}
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#FFFCE1]">
                    {step}
                  </p>
                </div>
                {i < flowSteps.length - 1 && (
                  <ArrowRight
                    className="hidden md:block w-4 h-4 text-[#BBBAA6] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UI Gallery */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            UI Screens &amp; Component Architecture
          </h2>
          <ProjectGallery items={galleryItems} columns={2} />
        </div>
      </section>

      {/* Reflections */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
            Reflections
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Industrial websites deserve the same visual clarity as modern SaaS products.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Designing for Vetri Pipeline Systems reinforced how structured whitespace, scannable
            service categorization, and decisive orange actions make heavy engineering capabilities
            transparent and straightforward to inquire about.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#FF8709"
        pattern="diagonal"
        headline="Structuring industrial capabilities for fast procurement evaluation."
        decisions={[
          {
            title: 'Tabbed Service Categories Over Dense Brochure Lists',
            decision:
              'Grouped Fabrication, Pipeline Systems, Insulation, and Boiler services into structured interactive categories so project buyers inspect relevant capabilities cleanly.',
            rejected: 'Six consecutive static bullet walls requiring heavy scrolling before reaching quote inquiries.',
            constraint: 'Procurement engineers evaluate specialized scopes quickly.',
          },
          {
            title: 'Safety-Orange Action Hierarchy Against Clean Plant Imagery',
            decision:
              'Paired high-contrast safety orange inquiry actions against clean white industrial framing so quote entry points stay unmistakable.',
            rejected: 'Muted monochrome secondary buttons easily lost beside industrial photography.',
            constraint: 'Traditional industrial web pages often bury quote triggers in small text.',
          },
          {
            title: 'Credibility First Before Technical Specification Depth',
            decision:
              'Positioned plant reliability statements and partnership proof immediately beneath the hero before detailed scope lists.',
            rejected: 'Leading with generic "About Founded in..." prose before showing live sector execution capability.',
            constraint: 'Heavy infrastructure clients look for operational dependability immediately.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Dark Orange Contrast',
            condition: 'Bright industrial white cards paired with #FF8709 orange CTA labels under varied office displays.',
            systemResponse: 'Enforced high-contrast dark label sizing or deep ink button treatment where small helper copy sits near orange fills.',
            surfaceRipple: 'Maintains readable contrast across navigation buttons, active service tabs, and RFQ inquiry cards.',
          },
          {
            label: 'Single-Column RFQ Stack',
            condition: 'Site superintendent inspects vpls.in service capabilities from a phone directly on plant premises.',
            systemResponse: 'Six-service tab switcher collapses cleanly into thumb-friendly accordion/pills with zero clipped tables.',
            surfaceRipple: 'Phone click-to-call and quote entry stay reachable without zooming.',
          },
          {
            label: 'Deep-Link Service State',
            condition: 'Sales sends a prospective client specifically to Boiler or Insulation scope details.',
            systemResponse: 'Category framing allows scannable jumping right into specific operational divisions rather than reading everything.',
            surfaceRipple: 'Reduces pre-call clarification steps for the VPLS estimation team.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
