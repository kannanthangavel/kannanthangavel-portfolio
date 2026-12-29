import { useRef, useEffect, useState } from 'react'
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

export function CareerConnectIdentity() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'careerconnect-ai-logo-identity')
  const [surface, setSurface] = useState('light')

  usePageMeta(
    'CareerConnect Ai — Logo & Identity Case Study | Kannan Thangavel',
    'Brand design case study for CareerConnect Ai: geometric CC monogram, typography system, color palette, and visual identity guidelines.',
    '/projects/careerconnect-ai-logo-identity'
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
    { label: 'Role', value: 'Brand & UI Designer' },
    { label: 'Brand', value: 'CareerConnect Ai' },
    { label: 'Scope', value: 'Logo & Identity System' },
    { label: 'Deliverables', value: 'Mark, Type & Palette' },
    { label: 'Usage', value: 'Web App & Marketing' },
  ]

  const brandSwatches = [
    { name: 'Primary Blue', hex: '#2C25C4', role: 'Connection & Primary Actions' },
    { name: 'Secondary Violet', hex: '#8C18C3', role: 'Highlight & Brand Accent' },
    { name: 'Deep Navy', hex: '#0D0D1A', role: 'High-Contrast Display' },
    { name: 'Light Gray', hex: '#F5F6FA', role: 'Application Surface' },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero project={project} metadata={metadata} eyebrowColor="#F100CB" />

      {/* Brand Concept & Logo Construction */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F100CB]">
              Logo Concept
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              Human connection paired with structured clarity.
            </h2>
            <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
              The CareerConnect Ai identity needed to feel credible for experienced job seekers
              and employers without relying on abstract clichés. Interlocking geometric “C” forms
              represent two sides meeting cleanly on one platform.
            </p>
          </div>

          {/* Interactive Surface Switcher for Logo Lockup */}
          <div className="lg:col-span-6" data-reveal>
            <div className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-[#BBBAA6]">
                  Logo Lockup Preview
                </span>
                <div className="inline-flex rounded-full border border-[#42433D] p-0.5 bg-[#0E100F]">
                  {['light', 'dark'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSurface(mode)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium capitalize cursor-pointer transition-colors ${
                        surface === mode
                          ? 'bg-[#F100CB] text-white'
                          : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-xl p-10 flex flex-col items-center justify-center transition-colors duration-300 ${
                  surface === 'light'
                    ? 'bg-white text-[#151232]'
                    : 'bg-[#0F1024] text-white border border-white/10'
                }`}
              >
                <div className="flex items-center gap-1.5 font-display text-4xl font-bold tracking-tight">
                  <span className="text-[#3B82F6]">C</span>
                  <span className="text-[#8B5CF6] -ml-2">C</span>
                </div>
                <p className="mt-2 font-display text-base font-semibold tracking-tight">
                  CareerConnect Ai
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color System & Typography */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <h2 data-reveal className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] mb-8">
            Color Palette &amp; Type Specimen
          </h2>

          <div data-stagger-group className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {brandSwatches.map((swatch) => (
              <div
                key={swatch.hex}
                data-stagger-item
                className="rounded-2xl border border-[#42433D]/80 bg-[#141716] overflow-hidden"
              >
                <div style={{ backgroundColor: swatch.hex }} className="h-24 w-full" />
                <div className="p-4">
                  <p className="font-display text-sm font-semibold text-[#FFFCE1]">
                    {swatch.name}
                  </p>
                  <p className="text-xs text-[#BBBAA6] mt-0.5">{swatch.hex}</p>
                  <p className="text-[11px] text-[#BBBAA6]/80 mt-1">{swatch.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-[#F100CB] font-semibold">
                Typography System
              </p>
              <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
                Aa Bb Cc · Poppins System
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] max-w-xl">
                Modern, clean, professional geometric proportions keep dashboard tables, job cards,
                and brand headlines legible across recruitment workflows.
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-display text-5xl font-bold text-[#7C3AED]">Ag</p>
            </div>
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F100CB]">
            Brand Takeaways
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            An identity works hardest inside the product UI, not just on a slide deck.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
            Testing the CareerConnect Ai mark directly inside narrow navbar slots and onboarding
            headers ensured the identity scaled cleanly from brand boards into real product UI.
          </p>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#F100CB"
        pattern="diagonal"
        headline="Engineering a brand mark that stays sharp from 16px favicons to web headers."
        decisions={[
          {
            title: 'Geometric Interlocking Monogram Over Intricate Illustrations',
            decision:
              'Built thick, balanced dual “C” geometry with controlled stroke weights so the logo stays unmistakable inside compact mobile navbars.',
            rejected: 'Detailed node-and-circuit emblems that muddy into grey blobs at 20px icon scale.',
            constraint: 'Fine decorative marks blur at 16px–24px product UI sizes.',
          },
          {
            title: 'Tested Parity Across Light & Dark Product Surfaces',
            decision:
              'Verified brand cobalt-violet contrast ratios over both #F5F6FA web surfaces and deep #0D0D1A dark headers during identity exploration.',
            rejected: 'Designing logo lockups strictly on a stark white deck background without dark-chrome testing.',
            constraint: 'Modern hiring platforms operate across multi-surface marketing and dashboard views.',
          },
          {
            title: 'Tokenized Accent System Ready for Product UI Alignment',
            decision:
              'Connected primary brand swatches directly to button states, focus indicators, and badge semantics across screens.',
            rejected: 'Choosing arbitrary marketing colors unrelated to dashboard focus rings and active states.',
            constraint: 'Preventing marketing visuals from clashing with application UI hierarchy.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Micro-Scale 16px Parity',
            condition: 'Monogram renders inside a cramped browser tab favicon or compact 24px mobile drawer.',
            systemResponse: 'Negative space gap between interlocking "C" curves remains wide enough to hold distinct silhouette separation.',
            surfaceRipple: 'Avoids maintaining two completely different "mini" vs "hero" brand icons.',
          },
          {
            label: 'Monochrome Print Backup',
            condition: 'Brand mark appears in grayscale recruitment invoices, PDF resumes, or single-ink signage.',
            systemResponse: 'Clear shape overlap does not depend solely on blue-vs-violet color distinction to read as dual C forms.',
            surfaceRipple: 'Preserves identity recognition across web UI, social avatars, and printed hiring briefs.',
          },
          {
            label: 'UI Focus & State Tokens',
            condition: 'Engineering maps brand swatches into interactive buttons and status pills inside CareerConnect Ai.',
            systemResponse: 'Palette hierarchy distinguishes Primary Action (#2C25C4) from secondary highlights and neutral surface grays.',
            surfaceRipple: 'Eliminates visual tug-of-war between brand identity colors and semantic validation badges.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
