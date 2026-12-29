import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits–inspired interactive Canvas 2D architectural backgrounds:
 * - mode="squares": softly drifting diagonal architectural squares with hovered cell highlight
 * - mode="dots": pointer-proximity illuminating grid of tactile dots
 * Runs RAF only while visible in the viewport (IntersectionObserver) and respects reduced motion.
 */
export function InteractiveCanvasBg({
  mode = 'squares',
  accentColor = '#0AE448',
  className = '',
}) {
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
    let offset = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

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
    }

    const draw = () => {
      const width = canvas.clientWidth || 1
      const height = canvas.clientHeight || 1
      const isLight = document.documentElement.classList.contains('light')

      ctx.clearRect(0, 0, width, height)

      if (mode === 'dots') {
        const gap = 30
        const px = pointerRef.current.x
        const py = pointerRef.current.y
        const maxDist = 135

        for (let x = gap * 0.5; x < width; x += gap) {
          for (let y = gap * 0.5; y < height; y += gap) {
            const dx = x - px
            const dy = y - py
            const dist = Math.hypot(dx, dy)
            const proximity = pointerRef.current.active ? Math.max(0, 1 - dist / maxDist) : 0

            const radius = 1.2 + proximity * 1.9
            ctx.beginPath()
            ctx.arc(x, y, radius, 0, Math.PI * 2)
            if (proximity > 0.08) {
              ctx.fillStyle = accentColor
              ctx.globalAlpha = 0.22 + proximity * 0.65
            } else {
              ctx.fillStyle = isLight ? '#0E100F' : '#FFFCE1'
              ctx.globalAlpha = isLight ? 0.11 : 0.1
            }
            ctx.fill()
          }
        }
        ctx.globalAlpha = 1
      } else {
        const size = 56
        if (!prefersReducedMotion) {
          offset = (offset + 0.22) % size
        }

        const startX = Math.floor(offset) - size
        const startY = Math.floor(offset) - size
        const px = pointerRef.current.x
        const py = pointerRef.current.y

        ctx.lineWidth = 1

        for (let x = startX; x < width + size; x += size) {
          for (let y = startY; y < height + size; y += size) {
            const hovered =
              pointerRef.current.active &&
              px >= x &&
              px < x + size &&
              py >= y &&
              py < y + size

            const centerDist = Math.hypot(x + size / 2 - width / 2, y + size / 2 - height / 2)
            const maxR = Math.hypot(width / 2, height / 2) || 1
            const edgeFade = Math.max(0.08, 1 - (centerDist / maxR) * 0.92)

            if (hovered) {
              ctx.fillStyle = accentColor
              ctx.globalAlpha = isLight ? 0.14 : 0.12
              ctx.fillRect(x, y, size, size)
              ctx.strokeStyle = accentColor
              ctx.globalAlpha = 0.45
              ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1)
            } else {
              ctx.strokeStyle = isLight ? '#0E100F' : '#FFFCE1'
              ctx.globalAlpha = (isLight ? 0.055 : 0.045) * edgeFade
              ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1)
            }
          }
        }
        ctx.globalAlpha = 1
      }

      if (visibleRef.current && !prefersReducedMotion) {
        rafId = requestAnimationFrame(draw)
      } else {
        rafId = null
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting)
        if (visibleRef.current) {
          if (!rafId) draw()
        } else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.01 }
    )

    observer.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onWindowMove, { passive: true })

    draw()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onWindowMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [mode, accentColor, prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  )
}
