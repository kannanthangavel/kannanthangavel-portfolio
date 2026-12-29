import { useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Calm, understated radial SpotlightCard: subtly illuminates card borders and surface
 * under the pointer without 3D card tipping or distracting parallax motion.
 */
export function SpotlightCard({
  children,
  spotlightColor = 'rgba(10, 228, 72, 0.14)',
  className = '',
  style,
  ...rest
}) {
  const cardRef = useRef(null)
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setCoords({ x, y, active: true })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      style={style}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${coords.x}% ${coords.y}%, ${spotlightColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  )
}
