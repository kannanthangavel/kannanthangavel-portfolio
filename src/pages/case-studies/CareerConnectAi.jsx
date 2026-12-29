import { useRef, useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CAREERCONNECT_CASE_STUDY } from '../../data/caseStudy'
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

function ScreenVisualOrSchematic({ src, alt, schematic }) {
  const [err, setErr] = useState(false)
  if (src && !err) {
    return (
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onError={() => setErr(true)}
        className="w-full h-full object-cover"
      />
    )
  }
  return schematic
}

export function CareerConnectAi() {
  const project = PROJECTS_DATA.find((p) => p.slug === 'careerconnect-ai')
  const cs = CAREERCONNECT_CASE_STUDY

  usePageMeta(
    'CareerConnect Ai Case Study — Kannan Thangavel',
    'Product design case study for CareerConnect Ai: job portal UX for experienced Mechanical, IT, Embedded, and Electrical professionals.',
    '/projects/careerconnect-ai'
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

  const screenSchematics = [
    {
      label: 'Registration Entry',
      beforeCaption: 'Multi-section registration demanding full profile details upfront.',
      afterCaption: '3-field essential entry with clear progress indicator.',
    },
    {
      label: 'Profile Information Step',
      beforeCaption: 'Dense stacked inputs without clear optional vs required cues.',
      afterCaption: 'Grouped personal details with supportive microcopy.',
    },
    {
      label: 'Skills & Preferences',
      beforeCaption: 'Unstructured text inputs increasing typing effort.',
      afterCaption: 'Scannable skill chips and guided role selection.',
    },
    {
      label: 'Dashboard Handoff',
      beforeCaption: 'Abrupt post-signup landing without next-step clarity.',
      afterCaption: 'Contextual completion prompt inside the candidate dashboard.',
    },
  ]

  return (
    <div ref={pageRef}>
      <CaseStudyHero
        project={project}
        metadata={cs.metadata}
        eyebrowColor="#0AE448"
      />

      {cs.disclaimer && (
        <div className="portfolio-container pb-10" data-reveal>
          <div className="rounded-xl border border-[#00BAE2]/40 bg-[#00BAE2]/10 px-4 py-3 text-xs text-[#A6EFFF] leading-relaxed">
            {cs.disclaimer}
          </div>
        </div>
      )}

      {/* 01 The Challenge */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
                {cs.challenge.number}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FF8709]">
                {cs.challenge.title}
              </h2>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#FFFCE1]">
              {cs.challenge.headline}
            </h3>
            <p className="mt-2.5 text-sm text-[#BBBAA6] leading-relaxed">
              {cs.challenge.body}
            </p>
          </div>

          <div className="lg:col-span-6" data-image-reveal>
            <div className="rounded-[20px] overflow-hidden border border-[#42433D]/70 bg-[#151817] aspect-[16/10]">
              <ScreenVisualOrSchematic
                src={cs.challenge.imageSrc}
                alt="CareerConnect Ai challenge interface screen"
                schematic={
                  <div className="w-full h-full bg-[#111312] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-[#FF8709] font-semibold">
                      <span>Legacy Registration Screen</span>
                      <span>High Friction Audit</span>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] text-[#191919] p-4 grid grid-cols-12 gap-3 my-auto">
                      <div className="col-span-4 border-r border-[#E2E8F0] pr-3 space-y-2">
                        <div className="h-2.5 w-16 rounded bg-[#4F46E5]" />
                        <div className="h-2 w-full rounded bg-[#CBD5E1]" />
                        <div className="h-2 w-4/5 rounded bg-[#CBD5E1]" />
                        <div className="h-2 w-3/5 rounded bg-[#CBD5E1]" />
                      </div>
                      <div className="col-span-8 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-5 rounded border border-[#CBD5E1] bg-white" />
                          <div className="h-5 rounded border border-[#CBD5E1] bg-white" />
                          <div className="h-5 rounded border border-[#CBD5E1] bg-white" />
                          <div className="h-5 rounded border border-[#CBD5E1] bg-white" />
                        </div>
                        <div className="h-8 rounded border border-[#CBD5E1] bg-white" />
                      </div>
                    </div>
                    <p className="text-[11px] text-[#BBBAA6]">
                      Too many mandatory fields presented before demonstrating product value.
                    </p>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 My Goal */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-reveal>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
                {cs.goal.number}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0AE448]">
                {cs.goal.title}
              </h2>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#FFFCE1]">
              {cs.goal.headline}
            </h3>
            <p className="mt-2.5 text-sm text-[#BBBAA6] leading-relaxed">
              {cs.goal.body}
            </p>
          </div>

          <div className="lg:col-span-6" data-image-reveal>
            <div className="rounded-[20px] overflow-hidden border border-[#42433D]/70 bg-[#151817] aspect-[16/10]">
              <ScreenVisualOrSchematic
                src={cs.goal.imageSrc}
                alt="CareerConnect Ai goal flow"
                schematic={
                  <div className="w-full h-full bg-[#111312] p-6 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-[#0AE448]">
                      Progressive Disclosure Strategy
                    </span>
                    <div className="grid grid-cols-3 gap-3 my-auto">
                      {[
                        { step: 'Stage 1', label: 'Core Account Setup', tone: '#0AE448' },
                        { step: 'Stage 2', label: 'Guided Role Intent', tone: '#00BAE2' },
                        { step: 'Stage 3', label: 'In-App Enrichment', tone: '#A6EFFF' },
                      ].map((stage) => (
                        <div
                          key={stage.step}
                          className="rounded-xl bg-[#191D1B] border border-[#42433D] p-3.5"
                        >
                          <span
                            style={{ color: stage.tone }}
                            className="text-[10px] font-bold uppercase"
                          >
                            {stage.step}
                          </span>
                          <p className="mt-1.5 text-xs font-medium text-[#FFFCE1]">
                            {stage.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#BBBAA6]">
                      Preserving recruiter data richness while lowering upfront candidate effort.
                    </p>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 03 Process */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
                {cs.process.number}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
                {cs.process.title}
              </h2>
            </div>
            <p className="mt-3 text-sm text-[#BBBAA6]">{cs.process.headline}</p>
          </div>

          <div className="relative mt-10">
            <svg
              viewBox="0 0 1100 180"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block w-full h-36 -mb-24 pointer-events-none"
            >
              <path d="M 110 90 C 160 15, 270 15, 325 90" stroke="#00BAE2" strokeWidth="2.5" />
              <path d="M 325 90 C 380 165, 490 165, 545 90" stroke="#0AE448" strokeWidth="2.5" />
              <path d="M 545 90 C 600 15, 710 15, 765 90" stroke="#D9FF26" strokeWidth="2.5" />
              <path d="M 765 90 C 820 165, 930 165, 985 90" stroke="#B833FF" strokeWidth="2.5" />
              <circle cx="110" cy="90" r="6" fill="#D9FF26" />
              <circle cx="985" cy="90" r="6" fill="#B833FF" />
            </svg>

            <div
              data-stagger-group
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10"
            >
              {cs.process.steps.map((step) => (
                <div
                  key={step.title}
                  data-stagger-item
                  style={{ backgroundColor: step.bg, color: step.text }}
                  className="rounded-xl p-4 shadow-md transition-transform duration-300 hover:-translate-y-1"
                >
                  <h3 className="font-display text-sm font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-[11px] leading-snug opacity-90">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 Key Improvements */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
              {cs.improvements.number}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
              {cs.improvements.title}
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cs.improvements.items.map((item) => (
              <div key={item.title} data-stagger-item className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#0AE448] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Before vs After */}
      <section className="section-divider py-16 md:py-24 bg-[#0E100F]">
        <div className="portfolio-container">
          <div data-reveal className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
              {cs.beforeAfter.number}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
              {cs.beforeAfter.title}
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div
              data-stagger-item
              className="rounded-[20px] bg-[#F5F5F5] text-[#191919] p-6 sm:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF8709] mb-4">
                {cs.beforeAfter.summaryPair.beforeTitle}
              </p>
              <ul className="space-y-2.5 text-sm font-medium list-disc pl-5">
                {cs.beforeAfter.summaryPair.beforePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div
              data-stagger-item
              className="rounded-[20px] bg-[#F5F5F5] text-[#191919] p-6 sm:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#0AE448] mb-4">
                {cs.beforeAfter.summaryPair.afterTitle}
              </p>
              <ul className="space-y-2.5 text-sm font-medium list-disc pl-5">
                {cs.beforeAfter.summaryPair.afterPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>

          <div data-stagger-group className="space-y-5">
            {cs.beforeAfter.screenPairs.map((pair, idx) => {
              const meta = screenSchematics[idx]
              return (
                <div
                  key={pair.label}
                  data-stagger-item
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  <div className="rounded-[20px] bg-[#141716] border border-[#42433D]/80 p-5 flex flex-col justify-between aspect-[16/10]">
                    <ScreenVisualOrSchematic
                      src={pair.beforeSrc}
                      alt={`${pair.label} — Before`}
                      schematic={
                        <div className="h-full flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#FFFCE1]">
                              {pair.label}
                            </span>
                            <span className="rounded-full bg-[#FF8709]/15 text-[#FF8709] px-2.5 py-0.5 text-[10px] font-semibold">
                              Before
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#1A1E1C] border border-[#42433D]/60 p-4 space-y-2 my-auto">
                            <div className="h-2 w-2/3 rounded bg-[#42433D]" />
                            <div className="h-2 w-full rounded bg-[#42433D]/70" />
                            <div className="h-2 w-4/5 rounded bg-[#42433D]/70" />
                          </div>
                          <p className="text-xs text-[#BBBAA6]">{meta.beforeCaption}</p>
                        </div>
                      }
                    />
                  </div>

                  <div className="rounded-[20px] bg-[#141716] border border-[#0AE448]/40 p-5 flex flex-col justify-between aspect-[16/10]">
                    <ScreenVisualOrSchematic
                      src={pair.afterSrc}
                      alt={`${pair.label} — After`}
                      schematic={
                        <div className="h-full flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#FFFCE1]">
                              {pair.label}
                            </span>
                            <span className="rounded-full bg-[#0AE448]/15 text-[#0AE448] px-2.5 py-0.5 text-[10px] font-semibold">
                              After
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#1A241E] border border-[#0AE448]/35 p-4 space-y-2 my-auto">
                            <div className="h-2 w-1/2 rounded bg-[#0AE448]" />
                            <div className="h-2 w-5/6 rounded bg-[#FFFCE1]/80" />
                            <div className="h-2 w-1/3 rounded bg-[#00BAE2]" />
                          </div>
                          <p className="text-xs text-[#BBBAA6]">{meta.afterCaption}</p>
                        </div>
                      }
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 06 Expected Impact */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="flex items-baseline gap-3">
            <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
              {cs.expectedImpact.number}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
              {cs.expectedImpact.title}
            </h2>
          </div>
          <p data-reveal className="mt-3 text-xs sm:text-sm text-[#BBBAA6]">
            {cs.expectedImpact.note}
          </p>

          <div data-stagger-group className="mt-10 space-y-8">
            {cs.expectedImpact.tracks.map((track) => (
              <div
                key={track.left}
                data-stagger-item
                className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4"
              >
                <p className="sm:col-span-4 text-xs sm:text-sm text-[#FFFCE1]">
                  {track.left}
                </p>
                <div className="sm:col-span-4 flex flex-col items-center">
                  <div className="w-full h-1 bg-[#0AE448] rounded-full" />
                  <div className="w-1 h-3 bg-[#0AE448]" />
                </div>
                <p className="sm:col-span-4 text-xs sm:text-sm text-[#FFFCE1] sm:text-right">
                  {track.right}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 What I Learned */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
              {cs.learnings.number}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
              {cs.learnings.title}
            </h2>
          </div>

          <div data-stagger-group className="space-y-8 max-w-3xl">
            {cs.learnings.items.map((item) => (
              <div key={item.title} data-stagger-item>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 Final Reflection */}
      <section className="section-divider py-16 md:py-24">
        <div className="portfolio-container">
          <div data-reveal className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl sm:text-4xl font-bold text-[#FFFCE1]">
              {cs.reflection.number}
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
              {cs.reflection.title}
            </h2>
          </div>

          <p
            data-reveal
            className="text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-3xl"
          >
            {cs.reflection.body}
          </p>

          <div data-reveal className="mt-8 flex flex-wrap gap-2.5">
            {cs.reflection.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#42433D] px-4 py-1.5 text-xs text-[#FFFCE1]/90"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CaseStudyTradeoffsSection
        accentColor="#0AE448"
        headline="Balancing candidate momentum with recruiter verification."
        decisions={[
          {
            title: 'Deferring Full Skill Taxonomies Until After Entry',
            decision:
              'Moved Mechanical, IT, Embedded, and Electrical skill pickers inside the workspace instead of blocking initial sign-up, allowing candidates to browse live opportunities first.',
            rejected: 'Mandatory 4-step resume parser + full skill matrix wall prior to viewing role quality.',
            constraint: 'Needed zero friction upfront without weakening structured hiring profiles.',
          },
          {
            title: 'Four-Stage Recruiter Summary vs. Dense Tables',
            decision:
              'Grouped active posts, new applications, shortlisted candidates, and interview invites into top-level action states rather than burying recruiters in multi-column tables.',
            rejected: 'Spreadsheet-style 12-column applicant grids forcing horizontal scroll on laptops.',
            constraint: 'Must support quick daily triage across technical core-engineering roles.',
          },
          {
            title: 'Plain-Language Input Rationales Over Short Labels',
            decision:
              'Replaced terse one-word field hints with brief explanations of why optional credentials improve shortlist accuracy and what remains private.',
            rejected: 'Unexplained asterisk-heavy validation errors appearing only on final form submit.',
            constraint: 'Experienced engineers abandon portals when form intent appears vague.',
          },
        ]}
        systemsChecks={[
          {
            label: 'Empty Filter State',
            condition: 'Candidate applies a narrow combination (e.g., Embedded Linux + specific salary band + city) returning 0 jobs.',
            systemResponse: 'Instead of a blank dead-end canvas, surfaces relaxed adjacent role suggestions and a one-click filter reset action.',
            surfaceRipple: 'Preserves search criteria state so users do not re-enter location and seniority from scratch.',
          },
          {
            label: 'Incomplete Profile Entry',
            condition: 'User completes the 3-field entry and exits before tagging core engineering domain skills.',
            systemResponse: 'Dashboard remains fully browsable with a non-blocking progress banner nudging 60-second skill tagging when applying.',
            surfaceRipple: 'Recruiter views display verified baseline fields honestly without empty "N/A" clutter.',
          },
          {
            label: 'Focus & Keyboard Forms',
            condition: 'Screen-reader or keyboard user tabs through registration and multi-chip domain pickers.',
            systemResponse: 'Visible high-contrast focus outlines, inline error placement next to offending inputs, and semantic fieldsets.',
            surfaceRipple: 'Consistent validation patterns shared between candidate onboarding and employer post-a-job flows.',
          },
        ]}
      />
      <CaseStudyNavigation currentSlug={project.slug} />
      <ContactSection />
    </div>
  )
}
