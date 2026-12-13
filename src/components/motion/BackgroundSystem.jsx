/**
 * Reusable atmospheric background composition library (Phase 03).
 * Restrained opacity so content always leads—never noisy dots, muddy washes, or strikethrough text dividers.
 */

export function RadialGlow({
  color = 'green',
  position = '50% 0%',
  opacity = 0.075,
  className = '',
}) {
  const tone =
    color === 'cyan'
      ? `rgba(0, 186, 226, ${opacity})`
      : color === 'amber'
      ? `rgba(255, 135, 9, ${opacity})`
      : color === 'pink'
      ? `rgba(241, 0, 203, ${opacity})`
      : `rgba(10, 228, 72, ${opacity})`

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background: `radial-gradient(ellipse 62% 48% at ${position}, ${tone}, transparent 75%)`,
      }}
    />
  )
}

export function AnimatedGradient({ variant = 'hero', className = '' }) {
  const map = {
    hero:
      'radial-gradient(ellipse 68% 52% at 50% 0%, rgba(10, 228, 72, 0.065), rgba(0, 186, 226, 0.03) 48%, transparent 78%)',
    about:
      'radial-gradient(ellipse 60% 45% at 50% 10%, rgba(255, 135, 9, 0.045), rgba(0, 186, 226, 0.025) 50%, transparent 78%)',
    projects:
      'radial-gradient(ellipse 65% 48% at 50% 0%, rgba(0, 186, 226, 0.065), rgba(10, 228, 72, 0.025) 48%, transparent 78%)',
    contact:
      'radial-gradient(ellipse 65% 52% at 50% 15%, rgba(10, 228, 72, 0.085), rgba(0, 186, 226, 0.03) 50%, transparent 78%)',
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ambient-slow-drift ${className}`}
      style={{ background: map[variant] || map.hero }}
    />
  )
}

export function AnimatedGrid({ opacity = 0.25, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        opacity,
        maskImage: 'radial-gradient(ellipse 75% 65% at 50% 25%, black 20%, transparent 92%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 75% 65% at 50% 25%, black 20%, transparent 92%)',
      }}
    >
      <div className="w-full h-full bg-subtle-architecture" />
    </div>
  )
}

export function GrainOverlay({ opacity = 0.018, className = '' }) {
  return (
    <div
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none absolute inset-0 bg-film-grain ${className}`}
    />
  )
}

export function SpotlightEffect({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-[320px] rounded-full blur-3xl opacity-35 ${className}`}
      style={{
        background:
          'radial-gradient(circle, rgba(10,228,72,0.16) 0%, rgba(0,186,226,0.08) 45%, transparent 75%)',
      }}
    />
  )
}

export function FloatingLight({ tone = 'green', className = '' }) {
  const color = tone === 'cyan' ? 'rgba(0,186,226,0.09)' : 'rgba(10,228,72,0.09)'
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute w-72 h-72 rounded-full blur-3xl ambient-slow-drift ${className}`}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
    />
  )
}

/**
 * Clean thin structural hairline without any tiny inline label crossing over lines.
 */
export function SectionDivider({ subtle = false }) {
  return (
    <div aria-hidden="true" className="portfolio-container">
      <div
        className={`h-[1px] w-full ${
          subtle ? 'bg-[#42433D]/35' : 'bg-gradient-to-r from-transparent via-[#42433D]/70 to-transparent'
        }`}
      />
    </div>
  )
}

export function BackgroundTransition({ toSurface = '#0E100F', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 ${className}`}
      style={{ background: `linear-gradient(to bottom, transparent, ${toSurface})` }}
    />
  )
}

export function AmbientBackground({
  variant = 'hero',
  showGrid = false,
  showGrain = true,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <AnimatedGradient variant={variant} />
      {showGrid && <AnimatedGrid opacity={0.22} />}
      {showGrain && <GrainOverlay opacity={0.018} />}
    </div>
  )
}
