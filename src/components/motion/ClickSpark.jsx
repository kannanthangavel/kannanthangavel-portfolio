import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const SPARK_COLORS = ['#0AE448', '#00BAE2', '#FF8709', '#F100CB']

/**
 * Global React Bits–inspired ClickSpark Canvas overlay.
 * Emits fast micro-sparks on clicks using Canvas 2D only while bursts are active.
 */
export function ClickSpark() {
  const canvasRef = useRef(null)
  const sparksRef = useRef([])
  const rafRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      const remaining = []
      for (const s of sparksRef.current) {
        const elapsed = now - s.start
        const progress = elapsed / s.duration
        if (progress >= 1) continue

        const ease = 1 - Math.pow(1 - progress, 3)
        const dist = ease * s.radius
        const len = Math.max(2, (1 - progress) * s.lineLength)
        const x1 = s.x + Math.cos(s.angle) * dist
        const y1 = s.y + Math.sin(s.angle) * dist
        const x2 = s.x + Math.cos(s.angle) * (dist + len)
        const y2 = s.y + Math.sin(s.angle) * (dist + len)

        ctx.strokeStyle = s.color
        ctx.globalAlpha = Math.max(0, 1 - progress)
        ctx.lineWidth = 1.8
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        remaining.push(s)
      }

      ctx.globalAlpha = 1
      sparksRef.current = remaining

      if (remaining.length > 0) {
        rafRef.current = requestAnimationFrame(drawFrame)
      } else {
        rafRef.current = null
      }
    }

    const handlePointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const now = performance.now()
      const count = 8
      for (let i = 0; i < count; i += 1) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / count + (Math.random() * 0.25 - 0.125),
          radius: 18 + Math.random() * 14,
          lineLength: 7 + Math.random() * 4,
          duration: 360,
          start: now,
          color: SPARK_COLORS[i % SPARK_COLORS.length],
        })
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(drawFrame)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', handlePointerDown)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9995] w-screen h-screen"
    />
  )
}
