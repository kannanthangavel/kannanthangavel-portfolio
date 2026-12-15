import { useState } from 'react'
import { Check, Copy, ExternalLink, Loader2, Mail, Send, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROFILE_DATA } from '../../data/profile'
import { SITE_META } from '../../data/navigation'
import { AmbientBackground, RadialGlow, SectionDivider } from '../motion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { MagneticWrap } from './MagneticWrap'

function LetsTalkIllustration() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Two designers collaborating over a laptop"
    >
      <rect width="420" height="260" rx="18" fill="#DDF0E2" />
      <ellipse cx="210" cy="242" rx="170" ry="18" fill="#C4E2CD" />

      {/* Decorative studio leaves left */}
      <path d="M46 232C46 198 56 170 68 156" stroke="#4D7C5B" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="44" cy="186" rx="18" ry="9" transform="rotate(-30 44 186)" fill="#6CA97B" />
      <ellipse cx="64" cy="168" rx="16" ry="8" transform="rotate(24 64 168)" fill="#589368" />
      <ellipse cx="38" cy="212" rx="16" ry="8" transform="rotate(-15 38 212)" fill="#7BBB8A" />

      {/* Decorative studio plant right */}
      <path d="M368 232C368 190 362 152 356 130" stroke="#4D7C5B" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="382" cy="156" rx="19" ry="9" transform="rotate(28 382 156)" fill="#6CA97B" />
      <ellipse cx="352" cy="144" rx="17" ry="8" transform="rotate(-24 352 144)" fill="#589368" />
      <ellipse cx="378" cy="192" rx="18" ry="8" transform="rotate(15 378 192)" fill="#7BBB8A" />

      {/* Left Person */}
      <path d="M98 232C98 188 120 166 150 166C178 166 194 186 196 232H98Z" fill="#1E293B" />
      <circle cx="146" cy="126" r="24" fill="#F4B68C" />
      <path d="M122 120C122 103 136 94 152 96C166 98 174 108 170 124C164 114 152 110 138 112C130 113 125 117 122 120Z" fill="#191919" />
      <path d="M174 196L205 178" stroke="#1E293B" strokeWidth="14" strokeLinecap="round" />
      <circle cx="208" cy="176" r="7" fill="#F4B68C" />

      {/* Right Person */}
      <path d="M262 232C264 188 282 168 308 168C334 168 352 188 354 232H262Z" fill="#2E7D5B" />
      <circle cx="306" cy="128" r="22" fill="#F4B68C" />
      <path d="M284 128C284 106 300 96 318 100C330 103 336 116 334 134C328 118 314 112 298 116C290 118 286 123 284 128Z" fill="#191919" />
      <path d="M276 192L254 182" stroke="#2E7D5B" strokeWidth="13" strokeLinecap="round" />
      <circle cx="252" cy="180" r="6.5" fill="#F4B68C" />

      {/* Shared Laptop */}
      <path d="M188 192H262L250 226H176L188 192Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="172" y="226" width="98" height="6" rx="3" fill="#CBD5E1" />

      {/* Dark Chat Bubble */}
      <rect x="192" y="42" width="66" height="42" rx="10" fill="#2D3B35" />
      <path d="M214 84L222 94L228 84H214Z" fill="#2D3B35" />
      <circle cx="212" cy="63" r="4" fill="#FFFCE1" />
      <circle cx="225" cy="63" r="4" fill="#FFFCE1" />
      <circle cx="238" cy="63" r="4" fill="#FFFCE1" />

      {/* Light UI Message Cards */}
      <rect x="234" y="108" width="52" height="26" rx="7" fill="#FFFFFF" stroke="#B7DBC1" />
      <rect x="242" y="117" width="32" height="4" rx="2" fill="#0AE448" />
      <rect x="242" y="124" width="22" height="3" rx="1.5" fill="#CBD5E1" />

      <rect x="86" y="124" width="28" height="22" rx="6" fill="#0AE448" opacity="0.9" />
      <path d="M92 131L100 137L108 131" stroke="#0E100F" strokeWidth="2" strokeLinecap="round" />

      <rect x="296" y="64" width="38" height="24" rx="8" fill="#FFFFFF" opacity="0.9" />
      <circle cx="308" cy="76" r="2.2" fill="#94A3B8" />
      <circle cx="315" cy="76" r="2.2" fill="#94A3B8" />
      <circle cx="322" cy="76" r="2.2" fill="#94A3B8" />
    </svg>
  )
}

