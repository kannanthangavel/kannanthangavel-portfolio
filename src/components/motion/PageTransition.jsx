import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Quiet, fast page cross-fade between routes with zero layout jumps.
 */
export function PageTransition({ children }) {
  const location = useLocation()
  const wrapRef = useRef(null)
  const isFirstRenderRef = useRef(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false
      return undefined
    }
    if (prefersReducedMotion || !wrapRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapRef.current,
        { opacity: 0.72 },
        {
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      )
    })

    return () => ctx.revert()
  }, [location.pathname, prefersReducedMotion])

  return (
    <div ref={wrapRef} className="flex-1 flex flex-col">
      {children}
    </div>
  )
}
