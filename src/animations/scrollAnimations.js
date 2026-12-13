import { gsap, MOTION_EASE } from './gsapConfig'
import { registerSplitTextReveals } from './textAnimations'

/**
 * Registers consistent ScrollTrigger entrance, mask-reveal, parallax, and SVG line-drawing animations
 * inside the caller's gsap.context(). Respects prefers-reduced-motion strictly.
 */
export function registerScrollReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return

  registerSplitTextReveals(rootElement, prefersReducedMotion)

  const revealBlocks = rootElement.querySelectorAll('[data-reveal]')
  revealBlocks.forEach((el) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0)
    const dir = el.getAttribute('data-reveal')
    const xStart = dir === 'left' ? -32 : dir === 'right' ? 32 : 0
    const yStart = dir === 'left' || dir === 'right' ? 12 : 28

    gsap.fromTo(
      el,
      { x: xStart, y: yStart, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.76,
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
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.68,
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
      { clipPath: 'inset(7% 0% 7% 0% round 18px)', opacity: 0.75, scale: 1.05 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        opacity: 1,
        scale: 1,
        duration: 0.95,
        ease: 'power4.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: mask,
          start: 'top 88%',
          once: true,
        },
      }
    )
  })

  // Restrained desktop-only scroll parallax
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
    const parallaxItems = rootElement.querySelectorAll('[data-parallax]')
    parallaxItems.forEach((el) => {
      const distance = Number(el.getAttribute('data-parallax') || 26)
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      )
    })
  }

  // Scroll-drawn horizontal dividers / SVG paths
  const drawLines = rootElement.querySelectorAll('[data-draw-line]')
  drawLines.forEach((line) => {
    const axis = line.getAttribute('data-draw-line') === 'y' ? 'scaleY' : 'scaleX'
    gsap.fromTo(
      line,
      { [axis]: 0 },
      {
        [axis]: 1,
        duration: 0.9,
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
