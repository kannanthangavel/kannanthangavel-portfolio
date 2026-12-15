import { useState } from 'react'
import { Briefcase, GraduationCap, Heart, Lightbulb, PenTool, Compass, CheckCircle2, User } from 'lucide-react'
import { PROFILE_DATA } from '../../data/profile'
import { SITE_META } from '../../data/navigation'

const APPROACH_ICONS = [Heart, Compass, Lightbulb, PenTool, CheckCircle2]

function ToolBadge({ tool }) {
  const [imgErr, setImgErr] = useState(false)
  const displayName = tool.name.replace('Adobe ', '')

  return (
    <div
      title={tool.name}
      className="group flex flex-col items-center gap-1.5 rounded-xl border border-[#42433D]/25 bg-white px-3 py-2.5 min-w-[74px] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#0AE448]/60"
    >
      <div
        style={{ backgroundColor: tool.bg, color: tool.fg }}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shadow-inner border border-black/10 shrink-0"
      >
        {!imgErr && tool.iconSrc ? (
          <img
            src={tool.iconSrc}
            alt={tool.name}
            onError={() => setImgErr(true)}
            className="w-5 h-5 object-contain"
          />
        ) : (
          <span aria-hidden="true">{tool.short}</span>
        )}
      </div>
      <span className="text-[11px] font-medium text-[#191919] text-center leading-none">
        {displayName}
      </span>
    </div>
  )
}

function SolarSystemPortrait({ portraitSrc, variant }) {
  const [portraitErr, setPortraitErr] = useState(false)
  const isResume = variant === 'resume'

  return (
    <div className="solar-stage relative w-56 h-56 sm:w-60 sm:h-60 mb-3 flex items-center justify-center select-none">
      {/* Interactive Solar System Concentric Rings & Orbiting Planets */}
      <svg
        viewBox="0 0 240 240"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path
            id={`solar-arc-${variant}`}
            d="M 28,122 A 92,92 0 0,1 182,42"
          />
        </defs>

        {/* Orbital Track Rings */}
        <circle
          cx="120"
          cy="120"
          r="84"
          fill="none"
          stroke="rgba(0, 186, 226, 0.35)"
          strokeWidth="1.25"
        />
        <circle
          cx="120"
          cy="120"
          r="98"
          fill="none"
          stroke="rgba(10, 228, 72, 0.28)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="120"
          cy="120"
          r="112"
          fill="none"
          stroke="rgba(255, 135, 9, 0.22)"
          strokeWidth="1"
        />

        {/* Curved Label Along Upper Orbit */}
        <text
          fill="#059669"
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.45"
        >
          <textPath href={`#solar-arc-${variant}`} startOffset="8%">
            Open to Opportunities
          </textPath>
        </text>

        {/* Orbit 1 (CW) — Cyan Planet + Trailing Satellites */}
        <g className="solar-orbit-cw">
          <circle cx="120" cy="36" r="5" fill="#00BAE2" />
          <circle cx="120" cy="36" r="9" fill="rgba(0, 186, 226, 0.22)" />
          <circle cx="54" cy="172" r="3" fill="#00BAE2" opacity="0.7" />
        </g>

        {/* Orbit 2 (CCW) — Emerald Green Planet */}
        <g className="solar-orbit-ccw">
          <circle cx="218" cy="120" r="4.5" fill="#0AE448" />
          <circle cx="218" cy="120" r="8.5" fill="rgba(10, 228, 72, 0.22)" />
        </g>

        {/* Orbit 3 (Outer Slow CW) — Warm Amber Node */}
        <g className="solar-orbit-outer">
          <circle cx="42" cy="40" r="4" fill="#FF8709" />
          <circle cx="198" cy="198" r="2.8" fill="#00BAE2" opacity="0.75" />
        </g>
      </svg>

      {/* Center Circular Portrait Avatar */}
      <div
        style={{
          background: isResume
            ? 'linear-gradient(135deg, #0AE448 0%, #F9A8D4 55%, #F100CB 100%)'
            : 'linear-gradient(135deg, #FF8709 0%, #0AE448 55%, #00BAE2 100%)',
        }}
        className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 shadow-md overflow-hidden flex items-center justify-center transition-transform duration-500 hover:scale-[1.03]"
      >
        {portraitSrc && !portraitErr ? (
          <div className="w-full h-full rounded-full overflow-hidden bg-[#191919]">
            <img
              src={portraitSrc}
              alt="Kannan Thangavel — Open to Opportunities"
              onError={() => setPortraitErr(true)}
              className="w-full h-full object-cover object-[50%_38%] scale-[1.42]"
            />
          </div>
        ) : (
          <div className="w-full h-full rounded-full bg-[#191919]/90 text-[#FFFCE1] flex flex-col items-center justify-center gap-1 p-2">
            <User className="w-8 h-8 text-[#0AE448]" aria-hidden="true" />
            <span className="text-[10px] text-[#BBBAA6]">Portrait</span>
          </div>
        )}
      </div>
    </div>
  )
}

