import { useEffect, useRef, useState } from 'react'
import { PROFILE_DATA } from '../../data/profile'
import { HOME_JOURNEY_TIMELINE } from '../../data/experience'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { AmbientBackground } from '../motion/BackgroundSystem'

export function JourneyTimeline() {
  const containerRef = useRef(null)
  const spineFillRef = useRef(null)
  const rowRefs = useRef([])
  const lockTimerRef = useRef(null)
  const isManualJumpingRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove } = useSpotlight()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      if (spineFillRef.current) {
        gsap.fromTo(
          spineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.45,
            },
          }
        )
      }

      rowRefs.current.forEach((row) => {
        if (!row) return
        const yearEl = row.querySelector('[data-timeline-year]')
        const cardEl = row.querySelector('[data-timeline-card]')

        gsap.fromTo(
          [yearEl, cardEl].filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 96%',
              once: true,
            },
          }
        )
      })

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 65%',
        end: 'bottom 35%',
        onUpdate: () => {
          if (isManualJumpingRef.current) return
          const targetY = window.innerHeight * 0.35
          let closestIdx = 0
          let closestDist = Infinity

          rowRefs.current.forEach((row, idx) => {
            if (!row) return
            const rect = row.getBoundingClientRect()
            const center = rect.top + rect.height / 2
            const dist = Math.abs(center - targetY)
            if (dist < closestDist) {
              closestDist = dist
              closestIdx = idx
            }
          })

          setActiveIndex(closestIdx)
        },
      })
    }, containerRef)

    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current)
      ctx.revert()
    }
  }, [prefersReducedMotion])

  const jumpToMilestone = (idx) => {
    setActiveIndex(idx)
    const target = rowRefs.current[idx]
    if (!target) return

    isManualJumpingRef.current = true
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current)
    lockTimerRef.current = setTimeout(() => {
      isManualJumpingRef.current = false
    }, 1100)

    const targetOffset = -Math.round(window.innerHeight * 0.28)
    if (window.__portfolioLenis) {
      window.__portfolioLenis.scrollTo(target, {
        offset: targetOffset,
        onComplete: () => {
          setActiveIndex(idx)
          setTimeout(() => {
            isManualJumpingRef.current = false
          }, 150)
        },
      })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      onMouseMove={onMouseMove}
      className="spotlight-surface relative overflow-hidden py-20 md:py-28 bg-[#0E100F]"
      aria-labelledby="home-journey-heading"
    >
      <AmbientBackground variant="timeline" showGrain spotlight />
      <div className="portfolio-container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-2">
            {PROFILE_DATA.journeyIntro.eyebrow}
          </p>
          <h2
            id="home-journey-heading"
            className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFCE1]"
          >
            {PROFILE_DATA.journeyIntro.headline}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
            {PROFILE_DATA.journeyIntro.body}
          </p>
        </div>

        {/* Interactive Quick-Jump Year Pills */}
        <div
          role="tablist"
          aria-label="Timeline years"
          className="flex flex-wrap items-center justify-center gap-2 mb-14"
        >
          {HOME_JOURNEY_TIMELINE.map((entry, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={entry.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => jumpToMilestone(idx)}
                className={`pill-btn rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer border transition-colors ${
                  isActive
                    ? 'bg-[#0AE448] text-[#0E100F] border-[#0AE448] shadow-[0_0_20px_rgba(10,228,72,0.25)]'
                    : 'bg-[#141716] text-[#BBBAA6] border-[#42433D] hover:border-[#00BAE2] hover:text-[#FFFCE1]'
                }`}
              >
                {entry.year}
              </button>
            )
          })}
        </div>

        {/* Progressive Animated Spine + Milestones */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Background Spine Track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[138px] md:left-[166px] top-4 bottom-4 w-[2px] bg-[#42433D]/55 rounded-full"
          />
          {/* Scroll-Scrubbed Active Spine Fill */}
          <div
            ref={spineFillRef}
            aria-hidden="true"
            className="hidden sm:block absolute left-[138px] md:left-[166px] top-4 bottom-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#0AE448] via-[#00BAE2] to-[#0AE448]"
          />

          <div className="space-y-8 md:space-y-10">
            {HOME_JOURNEY_TIMELINE.map((entry, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={entry.year}
                  ref={(el) => {
                    rowRefs.current[idx] = el
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start pl-5 sm:pl-0 border-l-2 border-[#0AE448]/50 sm:border-l-0"
                >
                  {/* Year */}
                  <div
                    data-timeline-year
                    className="sm:col-span-3 flex items-center sm:justify-start"
                  >
                    <span
                      className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-[#0AE448]' : 'text-[#FFFCE1]/75'
                      }`}
                    >
                      {entry.year}
                    </span>
                  </div>

                  {/* Animated Node Dot on Spine */}
                  <span
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-[131px] md:left-[159px] top-3.5 w-4 h-4 rounded-full items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-[#0AE448] scale-110 shadow-[0_0_16px_rgba(10,228,72,0.8)]'
                        : 'bg-[#141716] border-2 border-[#42433D]'
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0E100F]" />
                    )}
                  </span>

                  {/* Milestone Content Card */}
                  <div
                    data-timeline-card
                    className={`sm:col-span-9 sm:pl-6 rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${
                      isActive
                        ? 'border-[#0AE448]/60 bg-[#141716] shadow-[0_0_28px_rgba(10,228,72,0.08)]'
                        : 'border-[#42433D]/60 bg-[#121514] hover:border-[#42433D]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                        {entry.title}
                      </h3>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-[#0AE448]/15 text-[#0AE448]'
                            : 'bg-[#0E100F] border border-[#42433D]/60 text-[#BBBAA6]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
