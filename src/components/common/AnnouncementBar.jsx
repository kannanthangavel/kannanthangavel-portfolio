import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const PAGE_THEMES = {
  home: {
    accent: '#0AE448',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(10, 228, 72, 0.14) 0%, rgba(10, 228, 72, 0.04) 60%, rgba(10, 228, 72, 0.1) 100%)',
    borderColor: 'rgba(10, 228, 72, 0.3)',
  },
  about: {
    accent: '#00BAE2',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(0, 186, 226, 0.15) 0%, rgba(0, 186, 226, 0.04) 60%, rgba(0, 186, 226, 0.11) 100%)',
    borderColor: 'rgba(0, 186, 226, 0.32)',
  },
  projects: {
    accent: '#FF8709',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(255, 135, 9, 0.16) 0%, rgba(255, 135, 9, 0.04) 60%, rgba(255, 135, 9, 0.11) 100%)',
    borderColor: 'rgba(255, 135, 9, 0.32)',
  },
  resume: {
    accent: '#F100CB',
    ctaText: '#FFFFFF',
    barBg: 'linear-gradient(90deg, rgba(241, 0, 203, 0.14) 0%, rgba(241, 0, 203, 0.04) 60%, rgba(241, 0, 203, 0.1) 100%)',
    borderColor: 'rgba(241, 0, 203, 0.32)',
  },
  contact: {
    accent: '#0AE448',
    ctaText: '#0E100F',
    barBg: 'linear-gradient(90deg, rgba(10, 228, 72, 0.14) 0%, rgba(0, 186, 226, 0.07) 60%, rgba(10, 228, 72, 0.11) 100%)',
    borderColor: 'rgba(10, 228, 72, 0.32)',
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
  const prefersReducedMotion = useReducedMotion()
  const theme = getRouteTheme(pathname)

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { y: -8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform' }
      )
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
      <div className="portfolio-container relative z-10 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            style={{
              backgroundColor: theme.accent,
              boxShadow: `0 0 8px ${theme.accent}`,
            }}
            className="w-2 h-2 rounded-full shrink-0 transition-colors duration-500"
          />
          <span className="font-medium text-[#FFFCE1] tracking-tight truncate">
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
