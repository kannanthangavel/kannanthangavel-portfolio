import { useEffect, useRef, useState } from 'react'
import { PROFILE_DATA } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { gsap } from '../../animations/gsapConfig'

export function Preloader() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return false
      return !window.sessionStorage.getItem('kt_preloader_shown')
    } catch {
      return false
    }
  })

  const rootRef = useRef(null)
  const markRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    if (!visible || prefersReducedMotion) return undefined

    try {
      window.sessionStorage.setItem('kt_preloader_shown', '1')
    } catch {
      // Ignore storage errors
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      })

      tl.fromTo(
        markRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.42, ease: 'power2.inOut' },
          '-=0.1'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.5,
          ease: 'power3.inOut',
        })
    }, rootRef)

    return () => ctx.revert()
  }, [visible, prefersReducedMotion])

  if (!visible || prefersReducedMotion) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#0E100F] flex flex-col items-center justify-center px-6"
    >
      <div ref={markRef} className="flex items-center gap-3">
        {PROFILE_DATA.logoSrc && (
          <img
            src={PROFILE_DATA.logoSrc}
            alt=""
            width={28}
            height={32}
            className="w-[28px] h-[32px] object-contain"
          />
        )}
        <span className="font-display text-lg font-medium tracking-tight text-[#FFFCE1]">
          {PROFILE_DATA.name}
        </span>
      </div>
      <div className="mt-4 w-36 h-[2px] rounded-full bg-[#42433D]/50 overflow-hidden">
        <div
          ref={barRef}
          className="w-full h-full origin-left bg-gradient-to-r from-[#0AE448] to-[#00BAE2]"
        />
      </div>
    </div>
  )
}
