import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'
import { ProjectVisualPreview } from '../case-study/ProjectVisualPreview'
import { TiltedCard } from '../motion/ReactBitsCards'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const HERO_CASES = PROJECTS_DATA.slice(0, 3)

export function HeroShowcaseStage() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const visualWrapRef = useRef(null)
  const progressRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const activeProject = HERO_CASES[activeIdx] || HERO_CASES[0]

  useEffect(() => {
    if (paused || prefersReducedMotion) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_CASES.length)
    }, 4600)
    return () => clearInterval(timer)
  }, [paused, prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || !visualWrapRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        visualWrapRef.current,
        { opacity: 0.45, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      )
    }, visualWrapRef)
    return () => ctx.revert()
  }, [activeIdx, prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || !progressRef.current) return undefined
    gsap.killTweensOf(progressRef.current)
    if (paused) {
      gsap.set(progressRef.current, { scaleX: 1, opacity: 0.45 })
      return undefined
    }
    const tween = gsap.fromTo(
      progressRef.current,
      { scaleX: 0, opacity: 0.9 },
      { scaleX: 1, opacity: 0.9, duration: 4.5, ease: 'none' }
    )
    return () => tween.kill()
  }, [activeIdx, paused, prefersReducedMotion])

  return (
    <TiltedCard maxTilt={3.5} scaleOnHover={1.012} className="rounded-[24px]">
      <div
        data-hero-visual
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-[24px] border border-[#42433D]/75 bg-[#121514] p-4 sm:p-5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.45)]"
      >
      {/* Subtle Live Cycle Indicator Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#42433D]/35"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#0AE448] to-[#00BAE2]"
        />
      </div>

      {/* Interactive Top Selector Tabs */}
      <div className="flex items-center justify-between gap-2 mb-3.5 pt-1">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#BBBAA6]">
          Selected Case Preview
        </span>
        <div role="tablist" aria-label="Featured Hero Case Studies" className="flex items-center gap-1.5">
          {HERO_CASES.map((proj, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`pill-btn rounded-full px-2.5 py-1 text-[11px] font-mono font-semibold cursor-pointer border transition-colors ${
                  isActive
                    ? 'bg-[#0AE448] text-[#0E100F] border-[#0AE448]'
                    : 'bg-[#0E100F] text-[#BBBAA6] border-[#42433D]/70 hover:text-[#FFFCE1]'
                }`}
              >
                {proj.number}
              </button>
            )
          })}
        </div>
      </div>

      {/* Live Preview Canvas */}
      <Link
        to={activeProject.to}
        data-cursor="project"
        className="project-card-group block rounded-[18px] focus-visible:outline-none"
      >
        <div
          ref={visualWrapRef}
          className="project-thumb-wrap rounded-[18px] overflow-hidden border border-[#42433D]/60 bg-[#0E100F] aspect-[1256/844] flex items-center justify-center"
        >
          <ProjectVisualPreview project={activeProject} contain />
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#00BAE2] truncate">
              {activeProject.category} · {activeProject.year}
            </p>
            <h2 className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#FFFCE1] group-hover:text-[#0AE448] transition-colors truncate">
              {activeProject.title}
            </h2>
            <p className="mt-1 text-xs text-[#BBBAA6] line-clamp-2 leading-relaxed">
              {activeProject.description}
            </p>
          </div>
          <span className="mt-1 w-8 h-8 rounded-full border border-[#42433D] bg-[#0E100F] flex items-center justify-center text-[#0AE448] shrink-0 group-hover:border-[#0AE448] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </div>
    </TiltedCard>
  )
}
