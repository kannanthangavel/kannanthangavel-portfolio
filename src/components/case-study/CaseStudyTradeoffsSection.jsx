import { AmbientBackground, SectionDivider, SpotlightCard } from '../motion'

/**
 * Senior UX Trade-Offs & Product Decisions band tailored uniquely to each case study,
 * surfacing problem framing, rejected alternatives, and factual system rationale.
 */
export function CaseStudyTradeoffsSection({
  eyebrow = 'System Decisions & Trade-Offs',
  headline = 'Intentional choices behind the interface.',
  accentColor = '#0AE448',
  decisions = [],
  pattern = 'dots',
}) {
  if (!decisions.length) return null

  return (
    <>
      <SectionDivider />
      <section className="relative overflow-hidden py-16 md:py-22 bg-[#0E100F]">
        <AmbientBackground variant="projects" interactive={pattern === 'dots' ? 'dots' : undefined} pattern={pattern} showGrain />
        <div className="portfolio-container relative z-10">
          <div data-reveal className="max-w-3xl mb-10">
            <p
              style={{ color: accentColor }}
              className="text-xs font-semibold uppercase tracking-widest"
            >
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
              {headline}
            </h2>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {decisions.map((item, idx) => (
              <SpotlightCard
                key={item.title}
                data-stagger-item
                spotlightColor={`${accentColor}24`}
                className="glow-card rounded-[22px] border border-[#42433D]/80 bg-[#141716] p-6 flex flex-col justify-between gap-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.04]"
                />
                <div className="relative z-10 space-y-3">
                  <span
                    style={{ color: accentColor }}
                    className="font-mono text-[11px] font-semibold block"
                  >
                    0{idx + 1} · Trade-Off
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                    {item.decision}
                  </p>
                </div>

                <div className="relative z-10 pt-3 border-t border-[#42433D]/50 text-[11px] space-y-1">
                  <p className="text-[#BBBAA6]">
                    <span className="font-semibold text-[#FFFCE1]">Constraint:</span>{' '}
                    {item.constraint}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
