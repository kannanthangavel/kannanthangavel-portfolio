import { Mail } from 'lucide-react'
import { SITE_META } from '../../data/navigation'

const VARIANT_STYLES = {
  home: 'linear-gradient(90deg, rgba(14,16,15,0.96) 0%, rgba(21,28,24,0.95) 50%, rgba(14,16,15,0.96) 100%)',
  about: 'linear-gradient(90deg, rgba(14,16,15,0.96) 0%, rgba(32,18,30,0.94) 50%, rgba(14,16,15,0.96) 100%)',
  projects: 'linear-gradient(90deg, rgba(14,16,15,0.96) 0%, rgba(15,28,33,0.95) 50%, rgba(14,16,15,0.96) 100%)',
  resume: 'linear-gradient(90deg, rgba(14,16,15,0.96) 0%, rgba(16,30,22,0.95) 50%, rgba(14,16,15,0.96) 100%)',
  contact: 'linear-gradient(90deg, rgba(14,16,15,0.96) 0%, rgba(18,32,26,0.95) 50%, rgba(14,16,15,0.96) 100%)',
}

export function AnnouncementBar({ variant = 'home' }) {
  const background = VARIANT_STYLES[variant] || VARIANT_STYLES.home

  return (
    <div
      style={{ background }}
      className="relative w-full text-[#FFFCE1] border-b border-[#42433D]/55 py-2 px-4 text-center text-xs sm:text-[13px] font-normal leading-snug backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 40% 100% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 75%)',
        }}
      />
      <div className="portfolio-container relative z-10 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#0AE448] availability-pulse shrink-0"
          />
          <strong className="font-semibold text-[#FFFCE1]">{SITE_META.announcementLead}</strong>
          <span className="text-[#BBBAA6]">— {SITE_META.announcementText}</span>
        </span>
        <a
          href={`mailto:${SITE_META.email}`}
          data-cursor-label="Email"
          className="nav-underline inline-flex items-center gap-1.5 text-[#0AE448] font-medium hover:text-[#A6EFFF] transition-colors"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{SITE_META.email}</span>
        </a>
      </div>
    </div>
  )
}
