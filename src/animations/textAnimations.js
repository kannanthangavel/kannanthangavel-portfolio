import { gsap, SplitText } from './gsapConfig'

const EDITORIAL_EASE = 'expo.out'

/**
 * Masked SplitText headline reveal + subtle stagger for supporting copy, identity label,
 * and actions. Zero aggressive blur jank; pure GPU transform & opacity.
 */
export function animateHeroEntrance(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  const tl = gsap.timeline({ defaults: { ease: EDITORIAL_EASE } })
  const heroTitle = rootElement.querySelector('[data-hero-title]')
  const heroSub = rootElement.querySelector('[data-hero-sub]')
  const heroActions = rootElement.querySelectorAll('[data-hero-action]')
  const heroVisual = rootElement.querySelector('[data-hero-visual]')

  if (heroTitle) {
    try {
      const split = new SplitText(heroTitle, { type: 'lines', mask: 'lines' })
      tl.fromTo(
        split.lines,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.88,
          stagger: 0.08,
          ease: EDITORIAL_EASE,
          clearProps: 'transform',
        }
      )
    } catch {
      tl.fromTo(
        heroTitle,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, clearProps: 'transform' }
      )
    }
  }

  if (heroSub) {
    tl.fromTo(
      heroSub,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform' },
      '-=0.52'
    )
  }

  if (heroActions.length) {
    tl.fromTo(
      heroActions,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.07,
        clearProps: 'transform',
      },
      '-=0.48'
    )
  }

  if (heroVisual) {
    tl.fromTo(
      heroVisual,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: EDITORIAL_EASE, clearProps: 'transform' },
      '-=0.55'
    )
  }
}
