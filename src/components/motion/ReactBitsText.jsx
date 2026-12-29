import { useEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Clean word-by-word entrance reveal driven by GSAP ScrollTrigger.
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
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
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
