import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * React Bits–inspired ShinyText: subtle specular sheen sweeping smoothly across
 * eyebrow labels and accent captions in Dark & Light modes.
 */
export function ShinyText({ children, className = '' }) {
  return <span className={`rb-shiny-text ${className}`}>{children}</span>
}

/**
 * React Bits–inspired BlurText: word-by-word blur-to-sharp reveal driven by
 * GSAP ScrollTrigger inside a clean unmount context.
 */
export function BlurText({ text, as: Tag = 'h2', className = '' }) {
  const elRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const words = text.split(' ')

  useEffect(() => {
    if (prefersReducedMotion || !elRef.current) return undefined
    const wordEls = elRef.current.querySelectorAll('[data-blur-word]')
    if (!wordEls.length) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0, y: 12, filter: 'blur(7px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity,filter',
          scrollTrigger: {
            trigger: elRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      )
    }, elRef)

    return () => ctx.revert()
  }, [prefersReducedMotion, text])

  return (
    <Tag ref={elRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-blur-word
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </span>
      ))}
    </Tag>
  )
}
