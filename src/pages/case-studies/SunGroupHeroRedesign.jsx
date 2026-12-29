import { useRef, useEffect, useState } from 'react'
import { Eye, Sparkles, Type } from 'lucide-react'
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

export function SunGroupHeroRedesign() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'sun-group-hero-section-redesign')
  const [viewMode, setViewMode] = useState('after')

  usePageMeta(
    'Sun Group — Hero Section Redesign Case Study | Kannan Thangavel',
    'Case study for Sun Group Hero Section Redesign: before-and-after visual audit, above-the-fold hierarchy, contrast, and CTA clarity.',
    '/projects/sun-group-hero-section-redesign'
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
    { label: 'Role', value: 'Visual & UI Designer' },
    { label: 'Client', value: 'Sun Group' },
    { label: 'Scope', value: 'Hero Section Redesign' },
    { label: 'Method', value: 'Before / After Audit' },
    { label: 'Focus', value: 'First-Fold Hierarchy' },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#FF8709" />

      {/* Interactive Before vs After Hero Inspector */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container">
          <div
            data-reveal
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
                Interactive Comparison
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
                Transforming first-fold visual noise into calm authority.
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#42433D] bg-[#141716] p-1 w-fit">
              {[
                { key: 'before', label: 'Before (Legacy)' },
                { key: 'after', label: 'After (Redesigned)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setViewMode(tab.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    viewMode === tab.key
                      ? 'bg-[#FF8709] text-[#0E100F]'
                      : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            data-reveal
            className={`rounded-[24px] p-6 sm:p-10 border transition-all duration-300 ${
              viewMode === 'before'
                ? 'bg-[#F8FAFC] text-[#1E293B] border-[#CBD5E1]'
                : 'bg-[#0C0E0D] text-[#FFFCE1] border-[#FF8709]/60 shadow-[0_0_40px_rgba(255,135,9,0.12)]'
            }`}
          >
            {viewMode === 'before' ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD5E1] pb-3 text-xs">
                  <span className="font-bold">SUN GROUP (Legacy Layout)</span>
                  <span className="text-[#DC2626] font-semibold">
                    Competing banners + low focal priority
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-[#94A3B8]" />
                    <div className="h-24 rounded-lg bg-[#FEF08A] border border-[#FACC15] p-3 text-xs font-medium text-[#713F12]">
                      Crowded imagery &amp; dense sidebar competing with headline
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-2">
                    <div className="rounded bg-white border border-[#E2E8F0] p-2.5 text-xs">
                      Secondary Link 1
                    </div>
                    <div className="rounded bg-white border border-[#E2E8F0] p-2.5 text-xs">
                      Secondary Link 2
                    </div>
                    <div className="rounded bg-white border border-[#E2E8F0] p-2.5 text-xs">
                      Secondary Link 3
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs border-b border-[#42433D]/60 pb-3">
                  <span className="font-bold text-[#FF8709]">SUN GROUP (Redesigned Hero)</span>
                  <span className="text-[#0AE448] font-semibold">
                    Single focal message + clear primary CTA
                  </span>
                </div>
                <div className="py-4 max-w-2xl space-y-4">
                  <span className="inline-block rounded-full border border-[#FF8709]/50 px-3 py-1 text-[11px] text-[#FF8709]">
                    Enterprise Excellence
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight">
                    Building enduring value across infrastructure and industry.
                  </h3>
                  <p className="text-sm text-[#BBBAA6]">
                    Dark atmospheric contrast isolates the core headline and directs attention
                    straight toward exploration without sidebar distractions.
                  </p>
                  <span className="inline-flex rounded-full bg-[#FF8709] px-5 py-2 text-xs font-bold text-[#0E100F]">
                    Explore Group Companies
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Design Decisions */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container grid grid-cols-1 md:grid-cols-3 gap-5" data-stagger-group>
          {[
            {
              icon: Eye,
              title: 'Eliminated Competing Sidebars',
              body: 'Removed secondary boxes that pulled eyes away from the primary brand message.',
            },
            {
              icon: Type,
              title: 'Stronger Typographic Scale',
              body: 'Increased contrast between display headline and supporting copy for instant scanning.',
            },
            {
              icon: Sparkles,
              title: 'Intentional Dark Palette',
              body: 'Used deep charcoal framing with warm amber highlights to elevate perceived brand maturity.',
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
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#FF8709"
        headline="Re-architecting the opening fold around immediate comprehension and CTA clarity."
        decisions={[
          {
            title: 'Eliminating Competing Visual Clutter Above the Fold',
            decision:
              'Replaced overlapping background banners and dense sub-navigation links with one primary statement, supporting context, and a singular CTA.',
            rejected: 'Keeping three right-rail promo boxes alongside an auto-rotating slideshow.',
            constraint: 'First-time visitors needed instant orientation without scrolling down first.',
          },
          {
            title: 'Typographic Scale Contrast & Controlled Surface Darkening',
            decision:
              'Introduced clean overlay scrims behind display headings so text legibility never fluctuates across hero media backgrounds.',
            rejected: 'Dropping raw white headline copy over bright un-toned corporate photography.',
            constraint: 'Variable brand photography otherwise lowers contrast ratios unpredictably.',
          },
          {
            title: 'Mobile-Safe Responsive Stacking From 320px Upward',
            decision:
              'Restructured asymmetric desktop hero weights into clean single-column mobile flow preserving headline prominence above CTAs.',
            rejected: 'Translating absolute-positioned floating side cards via tiny viewport percentages.',
            constraint: 'Legacy absolute-positioned hero accents overlapped on narrow viewports.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Image Swap Resilience',
            condition: 'Marketing swaps dark industrial hero photography with a brighter outdoor building shot.',
            systemResponse: 'Controlled gradient scrim layer maintains compliant luminance separation behind #FFFCE1 display type automatically.',
            surfaceRipple: 'Prevents contrast regressions when CMS editors refresh seasonal imagery.',
          },
          {
            label: 'Single-Focal Reading Order',
            condition: 'Keyboard or screen-reader user lands on the opening fold.',
            systemResponse: 'Linear DOM order follows Eyebrow → Core Value Statement → Context → Single Primary Action with zero sidebar noise.',
            surfaceRipple: 'Aligns visual priority cleanly with semantic screen-reader landmarks.',
          },
          {
            label: 'Short Viewport Protection',
            condition: 'Viewed on a 1280x720 laptop where tall padding pushes primary actions off-screen.',
            systemResponse: 'Trimmed redundant promo widgets and tightened vertical rhythm so headline + primary CTA stay visible on load.',
            surfaceRipple: 'Eliminates accidental below-the-fold orphan buttons.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
