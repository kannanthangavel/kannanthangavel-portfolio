import { gsap } from './gsapConfig'

const SMOOTH_EASE = 'power3.out'

/**
 * Clean, single-layer 60fps ScrollTrigger reveal and gentle column parallax system.
 * Avoids overlapping multi-level transform locks so scrolling remains silky across
 * all screen sizes and disables gracefully when prefers-reduced-motion is active.
 */
export function registerScrollReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return undefined

  const revealBlocks = rootElement.querySelectorAll('[data-reveal], [data-text-reveal]')
  revealBlocks.forEach((el) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0)
    gsap.fromTo(
      el,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        delay,
        ease: SMOOTH_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 93%',
          once: true,
        },
      }
    )
  })

  const staggerGroups = rootElement.querySelectorAll('[data-stagger-group]')
  staggerGroups.forEach((group) => {
    const items = group.querySelectorAll('[data-stagger-item]')
    if (!items.length) return

    gsap.fromTo(
      items,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: SMOOTH_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 93%',
          once: true,
        },
      }
    )
  })

  const drawLines = rootElement.querySelectorAll('[data-draw-line]')
  drawLines.forEach((line) => {
    const axis = line.getAttribute('data-draw-line') === 'y' ? 'scaleY' : 'scaleX'
    gsap.fromTo(
      line,
      { [axis]: 0 },
      {
        [axis]: 1,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 92%',
          once: true,
        },
      }
    )
  })

  const mm = gsap.matchMedia()
  mm.add('(min-width: 1024px)', () => {
    // Subtle restrained column depth offset without nested fighting transforms
    const colEls = rootElement.querySelectorAll('[data-parallax-y], [data-parallax]')
    colEls.forEach((el) => {
      const raw = Number(el.getAttribute('data-parallax-y') || el.getAttribute('data-parallax') || 16)
      const clamped = Math.max(-18, Math.min(18, raw))
      gsap.fromTo(
        el,
        { y: -clamped },
        {
          y: clamped,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    // Subtle scroll rotation on intersection nodes
    const spinEls = rootElement.querySelectorAll('[data-parallax-rotate]')
    spinEls.forEach((el) => {
      const deg = Number(el.getAttribute('data-parallax-rotate') || 180)
      gsap.fromTo(
        el,
        { rotation: 0 },
        {
          rotation: deg,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        }
      )
    })
  })

  return () => mm.revert()
}
