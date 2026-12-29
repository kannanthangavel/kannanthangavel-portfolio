import { useRef, useEffect, useState } from 'react'
import { Power, ShieldAlert, Sliders, Smartphone } from 'lucide-react'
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

export function MobileMotorControllerApp() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'mobile-motor-controller-app')
  const [motorRunning, setMotorRunning] = useState(true)

  usePageMeta(
    'Mobile Motor Controller App — Case Study | Kannan Thangavel',
    'Case study for Mobile Motor Controller App: IoT hardware control UX, safe state feedback, touch ergonomics, and mobile interface architecture.',
    '/projects/mobile-motor-controller-app'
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
    { label: 'Role', value: 'Product & UX Designer' },
    { label: 'Category', value: 'Mobile / IoT Utility' },
    { label: 'Platform', value: 'iOS & Android Mobile' },
    { label: 'Focus', value: 'Control State Clarity' },
    { label: 'Screens', value: '4 Core Flows' },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#0AE448" />

      {/* Problem & Field Ergonomics */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              User Pain Points
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Controlling physical hardware from a phone leaves zero room for ambiguity.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              Operators managing remote motors often check status outdoors in bright lighting or
              while multitasking. Ambiguous toggle icons, tiny touch targets, or delayed state
              confirmation can lead to accidental starts or uncertainty about whether a motor is
              actually running.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
            {[
              {
                icon: Power,
                title: 'Unmistakable State Color',
                body: 'Clear green active controls versus neutral idle states prevent misreading.',
              },
              {
                icon: ShieldAlert,
                title: 'Accidental Tap Guard',
                body: 'Primary action buttons have generous spacing and clear confirmation.',
              },
              {
                icon: Sliders,
                title: 'Focused Telemetry',
                body: 'Highlights essential runtime and timer details without dashboard clutter.',
              },
              {
                icon: Smartphone,
                title: 'Thumb-Zone Reach',
                body: 'Key start/stop actions live in the lower half of the screen for one-hand use.',
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  data-stagger-item
                  className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
                >
                  <Icon className="w-5 h-5 text-[#0AE448] mb-2.5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#FFFCE1]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#BBBAA6] leading-relaxed">
                    {card.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive State Prototype */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Interactive State Demonstration
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              One glance answers: “Is the motor active right now?”
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              Toggle the live control mockup to inspect how typography, color contrast, and status
              badges shift cleanly between active and standby states.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center" data-reveal>
            <div className="w-full max-w-xs rounded-[28px] bg-[#F8FAFC] text-[#0E100F] p-6 border-2 border-[#0AE448]/60 shadow-[0_0_32px_rgba(10,228,72,0.16)]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
                <span>Pump Unit 01</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    motorRunning
                      ? 'bg-[#0AE448]/25 text-[#065F46]'
                      : 'bg-[#E2E8F0] text-[#334155]'
                  }`}
                >
                  {motorRunning ? 'RUNNING' : 'IDLE'}
                </span>
              </div>

              <div className="my-6 rounded-2xl bg-white border border-[#E2E8F0] p-4 text-center">
                <p className="text-[11px] text-[#64748B]">Operating Mode</p>
                <p className="mt-1 font-display text-xl font-bold text-[#0E100F]">
                  {motorRunning ? 'Active Control' : 'Standby Ready'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMotorRunning((prev) => !prev)}
                className={`w-full rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer ${
                  motorRunning
                    ? 'bg-[#0AE448] text-[#0E100F] hover:brightness-105'
                    : 'bg-[#191919] text-[#FFFCE1] hover:bg-[#2A2B27]'
                }`}
              >
                {motorRunning ? 'Stop Motor' : 'Start Motor'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
            Learnings &amp; Design Reasoning
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Utility apps demand confidence over ornament.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Designing hardware-connected interfaces reinforced why high-contrast status cues, plain
            operational labels, and predictable screen hierarchy matter more than decoration. Every
            element serves immediate field comprehension.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#0AE448"
        pattern="diagonal"
        headline="Designing fail-safe mobile hardware control under real field constraints."
        decisions={[
          {
            title: 'High-Contrast Explicit State Labels Over Minimal Icons',
            decision:
              'Replaced ambiguous toggle switches with distinct color-coded state panels and explicit Start/Stop language readable in outdoor glare.',
            rejected: 'Subtle iOS-style switch pills relying strictly on accent fill differences.',
            constraint: 'Misreading whether an industrial motor is running creates operational risk.',
          },
          {
            title: 'Lower-Half Thumb Zone Primary Triggers',
            decision:
              'Anchored core hardware controls in the lower third of the viewport while keeping telemetry at the top for safe one-handed operation.',
            rejected: 'Placing Start/Stop switches inside top app bars requiring risky grip changes outdoors.',
            constraint: 'Field operators frequently hold equipment or stand while checking runtime.',
          },
          {
            title: 'Touch Separation to Guard Against Accidental Taps',
            decision:
              'Increased padding between primary state actions and secondary timer presets to avoid unintended triggering on bumpy job sites.',
            rejected: 'Compact circular icon clusters grouped edge-to-edge on the same row.',
            constraint: 'Compact phone viewports still require fast visual status confirmation.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Offline & Sync Latency',
            condition: 'GSM/IoT signal drops momentarily in rural pump zones right after tapping Start/Stop Motor.',
            systemResponse: 'Controls show deterministic "Command Sent — Awaiting Hardware Confirmation" state instead of optimistically lying about motor status.',
            surfaceRipple: 'Prevents double-tap start/stop loops across cellular handshakes.',
          },
          {
            label: 'Outdoor Glare & Colorblindness',
            condition: 'Operator inspects motor runtime under harsh midday sun or with red-green color deficiency.',
            systemResponse: 'Pairs green/charcoal state fills with explicit bold text labels ("RUNNING" / "STOPPED") and distinct icon weights.',
            surfaceRipple: 'Zero reliance on hue alone across telemetry tiles, power status cards, and schedule logs.',
          },
          {
            label: 'Accidental Pocket Triggers',
            condition: 'User carries an unlocked phone while walking near machinery.',
            systemResponse: 'Generous vertical gutters around the primary bottom-sheet trigger separate schedule adjustments from live relay actuation.',
            surfaceRipple: 'Reduces miss-tap hazards between timer editing and hardware shutdown.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