export function AboutBento({ variant = 'home', onDownloadResume }) {
  const isResume = variant === 'resume'

  const bioCard = (
    <div
      style={{
        background: 'linear-gradient(135deg, #6CE4F7 0%, #A6EFFF 100%)',
      }}
      className="rounded-[18px] p-5 text-[#191919] text-xs sm:text-[13px] leading-[1.6] border border-[#00BAE2]/40"
    >
      {PROFILE_DATA.bio}
    </div>
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left Column — Interactive Solar System Profile */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bento-card p-6 flex-1 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <SolarSystemPortrait
            portraitSrc={PROFILE_DATA.portraitSrc}
            variant={variant}
          />

          <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#191919]">
            {PROFILE_DATA.name}
          </h3>

          {isResume ? (
            <>
              <p className="mt-1.5 text-xs font-medium text-[#42433D]">
                {PROFILE_DATA.rolePill}
              </p>
              <button
                type="button"
                onClick={onDownloadResume}
                style={{
                  background: 'linear-gradient(90deg, #FF8709 0%, #FFB76B 100%)',
                }}
                className="pill-btn mt-4 rounded-full px-6 py-2.5 text-xs font-semibold text-[#191919] shadow-sm cursor-pointer"
              >
                Download Resume
              </button>
            </>
          ) : (
            <span className="mt-2 inline-block rounded-full bg-[#A6EFFF] px-4 py-1 text-[11px] font-medium text-[#191919]">
              {PROFILE_DATA.rolePill}
            </span>
          )}
        </div>

        {isResume && bioCard}
      </div>

      {/* Right Column */}
      <div className="lg:col-span-8 flex flex-col gap-4 justify-between">
        {!isResume && bioCard}

        {/* Currently Working At + Foundation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bento-card-sm p-5">
            <div className="flex items-center gap-2 text-xs text-[#6B7280] font-medium mb-2">
              <span className="w-6 h-6 rounded-full bg-[#00BAE2]/15 text-[#00BAE2] flex items-center justify-center">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>{PROFILE_DATA.currentRole.label}</span>
            </div>
            <p className="font-display text-base font-semibold text-[#191919]">
              {PROFILE_DATA.currentRole.company}
            </p>
            <p className="text-xs text-[#42433D] mt-0.5">
              {PROFILE_DATA.currentRole.title}
            </p>
          </div>

          <div className="bento-card-sm p-5">
            <div className="flex items-center gap-2 text-xs text-[#6B7280] font-medium mb-2">
              <span className="w-6 h-6 rounded-full bg-[#00BAE2]/15 text-[#00BAE2] flex items-center justify-center">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>{PROFILE_DATA.foundation.label}</span>
            </div>
            <p className="font-display text-base font-semibold text-[#191919]">
              {PROFILE_DATA.foundation.degree}
            </p>
            <p className="text-xs text-[#42433D] mt-0.5">
              {PROFILE_DATA.foundation.institution}
            </p>
          </div>
        </div>

        {/* Design Approach */}
        <div className="bento-card-sm p-5">
          <p className="text-xs font-medium text-[#6B7280] mb-4">
            Design Approach
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {PROFILE_DATA.designApproach.map((item, idx) => {
              const Icon = APPROACH_ICONS[idx] || Compass
              return (
                <div key={item.step} className="flex flex-col items-start">
                  <span
                    style={{ backgroundColor: `${item.color}1E`, color: item.color }}
                    className="w-7 h-7 rounded-full flex items-center justify-center mb-2"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-[#191919]">
                    {item.step}
                  </p>
                  <p className="text-[11px] leading-snug text-[#42433D] mt-1">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Design & Collaboration Tools — Mandatory Brand Logos + Bottom Names */}
        <div className="bento-card-sm p-5">
          <p className="text-xs font-medium text-[#6B7280] mb-3.5">
            Design &amp; Collaboration Tools
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {PROFILE_DATA.tools.map((tool) => (
              <ToolBadge key={tool.name} tool={tool} />
            ))}
          </div>
        </div>

        {/* Resume-only Bottom Row: Certifications + Contact */}
        {isResume && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bento-card-sm p-5">
              <p className="text-xs font-semibold text-[#FF8709] mb-3">
                Certifications
              </p>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-[#191919]">
                    Fortune Innovatives
                  </p>
                  <p className="text-xs text-[#42433D]">
                    UI/UX Designer Certification
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5">2024</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#191919]">
                    IBM SkillsBuild
                  </p>
                  <p className="text-xs text-[#42433D]">
                    UX Design Fundamentals
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5">2026</p>
                </div>
              </div>
            </div>

            <div className="bento-card-sm p-5">
              <p className="text-xs font-semibold text-[#FF8709] mb-3">
                Contact
              </p>
              <div className="space-y-2 text-xs text-[#191919]">
                <p>
                  <a
                    href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                    className="hover:underline"
                  >
                    {SITE_META.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:underline break-all"
                  >
                    {SITE_META.email}
                  </a>
                </p>
                <p className="text-[#42433D] leading-relaxed">
                  {SITE_META.location}
                </p>
                <div className="pt-1 flex flex-col gap-1">
                  <a
                    href={SITE_META.socials.behance.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium hover:text-[#00BAE2] w-fit"
                  >
                    Behance
                  </a>
                  <a
                    href={SITE_META.socials.linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium hover:text-[#00BAE2] w-fit"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
