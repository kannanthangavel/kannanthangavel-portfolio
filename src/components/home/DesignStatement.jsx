import { useEffect, useRef } from 'react'
import { PROFILE_DATA } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { AmbientBackground } from '../motion/BackgroundSystem'

export function DesignStatement() {
  const sectionRef = useRef(null)
  const pinStageRef = useRef(null)
  const textLayerRef = useRef(null)
  const patternLayerRef = useRef(null)
  const lineRefs = useRef([])
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove: handleSpotlightMove } = useSpotlight()

  const lines = PROFILE_DATA.statementSequence

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const items = lineRefs.current.filter(Boolean)
      if (!items.length || !pinStageRef.current) return undefined

      gsap.set(items[0], { opacity: 1, y: 0, scale: 1 })
      gsap.set(items.slice(1), { opacity: 0, y: 40, scale: 0.96 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStageRef.current,
          start: 'top 76px',
          end: `+=${items.length * 290}`,
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
        },
      })

      if (patternLayerRef.current) {
        tl.to(
          patternLayerRef.current,
          { yPercent: -10, scale: 1.04, ease: 'none', duration: items.length * 0.65 },
          0
        )
      }

      tl.to({}, { duration: 0.22 }, 0)

      items.slice(1).forEach((nextEl, idx) => {
        const currentEl = items[idx]
        const stepPos = 0.25 + idx * 0.62
        tl.to(
          currentEl,
          {
            opacity: 0,
            y: -38,
            scale: 0.97,
            duration: 0.24,
            ease: 'power2.in',
          },
          stepPos
        ).to(
          nextEl,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power3.out',
          },
          stepPos + 0.16
        )
      })

      return () => {
        ScrollTrigger.refresh()
      }
    })

    mm.add('(max-width: 767px)', () => {
      const items = lineRefs.current.filter(Boolean)
      gsap.set(items, { clearProps: 'all' })
      items.forEach((el, idx) => {
        if (idx === 0) return
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        )
      })
    })

    return () => mm.revert()
  }, [prefersReducedMotion, lines.length])

  const handlePointerMove = (e) => {
    handleSpotlightMove(e)
    if (prefersReducedMotion || !textLayerRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return

    const rect = e.currentTarget.getBoundingClientRect()
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 14

    gsap.to(textLayerRef.current, {
      x: offsetX,
      y: offsetY,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handlePointerLeave = () => {
    if (!textLayerRef.current) return
    gsap.to(textLayerRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="Personal Story"
      className="spotlight-surface relative overflow-hidden bg-[#0E100F] py-14 md:py-0"
    >
      <div
        ref={patternLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <AmbientBackground variant="story" pattern="dots" showGrain spotlight />
      </div>

      <div
        ref={pinStageRef}
        className="portfolio-container relative z-10 md:min-h-[calc(100vh-76px)] flex flex-col items-center justify-center py-16 md:py-12"
      >
        <div
          ref={textLayerRef}
          className={`w-full max-w-4xl mx-auto text-center ${
            prefersReducedMotion
              ? 'space-y-12'
              : 'space-y-16 md:space-y-0 md:grid md:place-items-center'
          }`}
        >
          {lines.map((sentence, idx) => {
            const isLast = idx === lines.length - 1

            return (
              <p
                key={sentence}
                ref={(el) => {
                  lineRefs.current[idx] = el
                }}
                className={`font-display text-2xl sm:text-4xl lg:text-[46px] font-medium leading-[1.2] tracking-tight ${
                  !prefersReducedMotion ? 'md:col-start-1 md:row-start-1' : ''
                } ${isLast ? 'text-[#0AE448]' : 'text-[#FFFCE1]'}`}
              >
                {sentence}
              </p>
            )
          })}
        </div>
      </div>
    </section>
  )
}