export function ContactSection() {
  const [name, setName] = useState('')
  const [contactDetail, setContactDetail] = useState('')
  const [description, setDescription] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [needsMailFallback, setNeedsMailFallback] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const { onMouseMove } = useSpotlight()

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_META.email)
      } else {
        throw new Error('Clipboard unavailable')
      }
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      try {
        const tmp = document.createElement('textarea')
        tmp.value = SITE_META.email
        tmp.setAttribute('readonly', '')
        tmp.style.position = 'fixed'
        tmp.style.opacity = '0'
        document.body.appendChild(tmp)
        tmp.select()
        document.execCommand('copy')
        document.body.removeChild(tmp)
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2400)
      } catch {
        setCopiedEmail(false)
      }
    }
  }

  const buildSubjectAndBody = () => {
    const cleanName = name.trim() || 'Portfolio Visitor'
    const cleanContact = contactDetail.trim()
    const cleanDesc = description.trim()
    const subject = `Portfolio Inquiry from ${cleanName} — Kannan Thangavel`
    const body = `Hi Kannan,\n\nName: ${cleanName}\nContact (Phone / Email): ${cleanContact}\n\nProject / Role Details:\n${cleanDesc}\n`
    return { subject, body }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanContact = contactDetail.trim()
    const cleanDesc = description.trim()

    if (!cleanName || !cleanContact || !cleanDesc) {
      setSubmitted(false)
      setNeedsMailFallback(false)
      setStatusMessage('Please include your name, email or phone number, and a brief note before sending.')
      return
    }

    setSending(true)
    setSubmitted(false)
    setNeedsMailFallback(false)
    setStatusMessage('Sending your note...')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_META.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            contact: cleanContact,
            message: cleanDesc,
            _subject: `Portfolio Inquiry from ${cleanName}`,
            _template: 'table',
          }),
        }
      )

      const data = await response.json().catch(() => ({}))
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitted(true)
        setStatusMessage(
          `Message sent directly to ${SITE_META.email}. Thank you for reaching out, ${cleanName}.`
        )
        setName('')
        setContactDetail('')
        setDescription('')
      } else {
        setNeedsMailFallback(true)
        setStatusMessage(
          data.message ||
            'Could not complete form delivery automatically. Use Send via Gmail or Open Mail App below to message directly.'
        )
      }
    } catch {
      setNeedsMailFallback(true)
      setStatusMessage(
        'Network delivery is unavailable right now. Please use Send via Gmail or Open Mail App below to reach me directly.'
      )
    } finally {
      setSending(false)
    }
  }

  const { subject, body } = buildSubjectAndBody()
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_META.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const mailtoUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`

  return (
    <>
      <SectionDivider />
      <section
        id="lets-talk"
        onMouseMove={onMouseMove}
        aria-labelledby="lets-talk-heading"
        className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
      >
        <AmbientBackground variant="contact" showGrain spotlight />
        <RadialGlow color="green" position="50% 45%" opacity={0.07} />

      <div className="portfolio-container relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2
            id="lets-talk-heading"
            data-reveal
            className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFCE1]"
          >
            {PROFILE_DATA.letsTalk.heading}
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <MagneticWrap>
              <Link
                to="/contact"
                className="group pill-btn inline-flex items-center gap-1.5 rounded-full border border-[#42433D] bg-[#121514] px-4 py-1.5 text-xs font-medium text-[#FFFCE1] hover:border-[#0AE448]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0AE448] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </MagneticWrap>
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="copy"
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#42433D] bg-[#121514] px-4 py-1.5 text-xs font-medium text-[#FFFCE1] hover:border-[#0AE448] cursor-pointer"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-[#0AE448]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#0AE448]" aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Email Copied' : 'Email Me'}</span>
            </button>
          </div>
        </div>

        <div
          data-reveal
          className="rounded-[24px] bg-[#F3FFEE] text-[#191919] p-6 sm:p-9 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_0_40px_rgba(10,228,72,0.08)]"
        >
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug text-[#191919] max-w-lg">
              {PROFILE_DATA.letsTalk.lead}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#42433D] leading-relaxed max-w-lg">
              {PROFILE_DATA.letsTalk.body}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-medium text-[#191919]">
              <a
                href={`mailto:${SITE_META.email}`}
                className="underline decoration-[#191919]/35 underline-offset-2 hover:text-[#059669]"
              >
                {SITE_META.email}
              </a>
              <span className="text-[#42433D]">{SITE_META.phone}</span>
              <span className="inline-flex items-center gap-1.5 text-[#065F46] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448]" aria-hidden="true" />
                {SITE_META.announcementLead}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3 max-w-lg" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name-input" className="block text-[11px] font-semibold text-[#191919] mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (statusMessage) setStatusMessage('')
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] placeholder:text-[#6B7280] border border-[#0AE448]/35 focus:border-[#0AE448] focus:outline-none shadow-xs"
                  />
                </div>

                <div>
                  <label htmlFor="contact-detail-input" className="block text-[11px] font-semibold text-[#191919] mb-1">
                    Email or Phone Number
                  </label>
                  <input
                    id="contact-detail-input"
                    type="text"
                    required
                    value={contactDetail}
                    onChange={(e) => {
                      setContactDetail(e.target.value)
                      if (statusMessage) setStatusMessage('')
                    }}
                    placeholder="you@company.com or +91 ..."
                    className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] placeholder:text-[#6B7280] border border-[#0AE448]/35 focus:border-[#0AE448] focus:outline-none shadow-xs"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-description-input" className="block text-[11px] font-semibold text-[#191919] mb-1">
                  Project or Role Details
                </label>
                <textarea
                  id="contact-description-input"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value)
                    if (statusMessage) setStatusMessage('')
                  }}
                  placeholder="Share your role, project scope, or timeline..."
                  className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] placeholder:text-[#6B7280] border border-[#0AE448]/35 focus:border-[#0AE448] focus:outline-none shadow-xs resize-none"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)',
                  }}
                  className="pill-btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-2.5 text-xs sm:text-sm font-semibold text-[#191919] cursor-pointer shadow-[0_4px_16px_rgba(10,228,72,0.28)] disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : submitted ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Sent</span>
                    </>
                  ) : (
                    <>
                      <span>{PROFILE_DATA.letsTalk.buttonLabel}</span>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#191919]/20 bg-white px-4 py-2 text-xs font-medium text-[#191919] hover:border-[#0AE448] transition-colors"
                >
                  <span>Send via Gmail</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </form>

            {statusMessage && (
              <div className="mt-3 space-y-2" role="status">
                <p
                  className={`text-xs font-medium ${
                    submitted
                      ? 'text-[#065F46]'
                      : needsMailFallback
                      ? 'text-[#92400E]'
                      : 'text-[#B45309]'
                  }`}
                >
                  {statusMessage}
                </p>

                {needsMailFallback && (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#191919] px-3.5 py-1.5 text-[11px] font-semibold text-[#FFFCE1]"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      <span>Open Gmail Web</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#191919]/30 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#191919]"
                    >
                      <Mail className="w-3 h-3" aria-hidden="true" />
                      <span>Open Mail App</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[18px] overflow-hidden bg-[#DDF0E2] aspect-[16/10] flex items-center justify-center shadow-sm">
              <LetsTalkIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
