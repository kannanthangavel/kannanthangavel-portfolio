import { useRef, useEffect, useState } from 'react'
import { Layers, Monitor, Smartphone, Tablet } from 'lucide-react'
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

const SAN_SWATCHES = [
  { name: 'System Cyan', hex: '#00BAE2', role: 'Primary Service Accent' },
  { name: 'Enterprise Blue', hex: '#0284C7', role: 'Links & Highlight Calls' },
  { name: 'Deep Charcoal', hex: '#0E100F', role: 'Atmospheric Framing' },
  { name: 'Crisp Light Card', hex: '#F8FAFC', role: 'Readable Specification Blocks' },
]

export function SanTechnovationRedesign() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'san-technovation-website-redesign')
  const [activeViewport, setActiveViewport] = useState('desktop')

  usePageMeta(
    'SAN Technovation Website Redesign — Case Study | Kannan Thangavel',
    'Case study for SAN Technovation corporate website design: business context, information architecture, visual direction, and responsive screens.',
    '/projects/san-technovation-website-redesign'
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
    { label: 'Client', value: 'SAN Technovation Pvt Ltd.' },
    { label: 'Category', value: 'Corporate Website Design' },
    { label: 'Focus', value: 'Information Architecture & UI' },
    { label: 'Delivery', value: 'Responsive Desktop & Mobile' },
  ]

  const objectives = [
    'Present multi-domain engineering and digital offerings clearly within the opening fold.',
    'Replace scattered text blocks with scannable service categories prospective clients can compare.',
    'Establish modern visual direction, clear typographic hierarchy, and clean responsive breakpoints.',
    'Keep inquiry and consultation links visible without overwhelming technical visitors.',
  ]

  const iaNodes = [
    {
      section: 'Opening Positioning',
      purpose: 'States SAN Technovation’s core capability across digital and industrial systems immediately.',
    },
    {
      section: 'Service Architecture',
      purpose: 'Organizes Web & Mobile Platforms, Automation, Embedded Systems, and IoT into distinct modules.',
    },
    {
      section: 'Capability Context',
      purpose: 'Connects engineering services to practical business use cases instead of generic claims.',
    },
    {
      section: 'Direct Inquiry Entry',
      purpose: 'Gives enterprise buyers a consistent, predictable path to start a project conversation.',
    },
  ]

  const galleryItems = [
    {
      title: 'Navigation & Opening Fold',
      caption: 'Simplified top-level navigation and balanced headline-to-CTA contrast so visitors orient immediately.',
      visual: (
        <div className="rounded-xl bg-[#EDF6FF] p-4 text-[#191919] space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#0284C7]">SAN Technovation</span>
            <span className="text-[#64748B]">Home · Services · Solutions · Contact</span>
          </div>
          <div className="rounded-lg bg-white p-4 border border-[#BAE6FD]">
            <p className="text-xs font-bold text-[#0F172A]">
              Engineering Digital Platforms &amp; Connected Systems
            </p>
            <p className="mt-1 text-[11px] text-[#475569]">
              Focused value positioning paired with clear service exploration actions.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Modular Service Card System',
      caption: 'Uniform card density lets technical buyers scan complex capabilities in seconds.',
      visual: (
        <div className="grid grid-cols-2 gap-2.5">
          {['Web & Product Platforms', 'Embedded Systems', 'Automation & Controls', 'Connected IoT'].map(
            (card) => (
              <div
                key={card}
                className="rounded-lg bg-[#191D1B] border border-[#00BAE2]/40 p-3 text-xs font-medium text-[#FFFCE1]"
              >
                <span className="block w-5 h-1 rounded bg-[#00BAE2] mb-2" />
                {card}
              </div>
            )
          )}
        </div>
      ),
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero
        project={project}
        metadata={metadata}
        eyebrowColor="#00BAE2"
      />

      {/* Business Context & Design Objectives */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Business Context &amp; Design Challenge
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Turning a broad engineering service list into a credible digital presence.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              SAN Technovation works across enterprise web software, automation, and connected
              IoT hardware. The previous website compressed unrelated offerings together, making it
              hard for prospective clients to understand where the team specialized or how to begin
              a conversation.
            </p>
          </div>

          <div
            className="lg:col-span-6 glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 space-y-4"
            data-reveal
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              Design Objectives
            </p>
            <ul className="space-y-2.5 text-sm text-[#BBBAA6] leading-relaxed">
              {objectives.map((goal) => (
                <li key={goal}>• {goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Information Architecture */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Information Architecture
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Organizing pages around how B2B buyers evaluate partners.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {iaNodes.map((node, i) => (
              <div
                key={node.section}
                data-stagger-item
                className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
              >
                <div className="flex items-center justify-between text-xs text-[#00BAE2] font-bold mb-3">
                  <span>0{i + 1}</span>
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                  {node.section}
                </h3>
                <p className="mt-2 text-xs text-[#BBBAA6] leading-relaxed">
                  {node.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Direction — Swatches & Interactive Responsive Frame */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container space-y-12">
          <div>
            <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
                  Visual Direction &amp; Token System
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
                  Technical precision paired with scannable layout breakpoints.
                </h2>
              </div>

              <div className="inline-flex rounded-full border border-[#42433D] bg-[#141716] p-1 w-fit">
                {[
                  { id: 'desktop', label: 'Desktop', icon: Monitor },
                  { id: 'tablet', label: 'Tablet', icon: Tablet },
                  { id: 'mobile', label: 'Mobile', icon: Smartphone },
                ].map((vp) => {
                  const Icon = vp.icon
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setActiveViewport(vp.id)}
                      data-cursor-label="Switch View"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                        activeViewport === vp.id
                          ? 'bg-[#00BAE2] text-[#0E100F] font-semibold'
                          : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{vp.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div data-stagger-group className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {SAN_SWATCHES.map((sw) => (
                <div
                  key={sw.hex}
                  data-stagger-item
                  className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] overflow-hidden"
                >
                  <div style={{ backgroundColor: sw.hex }} className="h-16 w-full border-b border-white/10" />
                  <div className="p-3.5">
                    <p className="font-display text-sm font-semibold text-[#FFFCE1]">{sw.name}</p>
                    <p className="text-[11px] font-mono text-[#00BAE2]">{sw.hex}</p>
                    <p className="text-[11px] text-[#BBBAA6] mt-0.5">{sw.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 transition-all duration-300">
              <div className="flex items-center justify-between text-xs text-[#BBBAA6] mb-4">
                <span className="font-mono text-[#00BAE2] uppercase">
                  Active Breakpoint: {activeViewport}
                </span>
                <span>
                  {activeViewport === 'desktop'
                    ? '1280px–1440px · 12-Column Grid'
                    : activeViewport === 'tablet'
                    ? '768px–1024px · 2-Column Adaptive Grid'
                    : '360px–430px · Stacked Thumb-Zone Layout'}
                </span>
              </div>
              <div
                className={`mx-auto rounded-xl border border-[#00BAE2]/40 bg-[#0E100F] p-5 transition-all duration-300 ${
                  activeViewport === 'desktop'
                    ? 'w-full'
                    : activeViewport === 'tablet'
                    ? 'max-w-xl'
                    : 'max-w-xs'
                }`}
              >
                <div
                  className={`grid gap-3 ${
                    activeViewport === 'desktop'
                      ? 'grid-cols-4'
                      : activeViewport === 'tablet'
                      ? 'grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {['Digital Platforms', 'Embedded IoT', 'Automation', 'Cloud & LMS'].map((b) => (
                    <div key={b} className="rounded-lg bg-[#141716] border border-[#42433D]/70 p-3 text-xs text-[#FFFCE1]">
                      <span className="block w-5 h-1 rounded bg-[#00BAE2] mb-2" />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
              Key Website Structure &amp; Visual Decisions
            </h2>
            <ProjectGallery items={galleryItems} columns={2} />
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
            Learnings
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            B2B visitors reward speed of understanding over visual noise.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Collaborating directly inside SAN Technovation showed how much easier engineering and
            business conversations become when a company website answers what teams build, how
            systems connect, and how to inquire—all without forcing visitors to dig.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#00BAE2"
        pattern="diagonal"
        headline="Organizing multi-disciplinary B2B engineering without cognitive overload."
        decisions={[
          {
            title: 'Modular Service Taxonomy Over Long Monolithic Scrolling',
            decision:
              'Grouped Web Platforms, Automation, Embedded Systems, and IoT into distinct entry points so procurement leads locate their exact domain within two clicks.',
            rejected: 'A single long vertical "About & Everything We Do" showcase page hiding capability boundaries.',
            constraint: 'Enterprise buyers arrive with specific technical requirements, not general curiosity.',
          },
          {
            title: 'Persistent Consultation Anchors Across Technical Depth',
            decision:
              'Kept predictable inquiry CTAs anchored at key decision seams rather than hiding contact actions strictly inside the footer.',
            rejected: 'Forcing visitors back to the top navbar or bottom footer after reading technical service breakdowns.',
            constraint: 'Balancing scannable education with clear B2B lead routing.',
          },
          {
            title: 'Responsive Parity Without Sacrificing Specs',
            decision:
              'Structured comparison cards into adaptive breakpoints so technical capabilities stack cleanly on tablet and mobile viewports.',
            rejected: 'Truncating engineering capability bullets on mobile breakpoints to squeeze vertical height.',
            constraint: 'Engineering stakeholders frequently share links across mobile devices.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Mobile & 320px Flow',
            condition: 'Procurement engineer opens a shared capability link on a narrow Android viewport.',
            systemResponse: 'Service specification blocks reflow cleanly into vertical full-width cards without horizontal tables.',
            surfaceRipple: 'Preserves identical CTA ordering and 44px+ tap clearance across Desktop, Tablet, and Mobile.',
          },
          {
            label: 'Zero-Overlap Navigation',
            condition: 'Non-technical founder visits looking only for an overview rather than deep IoT specs.',
            systemResponse: 'Opening positioning + plain-language capability summary settles core scope before diving into technical tiers.',
            surfaceRipple: 'Consistent section-level consultation triggers ensure both technical and executive buyers convert cleanly.',
          },
          {
            label: 'WCAG Surface Contrast',
            condition: 'High-brightness office screens vs dark portfolio viewing modes.',
            systemResponse: 'Specification cards sit inside crisp high-contrast panels (#F8FAFC / #0E100F) with #0284C7 / #00BAE2 action contrast.',
            surfaceRipple: 'Matches component token ratios across footer inquiry routes and case documentation.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
