import { useEffect, useRef, useState } from 'react'
import { Check, Code2, Compass, Layers, MousePointerClick } from 'lucide-react'
import { SKILLS_GROUPS } from '../../data/skills'
import { PROFILE_DATA } from '../../data/profile'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const DOMAIN_META = [
  {
    id: 'ux',
    number: '01',
    accent: '#0AE448',
    icon: Compass,
    focus: 'Framing real human hesitation before choosing UI patterns.',
    deliverables: ['Task Flow Architecture', 'Friction Audits', 'Progressive Onboarding'],
  },
  {
    id: 'ui',
    number: '02',
    accent: '#00BAE2',
    icon: Layers,
    focus: 'Disciplined typography, grid hierarchy, and responsive clarity.',
    deliverables: ['Design Tokens', 'Component Variants', 'Dark & Light Contrast'],
  },
  {
    id: 'proto',
    number: '03',
    accent: '#FF8709',
    icon: MousePointerClick,
    focus: 'Testing flows, state changes, and plain-language microcopy early.',
    deliverables: ['Interactive Figma Flows', 'Control Feedback', 'UX Writing'],
  },
  {
    id: 'tech',
    number: '04',
    accent: '#F100CB',
    icon: Code2,
    focus: 'Practical engineering handoff in HTML, CSS, React, and Tailwind.',
    deliverables: ['Clean Spec Sheets', 'Responsive States', 'Production Alignment'],
  },
]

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

