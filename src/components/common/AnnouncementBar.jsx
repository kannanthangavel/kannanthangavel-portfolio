import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Gamepad2 } from 'lucide-react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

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

export function AnnouncementBar({ gameOpen = false, onToggleGame }) {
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
        className="portfolio-container relative z-10 flex items-center justify-between gap-3"
      >
        <div className="inline-flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            style={{
              backgroundColor: theme.accent,
              boxShadow: `0 0 10px ${theme.accent}`,
            }}
            className="w-2 h-2 rounded-full shrink-0 transition-colors duration-500"
          />
          <span className="font-medium text-[#FFFCE1] tracking-tight truncate">
            Available for New Opportunities
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Interactive Game Switch Pill */}
          {onToggleGame && (
            <button
              type="button"
              role="switch"
              aria-checked={gameOpen}
              onClick={onToggleGame}
              className="group inline-flex items-center gap-2 rounded-full border border-[#42433D]/80 bg-[#0E100F]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#FFFCE1] hover:border-[#0AE448] transition-colors cursor-pointer"
            >
              <Gamepad2
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: theme.accent }}
                aria-hidden="true"
              />
              <span className="hidden xs:inline">UX Game</span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-3.5 w-6 items-center rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: gameOpen ? theme.accent : 'rgba(66, 67, 61, 0.8)',
                }}
              >
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full bg-[#FFFCE1] shadow transition-transform duration-300 ${
                    gameOpen ? 'translate-x-3' : 'translate-x-0.5'
                  }`}
                />
              </span>
            </button>
          )}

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
    </div>
  )
}
