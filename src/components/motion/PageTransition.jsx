import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Subtle editorial curtain reveal between route changes.
 * Runs quickly without blocking clicks, accessibility focus, or browser Back/Forward history.
 */
export function PageTransition({ children }) {
  const location = useLocation()
  const wrapRef = useRef(null)
  const sweepRef = useRef(null)
  const isFirstRenderRef = useRef(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false
      return undefined
    }
    if (prefersReducedMotion || !wrapRef.current) return undefined

    const ctx = gsap.context(() => {
      if (sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { scaleX: 0, opacity: 0.9 },
          {
            scaleX: 1,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.out',
          }
        )
      }

      gsap.fromTo(
        wrapRef.current,
        { opacity: 0.4, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      )
    })

    return () => ctx.revert()
  }, [location.pathname, prefersReducedMotion])

  return (
    <div className="relative flex-1 flex flex-col">
      <div
        ref={sweepRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-[2px] left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#0AE448] via-[#00BAE2] to-transparent opacity-0"
      />
      <div ref={wrapRef} className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  )
}
