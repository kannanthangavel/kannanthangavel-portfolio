import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Code2,
  Compass,
  Copy,
  Layers,
  MousePointerClick,
  Play,
  Sparkles,
} from 'lucide-react'
import { SKILLS_GROUPS } from '../../data/skills'
import { PROFILE_DATA } from '../../data/profile'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { AmbientBackground } from '../motion/BackgroundSystem'

const DOMAIN_META = [
  {
    id: 'ux',
    number: '01',
    accent: '#0AE448',
    icon: Compass,
    focus: 'Framing real human hesitation before choosing UI patterns.',
    deliverables: ['Task Flow Architecture', 'Friction Audits', 'Progressive Onboarding'],
    linkedTools: ['Figma', 'FigJam', 'Notion'],
  },
  {
    id: 'ui',
    number: '02',
    accent: '#00BAE2',
    icon: Layers,
    focus: 'Disciplined typography, grid hierarchy, and responsive clarity.',
    deliverables: ['Design Tokens', 'Component Variants', 'Dark & Light Contrast'],
    linkedTools: ['Figma', 'Adobe XD', 'Adobe Illustrator'],
  },
  {
    id: 'proto',
    number: '03',
    accent: '#FF8709',
    icon: MousePointerClick,
    focus: 'Testing flows, state changes, and plain-language microcopy early.',
    deliverables: ['Interactive Figma Flows', 'Control Feedback', 'UX Writing'],
    linkedTools: ['Figma', 'FigJam', 'Adobe XD'],
  },
  {
    id: 'tech',
    number: '04',
    accent: '#F100CB',
    icon: Code2,
    focus: 'Practical engineering handoff in HTML, CSS, React, and Tailwind.',
    deliverables: ['Clean Spec Sheets', 'Responsive States', 'Production Alignment'],
    linkedTools: ['Figma', 'Notion'],
  },
]

const TOOL_ACCENTS = {
  Figma: { color: '#F24E1E', note: 'Primary workspace for component systems, auto-layout & interactive flows.' },
  FigJam: { color: '#A259FF', note: 'User journey mapping, stakeholder workshops & problem framing boards.' },
  'Adobe XD': { color: '#FF61F6', note: 'Rapid interface layout validation and screen linking workflows.' },
  'Adobe Photoshop': { color: '#31A8FF', note: 'Device mockup compositing, image retouching & presentation frames.' },
  'Adobe Illustrator': { color: '#FF9A00', note: 'Crisp vector marks, brand symbols, banners & scalable SVGs.' },
  Notion: { color: '#94A3B8', note: 'Research notes, UX copy documentation, sprint trackers & project briefs.' },
}

const UX_MODES = {
  simplified: {
    label: 'Simplified Flow',
    summary: 'Grouped filters + progressive disclosure cut decision hesitation.',
    steps: [
      { id: '01', title: 'Clear Entry', status: 'Direct role context' },
      { id: '02', title: 'Focused Intent', status: 'Domain-first filters' },
      { id: '03', title: 'Confident Action', status: 'Single clear CTA' },
    ],
  },
  raw: {
    label: 'Before Audit',
    summary: 'Fragmented choices force repeated back-navigation before trust is built.',
    steps: [
      { id: '01', title: 'Dense Menu', status: 'Too many paths' },
      { id: '02', title: 'Hidden Constraints', status: 'Mid-flow drop' },
      { id: '03', title: 'Unclear Next Step', status: 'Hesitation point' },
    ],
  },
}

const SCALE_MODES = {
  editorial: { label: 'Editorial', titleSize: '20px', tracking: '-0.02em', radius: '24px', ratio: '1.33x' },
  balanced: { label: 'Balanced', titleSize: '17px', tracking: '-0.01em', radius: '16px', ratio: '1.25x' },
  compact: { label: 'Dense UI', titleSize: '15px', tracking: '0em', radius: '10px', ratio: '1.15x' },
}

