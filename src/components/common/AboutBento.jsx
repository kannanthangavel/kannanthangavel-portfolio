import { useState } from 'react'
import { Briefcase, GraduationCap, Heart, Lightbulb, PenTool, Compass, CheckCircle2, User } from 'lucide-react'
import { PROFILE_DATA } from '../../data/profile'
import { SITE_META } from '../../data/navigation'

const APPROACH_ICONS = [Heart, Compass, Lightbulb, PenTool, CheckCircle2]

function ToolBadge({ tool }) {
  const [imgErr, setImgErr] = useState(false)
  return (
    <div
      title={tool.name}
      style={{ backgroundColor: tool.bg, color: tool.fg }}
      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-xs font-bold shadow-sm border border-black/10 shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
    >
      {!imgErr && tool.iconSrc ? (
        <img
          src={tool.iconSrc}
          alt={tool.name}
          onError={() => setImgErr(true)}
          className="w-5 h-5 object-contain"
        />
      ) : (
        <span aria-label={tool.name}>{tool.short}</span>
      )}
    </div>
  )
}

export function AboutBento({ variant = 'home', onDownloadResume }) {
  const [portraitErr, setPortraitErr] = useState(false)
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
      {/* Left Column */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bento-card p-6 flex-1 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {PROFILE_DATA.portraitSrc && !portraitErr ? (
            <div className="w-52 sm:w-56 aspect-square mb-3 flex items-center justify-center">
              <img
                src={PROFILE_DATA.portraitSrc}
                alt="Kannan Thangavel — Open to Opportunities"
                onError={() => setPortraitErr(true)}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="relative w-52 h-52 flex items-center justify-center mb-3">
              <svg
                viewBox="0 0 220 220"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id={`arc-${variant}`}
                    d="M 32,115 A 78,78 0 0,1 164,48"
                  />
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r="82"
                  fill="none"
                  stroke="#E5F6FA"
                  strokeWidth="1.5"
                />
                <circle cx="176" cy="64" r="4.5" fill="#00BAE2" />
                <circle cx="42" cy="146" r="4.5" fill="#00BAE2" />
                <text
                  fill="#0AE448"
                  fontSize="14.5"
                  fontWeight="600"
                  letterSpacing="0.3"
                >
                  <textPath href={`#arc-${variant}`} startOffset="6%">
                    Open to Opportunities
                  </textPath>
                </text>
              </svg>

              <div
                style={{
                  background: isResume
                    ? 'linear-gradient(135deg, #0AE448 0%, #F9A8D4 55%, #F100CB 100%)'
                    : 'linear-gradient(135deg, #FF8709 0%, #0AE448 55%, #00BAE2 100%)',
                }}
                className="w-36 h-36 rounded-full p-1 overflow-hidden shadow-inner flex items-center justify-center"
              >
                <div className="w-full h-full rounded-full bg-[#191919]/85 text-[#FFFCE1] flex flex-col items-center justify-center gap-1 p-2">
                  <User className="w-8 h-8 text-[#0AE448]" aria-hidden="true" />
                  <span className="text-[10px] text-[#BBBAA6]">Portrait Asset</span>
                </div>
              </div>
            </div>
          )}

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

        {/* My Design Approach */}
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

        {/* Tools Behind Every Pixel */}
        <div className="bento-card-sm p-5">
          <p className="text-xs font-medium text-[#6B7280] mb-3">
            Design &amp; Collaboration Tools
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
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
