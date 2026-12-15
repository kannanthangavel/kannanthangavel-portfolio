import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function AnnouncementBar() {
  const barRef = useRef(null)
  const itemRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', clearProps: 'transform' }
      )
      if (itemRef.current) {
        gsap.fromTo(
          itemRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, delay: 0.08 }
        )
      }
    }, barRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div
      ref={barRef}
      className="relative overflow-hidden w-full bg-[#111413]/95 border-b border-[#42433D]/55 py-2 px-4 text-xs sm:text-[13px] backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        className="announcement-sheen pointer-events-none absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-[#0AE448]/12 to-transparent"
      />

      <div
        ref={itemRef}
        className="portfolio-container relative z-10 flex items-center justify-center sm:justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#0AE448] availability-pulse shrink-0"
          />
          <span className="font-medium text-[#FFFCE1] tracking-tight">
            Available for New Opportunities
          </span>
        </div>

        <Link
          to="/contact"
          className="group nav-underline inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-[#0AE448] transition-colors shrink-0"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
