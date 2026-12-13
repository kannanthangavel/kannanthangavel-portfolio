/**
 * Clean quiet structural hairline between sections (no distracting text labels or bright bars).
 */
export function AnimatedDivider() {
  return (
    <div aria-hidden="true" className="portfolio-container">
      <div className="h-[1px] w-full bg-[#42433D]/40" />
    </div>
  )
}
