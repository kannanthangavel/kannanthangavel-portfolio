/**
 * Subtle studio atmospheric highlight only where explicitly rendered (e.g. Hero top focal wash).
 * Keeps the Figma #0E100F dark canvas clean with zero noisy grids, dots, or speckled grain.
 */
export function AmbientBackground({ variant = 'subtle', className = '' }) {
  const gradients = {
    subtle:
      'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(10, 228, 72, 0.055), rgba(0, 186, 226, 0.025) 45%, transparent 78%)',
    cyan:
      'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(0, 186, 226, 0.06), transparent 75%)',
    amber:
      'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(255, 135, 9, 0.05), transparent 75%)',
    pink:
      'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(241, 0, 203, 0.045), transparent 75%)',
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ background: gradients[variant] || gradients.subtle }}
    />
  )
}