function InteractiveArtifactPreview({ domainIdx, accent }) {
  const [toggleActive, setToggleActive] = useState(true)

  if (domainIdx === 0) {
    return (
      <div className="rounded-xl border border-[#42433D]/75 bg-[#0E100F] p-4 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#BBBAA6]">
          <span>FLOW SEQUENCE AUDIT</span>
          <span style={{ color: accent }}>Step Reduction</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['01 Entry', '02 Intent', '03 Action'].map((step, i) => (
            <div
              key={step}
              className="rounded-lg border border-[#42433D]/70 bg-[#141716] px-2.5 py-2 text-center"
            >
              <span
                className="block w-full h-1 rounded-full mb-1.5"
                style={{ backgroundColor: i === 2 ? accent : '#42433D' }}
              />
              <span className="text-[11px] font-medium text-[#FFFCE1]">{step}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (domainIdx === 1) {
    return (
      <div className="rounded-xl border border-[#42433D]/75 bg-[#0E100F] p-4 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#BBBAA6]">
          <span>INTERFACE TOKEN SPEC</span>
          <span style={{ color: accent }}>8px Spatial Grid</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#141716] border border-[#42433D]/70 px-3 py-2 flex-1">
            <span className="text-[10px] font-mono text-[#BBBAA6] block">Display / Body</span>
            <span className="text-xs font-semibold text-[#FFFCE1]">PP Mori + Geist</span>
          </div>
          <div className="rounded-lg bg-[#141716] border border-[#42433D]/70 px-3 py-2 flex-1">
            <span className="text-[10px] font-mono text-[#BBBAA6] block">Contrast Target</span>
            <span className="text-xs font-semibold text-[#0AE448]">WCAG AA+</span>
          </div>
        </div>
      </div>
    )
  }

  if (domainIdx === 2) {
    return (
      <div className="rounded-xl border border-[#42433D]/75 bg-[#0E100F] p-4 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono text-[#BBBAA6] block">LIVE STATE PROTOTYPE</span>
          <span className="text-xs font-semibold text-[#FFFCE1]">
            {toggleActive ? 'Confirmed State · Clear Feedback' : 'Standby State · Ready'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setToggleActive((p) => !p)}
          className={`pill-btn rounded-full px-3.5 py-1.5 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            toggleActive
              ? 'bg-[#0AE448] text-[#0E100F]'
              : 'border border-[#42433D] bg-[#141716] text-[#FFFCE1]'
          }`}
        >
          {toggleActive && <Check className="w-3 h-3" aria-hidden="true" />}
          <span>{toggleActive ? 'Active' : 'Toggle'}</span>
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-[#42433D]/75 bg-[#0E100F] p-4 space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#BBBAA6]">
        <span>DEVELOPER HANDOFF SPEC</span>
        <span style={{ color: accent }}>React · Tailwind</span>
      </div>
      <div className="rounded-lg bg-[#141716] border border-[#42433D]/70 p-2.5 font-mono text-[11px] text-[#BBBAA6]">
        <span className="text-[#0AE448]">radius:</span> 24px ·{' '}
        <span className="text-[#00BAE2]">ease:</span> expo.out ·{' '}
        <span className="text-[#FF8709]">grid:</span> 12-col
      </div>
    </div>
  )
}

export function SkillsShowcase({ variant = 'home' }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [activeToolIdx, setActiveToolIdx] = useState(0)
  const containerRef = useRef(null)
  const panelRef = useRef(null)
  const starRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const group = SKILLS_GROUPS[activeIdx] || SKILLS_GROUPS[0]
  const meta = DOMAIN_META[activeIdx] || DOMAIN_META[0]
  const ActiveIcon = meta.icon
  const activeTool = PROFILE_DATA.tools[activeToolIdx] || PROFILE_DATA.tools[0]

  useEffect(() => {
    if (prefersReducedMotion || !starRef.current || !containerRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.to(starRef.current, {
        rotation: 180,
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

  useEffect(() => {
    if (prefersReducedMotion || !panelRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.55, y: 8 },
        { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
      )
    }, panelRef)
    return () => ctx.revert()
  }, [activeIdx, prefersReducedMotion])

  return (
    <section
      ref={containerRef}
      className="section-divider py-16 md:py-24 bg-[#0E100F]"
      aria-labelledby={`skills-heading-${variant}`}
    >
      <div className="portfolio-container">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
              <SparkleGlyph color={meta.accent} spinRef={starRef} />
              <span>{variant === 'about' ? 'Capabilities & Workflow' : PROFILE_DATA.skillsSection.eyebrow}</span>
            </div>
            <h2
              id={`skills-heading-${variant}`}
              className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {variant === 'about'
                ? 'Core design capabilities & craft stack.'
                : PROFILE_DATA.skillsSection.headline}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#BBBAA6] max-w-md leading-relaxed">
            Select any capability group below to inspect focus areas, deliverable artifacts, and tool workflow.
          </p>
        </div>

        {/* Interactive GSAP-Style Domain Switcher + Artifact Inspector */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Category Cards */}
          <div
            role="tablist"
            aria-label="Skill categories"
            data-parallax-y="-12"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {SKILLS_GROUPS.map((g, idx) => {
              const d = DOMAIN_META[idx] || DOMAIN_META[0]
              const Icon = d.icon
              const isSelected = idx === activeIdx
              return (
                <button
                  key={g.category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`glow-card text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#141716] border-[#0AE448]/70 shadow-[0_8px_28px_rgba(10,228,72,0.09)]'
                      : 'bg-[#121514] border-[#42433D]/65 hover:border-[#42433D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          color: d.accent,
                          backgroundColor: `${d.accent}1A`,
                        }}
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] text-[#BBBAA6] block">
                          {d.number}
                        </span>
                        <span className="font-display text-sm sm:text-base font-semibold text-[#FFFCE1]">
                          {g.category}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{ backgroundColor: isSelected ? d.accent : 'transparent' }}
                      className={`w-2.5 h-2.5 rounded-full border transition-colors ${
                        isSelected ? 'border-transparent' : 'border-[#42433D]'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Active Capability Stage */}
          <div data-parallax-y="14" className="lg:col-span-7">
            <div
              ref={panelRef}
              data-scale-in
              className="h-full rounded-[24px] border border-[#42433D]/80 bg-[#141716] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      style={{ color: meta.accent, backgroundColor: `${meta.accent}1A` }}
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                    >
                      <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFFCE1]">
                      {group.category}
                    </h3>
                  </div>
                  <span
                    style={{ color: meta.accent }}
                    className="font-mono text-xs font-semibold"
                  >
                    {meta.number} / 04
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#BBBAA6] leading-relaxed mb-5">
                  {meta.focus}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#42433D] bg-[#0E100F] px-3.5 py-1.5 text-xs font-medium text-[#FFFCE1] transition-colors hover:border-[#0AE448]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: meta.accent }}
                      />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <InteractiveArtifactPreview domainIdx={activeIdx} accent={meta.accent} />

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#BBBAA6]">
                  <span className="font-mono uppercase tracking-wider text-[#FFFCE1]/80">
                    Key Outputs:
                  </span>
                  {meta.deliverables.map((item) => (
                    <span key={item} className="rounded-md bg-[#0E100F] border border-[#42433D]/60 px-2.5 py-0.5">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tactile Tool Dock */}
        <div
          data-reveal
          className="mt-6 rounded-[24px] border border-[#42433D]/75 bg-[#121514] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#00BAE2]">
              Primary Toolset
            </p>
            <h3 className="mt-1 font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
              {activeTool.name} — <span className="text-[#BBBAA6] font-normal">{activeTool.role}</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {PROFILE_DATA.tools.map((tool, tIdx) => {
              const active = tIdx === activeToolIdx
              return (
                <button
                  key={tool.name}
                  type="button"
                  onClick={() => setActiveToolIdx(tIdx)}
                  onMouseEnter={() => setActiveToolIdx(tIdx)}
                  aria-label={`${tool.name}: ${tool.role}`}
                  title={tool.name}
                  className={`pill-btn inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition-all ${
                    active
                      ? 'border-[#0AE448] bg-[#141716] text-[#FFFCE1] -translate-y-0.5 shadow-[0_6px_18px_rgba(10,228,72,0.16)]'
                      : 'border-[#42433D]/70 bg-[#0E100F] text-[#BBBAA6] hover:text-[#FFFCE1]'
                  }`}
                >
                  {tool.iconSrc && (
                    <img
                      src={tool.iconSrc}
                      alt=""
                      className="w-5 h-5 object-contain shrink-0"
                    />
                  )}
                  <span className="hidden sm:inline">{tool.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
