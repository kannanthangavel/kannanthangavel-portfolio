import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta(
    'Page Not Found — Kannan Thangavel',
    'The requested page could not be found on Kannan Thangavel’s portfolio.',
    '/404'
  )

  return (
    <section className="py-28 md:py-36 text-center">
      <div className="portfolio-container max-w-lg mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#FFFCE1]">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm text-[#BBBAA6]">
          The URL may have changed or the page may not exist. Head back to explore my work or view my resume.
        </p>
        <Link
          to="/"
          className="pill-btn mt-8 inline-flex items-center gap-2 rounded-full border border-[#42433D] px-6 py-2.5 text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  )
}
