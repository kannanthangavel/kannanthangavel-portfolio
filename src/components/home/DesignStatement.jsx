import { useEffect, useRef, useState } from 'react'
import { PROFILE_DATA } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { AmbientBackground } from '../motion/BackgroundSystem'

/**
 * Focus-Illuminated Editorial Manifesto:
 * Instead of viewport-trapping pins or borrowed sticker cards, all statements
 * remain naturally scrollable in an architectural 2-column reading sequence,
 * highlighting the active line in focus as the reader moves down the page.
 */
export function DesignStatement() {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])
  const [focusedIdx, setFocusedIdx] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove } = useSpotlight()

  const lines = PROFILE_DATA.statementSequence

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 30%',
        onUpdate: () => {
          const targetY = window.innerHeight * 0.45
          let bestIdx = 0
          let bestDist = Infinity
          itemRefs.current.forEach((el, idx) => {
            if (!el) return
            const rect = el.getBoundingClientRect()
            const mid = rect.top + rect.height / 2
            const dist = Math.abs(mid - targetY)
            if (dist < bestDist) {
              bestDist = dist
              bestIdx = idx
            }
          })
          setFocusedIdx(bestIdx)
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      aria-label="Design Perspective"
      className="spotlight-surface relative overflow-hidden py-20 md:py-28 bg-[#0E100F]"
    >
      <AmbientBackground variant="story" interactive="dots" showGrain spotlight />

      <div className="portfolio-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Editorial Anchor Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448] mb-3">
            Perspective
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1] leading-snug">
            From customer conversations to clear interface systems.
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
            Every design choice traces back to a human moment of hesitation noticed long before opening Figma.
          </p>
        </div>

        {/* Scroll-Illuminated Manifesto Lines */}
        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          {lines.map((sentence, idx) => {
            const isFocused = prefersReducedMotion || idx === focusedIdx
            const isLast = idx === lines.length - 1

            return (
              <div
                key={sentence}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                onMouseEnter={() => setFocusedIdx(idx)}
                className={`pl-5 border-l-2 transition-all duration-300 ${
                  isFocused
                    ? isLast
                      ? 'border-[#0AE448] opacity-100'
                      : 'border-[#0AE448] opacity-100'
                    : 'border-[#42433D]/45 opacity-35 hover:opacity-80'
                }`}
              >
                <p
                  className={`font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-[1.32] tracking-tight transition-colors duration-300 ${
                    isFocused && isLast ? 'text-[#0AE448]' : 'text-[#FFFCE1]'
                  }`}
                >
                  {sentence}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
