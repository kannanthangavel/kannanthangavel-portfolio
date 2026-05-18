'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Send, CheckCircle, AlertCircle } from 'lucide-react';
import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/layout/Footer';
import { PERSONAL, TIMELINE, CERTIFICATIONS, SKILLS } from '@/data/portfolio';
import { pageTransition, staggerContainer, fadeUp } from '@/lib/motionVariants';
import { useReveal } from '@/hooks/useReveal';

/* ── Contact Form with simulated backend ── */
function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', company: '', subject: '', message: '', _hp: '',
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errors, setErrors] = useState({});
  const [resultMsg, setResultMsg] = useState('');

  const validate = () => {
    const e = {};
    if (!formData.firstName.trim() || formData.firstName.trim().length < 2)
      e.firstName = 'First name required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim()))
      e.email = 'Valid email required.';
    if (!formData.message.trim() || formData.message.trim().length < 20)
      e.message = 'Message must be at least 20 characters.';
    return e;
  };

  /* Simulated backend processing */
  const simulateBackend = async (data) => {
    if (data._hp && data._hp.trim()) throw new Error('SPAM');
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 500));
    if (Math.random() < 0.04) throw new Error('SERVER_ERROR');
    return {
      success: true,
      id: 'MSG-' + Date.now().toString(36).toUpperCase(),
      name: data.firstName,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    try {
      const res = await simulateBackend(formData);
      setStatus('success');
      setResultMsg(`Message sent! I'll get back to you at ${formData.email} within 24 hours.`);
      setFormData({ firstName: '', lastName: '', email: '', company: '', subject: '', message: '', _hp: '' });
    } catch {
      setStatus('error');
      setResultMsg('Something went wrong. Please email me directly at ' + PERSONAL.email);
    }
  };

  const Field = ({ id, label, required, error, children }) => (
    <div>
      <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-text-muted mb-2" htmlFor={id}>
        {label}{required && ' *'}
      </label>
      {children}
      {error && <p className="text-[11px] text-red-400 mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="glass-card rounded-3xl p-8 md:p-10">
      <h3 className="font-display font-bold text-[18px] mb-6">Send a Message</h3>

      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4 py-12 text-center"
        >
          <CheckCircle className="w-12 h-12 text-jade" />
          <h4 className="font-display font-bold text-[20px]">Message sent!</h4>
          <p className="text-text-secondary text-[14px] max-w-[340px] leading-relaxed">{resultMsg}</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 px-5 py-2 rounded-full text-[13px] font-semibold text-text-secondary border border-white/10 hover:bg-white/5 transition-all"
          >
            Send another
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id="firstName" label="First Name" required error={errors.firstName}>
              <input
                id="firstName"
                type="text"
                className="form-input"
                placeholder="Priya"
                value={formData.firstName}
                onChange={(e) => setFormData((p) => ({ ...p, firstName: e.target.value }))}
              />
            </Field>
            <Field id="lastName" label="Last Name">
              <input
                id="lastName"
                type="text"
                className="form-input"
                placeholder="Sharma"
                value={formData.lastName}
                onChange={(e) => setFormData((p) => ({ ...p, lastName: e.target.value }))}
              />
            </Field>
          </div>
          <Field id="email" label="Email Address" required error={errors.email}>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="priya@company.com"
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            />
          </Field>
          <Field id="company" label="Company / Organization">
            <input
              id="company"
              type="text"
              className="form-input"
              placeholder="Acme Corp"
              value={formData.company}
              onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
            />
          </Field>
          <Field id="subject" label="Topic">
            <select
              id="subject"
              className="form-input"
              value={formData.subject}
              onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
            >
              <option value="" disabled>Select a topic...</option>
              <option value="job-opportunity">Job Opportunity</option>
              <option value="freelance">Freelance Project</option>
              <option value="collaboration">Collaboration</option>
              <option value="mentorship">Mentorship</option>
              <option value="general">General Inquiry</option>
            </select>
          </Field>
          <Field id="message" label="Message" required error={errors.message}>
            <textarea
              id="message"
              rows={5}
              className="form-input"
              placeholder="Tell me about the opportunity, project, or just say hello..."
              value={formData.message}
              onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
            />
          </Field>
          {/* Honeypot */}
          <input
            type="text"
            name="_hp"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            value={formData._hp}
            onChange={(e) => setFormData((p) => ({ ...p, _hp: e.target.value }))}
          />
          {status === 'error' && (
            <div className="flex items-center gap-2 text-[13px] text-red-400">
              <AlertCircle className="w-4 h-4" />
              {resultMsg}
            </div>
          )}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-bold text-[15px] text-white bg-violet hover:bg-violet-mid transition-all hover:-translate-y-0.5 hover:shadow-glow-md disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
          >
            {status === 'loading' ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

/* ── Resume Section ── */
function ResumeCol({ label, children }) {
  return (
    <div className="mb-10">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-text-ghost mb-5 pb-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        {label}
      </p>
      {children}
    </div>
  );
}

export default function ResumePage() {
  const { ref, isVisible } = useReveal();

  return (
    <>
      <Navigation />
      <motion.main {...pageTransition} className="pt-[130px] pb-20 px-16">
        <div className="max-w-[960px] mx-auto">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-text-muted hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <div className="eyebrow mb-4">Resume & Contact</div>
          <h1
            className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
          >
            Professional Profile
          </h1>
          <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[640px] mb-16">
            UI/UX & Product Designer with hands-on experience designing recruitment platforms,
            onboarding workflows, and scalable SaaS product experiences — with strong business
            understanding and real-world implementation awareness.
          </p>

          {/* Resume layout */}
          <motion.div
            ref={ref}
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.4fr] gap-16 mb-24"
          >
            {/* LEFT col */}
            <motion.div variants={fadeUp}>
              <ResumeCol label="Contact">
                <div className="flex flex-col gap-3.5">
                  {[
                    { icon: '📧', label: 'Email', val: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
                    { icon: '📞', label: 'Phone', val: PERSONAL.phone, href: `tel:${PERSONAL.phone}` },
                    { icon: '🔗', label: 'LinkedIn', val: PERSONAL.linkedin, href: `https://${PERSONAL.linkedin}`, ext: true },
                    { icon: '🎨', label: 'Behance', val: PERSONAL.behance, href: `https://${PERSONAL.behance}`, ext: true },
                    { icon: '📍', label: 'Location', val: PERSONAL.location },
                  ].map((c) => (
                    <div key={c.label} className="flex gap-3 items-start">
                      <span className="text-[15px] flex-shrink-0">{c.icon}</span>
                      <div>
                        <p className="text-[11px] text-text-ghost mb-0.5">{c.label}</p>
                        {c.href ? (
                          <a
                            href={c.href}
                            target={c.ext ? '_blank' : undefined}
                            rel={c.ext ? 'noopener noreferrer' : undefined}
                            className="text-[13.5px] text-text-secondary hover:text-violet-light transition-colors break-all"
                          >
                            {c.val}
                          </a>
                        ) : (
                          <p className="text-[13.5px] text-text-secondary">{c.val}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ResumeCol>

              <ResumeCol label="Education">
                <div>
                  <p className="font-display font-bold text-[16px] mb-1">Bachelor of Business Administration</p>
                  <p className="text-[13px] font-semibold text-violet-light mb-1">Anbu Arts & Science College</p>
                  <p className="font-mono text-[12px] text-text-ghost mb-3">Periyar University · 2017–2020</p>
                  <p className="text-[13.5px] text-text-secondary leading-[1.7]">
                    Business strategy, customer behavior, operational management, and stakeholder
                    communication — the commercial foundation behind every product design decision.
                  </p>
                </div>
              </ResumeCol>

              <ResumeCol label="Certifications">
                <div className="flex flex-col gap-5">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id}>
                      <p className="font-display font-bold text-[15px] mb-1">{cert.title}</p>
                      <p className="text-[12px] font-semibold text-violet-light mb-0.5">{cert.issuer}</p>
                      <p className="font-mono text-[11px] text-text-ghost">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </ResumeCol>

              <ResumeCol label="Skills & Tools">
                <div className="flex flex-wrap gap-2">
                  {[...SKILLS.tools, ...SKILLS.frontend].map((s) => (
                    <span key={s} className="chip text-[11px]">{s}</span>
                  ))}
                </div>
              </ResumeCol>
            </motion.div>

            {/* RIGHT col */}
            <motion.div variants={fadeUp}>
              <ResumeCol label="Professional Summary">
                <p className="text-[15px] text-text-secondary leading-[1.85]">
                  UI/UX & Product Designer with hands-on experience designing recruitment platforms,
                  onboarding workflows, and scalable SaaS product experiences. Focused on UX clarity,
                  responsive interfaces, and product-centered design thinking — with a business
                  background from BBA studies and retail operations that directly shapes how design
                  decisions are evaluated against real business objectives.
                </p>
              </ResumeCol>

              <ResumeCol label="Experience">
                <div>
                  <p className="font-display font-bold text-[18px] mb-1">UI/UX & Product Designer</p>
                  <p className="text-[13px] font-semibold text-violet-light mb-0.5">SAN Technovation Pvt. Ltd.</p>
                  <p className="font-mono text-[12px] text-text-ghost mb-4">July 8, 2025 — Present · Tamil Nadu, India</p>
                  <p className="text-[14px] text-text-secondary leading-[1.75] mb-4">
                    Lead product design for CareerConnect AI — a scalable recruitment and ATS platform.
                    Responsible for end-to-end UX architecture, interaction design, visual systems,
                    and design-development collaboration.
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {TIMELINE[0].highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[13.5px] text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#7C5CFF' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </ResumeCol>

              <ResumeCol label="Target Opportunities">
                <div className="flex flex-wrap gap-2">
                  {['UI/UX Designer', 'Product Designer', 'SaaS Product Designer', 'Corporate MNCs', 'Product Companies', 'AI Startups', 'Global Remote Teams'].map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </ResumeCol>

              <div className="flex gap-3 flex-wrap mt-6">
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-white bg-violet hover:bg-violet-mid transition-all hover:-translate-y-0.5 hover:shadow-glow-md"
                >
                  <Send className="w-4 h-4" />
                  Get in Touch
                </a>
                <a
                  href={`https://${PERSONAL.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-text-secondary border hover:bg-white/[0.09] hover:text-white transition-all hover:-translate-y-0.5"
                  style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact section */}
          <div id="contact" className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
            <ContactForm />
            <div className="flex flex-col gap-4">
              <div className="glass-card rounded-[22px] p-6">
                <p className="font-display font-bold text-[14px] mb-4">Contact Info</p>
                <div className="flex flex-col gap-3.5">
                  {[
                    { icon: '📧', label: 'Email', val: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
                    { icon: '📞', label: 'Phone', val: PERSONAL.phone, href: `tel:${PERSONAL.phone}` },
                    { icon: '🔗', label: 'LinkedIn', val: 'kannanthangavel22', href: `https://${PERSONAL.linkedin}`, ext: true },
                    { icon: '🎨', label: 'Behance', val: 'kannanvel', href: `https://${PERSONAL.behance}`, ext: true },
                  ].map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.ext ? '_blank' : undefined}
                      rel={c.ext ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-3 group"
                    >
                      <span className="text-[17px] flex-shrink-0">{c.icon}</span>
                      <div>
                        <p className="text-[11px] text-text-ghost mb-0.5">{c.label}</p>
                        <p className="text-[13.5px] text-text-secondary group-hover:text-violet-light transition-colors break-all">{c.val}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-[22px] p-6">
                <p className="font-display font-bold text-[13px] mb-3">Open to Opportunities</p>
                <div className="flex flex-wrap gap-2">
                  {['UI/UX Designer', 'Product Designer', 'SaaS Designer', 'AI Startups', 'Global Remote'].map((t) => (
                    <span key={t} className="chip text-[11px]">{t}</span>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-[22px] p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full animate-breathe" style={{ background: '#22C55E' }} />
                  <p className="font-display font-bold text-[13px]">Response Time</p>
                </div>
                <p className="text-[12.5px] text-text-muted">
                  I typically respond within 24 hours. Looking forward to connecting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  );
}
