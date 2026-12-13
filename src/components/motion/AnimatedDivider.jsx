/**
 * Architectural scroll-drawn divider that bridges consecutive sections visually.
 */
export function AnimatedDivider({ accent = 'mixed', label = '' }) {
  const barGradient =
    accent === 'cyan'
      ? 'from-transparent via-[#00BAE2]/65 to-transparent'
      : accent === 'amber'
      ? 'from-transparent via-[#FF8709]/65 to-transparent'
      : 'from-transparent via-[#0AE448]/60 via-50% to-transparent'

  return (
    <div aria-hidden="true" className="portfolio-container relative">
      <div className="h-[1px] w-full bg-[#42433D]/45 relative overflow-hidden">
        <div
          data-draw-line="x"
          className={`h-full w-full origin-center bg-gradient-to-r ${barGradient}`}
        />
      </div>
      {label && (
        <div className="flex justify-center -mt-2">
          <span className="bg-[#0E100F] px-3 text-[10px] font-mono uppercase tracking-[0.22em] text-[#BBBAA6]/60">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
