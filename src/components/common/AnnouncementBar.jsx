import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles } from 'lucide-react'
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
          { scale: 0.97, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, delay: 0.1, ease: 'expo.out', clearProps: 'transform' }
        )
      }
    }, barRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div
      ref={barRef}
      style={{
        background: 'linear-gradient(90deg, #0AE448 0%, #ABFF84 100%)',
      }}
      className="relative overflow-hidden w-full py-2 px-4 text-xs sm:text-[13px] text-[#0E100F]"
    >
      {/* Subtle diagonal shimmer sweep inspired by gsap.com */}
      <div
        aria-hidden="true"
        className="announcement-sheen pointer-events-none absolute inset-y-0 w-44 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      <div
        ref={itemRef}
        className="portfolio-container relative z-10 flex items-center justify-center sm:justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2 font-semibold text-[#0E100F]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="tracking-tight">Available for New Opportunities</span>
        </div>

        <Link
          to="/contact"
          className="group inline-flex items-center gap-1 rounded-full bg-[#0E100F] px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#FFFCE1] hover:bg-[#191919] transition-colors shrink-0"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-[#0AE448] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
