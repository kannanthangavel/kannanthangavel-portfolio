import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../../data/navigation'
import { BrandLogo } from './BrandLogo'
import { MagneticWrap } from './MagneticWrap'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const LETS_BUILD_MAILTO = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
  "Let's Build — Project / Role Inquiry"
)}`

export function Navbar({ forceProjectsActive = false, theme = 'dark', onToggleTheme }) {
  const [openForPath, setOpenForPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)
  const mobileListRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const mobileOpen = openForPath === location.pathname

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForPath(null)
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !navRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
      )
    }, navRef)
    return () => ctx.revert()
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!mobileOpen || prefersReducedMotion || !mobileListRef.current) return undefined
    const items = mobileListRef.current.querySelectorAll('li')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
      )
    }, mobileListRef)
    return () => ctx.revert()
  }, [mobileOpen, prefersReducedMotion])

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E100F]/88 backdrop-blur-lg border-b border-[#42433D]/55 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent backdrop-blur-xs border-b border-[#42433D]/20'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="portfolio-container h-[72px] flex items-center justify-between gap-4"
      >
        <BrandLogo />

        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => {
            const isProjectsCaseStudy =
              forceProjectsActive && item.to === '/projects'
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-sm font-medium transition-colors duration-200 nav-underline ${
                      isActive || isProjectsCaseStudy
                        ? 'text-[#0AE448]'
                        : 'text-[#BBBAA6] hover:text-[#FFFCE1]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {(isActive || isProjectsCaseStudy) && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#0AE448] shadow-[0_0_10px_rgba(10,228,72,0.75)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="pill-btn inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#42433D] bg-[#141716] text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}

          <MagneticWrap>
            <a
              href={LETS_BUILD_MAILTO}
              className="hidden sm:inline-flex pill-btn items-center justify-center rounded-full border border-[#42433D] bg-[#0E100F]/90 px-5 py-2 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
            >
              Let&apos;s Build
            </a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) =>
                prev === location.pathname ? null : location.pathname
              )
            }
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#42433D] text-[#FFFCE1] hover:border-[#0AE448] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#42433D]/50 bg-[#0E100F]/96 backdrop-blur-md px-5 py-5">
          <ul ref={mobileListRef} className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const isProjectsCaseStudy =
                forceProjectsActive && item.to === '/projects'
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpenForPath(null)}
                    className={({ isActive }) =>
                      `block py-2 text-base font-medium ${
                        isActive || isProjectsCaseStudy
                          ? 'text-[#0AE448]'
                          : 'text-[#BBBAA6]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            })}
            <li className="pt-2">
              <a
                href={LETS_BUILD_MAILTO}
                onClick={() => setOpenForPath(null)}
                className="inline-flex w-full items-center justify-center rounded-full border border-[#42433D] py-2.5 text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448]"
              >
                Let&apos;s Build
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
