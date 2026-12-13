import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Minimal top scroll-progress bar driven smoothly by ScrollTrigger.
 */
export function ScrollProgress() {
  const barRef = useRef(null)
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || !barRef.current) return undefined

    const bar = barRef.current
    gsap.set(bar, { scaleX: 0 })

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress })
      },
    })

    return () => trigger.kill()
  }, [location.pathname, prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="w-full h-full origin-left rounded-r-full bg-gradient-to-r from-[#0AE448] via-[#00BAE2] to-[#FF8709]"
      />
    </div>
  )
}
