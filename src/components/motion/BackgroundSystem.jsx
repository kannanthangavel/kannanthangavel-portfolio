import { InteractiveCanvasBg } from './InteractiveCanvasBg'

/**
 * Atmospheric Noise-Gradient, Geometric Pattern & Intersection Architecture.
 * Layers calibrated multi-stop gradient washes, architectural geometric patterns,
 * matte fractal grain, and pointer-reactive spotlight intersections across sections.
 */

export function RadialGlow({
  color = 'green',
  position = '50% 0%',
  opacity = 0.085,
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
        background: `radial-gradient(ellipse 64% 50% at ${position}, ${tone}, transparent 76%)`,
      }}
    />
  )
}

const MESH_PRESETS = {
  hero:
    'radial-gradient(ellipse 68% 54% at 22% 18%, rgba(10, 228, 72, 0.115), transparent 62%), radial-gradient(ellipse 56% 52% at 82% 24%, rgba(0, 186, 226, 0.09), transparent 64%)',
  story:
    'radial-gradient(ellipse 60% 48% at 20% 25%, rgba(255, 135, 9, 0.095), transparent 64%), radial-gradient(ellipse 62% 52% at 80% 72%, rgba(10, 228, 72, 0.085), transparent 64%)',
  projects:
    'radial-gradient(ellipse 66% 52% at 78% 18%, rgba(0, 186, 226, 0.105), transparent 62%), radial-gradient(ellipse 58% 48% at 18% 78%, rgba(10, 228, 72, 0.085), transparent 64%)',
  philosophy:
    'radial-gradient(ellipse 58% 48% at 18% 30%, rgba(241, 0, 203, 0.075), transparent 62%), radial-gradient(ellipse 62% 52% at 84% 70%, rgba(0, 186, 226, 0.085), transparent 64%)',
  timeline:
    'radial-gradient(ellipse 62% 50% at 16% 35%, rgba(10, 228, 72, 0.095), transparent 64%), radial-gradient(ellipse 56% 48% at 84% 75%, rgba(0, 186, 226, 0.08), transparent 64%)',
  skills:
    'radial-gradient(ellipse 64% 54% at 15% 22%, rgba(10, 228, 72, 0.115), transparent 60%), radial-gradient(ellipse 60% 52% at 86% 78%, rgba(0, 186, 226, 0.105), transparent 62%), radial-gradient(ellipse 46% 38% at 50% 96%, rgba(241, 0, 203, 0.065), transparent 65%)',
  learning:
    'radial-gradient(ellipse 62% 50% at 24% 25%, rgba(0, 186, 226, 0.09), transparent 62%), radial-gradient(ellipse 58% 48% at 82% 76%, rgba(255, 135, 9, 0.075), transparent 64%)',
  about:
    'radial-gradient(ellipse 64% 52% at 50% 14%, rgba(255, 135, 9, 0.085), transparent 64%), radial-gradient(ellipse 56% 48% at 82% 78%, rgba(0, 186, 226, 0.075), transparent 64%)',
  resume:
    'radial-gradient(ellipse 62% 50% at 75% 18%, rgba(10, 228, 72, 0.095), transparent 62%), radial-gradient(ellipse 58% 46% at 18% 82%, rgba(0, 186, 226, 0.075), transparent 64%)',
  contact:
    'radial-gradient(ellipse 68% 54% at 50% 24%, rgba(10, 228, 72, 0.12), transparent 62%), radial-gradient(ellipse 52% 44% at 82% 76%, rgba(0, 186, 226, 0.085), transparent 64%)',
}

export function AnimatedGradient({ variant = 'hero', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ambient-slow-drift ${className}`}
      style={{ background: MESH_PRESETS[variant] || MESH_PRESETS.hero }}
    />
  )
}

export function AnimatedGrid({ opacity = 0.28, pattern = 'grid', className = '' }) {
  const patternClass =
    pattern === 'dots'
      ? 'bg-pattern-dots'
      : pattern === 'diagonal'
      ? 'bg-pattern-diagonal'
      : 'bg-subtle-architecture'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        opacity,
        maskImage: 'radial-gradient(ellipse 80% 72% at 50% 42%, black 26%, transparent 94%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 80% 72% at 50% 42%, black 26%, transparent 94%)',
      }}
    >
      <div className={`w-full h-full ${patternClass}`} />
    </div>
  )
}

export function GrainOverlay({ opacity = 0.065, className = '' }) {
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
      className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-[320px] rounded-full blur-3xl opacity-40 ${className}`}
      style={{
        background:
          'radial-gradient(circle, rgba(10,228,72,0.18) 0%, rgba(0,186,226,0.09) 45%, transparent 75%)',
      }}
    />
  )
}

export function FloatingLight({ tone = 'green', className = '' }) {
  const color = tone === 'cyan' ? 'rgba(0,186,226,0.1)' : 'rgba(10,228,72,0.1)'
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute w-72 h-72 rounded-full blur-3xl ambient-slow-drift ${className}`}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
    />
  )
}

export function SectionDivider({ subtle = false }) {
  return (
    <div aria-hidden="true" className="relative portfolio-container">
      <div className="relative flex items-center justify-center py-0">
        <span className="h-2.5 w-[1px] bg-[#42433D]/60 shrink-0" />
        <div
          className={`h-[1px] flex-1 ${
            subtle
              ? 'bg-gradient-to-r from-[#42433D]/40 via-[#42433D]/60 to-[#0AE448]/35'
              : 'bg-gradient-to-r from-transparent via-[#42433D]/70 to-[#0AE448]/45'
          }`}
        />
        <span
          data-parallax-rotate="180"
          className="mx-3 inline-flex items-center justify-center w-5 h-5 rounded-full border border-[#42433D]/65 bg-[#0E100F] shrink-0"
        >
          <span className="w-1.5 h-1.5 rotate-45 bg-[#0AE448] shadow-[0_0_8px_rgba(10,228,72,0.75)]" />
        </span>
        <div
          className={`h-[1px] flex-1 ${
            subtle
              ? 'bg-gradient-to-l from-[#42433D]/40 via-[#42433D]/60 to-[#00BAE2]/35'
              : 'bg-gradient-to-l from-transparent via-[#42433D]/70 to-[#00BAE2]/45'
          }`}
        />
        <span className="h-2.5 w-[1px] bg-[#42433D]/60 shrink-0" />
      </div>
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
  pattern = 'grid',
  interactive = null,
  accentColor = '#0AE448',
  showGrain = true,
  spotlight = false,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <AnimatedGradient variant={variant} />
      {spotlight && <div className="spotlight-glow-layer absolute inset-0" />}
      {interactive ? (
        <InteractiveCanvasBg mode={interactive} accentColor={accentColor} />
      ) : (
        (showGrid || pattern !== 'grid') && (
          <AnimatedGrid pattern={pattern} opacity={pattern === 'dots' ? 0.42 : 0.28} />
        )
      )}
      {showGrain && <GrainOverlay opacity={0.065} />}
    </div>
  )
}
