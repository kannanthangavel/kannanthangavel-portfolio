import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Calm, understated cursor-proximity dot matrix.
 * Stays completely still until the cursor moves near points, illuminating nearby
 * dots subtly in the page accent color without distracting background drift.
 */
export function InteractiveCanvasBg({ accentColor = '#0AE448', className = '' }) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: -9999, y: -9999, active: false })
  const visibleRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof window === 'undefined') return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = null

    const renderDots = () => {
      rafId = null
      const width = canvas.clientWidth || 1
      const height = canvas.clientHeight || 1
      const isLight = document.documentElement.classList.contains('light')

      ctx.clearRect(0, 0, width, height)

      const gap = 32
      const px = pointerRef.current.x
      const py = pointerRef.current.y
      const maxDist = 140

      for (let x = gap * 0.5; x < width; x += gap) {
        for (let y = gap * 0.5; y < height; y += gap) {
          const dist = Math.hypot(x - px, y - py)
          const proximity =
            !prefersReducedMotion && pointerRef.current.active
              ? Math.max(0, 1 - dist / maxDist)
              : 0

          const radius = 1.15 + proximity * 1.4
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)

          if (proximity > 0.08) {
            ctx.fillStyle = accentColor
            ctx.globalAlpha = 0.2 + proximity * 0.55
          } else {
            ctx.fillStyle = isLight ? '#0E100F' : '#FFFCE1'
            ctx.globalAlpha = isLight ? 0.09 : 0.08
          }
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const scheduleRender = () => {
      if (!rafId && visibleRef.current) {
        rafId = requestAnimationFrame(renderDots)
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      renderDots()
    }

    const onWindowMove = (e) => {
      if (!visibleRef.current || prefersReducedMotion) return
      const rect = canvas.getBoundingClientRect()
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      pointerRef.current = inside
        ? { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
        : { x: -9999, y: -9999, active: false }
      scheduleRender()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting)
        if (visibleRef.current) renderDots()
      },
      { threshold: 0.01 }
    )

    resize()
    observer.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onWindowMove, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onWindowMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [accentColor, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  )
}
