import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { AmbientBackground, SpotlightCard } from '../motion'

/**
 * Senior UX Trade-Offs, Rejected Paths & Edge-State Parity band tailored uniquely
 * to each case study — surfacing problem framing, discarded options, and system rigor.
 */
export function CaseStudyTradeoffsSection({
  eyebrow = 'System Decisions & Trade-Offs',
  headline = 'Intentional choices behind the interface.',
  accentColor = '#0AE448',
  decisions = [],
  systemsChecks = [],
  pattern = 'dots',
}) {
  const [activeStateIdx, setActiveStateIdx] = useState(0)

  if (!decisions.length && !systemsChecks.length) return null

  const activeCheck = systemsChecks[activeStateIdx] || null

  return (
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

        {decisions.length > 0 && (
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

                <div className="relative z-10 pt-3 border-t border-[#42433D]/50 text-[11px] space-y-1.5">
                  {item.rejected && (
                    <p className="text-[#BBBAA6]/90">
                      <span className="font-semibold text-[#FF8709]">Discarded Path:</span>{' '}
                      {item.rejected}
                    </p>
                  )}
                  <p className="text-[#BBBAA6]">
                    <span className="font-semibold text-[#FFFCE1]">Constraint:</span>{' '}
                    {item.constraint}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

        {systemsChecks.length > 0 && activeCheck && (
          <div
            data-reveal
            className="mt-10 rounded-[24px] border border-[#42433D]/80 bg-[#121514] p-6 sm:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#42433D]/55">
              <div>
                <div
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: accentColor }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Systems &amp; Edge-State Inspector</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-[#FFFCE1]">
                  How this design handles failure, accessibility, and downstream screens.
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Inspect system states and edge cases"
                className="flex flex-wrap gap-2"
              >
                {systemsChecks.map((check, i) => {
                  const isActive = i === activeStateIdx
                  return (
                    <button
                      key={check.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStateIdx(i)}
                      style={
                        isActive
                          ? { backgroundColor: accentColor, color: '#0E100F' }
                          : undefined
                      }
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'shadow-sm'
                          : 'border border-[#42433D] bg-[#0E100F] text-[#BBBAA6] hover:text-[#FFFCE1]'
                      }`}
                    >
                      {check.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-xl border border-[#42433D]/55 bg-[#0E100F]/85 p-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#BBBAA6]">
                  Edge Trigger
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#FFFCE1] leading-relaxed">
                  {activeCheck.condition}
                </p>
              </div>

              <div className="rounded-xl border border-[#42433D]/55 bg-[#0E100F]/85 p-4">
                <p
                  className="text-[10px] font-mono uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  System Behavior
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {activeCheck.systemResponse}
                </p>
              </div>

              <div className="rounded-xl border border-[#42433D]/55 bg-[#0E100F]/85 p-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#BBBAA6]">
                  WCAG &amp; Ecosystem Ripple
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                  {activeCheck.surfaceRipple}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
