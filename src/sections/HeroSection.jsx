'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';

/* Floating dashboard preview cards */
function ATSCard() {
  return (
    <div className="hv-card animate-float-a" style={{ width: '356px', top: 0, right: 0 }}>
      <div
        className="flex items-center gap-1.5 px-3.5 py-2.5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-2 font-mono text-[10px] text-text-ghost">careerconnect.ai · ATS</span>
      </div>
      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-text-ghost mb-3">
          Active Pipeline · 3 Candidates
        </p>
        {[
          { initials: 'AP', name: 'Anitha P.', role: 'Senior UX Designer', badge: 'Shortlisted', cls: 'badge-green', avatarBg: 'rgba(124,92,255,0.18)', avatarColor: '#A78BFA' },
          { initials: 'RK', name: 'Rahul K.', role: 'Product Manager', badge: 'In Review', cls: 'badge-purple', avatarBg: 'rgba(34,197,94,0.13)', avatarColor: '#22C55E' },
          { initials: 'SM', name: 'Smita M.', role: 'SaaS Developer', badge: 'Screening', cls: 'badge-orange', avatarBg: 'rgba(249,115,22,0.13)', avatarColor: '#F97316' },
        ].map((c) => (
          <div key={c.initials} className="flex items-center gap-2.5 mb-2.5 last:mb-0">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10.5px] font-bold flex-shrink-0"
              style={{ background: c.avatarBg, color: c.avatarColor }}
            >
              {c.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-white truncate">{c.name}</p>
              <p className="text-[10.5px] text-text-ghost">{c.role}</p>
            </div>
            <span className={`${c.cls} text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap`}>
              {c.badge}
            </span>
          </div>
        ))}
        <div className="h-px bg-white/[0.07] my-3" />
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11.5px] text-text-secondary">Pipeline fill rate</span>
          <span className="text-[12px] font-bold text-white">78%</span>
        </div>
        <div className="h-[5px] rounded-full bg-white/[0.07] overflow-hidden">
          <div className="bar-fill" style={{ width: '78%' }} />
        </div>
      </div>
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="hv-card animate-float-b" style={{ width: '210px', top: '55px', left: '-10px' }}>
      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-text-ghost mb-2">
          Profile Completion
        </p>
        <p className="font-display font-extrabold text-[30px] text-white leading-none">92%</p>
        <p className="text-[11px] font-semibold mt-1.5" style={{ color: '#22C55E' }}>
          ↑ +8% this week
        </p>
        <div className="h-[5px] rounded-full bg-white/[0.07] overflow-hidden mt-3">
          <div className="bar-fill" style={{ width: '92%' }} />
        </div>
      </div>
    </div>
  );
}

function HiringCard() {
  return (
    <div className="hv-card animate-float-c" style={{ width: '224px', bottom: '60px', right: '-14px' }}>
      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-text-ghost mb-2.5">
          Hiring Overview
        </p>
        {[
          { label: 'Open Roles', val: '24' },
          { label: 'Applications', val: '312' },
          { label: 'Shortlisted', val: '47' },
        ].map((row) => (
          <div key={row.label} className="flex justify-between mb-1.5 last:mb-3">
            <span className="text-[11.5px] text-text-secondary">{row.label}</span>
            <span className="text-[12px] font-bold text-white">{row.val}</span>
          </div>
        ))}
        <div className="flex items-end gap-[3px] h-7">
          {[40, 60, 45, 80, 65, 90, 75].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: i === 3 || i === 5 ? '#7C5CFF' : 'rgba(124,92,255,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ATSBadge() {
  return (
    <div className="hv-card animate-float-d" style={{ width: '196px', bottom: '10px', left: '24px' }}>
      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-text-ghost mb-1.5">
          ATS Workflow
        </p>
        <p className="font-display font-bold text-[19px] text-white">Optimized</p>
        <p className="text-[11px] font-semibold mt-1" style={{ color: '#22C55E' }}>
          ↓ 40% friction reduced
        </p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-[110px] pb-20 px-16 overflow-hidden"
      id="hero"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute rounded-full animate-drift-slow"
          style={{
            width: '700px',
            height: '700px',
            top: '-180px',
            right: '-60px',
            background: 'radial-gradient(circle, rgba(124,92,255,0.18) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            bottom: '-80px',
            left: '-40px',
            background: 'radial-gradient(circle, rgba(139,92,246,0.13) 0%, transparent 65%)',
          }}
        />
      </div>

      <motion.div
        variants={staggerContainer(0.1, 0)}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
      >
        {/* LEFT — Content */}
        <div>
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-[11.5px] font-semibold uppercase tracking-[0.08em] mb-6"
            style={{
              background: 'rgba(124,92,255,0.09)',
              borderColor: 'rgba(124,92,255,0.28)',
              color: '#C4B5FD',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-breathe"
              style={{ background: '#22C55E' }}
            />
            Open to Opportunities · Product Designer
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display font-extrabold leading-[1.0] tracking-[-0.04em] mb-6"
            style={{ fontSize: 'clamp(40px, 5.5vw, 72px)' }}
          >
            Designing Products<br />
            <em className="not-italic" style={{ color: '#A78BFA' }}>That Actually</em><br />
            <span className="font-light" style={{ color: '#8A90A2' }}>Work.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-[17px] leading-[1.8] text-text-secondary max-w-[480px] mb-10"
          >
            UI/UX &amp; Product Designer focused on scalable SaaS experiences, recruitment platforms,
            and business-aware design — bridging user clarity with real implementation realities.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-12">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-white bg-violet hover:bg-violet-mid transition-all hover:-translate-y-0.5 hover:shadow-glow-md"
            >
              View Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/case-study"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-text-secondary border hover:bg-white/[0.09] hover:border-white/20 hover:text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              Case Study
            </Link>
            <Link
              href="/resume#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-text-secondary border hover:bg-white/[0.09] hover:border-white/20 hover:text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              Contact Me
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-8 pt-8 border-t"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            {[
              { num: '1+', sub: 'Year Product\nDesign Experience' },
              { num: '4+', sub: 'Real Products\nDesigned & Shipped' },
              { num: 'BBA', sub: 'Business-first\nFoundation', accent: true },
              { num: 'IBM', sub: 'Certified UX\nDesigner', accent: true },
            ].map((stat) => (
              <div key={stat.num}>
                <p
                  className="font-display font-extrabold text-[26px] tracking-tight leading-none"
                  style={{ color: stat.accent ? '#A78BFA' : '#FFFFFF' }}
                >
                  {stat.num}
                </p>
                <p className="text-[12px] text-text-ghost mt-1 leading-tight whitespace-pre-line">
                  {stat.sub}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Dashboard Visual */}
        <motion.div
          variants={fadeUp}
          className="relative h-[540px] lg:h-[540px]"
        >
          <ATSCard />
          <ProfileCard />
          <HiringCard />
          <ATSBadge />
        </motion.div>
      </motion.div>
    </section>
  );
}
