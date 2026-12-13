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
  const project = PROJECTS_DATA[1]

  usePageMeta(
    'SAN Technovation Website Redesign — Case Study | Kannan Thangavel',
    'Case study for SAN Technovation Website Redesign: information architecture, responsive web layout, visual hierarchy, and service discovery.',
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
    { label: 'Scope', value: 'Website Redesign' },
    { label: 'Focus', value: 'IA & Responsive UI' },
    { label: 'Platform', value: 'Desktop & Mobile Web' },
  ]

  const iaNodes = [
    {
      section: 'Hero & Value Proposition',
      purpose: 'Clarifies core engineering & software capabilities within the first scroll.',
    },
    {
      section: 'Core Services Grid',
      purpose: 'Groups offerings into scannable cards instead of long unformatted text blocks.',
    },
    {
      section: 'Solution Highlights',
      purpose: 'Links technical services directly to client business outcomes.',
    },
    {
      section: 'Contact & Inquiry Flow',
      purpose: 'Streamlines direct inquiry access across every primary page.',
    },
  ]

  const galleryItems = [
    {
      title: 'Desktop Navigation & Hero Hierarchy',
      caption: 'Restructured top navigation and high-contrast hero section for immediate clarity.',
      visual: (
        <div className="rounded-xl bg-[#EDF6FF] p-4 text-[#191919] space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#0284C7]">SAN Technovation</span>
            <span className="text-[#64748B]">Home · Services · Products · Contact</span>
          </div>
          <div className="rounded-lg bg-white p-4 border border-[#BAE6FD]">
            <p className="text-xs font-bold text-[#0F172A]">
              Engineering Digital &amp; Industrial Solutions
            </p>
            <p className="mt-1 text-[11px] text-[#475569]">
              Focused value statement paired with a clear service exploration action.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Modular Service Architecture',
      caption: 'Consistent card system enabling visitors to scan technical domains quickly.',
      visual: (
        <div className="grid grid-cols-2 gap-2.5">
          {['Web Platforms', 'Embedded Systems', 'Cloud & LMS', 'UI/UX Engineering'].map(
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

      {/* Background & Problem Statement */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Project Background
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Giving a growing engineering company a coherent digital presence.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              SAN Technovation delivers software, web, and hardware-connected solutions. The
              previous web presence lacked clear visual hierarchy and left prospective clients
              guessing how individual services fit together.
            </p>
          </div>

          <div
            className="lg:col-span-6 rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 space-y-4"
            data-reveal
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              Pain Points Identified
            </p>
            <ul className="space-y-3 text-sm text-[#BBBAA6]">
              <li>• Fragmented visual hierarchy made key service offerings hard to scan.</li>
              <li>• Outdated spacing and inconsistent typography reduced brand credibility.</li>
              <li>• Mobile layouts compressed desktop sections rather than adapting cleanly.</li>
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
              Structuring content around visitor intent.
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

      {/* Responsive Design Strategy */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              Responsive System
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Designed across desktop, tablet, and mobile viewports.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Monitor,
                title: 'Desktop (1280px–1440px)',
                note: '12-column grid pairing clear service cards with high-contrast callouts.',
              },
              {
                icon: Tablet,
                title: 'Tablet (768px–1024px)',
                note: '2-column adaptive grid maintaining comfortable reading widths.',
              },
              {
                icon: Smartphone,
                title: 'Mobile (360px–430px)',
                note: 'Single-column stacked flow with full-width tap targets and concise navigation.',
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

      {/* UI Gallery */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            Key Visual &amp; Structural Decisions
          </h2>
          <ProjectGallery items={galleryItems} columns={2} />
        </div>
      </section>

      {/* Outcome & Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
            Outcome &amp; Learnings
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Clarity in structure outperforms decorative complexity.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Working directly inside the organization reinforced that B2B engineering visitors
            value speed of comprehension above visual theatrics. Organizing services around user
            questions made the final design straightforward to build and maintain.
          </p>
        </div>
      </section>

      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
