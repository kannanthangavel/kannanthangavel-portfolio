import { gsap, SplitText, MOTION_EASE } from './gsapConfig'

/**
 * Animates hero headlines line-by-line with GSAP SplitText (masked lines + blur-to-sharp),
 * followed by staggered supporting paragraph and CTA actions.
 */
export function animateHeroEntrance(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } })
  const heroTitle = rootElement.querySelector('[data-hero-title]')
  const heroSub = rootElement.querySelector('[data-hero-sub]')
  const heroActions = rootElement.querySelectorAll('[data-hero-action]')
  const heroVisual = rootElement.querySelector('[data-hero-visual]')

  if (heroTitle) {
    try {
      const split = new SplitText(heroTitle, { type: 'lines', mask: 'lines' })
      tl.fromTo(
        split.lines,
        { yPercent: 108, opacity: 0, filter: 'blur(6px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform,filter',
        }
      )
    } catch {
      tl.fromTo(
        heroTitle,
        { y: 26, opacity: 0, filter: 'blur(4px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, clearProps: 'transform,filter' }
      )
    }
  }

  if (heroSub) {
    try {
      const subSplit = new SplitText(heroSub, { type: 'lines', mask: 'lines' })
      tl.fromTo(
        subSplit.lines,
        { yPercent: 70, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          clearProps: 'transform',
        },
        '-=0.45'
      )
    } catch {
      tl.fromTo(
        heroSub,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
        '-=0.45'
      )
    }
  }

  if (heroActions.length) {
    tl.fromTo(
      heroActions,
      { y: 18, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.58,
        stagger: 0.08,
        clearProps: 'transform',
      },
      '-=0.38'
    )
  }

  if (heroVisual) {
    tl.fromTo(
      heroVisual,
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' },
      '-=0.65'
    )
  }
}

/**
 * Registers scroll-triggered masked SplitText reveals for headings annotated with [data-text-reveal].
 */
export function registerSplitTextReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return
  const targets = rootElement.querySelectorAll('[data-text-reveal]')
  targets.forEach((el) => {
    try {
      const split = new SplitText(el, { type: 'lines', mask: 'lines' })
      gsap.fromTo(
        split.lines,
        { yPercent: 95, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    } catch {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          ease: MOTION_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    }
  })
}
