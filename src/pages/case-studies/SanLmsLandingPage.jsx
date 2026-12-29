import { useRef, useEffect } from 'react'
import { BookOpen, GraduationCap, LayoutTemplate, Sparkles } from 'lucide-react'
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

export function SanLmsLandingPage() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'san-lms-landing-page')

  usePageMeta(
    'SAN LMS Landing Page — Case Study | Kannan Thangavel',
    'Case study for SAN LMS Landing Page: EdTech landing page architecture, audience messaging hierarchy, and visual UI presentation.',
    '/projects/san-lms-landing-page'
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
    { label: 'Role', value: 'UI Designer' },
    { label: 'Product', value: 'SAN LMS' },
    { label: 'Domain', value: 'EdTech Platform' },
    { label: 'Deliverable', value: 'Landing Page UI' },
    { label: 'Focus', value: 'Conversion Hierarchy' },
  ]

  const funnelSections = [
    {
      step: '01 · Above the Fold',
      title: 'Immediate Product Framing',
      note: 'Friendly learner-focused hero pairing direct headline clarity with demo CTA.',
    },
    {
      step: '02 · Platform Capabilities',
      title: 'Course & Progress Modules',
      note: 'Breaks LMS complexity into structured visual cards for courses, attendance, and assessments.',
    },
    {
      step: '03 · Dual Audience Value',
      title: 'Institutions & Students',
      note: 'Addresses both administrative oversight and student learning comfort cleanly.',
    },
    {
      step: '04 · Inquiry Conversion',
      title: 'Guided Demo Request',
      note: 'Closes the narrative with an accessible action path for educational partners.',
    },
  ]

  const galleryItems = [
    {
      title: 'Approachable EdTech Tone',
      caption:
        'Clean sky-blue gradients and open white card containers lower intimidation for first-time educators.',
      visual: (
        <div className="rounded-xl bg-gradient-to-b from-[#EFF6FF] to-white p-4 text-[#0F172A] border border-[#BFDBFE] space-y-3">
          <div className="flex justify-between items-center text-[11px] font-semibold">
            <span className="text-[#2563EB]">SAN LMS</span>
            <span className="rounded-full bg-[#2563EB] text-white px-2.5 py-0.5 text-[10px]">
              Request Demo
            </span>
          </div>
          <p className="text-sm font-bold text-[#1E3A8A] text-center">
            Learning management built for clarity.
          </p>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-[#1E40AF]">
            <div className="rounded bg-[#DBEAFE] py-2">Courses</div>
            <div className="rounded bg-[#DBEAFE] py-2">Tracking</div>
            <div className="rounded bg-[#DBEAFE] py-2">Reports</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Feature Iconography & Scanning',
      caption:
        'Floating feature badges summarize key capabilities around the hero centerpiece without crowding body copy.',
      visual: (
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: BookOpen, label: 'Structured Courses' },
            { icon: GraduationCap, label: 'Student Progress' },
            { icon: LayoutTemplate, label: 'Clean Dashboard' },
            { icon: Sparkles, label: 'Guided Onboarding' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="rounded-xl bg-[#191D1B] border border-[#00BAE2]/40 p-3 flex items-center gap-2.5 text-xs text-[#FFFCE1]"
              >
                <Icon className="w-4 h-4 text-[#00BAE2] shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </div>
            )
          })}
        </div>
      ),
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#00BAE2" />

      {/* Section-by-Section Funnel */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container">
          <div data-reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              Landing Page Strategy
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Guiding educators from curiosity to demo request.
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {funnelSections.map((item) => (
              <div
                key={item.step}
                data-stagger-item
                className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
              >
                <p className="text-xs font-semibold text-[#00BAE2]">{item.step}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#FFFCE1]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Breakdown */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            UI Hierarchy &amp; Component Highlights
          </h2>
          <ProjectGallery items={galleryItems} columns={2} />
        </div>
      </section>

      {/* Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
            Learnings &amp; Reflection
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Educational products win trust when they feel calm.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            By pairing approachable human imagery with disciplined section pacing, the SAN LMS
            landing page avoids overwhelming non-technical administrators while still showing
            platform depth.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#00BAE2"
        headline="Making institutional LMS software feel welcoming to both administrators and learners."
        decisions={[
          {
            title: 'Clear Role Separation Between Admin & Learner Workflows',
            decision:
              'Dedicated separate scannable modules for attendance/reporting oversight and student coursework navigation instead of mixing audiences in one hero paragraph.',
            rejected: 'Combining principal dashboards and student homework views into one undifferentiated screenshot collage.',
            constraint: 'Both school leaders and students evaluate the software from different needs.',
          },
          {
            title: 'Airy Spacing & Approachable Palette Over Dense Feature Grids',
            decision:
              'Used clean sky-blue tonal separation and generous card padding so non-technical educators feel confident exploring capabilities.',
            rejected: 'Dark SaaS bento grids packed with micro badges and developer-oriented terminology.',
            constraint: 'First-time EdTech adopters hesitate when UI previews look overly technical.',
          },
          {
            title: 'Progressive Demo Conversion Flow',
            decision:
              'Placed low-friction Demo Request touchpoints cleanly at the opening fold and post-overview close.',
            rejected: 'Blocking overview scrolling with aggressive mid-page sales popups.',
            constraint: 'Educators prefer understanding core modules before scheduling a walkthrough.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Dual-Audience Routing',
            condition: 'Both a college principal and an IT coordinator scan the hero within the same week.',
            systemResponse: 'Plain outcome framing in the opening fold speaks to institutional clarity first, then branches cleanly to specific feature cards.',
            surfaceRipple: 'Shortens evaluation friction before filling the walkthrough request form.',
          },
          {
            label: 'Tablet & Laptop Scaling',
            condition: 'School staff preview the page on older 1366px classroom laptops or budget tablets.',
            systemResponse: 'Controlled font scale steps and generous vertical card breathing room prevent crowded headline wrapping.',
            surfaceRipple: 'Keeps CTA buttons visible above or cleanly near the fold on shorter 768px displays.',
          },
          {
            label: 'Form Friction Minimization',
            condition: 'Busy educator clicks Request Demo between classes.',
            systemResponse: 'Predictable minimal inquiry path (institution name + contact) rather than a 12-field enterprise qualification form.',
            surfaceRipple: 'Aligns landing-page promise of simplicity directly with its first conversion touchpoint.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
