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
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' }
      )
      if (itemRef.current) {
        gsap.fromTo(
          itemRef.current,
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, delay: 0.12, ease: 'expo.out', clearProps: 'transform' }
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
      {/* Subtle diagonal glass light shimmer */}
      <div
        aria-hidden="true"
        className="announcement-sheen pointer-events-none absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-[#0AE448]/14 to-transparent"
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
          className="group inline-flex items-center gap-1.5 rounded-full border border-[#0AE448]/45 bg-[#0AE448]/10 px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#0AE448] hover:bg-[#0AE448] hover:text-[#0E100F] transition-colors shrink-0"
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
