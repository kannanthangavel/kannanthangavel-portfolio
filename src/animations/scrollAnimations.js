import { gsap } from './gsapConfig'

const SMOOTH_EASE = 'power3.out'

/**
 * Registers cohesive ScrollTrigger reveals across sections, groups, media containers,
 * and progressive draw lines inside the caller's gsap.context().
 */
export function registerScrollReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  const revealBlocks = rootElement.querySelectorAll('[data-reveal], [data-text-reveal]')
  revealBlocks.forEach((el) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0)
    gsap.fromTo(
      el,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.68,
        delay,
        ease: SMOOTH_EASE,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 89%',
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
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.64,
        stagger: 0.065,
        ease: SMOOTH_EASE,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 87%',
          once: true,
        },
      }
    )
  })

  const imageMasks = rootElement.querySelectorAll('[data-image-reveal]')
  imageMasks.forEach((mask) => {
    gsap.fromTo(
      mask,
      { clipPath: 'inset(5% 0% 5% 0% round 18px)', opacity: 0.8, scale: 1.03 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'expo.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: mask,
          start: 'top 89%',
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
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 90%',
          once: true,
        },
      }
    )
  })
}
