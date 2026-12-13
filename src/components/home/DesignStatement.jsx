import { useEffect, useRef, useState } from 'react'
import { PROFILE_DATA } from '../../data/profile'
import { AmbientBackground } from '../motion/AmbientBackground'
import { AnimatedDivider } from '../motion/AnimatedDivider'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'

export function DesignStatement() {
  const sectionRef = useRef(null)
  const pinStageRef = useRef(null)
  const progressBarRef = useRef(null)
  const lineRefs = useRef([])
  const prefersReducedMotion = useReducedMotion()
  const [activeLine, setActiveLine] = useState(0)

  const lines = PROFILE_DATA.statementSequence
  const inDesignPhase = activeLine >= 3

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const items = lineRefs.current.filter(Boolean)
      if (!items.length || !pinStageRef.current) return undefined

      gsap.set(items[0], { opacity: 1, y: 0, scale: 1 })
      gsap.set(items.slice(1), { opacity: 0, y: 36, scale: 0.97 })

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleY: 1 / items.length })
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStageRef.current,
          start: 'top 76px',
          end: `+=${items.length * 360}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              items.length - 1,
              Math.floor(self.progress * items.length)
            )
            setActiveLine(idx)
            if (progressBarRef.current) {
              const ratio = Math.max(1 / items.length, self.progress)
              gsap.set(progressBarRef.current, { scaleY: ratio })
            }
          },
        },
      })

      tl.to({}, { duration: 0.35 })

      items.slice(1).forEach((nextEl, idx) => {
        const currentEl = items[idx]
        tl.to(currentEl, {
          opacity: 0,
          y: -24,
          scale: 0.985,
          duration: 0.32,
          ease: 'power2.in',
        })
          .to(
            nextEl,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.42,
              ease: 'power3.out',
            },
            '>'
          )
          .to({}, { duration: 0.48 })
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
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
              onEnter: () => setActiveLine(idx),
            },
          }
        )
      })
    })

    return () => mm.revert()
  }, [prefersReducedMotion, lines.length])

  return (
    <section
      ref={sectionRef}
      aria-label="Personal Story"
      className="relative overflow-hidden py-12 md:py-0"
    >
      <AmbientBackground
        variant={inDesignPhase ? 'emerald' : 'amber'}
        pattern="dots"
        className="transition-opacity duration-500"
      />

      <div
        ref={pinStageRef}
        className="portfolio-container md:min-h-[calc(100vh-76px)] flex flex-col items-center justify-center relative z-10 py-16 md:py-12"
      >
        {/* Business -> Design transition badge & 2020 marker */}
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#42433D]/75 bg-[#121514]/85 px-4 py-1.5 text-[11px] font-mono backdrop-blur-xs">
          <span className="text-[#FF8709] font-semibold">2020 · Business</span>
          <span className="w-8 h-[1.5px] bg-[#42433D] relative overflow-hidden inline-block">
            <span
              className="block h-full bg-gradient-to-r from-[#FF8709] to-[#0AE448] transition-all duration-300"
              style={{ width: `${((activeLine + 1) / lines.length) * 100}%` }}
            />
          </span>
          <span
            className={`font-semibold transition-colors duration-300 ${
              inDesignPhase ? 'text-[#0AE448]' : 'text-[#BBBAA6]'
            }`}
          >
            UI/UX Design
          </span>
        </div>

        {/* Centered 8-line editorial heading sequence */}
        <div
          className={`w-full max-w-4xl mx-auto text-center ${
            prefersReducedMotion
              ? 'space-y-12'
              : 'space-y-20 md:space-y-0 md:grid md:place-items-center md:pr-12'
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

        {/* Desktop Scroll Sequence Indicator */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col items-center gap-3 absolute right-8 top-1/2 -translate-y-1/2"
          >
            <span className="text-[11px] font-mono text-[#0AE448] tracking-wider">
              0{activeLine + 1} / 0{lines.length}
            </span>
            <div className="w-[2px] h-36 rounded-full bg-[#42433D]/60 overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#FF8709] via-[#0AE448] to-[#00BAE2]"
              />
            </div>
          </div>
        )}
      </div>

      <AnimatedDivider accent="emerald" label="Practice in Motion" />
    </section>
  )
}
