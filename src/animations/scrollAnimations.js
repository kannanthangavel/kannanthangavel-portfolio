import { gsap } from './gsapConfig'

const SMOOTH_EASE = 'power3.out'

/**
 * Registers cohesive ScrollTrigger reveals AND GSAP.com-inspired multi-plane
 * scroll parallax, image window glide, kinetic horizontal bands, and scrubbed scale
 * entrances inside the caller's gsap.context().
 */
export function registerScrollReveals(rootElement, prefersReducedMotion) {
  if (!rootElement || prefersReducedMotion) return undefined

  const revealBlocks = rootElement.querySelectorAll('[data-reveal], [data-text-reveal]')
  revealBlocks.forEach((el) => {
    const delay = Number(el.getAttribute('data-reveal-delay') || 0)
    gsap.fromTo(
      el,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        delay,
        ease: SMOOTH_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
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
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.48,
        stagger: 0.045,
        ease: SMOOTH_EASE,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 95%',
          once: true,
        },
      }
    )
  })

  const imageMasks = rootElement.querySelectorAll('[data-image-reveal]')
  imageMasks.forEach((mask) => {
    gsap.fromTo(
      mask,
      { clipPath: 'inset(5% 0% 5% 0% round 18px)', opacity: 0.85, scale: 1.025 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        opacity: 1,
        scale: 1,
        duration: 0.72,
        ease: 'expo.out',
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: mask,
          start: 'top 92%',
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
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 92%',
          once: true,
        },
      }
    )
  })

  /* Desktop / Tablet GSAP Multi-Plane Scroll Parallax Layer */
  const mm = gsap.matchMedia()
  mm.add('(min-width: 768px)', () => {
    // 1. Hero Multi-Plane Exit Parallax (typography vs card vs ambient glow)
    const heroSection = rootElement.querySelector('[data-hero-section]')
    if (heroSection) {
      const heroLeft = heroSection.querySelector('[data-hero-parallax="left"]')
      const heroRight = heroSection.querySelector('[data-hero-parallax="right"]')
      const heroGlow = heroSection.querySelector('[data-hero-parallax="glow"]')

      if (heroLeft) {
        gsap.fromTo(
          heroLeft,
          { y: 0, opacity: 1 },
          {
            y: -44,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        )
      }

      if (heroRight) {
        gsap.fromTo(
          heroRight,
          { y: 0, scale: 1 },
          {
            y: 42,
            scale: 0.96,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        )
      }

      if (heroGlow) {
        gsap.fromTo(
          heroGlow,
          { y: 0, scale: 1 },
          {
            y: 84,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          }
        )
      }
    }

    // 2. Column / Card Differential Vertical Parallax
    const verticalParallaxEls = rootElement.querySelectorAll('[data-parallax-y], [data-parallax]')
    verticalParallaxEls.forEach((el) => {
      const dist = Number(el.getAttribute('data-parallax-y') || el.getAttribute('data-parallax') || 28)
      gsap.fromTo(
        el,
        { y: -dist },
        {
          y: dist,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    // 3. Opposing Horizontal Scroll-Scrubbed Ribbons
    const horizontalEls = rootElement.querySelectorAll('[data-parallax-x]')
    horizontalEls.forEach((el) => {
      const dist = Number(el.getAttribute('data-parallax-x') || 8)
      gsap.fromTo(
        el,
        { xPercent: -dist },
        {
          xPercent: dist,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    // 4. Inner Image Window Parallax Glide
    const parallaxImgs = rootElement.querySelectorAll('[data-parallax-img]')
    parallaxImgs.forEach((imgWrap) => {
      gsap.fromTo(
        imgWrap,
        { yPercent: -3.5, scale: 1.055 },
        {
          yPercent: 3.5,
          scale: 1.055,
          ease: 'none',
          scrollTrigger: {
            trigger: imgWrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    // 5. Scroll-Scrubbed Geometric Rotation Accents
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
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    // 6. Scroll-Scrubbed Weighty Panel Scale-In
    const scaleIns = rootElement.querySelectorAll('[data-scale-in]')
    scaleIns.forEach((panel) => {
      gsap.fromTo(
        panel,
        { scale: 0.945, y: 20 },
        {
          scale: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: panel,
            start: 'top 96%',
            end: 'top 52%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        }
      )
    })
  })

  return () => mm.revert()
}
