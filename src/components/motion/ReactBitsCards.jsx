import { useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits–inspired SpotlightCard: tracks cursor position locally to paint a
 * responsive radial spotlight wash and edge rim tint on Dark and Light cards.
 */
export function SpotlightCard({
  children,
  spotlightColor = 'rgba(10, 228, 72, 0.16)',
  className = '',
  style,
  ...rest
}) {
  const cardRef = useRef(null)
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return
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
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, ${spotlightColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  )
}

/**
 * React Bits–inspired 3D TiltedCard + Specular GlareHover wrapper.
 * Adds subtle perspective tilt + glassy sheen reflection on desktop pointer devices
 * while staying rock-solid under reduced-motion and touch viewports.
 */
export function TiltedCard({
  children,
  maxTilt = 5,
  scaleOnHover = 1.018,
  glareColor = 'rgba(255, 252, 225, 0.14)',
  className = '',
}) {
  const wrapRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !wrapRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return
    const rect = wrapRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const ry = (px - 0.5) * maxTilt * 2
    const rx = -(py - 0.5) * maxTilt * 2
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  }

  const transform =
    prefersReducedMotion || !tilt.active
      ? 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
      : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, ${scaleOnHover})`

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: tilt.active
          ? 'transform 0.12s ease-out'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${glareColor}, transparent 70%)`,
          }}
        />
      )}
    </div>
  )
}
