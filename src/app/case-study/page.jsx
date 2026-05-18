'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/layout/Footer';
import { CASE_STUDY, PERSONAL } from '@/data/portfolio';
import { staggerContainer, fadeUp, pageTransition } from '@/lib/motionVariants';
import { useReveal } from '@/hooks/useReveal';

/* Reusable image placeholder */
function MockupPlaceholder({ label, height = 'h-64', note }) {
  return (
    <div
      className={`${height} rounded-2xl flex flex-col items-center justify-center gap-3 border-2 border-dashed`}
      style={{ background: 'rgba(124,92,255,0.04)', borderColor: 'rgba(124,92,255,0.2)' }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
        style={{ background: 'rgba(124,92,255,0.12)' }}
      >
        🖼
      </div>
      <p className="font-mono text-[11px] font-semibold text-violet-light uppercase tracking-widest">
        {label}
      </p>
      {note && (
        <p className="text-[11px] text-text-ghost text-center max-w-[260px]">{note}</p>
      )}
    </div>
  );
}

function MetricRow({ metrics }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      {metrics.map((m) => (
        <div
          key={m.val}
          className="glass-card rounded-[18px] p-7 text-center cursor-default"
          style={{ transition: 'border-color 0.3s, transform 0.5s' }}
        >
          <p
            className="font-display font-extrabold text-[34px] tracking-tight leading-none mb-3"
            style={{ color: '#A78BFA' }}
          >
            {m.val}
          </p>
          <p className="text-[13px] text-text-muted">{m.label}</p>
        </div>
      ))}
    </div>
  );
}

function SectionBlock({ tag, heading, children }) {
  const { ref, isVisible } = useReveal();
  return (
    <motion.div
      ref={ref}
      variants={staggerContainer(0.1)}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className="py-20 border-b"
      style={{ borderColor: 'rgba(255,255,255,0.07)' }}
    >
      <motion.p variants={fadeUp} className="font-mono text-[11px] font-medium text-violet-light tracking-[0.1em] uppercase mb-4">
        {tag}
      </motion.p>
      <motion.h2 variants={fadeUp} className="font-display font-bold tracking-tight mb-5" style={{ fontSize: 'clamp(22px,3vw,36px)' }}>
        {heading}
      </motion.h2>
      {children}
    </motion.div>
  );
}

