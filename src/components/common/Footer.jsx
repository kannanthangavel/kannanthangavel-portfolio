import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../../data/navigation'
import { BrandLogo } from './BrandLogo'
import { MagneticWrap } from './MagneticWrap'
import { GrainOverlay, RadialGlow } from '../motion/BackgroundSystem'

export function Footer() {
  const scrollToTop = () => {
    if (window.__portfolioLenis) {
      window.__portfolioLenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-[#42433D]/50 bg-[#0E100F] py-10 md:py-12">
      <RadialGlow color="green" position="50% 100%" opacity={0.06} />
      <GrainOverlay opacity={0.05} />

      <div className="portfolio-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8">
          <div className="space-y-2">
            <BrandLogo />
            <p className="text-[11px] text-[#0AE448] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448]" aria-hidden="true" />
              <span>{SITE_META.announcementLead}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <nav aria-label="Footer Navigation">
              <ul className="flex flex-wrap items-center gap-6 sm:gap-8">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="nav-underline text-xs sm:text-sm text-[#FFFCE1]/90 hover:text-[#0AE448] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[#42433D] px-3.5 py-1.5 text-xs text-[#BBBAA6] hover:border-[#0AE448] hover:text-[#0AE448] cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#42433D]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#BBBAA6]">
          <p>
            Designed by {SITE_META.owner} · {SITE_META.year}
          </p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <MagneticWrap>
              <a
                href={`mailto:${SITE_META.email}`}
                data-cursor="copy"
                className="nav-underline text-[#BBBAA6] hover:text-[#0AE448] transition-colors"
              >
                {SITE_META.email}
              </a>
            </MagneticWrap>
            <a
              href={SITE_META.socials.behance.href}
              target="_blank"
              rel="noreferrer"
              className="nav-underline text-[#FFFCE1] hover:text-[#0AE448] transition-colors"
            >
              {SITE_META.socials.behance.label}
            </a>
            <a
              href={SITE_META.socials.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="nav-underline text-[#FFFCE1] hover:text-[#0AE448] transition-colors"
            >
              {SITE_META.socials.linkedin.label}
            </a>
            <a
              href={SITE_META.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className="nav-underline text-[#FFFCE1] hover:text-[#00BAE2] transition-colors"
            >
              {SITE_META.socials.github.label}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
