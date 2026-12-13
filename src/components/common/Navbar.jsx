import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../../data/navigation'
import { BrandLogo } from './BrandLogo'

const LETS_BUILD_MAILTO = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
  "Let's Build — Project / Role Inquiry"
)}`

export function Navbar({ forceProjectsActive = false }) {
  const [openForPath, setOpenForPath] = useState(null)
  const location = useLocation()
  const mobileOpen = openForPath === location.pathname

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-[#0E100F]/88 backdrop-blur-md border-b border-[#42433D]/40">
      <nav
        aria-label="Primary Navigation"
        className="portfolio-container h-[72px] flex items-center justify-between gap-4"
      >
        <BrandLogo />

        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((item) => {
            const isProjectsCaseStudy =
              forceProjectsActive && item.to === '/projects'
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-sm font-medium transition-colors duration-200 ${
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
                          className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#0AE448] shadow-[0_0_10px_rgba(10,228,72,0.8)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={LETS_BUILD_MAILTO}
            className="hidden sm:inline-flex pill-btn items-center justify-center rounded-full border border-[#42433D] bg-[#0E100F] px-5 py-2 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
          >
            Let&apos;s Build
          </a>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) =>
                prev === location.pathname ? null : location.pathname
              )
            }
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#42433D] text-[#FFFCE1] hover:border-[#0AE448]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#42433D]/50 bg-[#0E100F] px-5 py-5">
          <ul className="flex flex-col gap-3">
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
