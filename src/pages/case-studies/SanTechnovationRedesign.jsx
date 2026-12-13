import { useRef, useEffect } from 'react'
import { Layers, Monitor, Smartphone, Tablet } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero'
import { CaseStudyNavigation } from '../../components/case-study/CaseStudyNavigation'
import { ProjectGallery } from '../../components/case-study/ProjectGallery'
import { ContactSection } from '../../components/common/ContactSection'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'
import { animateHeroEntrance } from '../../animations/textAnimations'
import { registerScrollReveals } from '../../animations/scrollAnimations'

export function SanTechnovationRedesign() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'san-technovation-website-redesign')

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
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#00BAE2" />

      {/* Business Context & Challenge */}
      <section className="section-divider py-16 md:py-24">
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
            className="lg:col-span-6 rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 space-y-4"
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
      <section className="section-divider py-16 md:py-24">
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
                className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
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

      {/* Design Approach & Responsive Direction */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              My Design Approach &amp; Visual Direction
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              One structured design language scaled across desktop, tablet, and mobile.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Monitor,
                title: 'Desktop (1280px–1440px)',
                note: '12-column grid pairing high-contrast service cards with clear focal callouts.',
              },
              {
                icon: Tablet,
                title: 'Tablet (768px–1024px)',
                note: 'Balanced two-column reflow preserving comfortable line lengths and hierarchy.',
              },
              {
                icon: Smartphone,
                title: 'Mobile (360px–430px)',
                note: 'Intentional vertical stacking with thumb-friendly spacing and readable type.',
              },
            ].map((bp) => {
              const Icon = bp.icon
              return (
                <div
                  key={bp.title}
                  data-stagger-item
                  className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
                >
                  <Icon className="w-5 h-5 text-[#00BAE2] mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                    {bp.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {bp.note}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Key Website Screens */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            Key Website Structure &amp; Visual Decisions
          </h2>
          <ProjectGallery items={galleryItems} columns={2} />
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

      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