export default function CaseStudyPage() {
  const cs = CASE_STUDY;

  return (
    <>
      <Navigation />
      <motion.main {...pageTransition}>

        {/* Hero */}
        <div
          className="relative pt-[130px] pb-20 px-16 border-b overflow-hidden"
          style={{ borderColor: 'rgba(255,255,255,0.07)' }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 60% at 70% 30%, rgba(124,92,255,0.12), transparent)' }}
          />
          <div className="relative z-10 max-w-[1000px] mx-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-text-muted hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
            <div className="flex flex-wrap gap-2 mb-8">
              {['SaaS Recruitment', 'ATS', 'Dashboard UX', 'Onboarding', 'Product Design'].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <h1
              className="font-display font-extrabold leading-[1.05] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(28px,4.5vw,56px)' }}
            >
              {cs.title}
            </h1>
            <p className="text-[17px] text-text-secondary leading-[1.8] max-w-[780px] mb-12">
              {cs.subtitle}
            </p>
            <div
              className="grid grid-cols-2 md:grid-cols-4 border rounded-[22px] overflow-hidden"
              style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}
            >
              {[
                { label: 'My Role', val: cs.role },
                { label: 'Timeline', val: cs.timeline },
                { label: 'Company', val: cs.company },
                { label: 'Platform', val: cs.platform },
              ].map((m, i) => (
                <div
                  key={m.label}
                  className="p-6"
                  style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-text-ghost mb-2">{m.label}</p>
                  <p className="font-display font-bold text-[15px]">{m.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[900px] mx-auto px-16">

          {/* Problem */}
          <SectionBlock tag="01 · Problem Statement" heading={cs.problem.heading}>
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] flex flex-col gap-4 mb-8">
              {cs.problem.body.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cs.problem.painPoints.map((pt) => (
                <div key={pt.title} className="glass-card rounded-[18px] p-6 cursor-default">
                  <div className="text-[20px] mb-3">{pt.icon}</div>
                  <h4 className="font-display font-bold text-[14px] mb-2">{pt.title}</h4>
                  <p className="text-[13px] text-text-muted leading-[1.65]">{pt.text}</p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8">
              <MockupPlaceholder label="Problem Space Visual" height="h-56" note="Replace with user journey map, pain point diagram, or research summary visual" />
            </motion.div>
          </SectionBlock>

          {/* Research */}
          <SectionBlock tag="02 · Research & Discovery" heading={cs.research.heading}>
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] mb-6">
              <p>{cs.research.body}</p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <MetricRow metrics={cs.research.metrics} />
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {[
                { title: 'Platforms benchmarked', text: 'Naukri, Indeed, and LinkedIn analyzed for onboarding complexity, ATS visibility, dashboard structure, and candidate progression clarity.' },
                { title: 'Core pattern observed', text: 'Established platforms prioritize feature density over task clarity. Navigation favors power users, not first-time job seekers or new recruiters.' },
              ].map((c) => (
                <div key={c.title} className="glass-card rounded-[18px] p-6" style={{ background: 'rgba(124,92,255,0.04)', borderColor: 'rgba(124,92,255,0.16)' }}>
                  <h4 className="font-display font-bold text-[14px] mb-2">{c.title}</h4>
                  <p className="text-[13px] text-text-muted leading-[1.65]">{c.text}</p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8">
              <MockupPlaceholder label="Competitor Analysis" height="h-64" note="Replace with competitor comparison table or benchmarking visual" />
            </motion.div>
          </SectionBlock>

          {/* UX Strategy */}
          <SectionBlock tag="03 · UX Strategy" heading={cs.uxStrategy.heading}>
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] mb-8">
              <p>{cs.uxStrategy.body}</p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col gap-0">
              {cs.uxStrategy.flows.map((flow, i) => (
                <div key={flow.title} className="flex gap-5 relative pb-8 last:pb-0">
                  <div
                    className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-[16px] border relative z-10"
                    style={{ background: 'rgba(124,92,255,0.12)', borderColor: 'rgba(124,92,255,0.3)' }}
                  >
                    {flow.icon}
                  </div>
                  {i < cs.uxStrategy.flows.length - 1 && (
                    <div
                      className="absolute left-5 top-10 bottom-0 w-px"
                      style={{ background: 'rgba(124,92,255,0.2)' }}
                    />
                  )}
                  <div className="pt-2">
                    <h4 className="font-display font-bold text-[15px] mb-1.5">{flow.title}</h4>
                    <p className="text-[13.5px] text-text-muted leading-[1.65]">{flow.text}</p>
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="mt-8">
              <MockupPlaceholder label="User Flow Diagram" height="h-72" note="Replace with actual user flow or information architecture diagram" />
            </motion.div>
          </SectionBlock>

          {/* Wireframes */}
          <SectionBlock tag="04 · Wireframes & Exploration" heading="From rough flows to structured layouts">
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] mb-8">
              <p>Wireframes were used to validate information architecture and task flow logic before moving into high-fidelity design. The focus was always on how the screen serves the user's current goal, not how it looks.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MockupPlaceholder label="Low-fidelity Wireframes" height="h-56" note="Replace with onboarding wireframes" />
              <MockupPlaceholder label="ATS Dashboard Wireframe" height="h-56" note="Replace with recruiter dashboard wireframes" />
              <MockupPlaceholder label="Mobile Onboarding Flow" height="h-56" note="Replace with mobile screens" />
              <MockupPlaceholder label="Employer Side Wireframe" height="h-56" note="Replace with employer-facing screens" />
            </motion.div>
          </SectionBlock>

          {/* Final Design */}
          <SectionBlock tag="05 · Final Design" heading="Visual system and key design decisions">
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] flex flex-col gap-4 mb-8">
              <p>The visual language was built around modern SaaS aesthetics — a purple-indigo accent system, modular dashboard architecture, and component-level consistency that allows the interface to expand with new features without visual chaos.</p>
              <p>Typography hierarchy was structured to support quick scanning, which matters for both candidates browsing listings and recruiters reviewing multiple applicant profiles at once.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: 'Color system rationale', text: 'Purple-indigo palette signals modern professionalism while differentiating clearly from Naukri red and LinkedIn blue — creating distinct market positioning.' },
                { title: 'Dashboard modularity', text: 'Cards and components designed as independent modules, allowing the recruiter dashboard to adapt to different hiring team sizes and workflow complexities.' },
                { title: 'Progressive disclosure', text: 'Complex ATS functionality revealed contextually based on recruiter action state — reducing interface clutter without hiding critical features.' },
                { title: 'Mobile-first candidate UX', text: 'Candidate-facing screens designed for mobile viewport constraints first, recognizing that a significant portion of job seeking happens on mobile.' },
              ].map((c) => (
                <div key={c.title} className="glass-card rounded-[18px] p-6 cursor-default">
                  <h4 className="font-display font-bold text-[14px] mb-2">{c.title}</h4>
                  <p className="text-[13px] text-text-muted leading-[1.65]">{c.text}</p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <MockupPlaceholder label="Final Dashboard Design" height="h-80" note="Replace with high-fidelity recruiter dashboard screenshot" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MockupPlaceholder label="Candidate Onboarding" height="h-64" note="Replace with onboarding UI screens" />
                <MockupPlaceholder label="Mobile App Screens" height="h-64" note="Replace with mobile candidate screens" />
              </div>
            </motion.div>
          </SectionBlock>

          {/* Product Evolution */}
          <SectionBlock tag="06 · Product Evolution" heading={cs.evolution.heading}>
            <motion.div variants={fadeUp} className="text-[16px] text-text-secondary leading-[1.85] flex flex-col gap-4 mb-8">
              {cs.evolution.body.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div
                className="glass-card rounded-[18px] p-7"
                style={{ background: 'rgba(249,115,22,0.04)', borderColor: 'rgba(249,115,22,0.2)' }}
              >
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] mb-5 pb-3 border-b" style={{ color: '#F97316', borderColor: 'rgba(255,255,255,0.06)' }}>
                  Initial UX Design Direction
                </p>
                <ul className="flex flex-col gap-3">
                  {cs.evolution.before.map((item) => (
                    <li key={item} className="flex gap-2.5 items-start text-[13.5px] text-text-secondary leading-[1.55]">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#F97316' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="glass-card rounded-[18px] p-7"
                style={{ background: 'rgba(34,197,94,0.04)', borderColor: 'rgba(34,197,94,0.2)' }}
              >
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] mb-5 pb-3 border-b" style={{ color: '#22C55E', borderColor: 'rgba(255,255,255,0.06)' }}>
                  Evolved MVP Implementation
                </p>
                <ul className="flex flex-col gap-3">
                  {cs.evolution.after.map((item) => (
                    <li key={item} className="flex gap-2.5 items-start text-[13.5px] text-text-secondary leading-[1.55]">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#22C55E' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="border-l-[3px] border-violet pl-8 py-6 rounded-r-2xl"
              style={{ background: 'rgba(124,92,255,0.05)' }}
            >
              <p className="text-[18px] font-medium text-white leading-[1.65] italic mb-3">
                "{cs.evolution.quote}"
              </p>
              <p className="font-mono text-[11px] text-text-ghost uppercase tracking-[0.1em]">
                Kannan Thangavel · Product Designer Reflection
              </p>
            </motion.div>
          </SectionBlock>

          {/* Outcomes */}
          <div className="py-20">
            <p className="font-mono text-[11px] font-medium text-violet-light tracking-[0.1em] uppercase mb-4">07 · Outcomes</p>
            <h2 className="font-display font-bold tracking-tight mb-5" style={{ fontSize: 'clamp(22px,3vw,36px)' }}>
              What the project delivered
            </h2>
            <p className="text-[16px] text-text-secondary leading-[1.85] mb-8">
              CareerConnect AI deepened understanding of designing within complex product ecosystems — where UX decisions interact with backend architecture, business roadmaps, and engineering capacity simultaneously. This is exactly the environment enterprise SaaS teams operate in every day.
            </p>
            <MetricRow metrics={cs.outcomes} />
            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[13.5px] font-semibold text-text-secondary border hover:bg-white/[0.09] hover:text-white transition-all hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[13.5px] font-semibold text-text-secondary border hover:bg-white/[0.09] hover:text-white transition-all hover:-translate-y-0.5"
                style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                Other Projects
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </motion.main>
      <Footer />
    </>
  );
}
