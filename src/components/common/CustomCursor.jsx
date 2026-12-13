import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'

/**
 * Restrained cursor follower shown only on desktop devices with a fine pointer.
 * Never blocks clicks or touch input.
 */
export function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return undefined

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' })

    const onMove = (e) => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' })
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)

      const interactive = e.target?.closest?.('a, button, [role="tab"]')
      if (interactive) {
        gsap.to(ring, {
          scale: 1.45,
          borderColor: 'rgba(10, 228, 72, 0.75)',
          duration: 0.2,
          overwrite: 'auto',
        })
      } else {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(0, 186, 226, 0.45)',
          duration: 0.2,
          overwrite: 'auto',
        })
      }
    }

    const onLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: 'auto' })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-0 z-50">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border border-[#00BAE2]/45 opacity-0"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#0AE448] opacity-0"
      />
    </div>
  )
}
