import { Mail } from 'lucide-react'
import { SITE_META } from '../../data/navigation'

const VARIANT_STYLES = {
  home: 'linear-gradient(90deg, #F6C84C 0%, #FFB03A 50%, #FF8709 100%)',
  about: 'linear-gradient(90deg, #F78AE0 0%, #F100CB 55%, #DF5CE8 100%)',
  projects: 'linear-gradient(90deg, #8EE9FF 0%, #38D2F5 55%, #00BAE2 100%)',
  resume: 'linear-gradient(90deg, #8BF5A8 0%, #0AE448 52%, #5EEAD4 100%)',
}

export function AnnouncementBar({ variant = 'home' }) {
  const background = VARIANT_STYLES[variant] || VARIANT_STYLES.home

  return (
    <div
      style={{ background }}
      className="w-full text-[#191919] py-2 px-4 text-center text-xs sm:text-[13px] font-medium leading-snug"
    >
      <div className="portfolio-container flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="inline-flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <strong className="font-semibold">{SITE_META.announcementLead}</strong>
          <span>— {SITE_META.announcementText}</span>
        </span>
        <a
          href={`mailto:${SITE_META.email}`}
          className="underline decoration-[#191919]/60 underline-offset-2 font-semibold hover:decoration-[#191919] transition-colors"
        >
          {SITE_META.email}
        </a>
      </div>
    </div>
  )
}
