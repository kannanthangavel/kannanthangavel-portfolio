import { useEffect, useRef, useState } from 'react'
import { Code2, Compass, Layers, MousePointerClick } from 'lucide-react'
import { SKILLS_GROUPS } from '../../data/skills'
import { PROFILE_DATA } from '../../data/profile'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { AmbientBackground } from '../motion/BackgroundSystem'
import { SpotlightCard } from '../motion/ReactBitsCards'
import { ShinyText } from '../motion/ReactBitsText'

const PILLAR_CONFIG = [
  {
    number: '01',
    accent: '#0AE448',
    gradient: 'linear-gradient(90deg, #0AE448 0%, #ABFF84 100%)',
    icon: Compass,
    title: 'Product & UX Strategy',
    summary:
      'Simplifying multi-step tasks, reducing decision hesitation, and organizing information so people orient fast without guesswork.',
    tools: ['Figma', 'FigJam', 'Notion'],
  },
  {
    number: '02',
    accent: '#00BAE2',
    gradient: 'linear-gradient(90deg, #00BAE2 0%, #FEC5FB 100%)',
    icon: Layers,
    title: 'UI Systems & Visual Craft',
    summary:
      'Structuring typographic scale, spatial rhythm, reusable UI states, and WCAG-conscious contrast across desktop and mobile.',
    tools: ['Figma', 'Adobe XD', 'Adobe Illustrator'],
  },
  {
    number: '03',
    accent: '#FF8709',
    gradient: 'linear-gradient(90deg, #FF8709 0%, #F7BDF8 100%)',
    icon: MousePointerClick,
    title: 'Prototyping & Interaction Clarity',
    summary:
      'Testing clickable task flows, state transitions, and plain-language microcopy before engineering effort is committed.',
    tools: ['Figma', 'FigJam', 'Adobe XD', 'Adobe Photoshop'],
  },
  {
    number: '04',
    accent: '#9D95FF',
    gradient: 'linear-gradient(90deg, #F7BDF8 0%, #9D95FF 55%, #2F3CC0 100%)',
    icon: Code2,
    title: 'Frontend Collaboration & Handoff',
    summary:
      'Partnering cleanly with developers using practical knowledge of HTML, CSS, React, and Tailwind responsive constraints.',
    tools: ['Figma', 'Notion'],
  },
]

const TOOL_DETAILS = {
  Figma: { color: '#F24E1E', use: 'UI Systems, Auto-Layout & Prototypes' },
  FigJam: { color: '#A259FF', use: 'User Flows & Problem Mapping' },
  'Adobe XD': { color: '#FF61F6', use: 'Rapid Interface Prototyping' },
  'Adobe Photoshop': { color: '#31A8FF', use: 'Visual Presentation & Assets' },
  'Adobe Illustrator': { color: '#FF9A00', use: 'Vector Marks & Brand Identity' },
  Notion: { color: '#94A3B8', use: 'UX Documentation & Briefs' },
}

