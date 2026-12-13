import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'

/**
 * Desktop-only interactive cursor follower displaying contextual micro-labels
 * (e.g., "View Case Study", "Explore", "Open") when hovering annotated elements.
 */
export function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pillRef = useRef(null)
  const [cursorLabel, setCursorLabel] = useState('')
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    const pill = pillRef.current
    if (!dot || !ring) return undefined

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' })
    const xPill = pill ? gsap.quickTo(pill, 'x', { duration: 0.24, ease: 'power3.out' }) : null
    const yPill = pill ? gsap.quickTo(pill, 'y', { duration: 0.24, ease: 'power3.out' }) : null

    const onMove = (e) => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.18, overwrite: 'auto' })
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
      if (xPill && yPill) {
        xPill(e.clientX + 18)
        yPill(e.clientY - 18)
      }

      const labeledTarget = e.target?.closest?.('[data-cursor-label]')
      const nextLabel = labeledTarget?.getAttribute?.('data-cursor-label') || ''
      setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel))

      const interactive = e.target?.closest?.('a, button, [role="tab"]')
      if (labeledTarget) {
        gsap.to(ring, {
          scale: 1.7,
          borderColor: 'rgba(10, 228, 72, 0.85)',
          duration: 0.22,
          overwrite: 'auto',
        })
      } else if (interactive) {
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
      setCursorLabel('')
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
      <div
        ref={pillRef}
        className={`fixed top-0 left-0 rounded-full bg-[#0E100F]/92 border border-[#0AE448]/70 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#FFFCE1] shadow-[0_4px_18px_rgba(10,228,72,0.22)] transition-opacity duration-150 ${
          cursorLabel ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {cursorLabel}
      </div>
    </div>
  )
}
