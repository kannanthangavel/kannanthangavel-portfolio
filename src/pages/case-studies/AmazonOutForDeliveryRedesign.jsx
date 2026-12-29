import { useRef, useEffect, useState } from 'react'
import { Bell, Clock, MapPin, PackageCheck } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { CaseStudyHero } from '../../components/case-study/CaseStudyHero'
import { CaseStudyNavigation } from '../../components/case-study/CaseStudyNavigation'
import { CaseStudyTradeoffsSection } from '../../components/case-study/CaseStudyTradeoffsSection'
import { ContactSection } from '../../components/common/ContactSection'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'
import { animateHeroEntrance } from '../../animations/textAnimations'
import { registerScrollReveals } from '../../animations/scrollAnimations'

export function AmazonOutForDeliveryRedesign() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'amazon-out-for-delivery-ux-redesign')
  const [screenMode, setScreenMode] = useState('after')

  usePageMeta(
    'Amazon Out for Delivery UX Redesign — Case Study | Kannan Thangavel',
    'UX case study improving the visibility gap in Amazon package tracking once an order enters Out for Delivery status.',
    '/projects/amazon-out-for-delivery-ux-redesign'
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
    { label: 'Role', value: 'UX Researcher & Designer' },
    { label: 'Type', value: 'Feature UX Redesign' },
    { label: 'Platform', value: 'Consumer Mobile App' },
    { label: 'Focus', value: 'Delivery Visibility Gap' },
    { label: 'Scope', value: 'Tracking Microcopy & UI' },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#FF8709" />

      {/* Problem Gap & Mental Model */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              The Visibility Gap
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              “Out for Delivery” can span an entire day without actionable context.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              Once a shipment shifts to “Out for Delivery,” customers frequently experience
              uncertainty over when to expect arrival. Broad date-level messaging forces repeated
              manual checking without helping users plan around handoff.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
            {[
              {
                icon: Clock,
                title: 'Unclear Time Window',
                body: 'Customers see generic “Arriving today by 10 PM” even during peak afternoon dispatch.',
              },
              {
                icon: MapPin,
                title: 'Hidden Proximity Cues',
                body: 'Status updates rarely surface intermediate dispatch clarity cleanly.',
              },
              {
                icon: Bell,
                title: 'Repeated App Checks',
                body: 'Lack of proactive milestones leads to anxious refresh loops.',
              },
              {
                icon: PackageCheck,
                title: 'Redesign Opportunity',
                body: 'Elevate expected arrival window and structured step progress at the top of the screen.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  data-stagger-item
                  className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
                >
                  <Icon className="w-5 h-5 text-[#FF8709] mb-2.5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#FFFCE1]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#BBBAA6] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Mobile Screen Before / After */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              Mobile Tracking Redesign
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Putting time clarity and next-step transparency first.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              Compare the baseline tracking card with the redesigned mobile layout prioritizing
              arrival window hierarchy, readable status milestones, and scannable handoff notes.
            </p>

            <div className="mt-6 inline-flex rounded-full border border-[#42433D] bg-[#141716] p-1">
              {[
                { key: 'before', label: 'Before UX' },
                { key: 'after', label: 'After UX Redesign' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setScreenMode(tab.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    screenMode === tab.key
                      ? 'bg-[#FF8709] text-[#0E100F]'
                      : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center" data-reveal>
            <div className="w-full max-w-xs rounded-[30px] bg-white text-[#191919] p-5 border-2 border-[#FF8709]/60 shadow-2xl">
              <div className="flex items-center justify-between text-[11px] font-bold border-b border-[#E5E7EB] pb-2.5">
                <span className="text-[#EA580C]">Package Tracking</span>
                <span className="rounded-full bg-[#FFF7ED] text-[#9A3412] px-2 py-0.5 text-[10px]">
                  {screenMode === 'before' ? 'Baseline' : 'Redesigned'}
                </span>
              </div>

              {screenMode === 'before' ? (
                <div className="py-5 space-y-4">
                  <p className="text-base font-bold">Arriving today by 10 PM</p>
                  <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div className="h-full w-3/4 bg-[#9CA3AF]" />
                  </div>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    Out for delivery · No narrower time guidance or visual cue for delivery
                    readiness.
                  </p>
                </div>
              ) : (
                <div className="py-5 space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#059669]">
                      Out for Delivery · Active Route
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#111827]">
                      Expected Window Clearly Surfaced
                    </p>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#FF8709] to-[#0AE448]" />
                  </div>
                  <div className="rounded-xl bg-[#F3FFEE] border border-[#0AE448]/35 p-3 text-xs text-[#191919] space-y-1">
                    <p className="font-semibold">Scannable Handoff Summary</p>
                    <p className="text-[#42433D]">
                      Clear step-by-step milestone hierarchy reduces ambiguity while keeping
                      existing delivery instructions visible.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
            Reflection
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Microcopy and information timing shape user peace of mind.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Even in a mature e-commerce ecosystem, small visibility gaps create real anxiety.
            Reordering existing tracking signals around what the customer wants to know first
            makes the experience calmer without inventing complex new workflows.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#FF8709"
        headline="Reducing post-dispatch customer anxiety inside existing e-commerce tracking patterns."
        decisions={[
          {
            title: 'Promoting Time-Window Hierarchy to the Top Card',
            decision:
              'Moved the clearest expected handoff cue above secondary order metadata so customers confirm delivery timing in a two-second glance.',
            rejected: 'Adding expandable modal popups requiring an extra tap before revealing delivery status context.',
            constraint: 'Must integrate naturally inside familiar mobile order-tracking mental models.',
          },
          {
            title: 'Progressive Milestone Progress Without Map Overload',
            decision:
              'Used clean linear stage clarity and plain delivery instructions rather than cluttering low-bandwidth screens with heavy live map controls.',
            rejected: 'Always-on GPS truck map embeds that stall on weak cellular connections.',
            constraint: 'Preserve fast loading while removing “Arriving today” vagueness.',
          },
          {
            title: 'Actionable Handoff Details Always Within Reach',
            decision:
              'Surfaced drop-off instructions and courier contact cues alongside active status so users plan absences without digging into sub-menus.',
            rejected: 'Nesting "Delivery Instructions" inside bottom-of-page Order Details links.',
            constraint: 'Respect existing notification habits without spamming alerts.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Delayed / Route Slip Edge',
            condition: 'Evening traffic delays an expected afternoon window past the initially shown time slot.',
            systemResponse: 'Progress card shifts smoothly into an updated plain-language status note explaining delay rather than sticking on a stale countdown.',
            surfaceRipple: 'Synchronizes top-card state with push alert expectations so the screen never contradicts notifications.',
          },
          {
            label: 'Poor Cellular Bandwidth',
            condition: 'Customer opens order tracking inside an elevator, basement, or weak mobile zone.',
            systemResponse: 'Lightweight typographic progress bar + cached text ETA render immediately without blocking on heavy vector map tiles.',
            surfaceRipple: 'Fast time-to-clarity reduces frustrated pull-to-refresh spikes.',
          },
          {
            label: 'Scannability at 2 Seconds',
            condition: 'Busy recipient glances at lock-screen or quick-open tracking between meetings.',
            systemResponse: 'Two-level contrast hierarchy isolates "Expected Window" + "Drop-off Note" above itemized order receipts.',
            surfaceRipple: 'Reduces unnecessary support ticket opens asking "Where is my order today?"',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
