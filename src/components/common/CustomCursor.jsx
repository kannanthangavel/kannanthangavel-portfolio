import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Contextual GSAP quickTo cursor (Phase 06):
 * - Zero React state updates on pointer events (zero re-render lag/flicker).
 * - Restrained default ring (30px) + center dot (5px); expands cleanly for
 *   VIEW PROJECT, DRAG, and COPY EMAIL labels while hiding the inner dot.
 * - Automatically disables over text inputs, touch devices, and reduced-motion.
 */
export function CustomCursor() {
  const wrapRef = useRef(null)
  const dotRef = useRef(null)
  const pillRef = useRef(null)
  const labelRef = useRef(null)
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined
    const anyFinePointer = window.matchMedia('(any-pointer: fine)').matches
    if (!anyFinePointer) return undefined

    const dot = dotRef.current
    const pill = pillRef.current
    const labelEl = labelRef.current
    if (!dot || !pill || !labelEl) return undefined

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' })
    const xPill = gsap.quickTo(pill, 'x', { duration: 0.18, ease: 'power3.out' })
    const yPill = gsap.quickTo(pill, 'y', { duration: 0.18, ease: 'power3.out' })

    let activeState = 'hidden'

    const setCursorVisual = (state, customText = '') => {
      if (state === activeState && labelEl.textContent === customText) return
      activeState = state

      if (state === 'hidden') {
        gsap.to([dot, pill], { opacity: 0, duration: 0.16, overwrite: 'auto' })
        return
      }

      if (state === 'text-input') {
        gsap.to([dot, pill], { opacity: 0, duration: 0.14, overwrite: 'auto' })
        return
      }

      if (state === 'project' || state === 'drag' || state === 'copy') {
        labelEl.textContent = customText
        const width = state === 'drag' ? 76 : 108
        const borderColor =
          state === 'drag' ? 'rgba(0, 186, 226, 0.85)' : 'rgba(10, 228, 72, 0.85)'

        gsap.to(dot, { opacity: 0, scale: 0.4, duration: 0.15, overwrite: 'auto' })
        gsap.to(pill, {
          opacity: 1,
          width,
          height: 30,
          borderRadius: 999,
          backgroundColor: 'rgba(14, 16, 15, 0.92)',
          borderColor,
          duration: 0.22,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        gsap.to(labelEl, { opacity: 1, duration: 0.16, overwrite: 'auto' })
        return
      }

      if (state === 'interactive') {
        labelEl.textContent = ''
        gsap.to(labelEl, { opacity: 0, duration: 0.1, overwrite: 'auto' })
        gsap.to(dot, { opacity: 0.85, scale: 0.8, duration: 0.18, overwrite: 'auto' })
        gsap.to(pill, {
          opacity: 1,
          width: 44,
          height: 44,
          borderRadius: 999,
          backgroundColor: 'rgba(10, 228, 72, 0.06)',
          borderColor: 'rgba(10, 228, 72, 0.72)',
          duration: 0.22,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        return
      }

      // Default subtle reticle adapting cleanly between dark and light themes
      const isLightMode = document.documentElement.classList.contains('light')
      labelEl.textContent = ''
      gsap.to(labelEl, { opacity: 0, duration: 0.1, overwrite: 'auto' })
      gsap.to(dot, { opacity: 0.9, scale: 1, duration: 0.15, overwrite: 'auto' })
      gsap.to(pill, {
        opacity: 1,
        width: 28,
        height: 28,
        borderRadius: 999,
        backgroundColor: 'transparent',
        borderColor: isLightMode ? 'rgba(14, 16, 15, 0.28)' : 'rgba(255, 252, 225, 0.28)',
        duration: 0.18,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1024) {
        setCursorVisual('hidden')
        return
      }
      xDot(e.clientX)
      yDot(e.clientY)
      xPill(e.clientX)
      yPill(e.clientY)

      const target = e.target
      if (!target || typeof target.closest !== 'function') {
        setCursorVisual('default')
        return
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setCursorVisual('text-input')
        return
      }

      const projectEl = target.closest('[data-cursor="project"]')
      if (projectEl) {
        setCursorVisual('project', 'VIEW PROJECT ↗')
        return
      }

      const dragEl = target.closest('[data-cursor="drag"]')
      if (dragEl) {
        setCursorVisual('drag', 'DRAG ↔')
        return
      }

      const copyEl = target.closest('[data-cursor="copy"]')
      if (copyEl) {
        setCursorVisual('copy', 'COPY EMAIL')
        return
      }

      if (target.closest('a, button, [role="tab"]')) {
        setCursorVisual('interactive')
        return
      }

      setCursorVisual('default')
    }

    const onLeave = () => setCursorVisual('hidden')

    // Reset smoothly on route change
    setCursorVisual('hidden')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [prefersReducedMotion, location.pathname])

  if (prefersReducedMotion) return null

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="hidden lg:block pointer-events-none fixed inset-0 z-50"
    >
      <div
        ref={pillRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border border-[#FFFCE1]/30 opacity-0 backdrop-blur-xs"
        style={{ width: 30, height: 30, borderRadius: 999 }}
      >
        <span
          ref={labelRef}
          className="text-[9px] font-mono font-semibold tracking-wider text-[#FFFCE1] whitespace-nowrap opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-[#0AE448] opacity-0"
      />
    </div>
  )
}
