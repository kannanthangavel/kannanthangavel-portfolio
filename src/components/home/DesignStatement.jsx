import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { AmbientBackground } from '../motion/BackgroundSystem'

/**
 * GSAP.com `.home-animate`-inspired editorial storytelling stage combining
 * clean grotesque headlines, tactile colored gradient sticker highlights,
 * zero chronological clutter badges, and multi-plane scroll & pointer parallax.
 */
const STATEMENT_SLIDES = [
  {
    prefix: "I didn't start in design. I started in ",
    sticker: 'business.',
    suffix: '',
    bg: 'linear-gradient(135deg, #FF8709 0%, #F7BDF8 100%)',
    tilt: '-1.8deg',
  },
  {
    prefix: 'For years, I watched why people choose, hesitate, and ',
    sticker: 'walk away.',
    suffix: '',
    bg: 'linear-gradient(135deg, #FEC5FB 0%, #CD237F 100%)',
    tilt: '1.6deg',
  },
  {
    prefix: 'Those questions followed me straight into ',
    sticker: 'digital products.',
    suffix: '',
    bg: 'linear-gradient(135deg, #00BAE2 0%, #FEC5FB 100%)',
    tilt: '-1.5deg',
  },
  {
    prefix: 'Why does one screen feel confusing while another earns ',
    sticker: 'immediate trust?',
    suffix: '',
    bg: 'linear-gradient(135deg, #0AE448 0%, #ABFF84 100%)',
    tilt: '1.4deg',
  },
  {
    prefix: 'I began designing ',
    sticker: 'clearer answers.',
    suffix: '',
    bg: 'linear-gradient(135deg, #F7BDF8 0%, #9D95FF 100%)',
    tilt: '-1.6deg',
  },
  {
    prefix: 'Today, I work where business logic meets ',
    sticker: 'interface structure.',
    suffix: '',
    bg: 'linear-gradient(135deg, #00BAE2 0%, #0AE448 100%)',
    tilt: '1.5deg',
  },
  {
    prefix: 'Every screen I design carries a ',
    sticker: 'reason to exist.',
    suffix: '',
    bg: 'linear-gradient(135deg, #FF8709 0%, #FFB76B 100%)',
    tilt: '-1.4deg',
  },
  {
    prefix: 'That is not a slogan. It is how I ',
    sticker: 'practice design.',
    suffix: '',
    bg: 'linear-gradient(135deg, #0AE448 0%, #ABFF84 100%)',
    tilt: '1.2deg',
  },
]

export function DesignStatement() {
  const sectionRef = useRef(null)
  const pinStageRef = useRef(null)
  const textLayerRef = useRef(null)
  const patternLayerRef = useRef(null)
  const decorLayerRef = useRef(null)
  const lineRefs = useRef([])
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove: handleSpotlightMove } = useSpotlight()

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const items = lineRefs.current.filter(Boolean)
      if (!items.length || !pinStageRef.current) return undefined

      gsap.set(items[0], { opacity: 1, y: 0, scale: 1 })
      gsap.set(items.slice(1), { opacity: 0, y: 42, scale: 0.96 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStageRef.current,
          start: 'top 76px',
          end: `+=${items.length * 290}`,
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
        },
      })

      if (patternLayerRef.current) {
        tl.to(
          patternLayerRef.current,
          { yPercent: -10, scale: 1.04, ease: 'none', duration: items.length * 0.65 },
          0
        )
      }

      if (decorLayerRef.current) {
        tl.to(
          decorLayerRef.current,
          { rotation: 180, scale: 1.06, ease: 'none', duration: items.length * 0.65 },
          0
        )
      }

      tl.to({}, { duration: 0.22 }, 0)

      items.slice(1).forEach((nextEl, idx) => {
        const currentEl = items[idx]
        const stepPos = 0.25 + idx * 0.62
        tl.to(
          currentEl,
          {
            opacity: 0,
            y: -38,
            scale: 0.97,
            duration: 0.24,
            ease: 'power2.in',
          },
          stepPos
        ).to(
          nextEl,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power3.out',
          },
          stepPos + 0.16
        )
      })

      return () => {
        ScrollTrigger.refresh()
      }
    })

    mm.add('(max-width: 767px)', () => {
      const items = lineRefs.current.filter(Boolean)
      gsap.set(items, { clearProps: 'all' })
      items.forEach((el, idx) => {
        if (idx === 0) return
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        )
      })
    })

    return () => mm.revert()
  }, [prefersReducedMotion])

  const handlePointerMove = (e) => {
    handleSpotlightMove(e)
    if (prefersReducedMotion || !textLayerRef.current) return
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return

    const rect = e.currentTarget.getBoundingClientRect()
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 14

    gsap.to(textLayerRef.current, {
      x: offsetX,
      y: offsetY,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handlePointerLeave = () => {
    if (!textLayerRef.current) return
    gsap.to(textLayerRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="Personal Story"
      className="spotlight-surface relative overflow-hidden bg-[#0E100F] py-14 md:py-0"
    >
      <div
        ref={patternLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <AmbientBackground variant="story" pattern="dots" showGrain spotlight />
      </div>

      {/* Subtle Scroll-Scrubbed Sculptural GSAP Motif */}
      <div
        ref={decorLayerRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-14 top-1/2 -translate-y-1/2 opacity-20"
      >
        <svg width="168" height="168" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="storyWindmill" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF8709" />
              <stop offset="100%" stopColor="#FEC5FB" />
            </linearGradient>
          </defs>
          <path d="M8 8C20 8 30 18 30 30H8V8Z" fill="url(#storyWindmill)" />
          <path d="M56 8C44 8 34 18 34 30H56V8Z" fill="url(#storyWindmill)" />
          <path d="M8 56C20 56 30 46 30 34H8V56Z" fill="url(#storyWindmill)" />
          <path d="M56 56C44 56 34 46 34 34H56V56Z" fill="url(#storyWindmill)" />
        </svg>
      </div>

      <div
        ref={pinStageRef}
        className="portfolio-container relative z-10 md:min-h-[calc(100vh-76px)] flex flex-col items-center justify-center py-16 md:py-12"
      >
        <div
          ref={textLayerRef}
          className={`w-full max-w-4xl mx-auto text-center ${
            prefersReducedMotion
              ? 'space-y-12'
              : 'space-y-16 md:space-y-0 md:grid md:place-items-center'
          }`}
        >
          {STATEMENT_SLIDES.map((item, idx) => (
            <p
              key={item.sticker}
              ref={(el) => {
                lineRefs.current[idx] = el
              }}
              className={`font-display text-2xl sm:text-4xl lg:text-[46px] font-medium leading-[1.34] tracking-tight text-[#FFFCE1] ${
                !prefersReducedMotion ? 'md:col-start-1 md:row-start-1' : ''
              }`}
            >
              <span>{item.prefix}</span>
              <span
                style={{
                  background: item.bg,
                  transform: `rotate(${item.tilt})`,
                }}
                className="gsap-sticker inline-block rounded-lg px-3.5 py-0.5 sm:px-4 sm:py-1 font-semibold tracking-tight mx-1 transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]"
              >
                {item.sticker}
              </span>
              {item.suffix && <span>{item.suffix}</span>}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
