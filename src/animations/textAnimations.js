import { gsap, SplitText, MOTION_EASE } from './gsapConfig'

/**
 * Animates hero headlines line-by-line with GSAP SplitText while preserving natural reading order.
 * Runs safely inside a caller's gsap.context() and reverts cleanly.
 */
export function animateHeroEntrance(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } })
  const heroTitle = rootElement.querySelector('[data-hero-title]')
  const heroSub = rootElement.querySelector('[data-hero-sub]')
  const heroActions = rootElement.querySelectorAll('[data-hero-action]')

  if (heroTitle) {
    try {
      const split = new SplitText(heroTitle, { type: 'lines', mask: 'lines' })
      tl.fromTo(
        split.lines,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.09, clearProps: 'transform' }
      )
    } catch {
      tl.fromTo(heroTitle, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 })
    }
  }

  if (heroSub) {
    tl.fromTo(
      heroSub,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
      '-=0.45'
    )
  }

  if (heroActions.length) {
    tl.fromTo(
      heroActions,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, clearProps: 'transform' },
      '-=0.4'
    )
  }
}
