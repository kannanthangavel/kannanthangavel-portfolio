import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticWrap } from './MagneticWrap'

/**
 * GSAP.com signature circular mouse-entry fill flair button (.button + .button__flair).
 * Expands a smooth circular highlight cleanly from the pointer's exact entry corner.
 */
export function FlairButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'outline',
  className = '',
  children,
  ...rest
}) {
  const flairRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const getCoords = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1)
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1)
    return { x: `${x}%`, y: `${y}%` }
  }

  const handleEnter = (e) => {
    if (prefersReducedMotion || !flairRef.current) return
    const { x, y } = getCoords(e)
    gsap.killTweensOf(flairRef.current)
    gsap.set(flairRef.current, { left: x, top: y, scale: 0 })
    gsap.to(flairRef.current, {
      scale: 2.8,
      duration: 0.48,
      ease: 'power3.out',
    })
  }

  const handleLeave = (e) => {
    if (prefersReducedMotion || !flairRef.current) return
    const { x, y } = getCoords(e)
    gsap.killTweensOf(flairRef.current)
    gsap.to(flairRef.current, {
      left: x,
      top: y,
      scale: 0,
      duration: 0.38,
      ease: 'power2.inOut',
    })
  }

  const isPrimary = variant === 'primary'
  const themeClass = isPrimary ? 'flair-btn-primary' : 'flair-btn-outline'

  const inner = (
    <>
      <span
        ref={flairRef}
        aria-hidden="true"
        className="flair-fill pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-full aspect-square rounded-full scale-0"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  )

  const commonClass = `pill-btn relative overflow-hidden inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-300 cursor-pointer ${themeClass} ${className}`

  if (to) {
    return (
      <MagneticWrap>
        <Link
          to={to}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className={commonClass}
          {...rest}
        >
          {inner}
        </Link>
      </MagneticWrap>
    )
  }

  if (href) {
    return (
      <MagneticWrap>
        <a
          href={href}
          onClick={onClick}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className={commonClass}
          {...rest}
        >
          {inner}
        </a>
      </MagneticWrap>
    )
  }

  return (
    <MagneticWrap>
      <button
        type={type}
        onClick={onClick}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={commonClass}
        {...rest}
      >
        {inner}
      </button>
    </MagneticWrap>
  )
}
