import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROFILE_DATA } from '../../data/profile'

export function BrandLogo({ className = '' }) {
  const [logoErr, setLogoErr] = useState(false)

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-none ${className}`}
      aria-label="Kannan Thangavel — Home"
    >
      {PROFILE_DATA.logoSrc && !logoErr ? (
        <img
          src={PROFILE_DATA.logoSrc}
          alt="Kannan Thangavel Logo"
          width={24}
          height={27}
          onError={() => setLogoErr(true)}
          className="w-[24px] h-[27px] object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <svg
          width="24"
          height="27"
          viewBox="0 0 53 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path d="M6 6L17 4V35L6 29V6Z" fill="#0AE448" />
          <path d="M6 39L38 11V24L6 53V39Z" fill="#9EFD80" />
          <path d="M25 36L45 53H33L19 41L25 36Z" fill="#F3FFEE" />
        </svg>
      )}
      <span className="font-display text-[17px] font-medium tracking-tight text-[#FFFCE1]">
        Kannan Thangavel
      </span>
    </Link>
  )
}
