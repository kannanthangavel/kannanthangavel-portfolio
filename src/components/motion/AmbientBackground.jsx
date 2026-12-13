/**
 * Multi-layered atmospheric depth compositor so no section sits on flat unlayered black.
 * Uses subtle grid lines, dot patterns, restrained blurred ambient orbs, and film-grain texture.
 */
export function AmbientBackground({
  variant = 'emerald',
  pattern = 'grid',
  grain = true,
  className = '',
}) {
  const gradients = {
    emerald:
      'radial-gradient(ellipse 60% 48% at 50% 15%, rgba(10, 228, 72, 0.1), rgba(0, 186, 226, 0.045) 48%, transparent 78%)',
    cyan:
      'radial-gradient(ellipse 58% 48% at 62% 24%, rgba(0, 186, 226, 0.11), rgba(10, 228, 72, 0.035) 52%, transparent 80%)',
    amber:
      'radial-gradient(ellipse 56% 46% at 38% 30%, rgba(255, 135, 9, 0.09), rgba(10, 228, 72, 0.035) 55%, transparent 80%)',
    pink:
      'radial-gradient(ellipse 58% 46% at 50% 28%, rgba(241, 0, 203, 0.08), rgba(0, 186, 226, 0.04) 52%, transparent 78%)',
    mesh:
      'radial-gradient(circle at 20% 25%, rgba(10, 228, 72, 0.085), transparent 46%), radial-gradient(circle at 80% 35%, rgba(0, 186, 226, 0.085), transparent 48%), radial-gradient(circle at 50% 85%, rgba(255, 135, 9, 0.04), transparent 50%)',
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{ background: gradients[variant] || gradients.emerald }}
      />
      {pattern === 'grid' && (
        <div
          className="absolute inset-0 opacity-75"
          style={{
            maskImage: 'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
        >
          <div className="w-full h-full bg-editorial-grid" />
        </div>
      )}
      {pattern === 'dots' && (
        <div
          className="absolute inset-0 opacity-70"
          style={{
            maskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 72% at 50% 50%, black 30%, transparent 100%)',
          }}
        >
          <div className="w-full h-full bg-editorial-dots" />
        </div>
      )}
      {grain && <div className="absolute inset-0 bg-film-grain opacity-[0.03]" />}
    </div>
  )
}
