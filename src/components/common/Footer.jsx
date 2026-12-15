import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../../data/navigation'
import { PROJECTS_DATA } from '../../data/projects'
import { BrandLogo } from './BrandLogo'
import { FlairButton } from './FlairButton'
import { MagneticWrap } from './MagneticWrap'
import { GrainOverlay, RadialGlow } from '../motion/BackgroundSystem'

const FEATURED_FOOTER_CASES = PROJECTS_DATA.slice(0, 4)

export function Footer() {
  const scrollToTop = () => {
    if (window.__portfolioLenis) {
      window.__portfolioLenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-[#42433D]/60 bg-[#0E100F] pt-14 pb-10">
      <RadialGlow color="green" position="50% 100%" opacity={0.07} />
      <GrainOverlay opacity={0.055} />

      <div className="portfolio-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column + GSAP-Style Curly Brace Tagline */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <div className="inline-flex items-center gap-2 text-xs text-[#BBBAA6]">
              <svg width="10" height="28" viewBox="0 0 10 28" fill="none" aria-hidden="true" className="text-[#0AE448] shrink-0">
                <path d="M9 1C5 1 4 3 4 7V11C4 13 2 14 1 14C2 14 4 15 4 17V21C4 25 5 27 9 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="max-w-xs leading-relaxed">
                UI/UX &amp; Product Designer shaping structured workflows and calm digital products.
              </span>
              <svg width="10" height="28" viewBox="0 0 10 28" fill="none" aria-hidden="true" className="text-[#0AE448] shrink-0">
                <path d="M1 1C5 1 6 3 6 7V11C6 13 8 14 9 14C8 14 6 15 6 17V21C6 25 5 27 1 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-[11px] font-medium text-[#0AE448] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448] availability-pulse" aria-hidden="true" />
              <span>{SITE_META.announcementLead}</span>
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#BBBAA6] mb-3.5">
              Navigate
            </p>
            <nav aria-label="Footer Navigation">
              <ul className="space-y-2.5">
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
          </div>

          {/* Case Studies Quick Jump */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#BBBAA6] mb-3.5">
              Case Studies
            </p>
            <ul className="space-y-2.5">
              {FEATURED_FOOTER_CASES.map((proj) => (
                <li key={proj.id}>
                  <Link
                    to={proj.to}
                    className="nav-underline text-xs sm:text-sm text-[#FFFCE1]/90 hover:text-[#00BAE2] transition-colors line-clamp-1"
                  >
                    {proj.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top Flair Action */}
          <div className="md:col-span-2 flex md:justify-end items-start">
            <FlairButton
              onClick={scrollToTop}
              variant="outline"
              className="!px-4 !py-2 !text-xs"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </FlairButton>
          </div>
        </div>

        <div className="pt-6 border-t border-[#42433D]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#BBBAA6]">
          <p>
            © {SITE_META.year} {SITE_META.owner} — UI/UX &amp; Product Design Portfolio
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
