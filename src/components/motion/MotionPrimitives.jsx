import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MagneticWrap } from '../common/MagneticWrap'

export function SectionReveal({ children, className = '', direction = 'up', delay = 0 }) {
  const revealAttr = direction === 'left' || direction === 'right' ? direction : ''
  return (
    <div
      data-reveal={revealAttr}
      data-reveal-delay={delay || undefined}
      className={className}
    >
      {children}
    </div>
  )
}

export function TextReveal({ children, className = '', as = 'p' }) {
  const Tag = as
  return (
    <Tag data-reveal className={className}>
      {children}
    </Tag>
  )
}

export function SplitTextReveal({ children, className = '', as = 'h2' }) {
  const Tag = as
  return (
    <Tag data-text-reveal className={className}>
      {children}
    </Tag>
  )
}

export function ImageReveal({ children, className = '' }) {
  return (
    <div data-image-reveal className={className}>
      {children}
    </div>
  )
}

export function ParallaxImage({ children, distance = 28, className = '' }) {
  return (
    <div data-parallax={distance} className={className}>
      {children}
    </div>
  )
}

export function MagneticButton({ children, className = '' }) {
  return <MagneticWrap className={className}>{children}</MagneticWrap>
}

export function StackingPanels({ children, className = '' }) {
  return (
    <div data-stagger-group className={className}>
      {children}
    </div>
  )
}

export function TimelineReveal({ children, className = '' }) {
  return (
    <div data-reveal className={className}>
      {children}
    </div>
  )
}

export function AnimatedCTA({
  to,
  href,
  onClick,
  label,
  variant = 'primary',
  cursorLabel = 'Open',
  className = '',
}) {
  const baseClass =
    variant === 'primary'
      ? 'pill-btn cta-glow inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-semibold text-[#0E100F] cursor-pointer'
      : 'pill-btn inline-flex items-center justify-center gap-2 rounded-full border border-[#42433D] bg-[#0E100F] px-7 py-3 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448] hover:text-[#0AE448] cursor-pointer'

  const primaryStyle =
    variant === 'primary'
      ? { background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)' }
      : undefined

  const inner = (
    <>
      <span>{label}</span>
      <ArrowUpRight
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </>
  )

  if (to) {
    return (
      <MagneticWrap>
        <Link
          to={to}
          data-cursor-label={cursorLabel}
          style={primaryStyle}
          className={`group ${baseClass} ${className}`}
        >
          {inner}
        </Link>
      </MagneticWrap>
    )
  }

  if (href) {
    return (
      <MagneticWrap>
        <a
          href={href}
          data-cursor-label={cursorLabel}
          style={primaryStyle}
          className={`group ${baseClass} ${className}`}
        >
          {inner}
        </a>
      </MagneticWrap>
    )
  }

  return (
    <MagneticWrap>
      <button
        type="button"
        onClick={onClick}
        data-cursor-label={cursorLabel}
        style={primaryStyle}
        className={`group ${baseClass} ${className}`}
      >
        {inner}
      </button>
    </MagneticWrap>
  )
}