function SparkleGlyph({ color = '#0AE448', spinRef }) {
  return (
    <svg
      ref={spinRef}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      style={{ color }}
    >
      <path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function SkillsShowcase({ variant = 'home' }) {
  const [selectedTool, setSelectedTool] = useState(null)
  const containerRef = useRef(null)
  const starRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove } = useSpotlight()

  useEffect(() => {
    if (prefersReducedMotion || !starRef.current || !containerRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.to(starRef.current, {
        rotation: 270,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={containerRef}
      onMouseMove={onMouseMove}
      className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
      aria-labelledby={`skills-heading-${variant}`}
    >
      <AmbientBackground variant="skills" interactive="dots" showGrain spotlight />

      <div className="portfolio-container relative z-10">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
              <SparkleGlyph color="#0AE448" spinRef={starRef} />
              <ShinyText>
                {variant === 'about'
                  ? 'Core Disciplines'
                  : PROFILE_DATA.skillsSection.eyebrow}
              </ShinyText>
            </div>
            <h2
              id={`skills-heading-${variant}`}
              className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {variant === 'about'
                ? 'How thinking turns into shipped product craft.'
                : PROFILE_DATA.skillsSection.headline}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#BBBAA6] max-w-md leading-relaxed">
            Four core areas bridging customer insight, clean visual hierarchy, prototyping, and engineering delivery.
          </p>
        </div>

        {/* Executive 2x2 Capability Architecture with Official GSAP Top Accent Ribbons */}
        <div
          data-stagger-group
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
        >
          {SKILLS_GROUPS.map((group, idx) => {
            const cfg = PILLAR_CONFIG[idx] || PILLAR_CONFIG[0]
            const Icon = cfg.icon
            const isHighlightedByTool =
              selectedTool !== null && cfg.tools.includes(selectedTool)

            return (
              <div
                key={group.category}
                data-parallax-y={idx % 2 === 1 ? 14 : -14}
              >
                <SpotlightCard
                  data-stagger-item
                  spotlightColor={`${cfg.accent}24`}
                  style={
                    isHighlightedByTool
                      ? {
                          borderColor: cfg.accent,
                          boxShadow: `0 16px 36px -14px ${cfg.accent}45`,
                        }
                      : undefined
                  }
                  className="glow-card h-full rounded-[24px] border border-[#42433D]/75 bg-[#141716] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all"
                >
                  {/* GSAP Official Multi-Stop Top Hairline Gradient */}
                  <span
                    aria-hidden="true"
                    style={{ background: cfg.gradient }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-22"
                    style={{ backgroundColor: cfg.accent }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.045]"
                  />

                  <div className="relative z-10 pt-1">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          style={{ background: cfg.gradient }}
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-[#0E100F] shrink-0 shadow-sm"
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-mono text-[10px] text-[#BBBAA6] block">
                            {cfg.number} · {group.category}
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                            {cfg.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                      {cfg.summary}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-[#42433D]/45">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#42433D]/80 bg-[#0E100F] px-3 py-1 text-[11px] font-medium text-[#FFFCE1]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: cfg.accent }}
                        />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            )
          })}
        </div>

        {/* Design & Collaboration Tools — Mandatory Brand Logos + Bottom Names */}
        <div
          data-reveal
          className="relative overflow-hidden mt-8 rounded-[24px] border border-[#42433D]/75 bg-[#121514] p-5 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.045]"
          />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#00BAE2]">
                  Design &amp; Collaboration Tools
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#FFFCE1]">
                  Daily stack across exploration, systems, and developer handoff.
                </h3>
              </div>
              <p className="text-[11px] text-[#BBBAA6]">
                Hover or select any tool to highlight matching capabilities above.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PROFILE_DATA.tools.map((tool) => {
                const detail = TOOL_DETAILS[tool.name] || {
                  color: '#0AE448',
                  use: tool.role,
                }
                const isActive = selectedTool === tool.name
                const shortTitle = tool.name.replace('Adobe ', '')

                return (
                  <button
                    key={tool.name}
                    type="button"
                    onMouseEnter={() => setSelectedTool(tool.name)}
                    onMouseLeave={() => setSelectedTool(null)}
                    onClick={() =>
                      setSelectedTool((prev) =>
                        prev === tool.name ? null : tool.name
                      )
                    }
                    style={
                      isActive
                        ? {
                            borderColor: detail.color,
                            boxShadow: `0 10px 24px -10px ${detail.color}65`,
                          }
                        : undefined
                    }
                    className={`glow-card relative overflow-hidden rounded-2xl border p-4 flex flex-col items-center text-center gap-2.5 cursor-pointer transition-all ${
                      isActive
                        ? 'bg-[#141716] -translate-y-0.5'
                        : 'border-[#42433D]/70 bg-[#0E100F] hover:border-[#42433D]'
                    }`}
                  >
                    <div
                      style={{ backgroundColor: tool.bg, color: tool.fg }}
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-black/15 shadow-sm shrink-0"
                    >
                      {tool.iconSrc ? (
                        <img
                          src={tool.iconSrc}
                          alt={tool.name}
                          className="w-6 h-6 object-contain"
                        />
                      ) : (
                        <span className="text-xs font-bold">{tool.short}</span>
                      )}
                    </div>

                    <div className="min-w-0 w-full">
                      <span className="block font-display text-xs sm:text-sm font-semibold text-[#FFFCE1] truncate">
                        {shortTitle}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-[#BBBAA6] line-clamp-2 leading-snug">
                        {detail.use}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
