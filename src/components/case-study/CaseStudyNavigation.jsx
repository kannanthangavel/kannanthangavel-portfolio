import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/projects'

export function CaseStudyNavigation({ currentSlug }) {
  const index = PROJECTS_DATA.findIndex((p) => p.slug === currentSlug)
  const prevProject = index > 0 ? PROJECTS_DATA[index - 1] : null
  const nextProject =
    index >= 0 && index < PROJECTS_DATA.length - 1
      ? PROJECTS_DATA[index + 1]
      : null

  return (
    <section
      aria-label="Case study pagination"
      className="section-divider py-12 md:py-16"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {/* Previous Project */}
          <div>
            {prevProject && (
              <Link
                to={prevProject.to}
                className="group h-full flex flex-col justify-between rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 hover:border-[#00BAE2] transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#BBBAA6] group-hover:text-[#00BAE2]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <p className="mt-3 font-display text-base font-semibold text-[#FFFCE1]">
                  {prevProject.number} · {prevProject.title}
                </p>
              </Link>
            )}
          </div>

          {/* Back to All Projects */}
          <div className="flex items-center justify-center">
            <Link
              to="/projects"
              className="pill-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#42433D] bg-[#141716] px-6 py-3 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448]"
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
          </div>

          {/* Next Project */}
          <div>
            {nextProject && (
              <Link
                to={nextProject.to}
                className="group h-full flex flex-col justify-between items-end text-right rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 hover:border-[#0AE448] transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#BBBAA6] group-hover:text-[#0AE448]">
                  <span>Next Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-base font-semibold text-[#FFFCE1]">
                  {nextProject.number} · {nextProject.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
