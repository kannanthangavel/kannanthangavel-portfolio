import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from 'lucide-react'
import { AboutBento } from '../components/common/AboutBento'
import { ContactSection } from '../components/common/ContactSection'
import { MagneticWrap } from '../components/common/MagneticWrap'
import { AmbientBackground, RadialGlow, SectionDivider } from '../components/motion'
import { RESUME_DATA } from '../data/resume'
import { PROFILE_DATA } from '../data/profile'
import { SITE_META } from '../data/navigation'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSpotlight } from '../hooks/useSpotlight'
import { gsap } from '../animations/gsapConfig'
import { animateHeroEntrance } from '../animations/textAnimations'
import { registerScrollReveals } from '../animations/scrollAnimations'

export function Resume({ onDownloadResume }) {
  usePageMeta(
    'Resume — Kannan Thangavel | UI/UX & Product Designer',
    "Curriculum Vitae of Kannan Thangavel: UI/UX design at SAN Technovation, retail sales leadership roots, CareerConnect Ai, WORLDCon'27, skills, certifications, and PDF download.",
    '/resume'
  )

  const pageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { onMouseMove } = useSpotlight()

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroEntrance(pageRef.current, prefersReducedMotion)
      registerScrollReveals(pageRef.current, prefersReducedMotion)
    }, pageRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <div ref={pageRef}>
      {/* Figma Resume Bento Overview */}
      <section
        onMouseMove={onMouseMove}
        className="spotlight-surface relative overflow-hidden pt-10 pb-14 md:pt-14 md:pb-16 bg-[#0E100F]"
      >
        <AmbientBackground variant="resume" showGrain spotlight />
        <div className="portfolio-container relative z-10" data-hero-visual>
          <AboutBento variant="resume" onDownloadResume={onDownloadResume} />
        </div>
      </section>

      {/* 01. Resume Hero Bar */}
      <SectionDivider />
      <section
        onMouseMove={onMouseMove}
        className="spotlight-surface relative overflow-hidden py-14 md:py-20 bg-[#0E100F]"
        aria-labelledby="resume-hero-heading"
      >
        <AmbientBackground variant="resume" showGrain spotlight />
        <RadialGlow color="green" position="75% 20%" opacity={0.055} />
        <div className="portfolio-container relative z-10">
          <div className="glow-card rounded-[24px] border border-[#42433D]/80 bg-[#131615] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
                01 · Curriculum Vitae
              </p>
              <h1
                id="resume-hero-heading"
                data-hero-title
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FFFCE1]"
              >
                {RESUME_DATA.hero.name}
              </h1>
              <p className="mt-1 text-sm sm:text-base font-medium text-[#00BAE2]">
                {RESUME_DATA.hero.title}
              </p>
              <p
                data-hero-sub
                className="mt-3 text-sm text-[#BBBAA6] leading-relaxed"
              >
                {RESUME_DATA.hero.intro}
              </p>
            </div>

            <div data-hero-action className="flex flex-wrap items-center gap-3 shrink-0">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  style={{
                    background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)',
                  }}
                  className="pill-btn cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold text-[#0E100F] cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </button>
              </MagneticWrap>

              <a
                href={SITE_META.resumePdfPath}
                target="_blank"
                rel="noreferrer"
                className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#42433D] bg-[#0E100F] px-6 py-3 text-xs sm:text-sm font-medium text-[#FFFCE1] hover:border-[#00BAE2] hover:text-[#00BAE2]"
              >
                <span>View Resume PDF</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Professional Summary */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-summary-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              02 · Profile
            </p>
            <h2
              id="resume-summary-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Professional Summary
            </h2>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <p className="text-sm sm:text-base text-[#BBBAA6] leading-relaxed">
              {RESUME_DATA.summary}
            </p>
          </div>
        </div>
      </section>

      {/* 03. Work Experience */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-experience-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00BAE2]">
              03 · Career
            </p>
            <h2
              id="resume-experience-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Work Experience
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5" data-stagger-group>
            {RESUME_DATA.experience.map((job) => (
              <article
                key={job.company}
                data-stagger-item
                className="glow-card rounded-2xl border border-[#42433D]/80 bg-[#141716] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#00BAE2]/15 text-[#00BAE2] flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFFCE1]">
                        {job.role}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#00BAE2]">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#0AE448]/15 text-[#0AE448] px-3 py-0.5 text-[11px] font-semibold">
                      {job.badge}
                    </span>
                    <span className="text-xs text-[#BBBAA6]">{job.period}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#BBBAA6] list-disc pl-5 leading-relaxed">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Selected Projects */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-projects-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8709]">
              04 · Portfolio
            </p>
            <h2
              id="resume-projects-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Selected Projects
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
            {RESUME_DATA.selectedProjects.map((proj) => (
              <Link
                key={proj.title}
                to={proj.to}
                data-stagger-item
                className="glow-card group rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#00BAE2]">
                      {proj.role}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#BBBAA6] group-hover:text-[#0AE448] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#FFFCE1] group-hover:text-[#0AE448] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#BBBAA6] leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
                <p className="mt-3 text-[11px] text-[#BBBAA6]/80">{proj.period}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Skills & 06. Tools */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-skills-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              05 &amp; 06 · Capabilities
            </p>
            <h2
              id="resume-skills-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Skills &amp; Tools
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
              {RESUME_DATA.skillCategories.map((cat) => (
                <div
                  key={cat.category}
                  data-stagger-item
                  className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0AE448] mb-3">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{cat.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#42433D] bg-[#0E100F] px-3 py-1 text-[11px] text-[#FFFCE1]/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-reveal
              className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#00BAE2] mb-3">
                <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tools and Technologies</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {PROFILE_DATA.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-[#42433D]/70 bg-[#0E100F] px-2.5 py-3 flex flex-col items-center justify-center gap-1.5 text-center"
                  >
                    <div
                      style={{ backgroundColor: tool.bg, color: tool.fg }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center border border-black/15"
                    >
                      {tool.iconSrc ? (
                        <img src={tool.iconSrc} alt={tool.name} className="w-5 h-5 object-contain" />
                      ) : (
                        <span className="text-[11px] font-bold">{tool.short}</span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-[#FFFCE1]">
                      {tool.name.replace('Adobe ', '')}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {['HTML & CSS', 'React & Tailwind Familiarity'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#00BAE2]/40 bg-[#00BAE2]/10 px-3.5 py-1 text-xs font-medium text-[#A6EFFF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Education & 08. Certifications */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-edu-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F100CB]">
              07 &amp; 08 · Credentials
            </p>
            <h2
              id="resume-edu-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Education &amp; Certifications
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
            {RESUME_DATA.education.map((edu) => (
              <div
                key={edu.degree}
                data-stagger-item
                className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00BAE2] mb-2">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Education · {edu.year}</span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#FFFCE1]">
                  {edu.degree}
                </h3>
                <p className="text-xs text-[#0AE448] mt-0.5">{edu.institution}</p>
                <p className="mt-2 text-xs text-[#BBBAA6] leading-relaxed">{edu.note}</p>
              </div>
            ))}

            <div
              data-stagger-item
              className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FF8709]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Verified Certifications</span>
              </div>
              {RESUME_DATA.certifications.map((cert) => (
                <div key={cert.title} className="border-t border-[#42433D]/50 pt-2.5 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-[#FFFCE1]">{cert.title}</p>
                  <p className="text-xs text-[#BBBAA6]">
                    {cert.issuer} · <span className="text-[#0AE448]">{cert.year}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09. Additional Information & 10. Contact */}
      <section className="section-divider py-14 md:py-16" aria-labelledby="resume-contact-heading">
        <div className="portfolio-container grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0AE448]">
              09 &amp; 10 · Connect
            </p>
            <h2
              id="resume-contact-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#FFFCE1]"
            >
              Additional Info &amp; Contact
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger-group>
            <div
              data-stagger-item
              className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 space-y-3"
            >
              <p className="text-xs font-semibold text-[#00BAE2] uppercase tracking-wider">
                Additional Information
              </p>
              {RESUME_DATA.additionalInfo.map((info) => (
                <div key={info.label}>
                  <p className="text-[11px] font-semibold text-[#FFFCE1]">{info.label}</p>
                  <p className="text-xs text-[#BBBAA6] mt-0.5">{info.value}</p>
                </div>
              ))}
            </div>

            <div
              data-stagger-item
              className="rounded-2xl border border-[#42433D]/80 bg-[#141716] p-5 space-y-3"
            >
              <p className="text-xs font-semibold text-[#0AE448] uppercase tracking-wider">
                Direct Contact &amp; Profiles
              </p>
              <div className="space-y-2 text-xs text-[#FFFCE1]">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#0AE448]" aria-hidden="true" />
                  <a href={`mailto:${SITE_META.email}`} className="hover:text-[#0AE448]">
                    {SITE_META.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#00BAE2]" aria-hidden="true" />
                  <a href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`} className="hover:text-[#00BAE2]">
                    {SITE_META.phone}
                  </a>
                </p>
                <p className="flex items-start gap-2 text-[#BBBAA6]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF8709] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_META.location}</span>
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_META.socials.behance.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#42433D] px-3.5 py-1 text-xs font-medium hover:border-[#0AE448] hover:text-[#0AE448]"
                  >
                    Behance
                  </a>
                  <a
                    href={SITE_META.socials.linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#42433D] px-3.5 py-1 text-xs font-medium hover:border-[#00BAE2] hover:text-[#00BAE2]"
                  >
                    LinkedIn
                  </a>
                  <Link
                    to="/projects"
                    className="rounded-full border border-[#42433D] px-3.5 py-1 text-xs font-medium hover:border-[#0AE448] hover:text-[#0AE448]"
                  >
                    Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated A4 PDF Download CTA */}
      <section className="section-divider py-14 md:py-20 bg-[#0E100F]">
        <div className="portfolio-container">
          <div
            data-reveal
            className="glow-card rounded-[24px] border border-[#0AE448]/35 bg-[#121614] p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0AE448]">
                A4 Portrait · 2-Page PDF Document
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FFFCE1]">
                Take a print-ready copy offline.
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#BBBAA6] leading-relaxed">
                Includes full work history, selected project briefs, design tools, education, and clickable portfolio links in a structured A4 layout.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  data-cursor-label="Download PDF"
                  style={{
                    background: 'linear-gradient(90deg, #0AE448 0%, #6EE7B7 100%)',
                  }}
                  className="pill-btn cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold text-[#0E100F] cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
