import { useRef, useEffect, useState } from 'react'
import { Check, Copy, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { SITE_META } from '../data/navigation'
import { AmbientBackground, RadialGlow, SectionDivider } from '../components/motion'
import { MagneticWrap } from '../components/common/MagneticWrap'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSpotlight } from '../hooks/useSpotlight'
import { gsap } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

export function Contact() {
  usePageMeta(
    'Contact — Kannan Thangavel | UI/UX & Product Designer',
    'Get in touch with Kannan Thangavel for UI/UX Designer roles, product collaborations, website redesigns, or design inquiries.',
    '/contact'
  )

  const pageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove } = useSpotlight()

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [name, setName] = useState('')
  const [contactDetail, setContactDetail] = useState('')
  const [description, setDescription] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [needsMailFallback, setNeedsMailFallback] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
    }, pageRef)
    return () => ctx.revert()
  }, [prefersReducedMotion])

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
    const body = `Hi Kannan,\n\nName: ${cleanName}\nContact (Email / Phone): ${cleanContact}\n\nProject / Role Details:\n${cleanDesc}\n`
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
        setStatusMessage(`Message sent directly to ${SITE_META.email}. Thank you for reaching out, ${cleanName}.`)
        setName('')
        setContactDetail('')
        setDescription('')
      } else {
        setNeedsMailFallback(true)
        setStatusMessage(
          data.message ||
            'Could not complete form delivery automatically. Use Send via Gmail or Open Mail App below.'
        )
      }
    } catch {
      setNeedsMailFallback(true)
      setStatusMessage(
        'Network delivery is unavailable right now. Use Send via Gmail or Open Mail App below to message directly.'
      )
    } finally {
      setSending(false)
    }
  }

  const { subject, body } = buildSubjectAndBody()
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_META.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const mailtoUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <div ref={pageRef}>
      {/* Section 01 — Contact Hero */}
      <section
        onMouseMove={onMouseMove}
        className="spotlight-surface relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20 bg-[#0E100F]"
      >
        <AmbientBackground variant="contact" interactive="squares" showGrain spotlight />
        <RadialGlow color="green" position="50% 20%" opacity={0.075} />

        <div className="portfolio-container relative z-10 text-center max-w-3xl">
          <div
            data-hero-action
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0AE448]/40 bg-[#0AE448]/10 px-4 py-1 text-[11px] font-semibold text-[#0AE448]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AE448] availability-pulse" aria-hidden="true" />
            <span>{SITE_META.announcementLead}</span>
          </div>

          <h1
            data-hero-title
            className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.15] text-[#FFFCE1]"
          >
            Have a problem worth solving?
          </h1>

          <p
            data-hero-sub
            className="mt-5 text-sm sm:text-base text-[#BBBAA6] leading-relaxed max-w-2xl mx-auto"
          >
            Whether you are hiring a UI/UX Designer or planning a clearer product interface, I read every note personally and reply promptly.
          </p>

          <div data-hero-action className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <MagneticWrap>
              <a
                href={`mailto:${SITE_META.email}`}
                data-cursor="copy"
                className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#42433D] bg-[#121514] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#0AE448]"
              >
                <Mail className="w-4 h-4 text-[#0AE448]" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>
            </MagneticWrap>

            <button
              type="button"
              onClick={copyEmail}
              data-cursor="copy"
              className="pill-btn inline-flex items-center gap-2 rounded-full bg-[#0AE448] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0E100F] cursor-pointer"
            >
              {copiedEmail ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 02 & 03 — Details + Form */}
      <SectionDivider />
      <section
        onMouseMove={onMouseMove}
        className="spotlight-surface relative overflow-hidden py-16 md:py-24 bg-[#0E100F]"
      >
        <AmbientBackground variant="story" showGrain spotlight />
        <div className="portfolio-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4" data-stagger-group>
            <div data-stagger-item className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716]/95 p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
                Direct Channels
              </p>

              <div className="space-y-3 text-sm text-[#BBBAA6]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0AE448] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#FFFCE1]">Email</p>
                    <a href={`mailto:${SITE_META.email}`} className="nav-underline text-xs sm:text-sm hover:text-[#0AE448]">
                      {SITE_META.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#00BAE2] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#FFFCE1]">Phone</p>
                    <a href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`} className="nav-underline text-xs sm:text-sm hover:text-[#00BAE2]">
                      {SITE_META.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF8709] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#FFFCE1]">Location</p>
                    <p className="text-xs sm:text-sm">{SITE_META.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#42433D]/50 flex flex-wrap gap-3">
                {Object.values(SITE_META.socials).map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-underline text-xs font-medium text-[#FFFCE1] hover:text-[#0AE448]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7" data-reveal>
            <div className="rounded-[24px] bg-[#F3FFEE] text-[#191919] p-6 sm:p-8 shadow-[0_0_40px_rgba(10,228,72,0.08)]">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#191919]">
                Send a message
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#42433D]">
                Share your role, project timeline, or collaboration idea below.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="page-contact-name" className="block text-[11px] font-semibold text-[#191919] mb-1">
                      Your Name
                    </label>
                    <input
                      id="page-contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (statusMessage) setStatusMessage('')
                      }}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] border border-[#0AE448]/40 focus:border-[#0AE448] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="page-contact-detail" className="block text-[11px] font-semibold text-[#191919] mb-1">
                      Email or Phone Number
                    </label>
                    <input
                      id="page-contact-detail"
                      type="text"
                      required
                      value={contactDetail}
                      onChange={(e) => {
                        setContactDetail(e.target.value)
                        if (statusMessage) setStatusMessage('')
                      }}
                      placeholder="you@company.com or +91 ..."
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] border border-[#0AE448]/40 focus:border-[#0AE448] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="page-contact-desc" className="block text-[11px] font-semibold text-[#191919] mb-1">
                    Project or Role Details
                  </label>
                  <textarea
                    id="page-contact-desc"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value)
                      if (statusMessage) setStatusMessage('')
                    }}
                    placeholder="Share your product challenge, team needs, or timeline..."
                    className="w-full rounded-xl bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#191919] border border-[#0AE448]/40 focus:border-[#0AE448] focus:outline-none resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={sending}
                    style={{ background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)' }}
                    className="pill-btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-2.5 text-xs sm:text-sm font-semibold text-[#191919] cursor-pointer disabled:opacity-70"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending message...</span>
                      </>
                    ) : submitted ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Sent</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#191919]/20 bg-white px-4 py-2 text-xs font-medium text-[#191919] hover:border-[#0AE448]"
                  >
                    <span>Send via Gmail</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </form>

              {statusMessage && (
                <div className="mt-4 space-y-2" role="status">
                  <p className={`text-xs font-medium ${submitted ? 'text-[#065F46]' : 'text-[#92400E]'}`}>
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
          </div>
        </div>
      </section>

      {/* Section 04 — Closing Statement */}
      <section className="section-divider py-16 md:py-20 text-center bg-[#0E100F]">
        <div className="portfolio-container max-w-2xl" data-reveal>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
            Good conversations lead to clearer products.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6]">
            Based in Tamil Nadu, India — collaborating across time zones on thoughtful digital design.
          </p>
        </div>
      </section>
    </div>
  )
}
