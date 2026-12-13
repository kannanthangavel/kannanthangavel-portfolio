import { useRef, useEffect } from 'react'
import { Award, Briefcase, GraduationCap } from 'lucide-react'
import {
  ABOUT_STORY,
  ABOUT_RETAIL_BRIDGE,
  ABOUT_EDUCATION_CARDS,
  ABOUT_EXPERIENCE_CARDS,
  ABOUT_TIMELINE_MILESTONES,
  CERTIFICATIONS_DATA,
  DESIGN_PRINCIPLES,
} from '../data/experience'
import { ABOUT_SKILLS_SNAPSHOT } from '../data/skills'
import { ContactSection } from '../components/common/ContactSection'
import { AmbientBackground, AnimatedDivider } from '../components/motion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { gsap } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

export function About() {
  usePageMeta(
    'About Me — Kannan Thangavel | UI/UX & Product Designer',
    'How business foundations, retail sales leadership, and human curiosity led Kannan Thangavel into UI/UX and product design.',
    '/about'
  )

  const pageRef = useRef(null)
  const templeGlowRef = useRef(null)
  const templeFlameRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)

      if (!prefersReducedMotion) {
        if (templeGlowRef.current) {
          gsap.to(templeGlowRef.current, {
            opacity: 0.92,
            scale: 1.07,
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        }
        if (templeFlameRef.current) {
          gsap.to(templeFlameRef.current, {
            opacity: 1,
            scaleY: 1.18,
            scaleX: 0.94,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
          })
        }
      }
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div ref={pageRef}>
      {/* Hero Banner with Back-Pose Sketch & Pointer Parallax */}
      <section className="relative overflow-hidden py-28 md:py-40 bg-[#0E100F]">
        <AmbientBackground variant="amber" pattern="grid" />
        {ABOUT_STORY.heroImageSrc && (
          <div
            aria-hidden="true"
            data-parallax="26"
            className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
          >
            <img
              src={ABOUT_STORY.heroImageSrc}
              alt=""
              className="w-full max-w-6xl h-full object-cover object-center opacity-45"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 62%, rgba(14,16,15,0.68) 0%, rgba(14,16,15,0.22) 55%, rgba(14,16,15,0.92) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E100F] to-transparent" />
          </div>
        )}

        <div className="portfolio-container relative z-10 flex flex-col items-center text-center">
          {/* 4-petal yellow geometric mark from Figma About hero */}
          <div data-hero-action className="mb-6">
            <svg
              width="56"
              height="56"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
              className="mx-auto"
            >
              <path d="M12 12C22 12 30 20 30 30H12V12Z" fill="#F6C84C" />
              <path d="M52 12C42 12 34 20 34 30H52V12Z" fill="#FFB03A" />
              <path d="M12 52C22 52 30 44 30 34H12V52Z" fill="#FFB03A" />
              <path d="M52 52C42 52 34 44 34 34H52V52Z" fill="#F6C84C" />
            </svg>
          </div>

          <h1
            data-hero-title
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FFFCE1] tracking-tight"
          >
            {ABOUT_STORY.heroTitle}
          </h1>
          <p data-hero-sub className="mt-3 text-sm sm:text-base text-[#BBBAA6]">
            {ABOUT_STORY.heroSubtitle}
          </p>
        </div>
      </section>

      <AnimatedDivider accent="amber" label="Real Story" />

      {/* Real Story Section with Temple Gopuram & Sanctum Entrance Light */}
      <section className="relative py-20 md:py-28 overflow-hidden" aria-labelledby="real-story-heading">
        <AmbientBackground variant="emerald" pattern="dots" />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
        >
          {ABOUT_STORY.templeImageSrc ? (
            <div className="relative w-full max-w-4xl aspect-[1024/705] flex items-center justify-center">
              {/* Delicate warm aura around the tiny sanctum lamp */}
              <div
                ref={templeGlowRef}
                className="absolute left-1/2 top-[77%] -translate-x-1/2 -translate-y-1/2 w-[5.5%] h-[7%] rounded-full opacity-55 blur-md"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,252,225,0.55) 0%, rgba(255,135,9,0.38) 45%, transparent 100%)',
                }}
              />
              {/* Tiny rice-grain sized deepam flame inside the kovil entrance */}
              <div
                ref={templeFlameRef}
                className="absolute left-1/2 top-[77.5%] -translate-x-1/2 -translate-y-1/2 w-[3px] h-[6px] rounded-full opacity-95"
                style={{
                  background:
                    'radial-gradient(circle at 50% 60%, #FFFCE1 0%, #FCD34D 55%, rgba(255,135,9,0) 100%)',
                  boxShadow: '0 0 8px 2px rgba(255, 135, 9, 0.65)',
                }}
              />

              <img
                src={ABOUT_STORY.templeImageSrc}
                alt=""
                className="relative z-10 w-full h-full object-contain opacity-65 brightness-125"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#0E100F]/55 via-transparent to-[#0E100F]/85" />
            </div>
          ) : null}
        </div>

        <div className="portfolio-container relative z-10">
          <div data-reveal>
            <h2
              id="real-story-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]"
            >
              {ABOUT_STORY.sectionEyebrow}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#BBBAA6]">
              {ABOUT_STORY.sectionSubtitle}
            </p>
          </div>

          <div data-reveal className="mt-14 max-w-2xl mx-auto text-center">
            <p className="text-xs uppercase tracking-widest text-[#0AE448] font-medium">
              {ABOUT_STORY.greeting}
            </p>
            <h3 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFCE1]">
              {ABOUT_STORY.headlineName}
            </h3>
            <p className="mt-2 text-xs text-[#BBBAA6]">{ABOUT_STORY.locationLabel}</p>

            <div className="mt-8 space-y-4 text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
              {ABOUT_STORY.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Retail & Customer Experience Bridge */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="retail-bridge-heading">
        <div className="portfolio-container">
          <div data-reveal className="max-w-3xl mb-10">
            <p className="text-[11px] uppercase tracking-widest text-[#FF8709] font-medium">
              {ABOUT_RETAIL_BRIDGE.eyebrow}
            </p>
            <h2
              id="retail-bridge-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {ABOUT_RETAIL_BRIDGE.headline}
            </h2>
            <p className="mt-3 text-sm text-[#BBBAA6] leading-relaxed">
              {ABOUT_RETAIL_BRIDGE.body}
            </p>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_RETAIL_BRIDGE.pillars.map((pillar) => (
              <div
                key={pillar.title}
                data-stagger-item
                className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {pillar.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education — Where the thinking started */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="education-heading">
        <div className="portfolio-container">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Education
          </p>
          <h2
            id="education-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-8"
          >
            Where the thinking started.
          </h2>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_EDUCATION_CARDS.map((card, idx) => (
              <article
                key={card.institution}
                data-stagger-item
                className="rounded-2xl bg-[#151817] border border-[#42433D]/80 border-l-4 border-l-[#0AE448] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-8 h-8 rounded-full bg-white text-[#0E100F] flex items-center justify-center">
                      {idx === 0 ? (
                        <GraduationCap className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Award className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="rounded-full bg-[#0AE448] px-2.5 py-0.5 text-[10px] font-semibold text-[#0E100F]">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#FFFCE1]">
                    {card.institution}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#BBBAA6]">
                    {card.program}
                  </p>
                </div>
                <p className="mt-4 text-[11px] text-[#BBBAA6]/80">{card.year}</p>
              </article>
            ))}
          </div>

          <div
            data-reveal
            style={{
              background: 'linear-gradient(90deg, #7C3AED 0%, #A855F7 50%, #C084FC 100%)',
            }}
            className="mt-6 rounded-2xl px-6 py-5 text-center text-[#FFFCE1]"
          >
            <p className="font-display text-base sm:text-lg font-semibold">
              Business Logic + User Empathy
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#FFFCE1]/90">
              Connecting how products create business value with how real people navigate
              interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* Experience — Where the work happened */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="experience-heading">
        <div className="portfolio-container">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Experience
          </p>
          <h2
            id="experience-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-8"
          >
            Where the work takes shape.
          </h2>

          <div data-stagger-group className="space-y-5">
            {ABOUT_EXPERIENCE_CARDS.map((exp, idx) => (
              <article
                key={`${exp.company}-${idx}`}
                data-stagger-item
                className="rounded-2xl bg-[#151817] border border-[#42433D]/80 border-l-4 border-l-[#00BAE2] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-white text-[#0E100F] flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
                        {exp.company}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#00BAE2]">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="rounded-full bg-[#0AE448] px-3 py-0.5 text-[10px] font-semibold text-[#0E100F]">
                      {exp.badge}
                    </span>
                    <span className="text-xs text-[#BBBAA6]">{exp.period}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {exp.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#42433D] px-3 py-1 text-[11px] text-[#BBBAA6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Timeline */}
      <section className="relative section-divider py-16 md:py-24 overflow-hidden" aria-labelledby="about-timeline-heading">
        <AmbientBackground variant="cyan" pattern="grid" />
        <div className="portfolio-container relative z-10">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Design Journey
          </p>
          <h2
            id="about-timeline-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-12"
          >
            How business curiosity grew into design craft.
          </h2>

          <div className="relative pl-6 sm:pl-0 max-w-3xl" data-stagger-group>
            {ABOUT_TIMELINE_MILESTONES.map((item, idx) => (
              <div
                key={item.year}
                data-stagger-item
                className="relative grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 pb-10 last:pb-0"
              >
                <div className="sm:col-span-3 flex items-center gap-4">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#FFFCE1]">
                    {item.year}
                  </span>
                </div>
                <div className="sm:col-span-9 relative sm:pl-8">
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute left-0 top-2 w-3 h-3 rounded-full bg-[#00BAE2] ring-4 ring-[#00BAE2]/20"
                  />
                  {idx < ABOUT_TIMELINE_MILESTONES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-[5px] top-6 bottom-[-34px] w-[2px] bg-[#00BAE2]/35"
                    />
                  )}
                  <p className="text-[11px] uppercase tracking-wider text-[#00BAE2]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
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

      {/* Skills Snapshot */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="about-skills-heading">
        <div className="portfolio-container">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Core Capabilities
          </p>
          <h2
            id="about-skills-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-10"
          >
            Skills snapshot.
          </h2>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ABOUT_SKILLS_SNAPSHOT.map((group) => (
              <div
                key={group.category}
                data-stagger-item
                className="rounded-2xl bg-[#1E2220] border border-[#0AE448]/45 p-6 shadow-[0_0_24px_rgba(10,228,72,0.06)]"
              >
                <h3 className="font-display text-base font-semibold text-[#FFFCE1] text-center mb-6">
                  {group.category}
                </h3>
                <div className="space-y-4">
                  {group.items.map((skill) => (
                    <div key={skill} className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-5 text-xs text-[#FFFCE1]/90 truncate">
                        {skill}
                      </span>
                      <div className="col-span-7 h-1.5 rounded-full bg-[#42433D] overflow-hidden">
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00BAE2] to-[#A6EFFF]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning & Growth Certifications */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="about-learning-heading">
        <div className="portfolio-container">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Learning &amp; Growth
          </p>
          <h2
            id="about-learning-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-8"
          >
            Continuous learning and verified credentials.
          </h2>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CERTIFICATIONS_DATA.map((cert) => (
              <div
                key={cert.issuer}
                data-stagger-item
                className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#00BAE2]">{cert.year}</span>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#FFFCE1]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#BBBAA6]">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-divider py-16 md:py-24" aria-labelledby="principles-heading">
        <div className="portfolio-container">
          <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
            Design Philosophy
          </p>
          <h2
            id="principles-heading"
            data-reveal
            className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1] mb-10"
          >
            Good design is quiet. Bad design is loud.
          </h2>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DESIGN_PRINCIPLES.map((item) => (
              <article
                key={item.number}
                data-stagger-item
                className="border-t border-[#FF8709]/80 pt-5 flex items-start gap-4"
              >
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#FFFCE1] shrink-0">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="mt-12 rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6 sm:p-8"
          >
            <p className="text-[11px] uppercase tracking-widest text-[#0AE448] font-medium">
              Closing Perspective
            </p>
            <p className="mt-2 font-display text-lg sm:text-xl font-medium text-[#FFFCE1] leading-relaxed">
              Good design does not call attention to itself—it helps real people feel understood and confident in what they do next.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
