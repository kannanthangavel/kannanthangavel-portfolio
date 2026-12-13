import { gsap, MOTION_EASE } from './gsapConfig'

/**
 * Registers consistent ScrollTrigger entrance animations inside the active gsap.context().
 * Uses transform & opacity only to avoid layout thrashing.
 */
export function registerScrollReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  const revealBlocks = rootElement.querySelectorAll('[data-reveal]')
  revealBlocks.forEach((el) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0)
    gsap.fromTo(
      el,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.72,
        delay,
        ease: MOTION_EASE,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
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
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: MOTION_EASE,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      }
    )
  })

  const imageMasks = rootElement.querySelectorAll('[data-image-reveal]')
  imageMasks.forEach((mask) => {
    gsap.fromTo(
      mask,
      { clipPath: 'inset(6% 0% 6% 0% round 16px)', opacity: 0.85, scale: 0.985 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 16px)',
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: MOTION_EASE,
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: mask,
          start: 'top 88%',
          once: true,
        },
      }
    )
  })
}
