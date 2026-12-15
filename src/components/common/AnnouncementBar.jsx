import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SITE_META } from '../../data/navigation'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function AnnouncementBar() {
  const barRef = useRef(null)
  const textRef = useRef(null)
  const ctaRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        barRef.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform' }
      )
      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          { x: -10, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.42, clearProps: 'transform' },
          '-=0.25'
        )
      }
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { x: 10, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, clearProps: 'transform' },
          '-=0.28'
        )
      }
    }, barRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div
      ref={barRef}
      className="relative w-full bg-[#111413]/95 border-b border-[#42433D]/55 py-2.5 px-4 text-xs sm:text-[13px] backdrop-blur-md"
    >
      <div className="portfolio-container flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5">
        <div ref={textRef} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
          <span className="inline-flex items-center gap-2 text-[#FFFCE1] font-medium">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#0AE448] availability-pulse shrink-0"
            />
            <span>{SITE_META.announcementLead}</span>
          </span>
          <span className="text-[#BBBAA6]">{SITE_META.announcementText}</span>
        </div>

        <Link
          ref={ctaRef}
          to="/contact"
          className="group nav-underline inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-[#0AE448] hover:text-[#A6EFFF] transition-colors shrink-0"
        >
          <span>LET&apos;S TALK</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