const SPEC_SNIPPETS = {
  tailwind: `rounded-[24px] border border-[#42433D]/80 bg-[#141716] tracking-tight leading-[1.15]`,
  gsap: `gsap.fromTo(el, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' })`,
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

function InteractiveSandbox({ domainIdx, accent }) {
  const [uxMode, setUxMode] = useState('simplified')
  const [selectedStep, setSelectedStep] = useState(0)
  const [scaleKey, setScaleKey] = useState('editorial')
  const [protoState, setProtoState] = useState(true)
  const [easeName, setEaseName] = useState('expo.out')
  const [specTab, setSpecTab] = useState('tailwind')
  const [copiedSpec, setCopiedSpec] = useState(false)
  const puckRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const runMotionPreview = (targetEase = easeName) => {
    setEaseName(targetEase)
    if (prefersReducedMotion || !puckRef.current) return
    gsap.fromTo(
      puckRef.current,
      { xPercent: 0 },
      { xPercent: 215, duration: 0.72, ease: targetEase, yoyo: true, repeat: 1 }
    )
  }

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard?.writeText(SPEC_SNIPPETS[specTab])
      setCopiedSpec(true)
      setTimeout(() => setCopiedSpec(false), 1800)
    } catch {
      setCopiedSpec(true)
      setTimeout(() => setCopiedSpec(false), 1800)
    }
  }

  if (domainIdx === 0) {
    const mode = UX_MODES[uxMode]
    const activeStep = mode.steps[selectedStep] || mode.steps[0]
    return (
      <div className="rounded-2xl border border-[#42433D]/75 bg-[#0E100F] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#BBBAA6]">
            Interactive Flow Audit
          </span>
          <div className="inline-flex rounded-full border border-[#42433D]/80 bg-[#141716] p-0.5">
            {Object.entries(UX_MODES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setUxMode(key)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold cursor-pointer transition-colors ${
                  uxMode === key
                    ? 'bg-[#0AE448] text-[#0E100F]'
                    : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {mode.steps.map((step, i) => {
            const focused = i === selectedStep
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setSelectedStep(i)}
                className={`rounded-xl border px-2.5 py-2.5 text-left cursor-pointer transition-all ${
                  focused
                    ? 'border-[#0AE448] bg-[#141716]'
                    : 'border-[#42433D]/65 bg-[#121514] hover:border-[#42433D]'
                }`}
              >
                <span
                  className="block w-full h-1 rounded-full mb-2 transition-colors"
                  style={{
                    backgroundColor:
                      uxMode === 'raw' ? '#FF8709' : focused ? accent : '#42433D',
                  }}
                />
                <span className="font-mono text-[9px] text-[#BBBAA6] block">{step.id}</span>
                <span className="text-[11px] font-semibold text-[#FFFCE1] block truncate">
                  {step.title}
                </span>
              </button>
            )
          })}
        </div>

        <p className="text-[11px] text-[#BBBAA6]">
          <span className="font-semibold text-[#FFFCE1]">{activeStep.title}:</span>{' '}
          {activeStep.status} — {mode.summary}
        </p>
      </div>
    )
  }

  if (domainIdx === 1) {
    const scale = SCALE_MODES[scaleKey]
    return (
      <div className="rounded-2xl border border-[#42433D]/75 bg-[#0E100F] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#BBBAA6]">
            Live Type &amp; Token Scale
          </span>
          <div className="inline-flex rounded-full border border-[#42433D]/80 bg-[#141716] p-0.5">
            {Object.entries(SCALE_MODES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setScaleKey(key)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold cursor-pointer transition-colors ${
                  scaleKey === key
                    ? 'bg-[#00BAE2] text-[#0E100F]'
                    : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{ borderRadius: scale.radius }}
          className="border border-[#42433D]/75 bg-[#141716] p-3.5 flex items-center justify-between gap-3 transition-all duration-300"
        >
          <div>
            <p
              style={{ fontSize: scale.titleSize, letterSpacing: scale.tracking }}
              className="font-display font-semibold text-[#FFFCE1] leading-tight transition-all duration-300"
            >
              PP Mori Hierarchy
            </p>
            <p className="text-[11px] text-[#BBBAA6] mt-0.5">
              Geist · Radius {scale.radius} · Scale {scale.ratio}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {['#0AE448', '#00BAE2', '#FF8709', '#F100CB'].map((swatch) => (
              <span
                key={swatch}
                className="w-3.5 h-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: swatch }}
                title={swatch}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (domainIdx === 2) {
    return (
      <div className="rounded-2xl border border-[#42433D]/75 bg-[#0E100F] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#BBBAA6]">
            GSAP Easing &amp; State Lab
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {['expo.out', 'power3.out', 'back.out(1.7)'].map((ease) => (
              <button
                key={ease}
                type="button"
                onClick={() => runMotionPreview(ease)}
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono cursor-pointer transition-colors ${
                  easeName === ease
                    ? 'border-[#FF8709] bg-[#FF8709]/15 text-[#FF8709]'
                    : 'border-[#42433D]/70 text-[#BBBAA6] hover:text-[#FFFCE1]'
                }`}
              >
                {ease.split('(')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#141716] border border-[#42433D]/70 p-3 flex items-center justify-between gap-3">
          <div className="relative flex-1 h-7 rounded-full bg-[#0E100F] border border-[#42433D]/60 p-1 flex items-center overflow-hidden">
            <div
              ref={puckRef}
              className="w-16 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-[#0E100F]"
              style={{ backgroundColor: accent }}
            >
              GSAP
            </div>
          </div>

          <button
            type="button"
            onClick={() => runMotionPreview(easeName)}
            className="pill-btn rounded-full border border-[#42433D] bg-[#0E100F] px-3 py-1 text-[10px] font-semibold text-[#FFFCE1] hover:border-[#FF8709] inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Play className="w-2.5 h-2.5" aria-hidden="true" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={() => setProtoState((p) => !p)}
            className={`pill-btn rounded-full px-3 py-1 text-[10px] font-semibold cursor-pointer inline-flex items-center gap-1 shrink-0 ${
              protoState
                ? 'bg-[#0AE448] text-[#0E100F]'
                : 'border border-[#42433D] bg-[#0E100F] text-[#FFFCE1]'
            }`}
          >
            {protoState && <Check className="w-2.5 h-2.5" aria-hidden="true" />}
            <span>{protoState ? 'Active' : 'Toggle'}</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-[#42433D]/75 bg-[#0E100F] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-[#42433D]/80 bg-[#141716] p-0.5">
          {[
            { id: 'tailwind', label: 'Tailwind Classes' },
            { id: 'gsap', label: 'GSAP Trigger' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSpecTab(tab.id)}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold cursor-pointer transition-colors ${
                specTab === tab.id
                  ? 'bg-[#F100CB] text-white'
                  : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopySpec}
          className="inline-flex items-center gap-1 rounded-full border border-[#42433D] bg-[#141716] px-2.5 py-0.5 text-[10px] font-mono text-[#FFFCE1] hover:border-[#0AE448] cursor-pointer"
        >
          {copiedSpec ? <Check className="w-2.5 h-2.5 text-[#0AE448]" /> : <Copy className="w-2.5 h-2.5" />}
          <span>{copiedSpec ? 'Copied' : 'Copy Spec'}</span>
        </button>
      </div>

      <pre className="rounded-xl bg-[#141716] border border-[#42433D]/70 p-3 font-mono text-[10px] sm:text-[11px] text-[#BBBAA6] overflow-x-auto leading-relaxed">
        {SPEC_SNIPPETS[specTab]}
      </pre>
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
  const { onMouseMove } = useSpotlight()

  const group = SKILLS_GROUPS[activeIdx] || SKILLS_GROUPS[0]
  const meta = DOMAIN_META[activeIdx] || DOMAIN_META[0]
  const ActiveIcon = meta.icon
  const activeTool = PROFILE_DATA.tools[activeToolIdx] || PROFILE_DATA.tools[0]
  const activeToolMeta = TOOL_ACCENTS[activeTool.name] || {
    color: '#0AE448',
    note: activeTool.role,
  }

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

  useEffect(() => {
    if (prefersReducedMotion || !panelRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.5, y: 8 },
        { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
      )
    }, panelRef)
    return () => ctx.revert()
  }, [activeIdx, prefersReducedMotion])

  return (
    <section
      ref={containerRef}
      onMouseMove={onMouseMove}
      className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
      aria-labelledby={`skills-heading-${variant}`}
    >
      <AmbientBackground variant="skills" showGrid spotlight />

      <div className="portfolio-container relative z-10">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
              <SparkleGlyph color={meta.accent} spinRef={starRef} />
              <span>
                {variant === 'about'
                  ? 'Capabilities & Interactive Lab'
                  : PROFILE_DATA.skillsSection.eyebrow}
              </span>
            </div>
            <h2
              id={`skills-heading-${variant}`}
              className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
            >
              {variant === 'about'
                ? 'Core design capabilities & interactive craft.'
                : PROFILE_DATA.skillsSection.headline}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#BBBAA6] max-w-md leading-relaxed">
            Switch between disciplines to test live UX flows, type scales, GSAP easing curves, and inspect the primary toolstack.
          </p>
        </div>

        {/* Interactive Noise-Gradient Cockpit */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Domain Selector */}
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
              const linked = d.linkedTools.includes(activeTool.name)
              return (
                <button
                  key={g.category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  style={
                    isSelected
                      ? {
                          borderColor: d.accent,
                          boxShadow: `0 12px 32px -12px ${d.accent}35`,
                        }
                      : undefined
                  }
                  className={`glow-card relative overflow-hidden text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#141716]'
                      : 'bg-[#121514] border-[#42433D]/65 hover:border-[#42433D]'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1"
                      style={{ backgroundColor: d.accent }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          color: d.accent,
                          backgroundColor: `${d.accent}1A`,
                        }}
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#BBBAA6]">
                            {d.number}
                          </span>
                          {linked && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#0AE448]/12 px-2 py-0.2 text-[9px] font-mono font-medium text-[#0AE448]">
                              Uses {activeTool.name}
                            </span>
                          )}
                        </div>
                        <span className="font-display text-sm sm:text-base font-semibold text-[#FFFCE1]">
                          {g.category}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[#BBBAA6] shrink-0">
                      {g.items.length} skills
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Playable Craft Sandbox */}
          <div data-parallax-y="14" className="lg:col-span-7">
            <div
              ref={panelRef}
              data-scale-in
              style={{
                borderColor: `${meta.accent}48`,
              }}
              className="relative overflow-hidden h-full rounded-[24px] border bg-[#141716] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-25 transition-colors duration-500"
                style={{ backgroundColor: meta.accent }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.045]"
              />

              <div className="relative z-10">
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

              <div className="relative z-10 space-y-4">
                <InteractiveSandbox domainIdx={activeIdx} accent={meta.accent} />

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#BBBAA6]">
                  <span className="font-mono uppercase tracking-wider text-[#FFFCE1]">
                    Key Outputs:
                  </span>
                  {meta.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-[#0E100F] border border-[#42433D]/60 px-2.5 py-0.5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upgraded Primary Toolset Workflow Grid */}
        <div
          data-reveal
          className="relative overflow-hidden mt-6 rounded-[24px] border border-[#42433D]/75 bg-[#121514] p-5 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.04]"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-lg">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#00BAE2]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Primary Toolset · {activeTool.role}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                {activeTool.name}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                {activeToolMeta.note}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 w-full lg:w-auto">
              {PROFILE_DATA.tools.map((tool, tIdx) => {
                const active = tIdx === activeToolIdx
                const tMeta = TOOL_ACCENTS[tool.name] || { color: '#0AE448' }
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setActiveToolIdx(tIdx)}
                    onMouseEnter={() => setActiveToolIdx(tIdx)}
                    aria-label={`${tool.name}: ${tool.role}`}
                    style={
                      active
                        ? {
                            borderColor: tMeta.color,
                            boxShadow: `0 8px 22px -10px ${tMeta.color}65`,
                          }
                        : undefined
                    }
                    className={`pill-btn relative overflow-hidden rounded-2xl border px-3 py-3 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-all ${
                      active
                        ? 'bg-[#141716] text-[#FFFCE1] -translate-y-0.5'
                        : 'border-[#42433D]/70 bg-[#0E100F] text-[#BBBAA6] hover:text-[#FFFCE1]'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                        style={{ backgroundColor: tMeta.color }}
                      />
                    )}
                    {tool.iconSrc && (
                      <img
                        src={tool.iconSrc}
                        alt=""
                        className="w-6 h-6 object-contain shrink-0"
                      />
                    )}
                    <span className="text-[11px] font-medium truncate w-full">
                      {tool.name.replace('Adobe ', '')}
                    </span>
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
