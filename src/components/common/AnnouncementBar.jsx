import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Maps each core page route to one of the portfolio's four brand accent colors:
 * Home (/) -> Green (#0AE448)
 * About (/about) -> Cyan (#00BAE2)
 * Projects & Case Studies (/projects*) -> Orange (#FF8709)
 * Resume (/resume) -> Pink (#F100CB)
 * Contact (/contact) -> Emerald/Cyan blend (#0AE448)
 */
const PAGE_THEMES = {
  home: {
    accent: '#0AE448',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(10, 228, 72, 0.16) 0%, rgba(10, 228, 72, 0.05) 60%, rgba(10, 228, 72, 0.12) 100%)',
    borderColor: 'rgba(10, 228, 72, 0.35)',
    sheen: 'rgba(10, 228, 72, 0.18)',
  },
  about: {
    accent: '#00BAE2',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(0, 186, 226, 0.18) 0%, rgba(0, 186, 226, 0.05) 60%, rgba(0, 186, 226, 0.14) 100%)',
    borderColor: 'rgba(0, 186, 226, 0.38)',
    sheen: 'rgba(0, 186, 226, 0.2)',
  },
  projects: {
    accent: '#FF8709',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(255, 135, 9, 0.18) 0%, rgba(255, 135, 9, 0.05) 60%, rgba(255, 135, 9, 0.14) 100%)',
    borderColor: 'rgba(255, 135, 9, 0.38)',
    sheen: 'rgba(255, 135, 9, 0.2)',
  },
  resume: {
    accent: '#F100CB',
    ctaText: '#FFFFFF',
    barBg: 'linear-gradient(90deg, rgba(241, 0, 203, 0.16) 0%, rgba(241, 0, 203, 0.05) 60%, rgba(241, 0, 203, 0.12) 100%)',
    borderColor: 'rgba(241, 0, 203, 0.38)',
    sheen: 'rgba(241, 0, 203, 0.2)',
  },
  contact: {
    accent: '#0AE448',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(10, 228, 72, 0.16) 0%, rgba(0, 186, 226, 0.09) 60%, rgba(10, 228, 72, 0.14) 100%)',
    borderColor: 'rgba(10, 228, 72, 0.38)',
    sheen: 'rgba(0, 186, 226, 0.18)',
  },
}

function getRouteTheme(pathname) {
  if (pathname.startsWith('/about')) return PAGE_THEMES.about
  if (pathname.startsWith('/projects')) return PAGE_THEMES.projects
  if (pathname.startsWith('/resume')) return PAGE_THEMES.resume
  if (pathname.startsWith('/contact')) return PAGE_THEMES.contact
  return PAGE_THEMES.home
}

export function AnnouncementBar() {
  const { pathname } = useLocation()
  const barRef = useRef(null)
  const itemRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const theme = getRouteTheme(pathname)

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
      style={{
        backgroundImage: theme.barBg,
        borderColor: theme.borderColor,
      }}
      className="relative overflow-hidden w-full bg-[#111413]/95 border-b py-2 px-4 text-xs sm:text-[13px] backdrop-blur-md transition-[border-color,background-color] duration-500"
    >
      <div
        aria-hidden="true"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.sheen} 50%, transparent 100%)`,
        }}
        className="announcement-sheen pointer-events-none absolute inset-y-0 w-40"
      />

      <div
        ref={itemRef}
        className="portfolio-container relative z-10 flex items-center justify-center sm:justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            style={{
              backgroundColor: theme.accent,
              boxShadow: `0 0 10px ${theme.accent}`,
            }}
            className="w-2 h-2 rounded-full shrink-0 transition-colors duration-500"
          />
          <span className="font-medium text-[#FFFCE1] tracking-tight">
            Available for New Opportunities
          </span>
        </div>

        <Link
          to="/contact"
          style={{
            backgroundColor: theme.accent,
            color: theme.ctaText,
          }}
          className="group inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold tracking-wider hover:brightness-110 transition-all duration-300 shrink-0"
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
