import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import { useReducedMotion } from './useReducedMotion'

/**
 * Synchronizes Lenis smooth scrolling with GSAP's ticker and ScrollTrigger.
 * Automatically disables smooth scroll when prefers-reduced-motion is active.
 */
export function useSmoothScroll() {
  const lenisRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    window.__portfolioLenis = lenis

    const updateScrollTrigger = () => ScrollTrigger.update()
    lenis.on('scroll', updateScrollTrigger)

    const tick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', updateScrollTrigger)
      lenis.destroy()
      lenisRef.current = null
      if (window.__portfolioLenis === lenis) {
        delete window.__portfolioLenis
      }
    }
  }, [prefersReducedMotion])

  return lenisRef
}
