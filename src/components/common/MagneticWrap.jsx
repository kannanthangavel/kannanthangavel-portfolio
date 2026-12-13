import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'

/**
 * Adds a restrained magnetic pull on desktop hover while preserving native link/button semantics.
 */
export function MagneticWrap({ children, className = '' }) {
  const wrapRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !wrapRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return
    const rect = wrapRef.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18
    gsap.to(wrapRef.current, { x: dx, y: dy, duration: 0.28, ease: 'power3.out' })
  }

  const handleMouseLeave = () => {
    if (!wrapRef.current) return
    gsap.to(wrapRef.current, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' })
  }

  return (
    <span
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </span>
  )
}
