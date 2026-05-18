'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';
import { PROJECTS } from '@/data/portfolio';

/* Mockup visual for CareerConnect AI */
function CareerConnectMockup() {
  return (
    <div className="w-[88%] h-[82%] rounded-xl overflow-hidden border" style={{ background: 'rgba(124,92,255,0.04)', borderColor: 'rgba(124,92,255,0.12)' }}>
      <div
        className="flex items-center gap-1.5 px-3 h-8 border-b"
        style={{ background: 'rgba(8,12,28,0.95)', borderColor: 'rgba(255,255,255,0.07)' }}
      >
        <span className="w-2 h-2 rounded-full" style={{ background: '#ff5f57' }} />
        <span className="w-2 h-2 rounded-full" style={{ background: '#febc2e' }} />
        <span className="w-2 h-2 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-2 font-mono text-[10px] text-text-ghost">careerconnect.ai / dashboard</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {[
            { val: '312', label: 'Applications', bg: 'rgba(124,92,255,0.09)', border: 'rgba(124,92,255,0.16)', color: '#A78BFA' },
            { val: '47', label: 'Shortlisted', bg: 'rgba(34,197,94,0.07)', border: 'rgba(34,197,94,0.14)', color: '#22C55E' },
            { val: '24', label: 'Open Roles', bg: 'rgba(249,115,22,0.07)', border: 'rgba(249,115,22,0.14)', color: '#F97316' },
          ].map((m) => (
            <div
              key={m.label}
              className="p-2.5 rounded-lg text-center"
              style={{ background: m.bg, border: `1px solid ${m.border}` }}
            >
              <p className="font-display font-black text-[18px]" style={{ color: m.color }}>{m.val}</p>
              <p className="text-[9px] text-text-ghost">{m.label}</p>
            </div>
          ))}
        </div>
        <div className="h-[7px] rounded-full mb-2 overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div className="bar-fill" style={{ width: '72%' }} />
        </div>
        <div className="h-[7px] rounded-full mb-4 overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div className="bar-fill" style={{ width: '48%', opacity: 0.6 }} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-12 rounded-lg border" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.06)' }} />
          <div className="h-12 rounded-lg border" style={{ background: 'rgba(124,92,255,0.06)', borderColor: 'rgba(124,92,255,0.12)' }} />
        </div>
      </div>
    </div>
  );
}

function SimpleMockup({ color = '#22C55E' }) {
  return (
    <div className="w-[84%] h-[76%] rounded-lg overflow-hidden border" style={{ background: `rgba(${color},0.03)`, borderColor: `rgba(${color},0.13)` }}>
      <div className="flex items-center gap-1.5 px-3 h-7 border-b" style={{ background: 'rgba(5,12,7,0.9)', borderColor: 'rgba(255,255,255,0.07)' }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#ff5f57' }} />
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#febc2e' }} />
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#28c840' }} />
      </div>
      <div className="p-3">
        <div className="h-6 rounded mb-2.5" style={{ background: `rgba(${color},0.09)`, border: `1px solid rgba(${color},0.13)` }} />
        <div className="h-3 rounded mb-1.5 w-4/5" style={{ background: 'rgba(255,255,255,0.04)' }} />
        <div className="h-3 rounded w-3/5" style={{ background: 'rgba(255,255,255,0.04)' }} />
      </div>
    </div>
  );
}

const PROJECT_VISUALS = {
  careerconnect: { component: CareerConnectMockup, bg: 'linear-gradient(135deg, #08081e, #140b36)' },
  'san-website': { component: () => <SimpleMockup color="34,197,94" />, bg: 'linear-gradient(135deg, #081409, #0c1f10)' },
  vpls: { component: () => <SimpleMockup color="124,92,255" />, bg: 'linear-gradient(135deg, #08091e, #10122e)' },
};

export default function WorkSection() {
  const { ref, isVisible } = useReveal();

  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured).slice(0, 2);

  return (
    <section id="work" className="section-wrapper bg-canvas-1">
      <div className="container-lg">
        <div className="eyebrow mb-4">Selected Work</div>
        <h2
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
          style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
        >
          Featured Case Studies
        </h2>
        <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[620px] mb-16">
          Real product design challenges, implementation constraints, and UX decisions — through the
          lens of a designer who understands both users and business goals.
        </p>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="flex flex-col gap-6"
        >
          {/* Featured — large card */}
          {featured && (
            <motion.div variants={fadeUp}>
              <Link
                href={featured.href}
                className="glass-card rounded-3xl overflow-hidden block group transition-transform duration-500 hover:-translate-y-1"
                style={{ borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="relative h-[360px] overflow-hidden flex items-center justify-center"
                  style={{ background: PROJECT_VISUALS.careerconnect.bg }}
                >
                  <CareerConnectMockup />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(8,11,24,0.85))' }}
                  />
                  {/* Floating image placeholder label */}
                  <div
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-[11px] font-semibold"
                    style={{ background: 'rgba(124,92,255,0.15)', border: '1px solid rgba(124,92,255,0.25)', color: '#A78BFA' }}
                  >
                    Replace with actual mockup
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featured.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <h3 className="font-display font-bold text-[24px] tracking-tight mb-2.5">
                    {featured.title}
                  </h3>
                  <p className="text-[14px] text-text-secondary leading-[1.75] mb-6 max-w-[600px]">
                    {featured.tagline}
                  </p>
                  <div
                    className="flex items-center justify-between pt-5 border-t"
                    style={{ borderColor: 'rgba(255,255,255,0.07)' }}
                  >
                    <p className="text-[12px] text-text-ghost">
                      {featured.role} · {featured.timeline} · {featured.company}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold text-violet-light group-hover:text-white transition-colors group-hover:gap-3">
                      View Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Secondary cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondary.map((proj) => {
              const visual = PROJECT_VISUALS[proj.id];
              return (
                <motion.div key={proj.id} variants={fadeUp}>
                  <Link
                    href={proj.href}
                    className="glass-card rounded-3xl overflow-hidden block group transition-transform duration-500 hover:-translate-y-1 h-full"
                  >
                    <div
                      className="relative h-[240px] flex items-center justify-center overflow-hidden"
                      style={{ background: visual ? visual.bg : 'linear-gradient(135deg,#08091e,#101228)' }}
                    >
                      {visual?.component && <visual.component />}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(6,10,22,0.8))' }}
                      />
                    </div>
                    <div className="p-7">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {proj.tags.slice(0, 3).map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                      <h3 className="font-display font-bold text-[21px] tracking-tight mb-2">
                        {proj.title}
                      </h3>
                      <p className="text-[13.5px] text-text-secondary leading-[1.75] mb-5">
                        {proj.tagline}
                      </p>
                      <div
                        className="flex items-center justify-between pt-4 border-t"
                        style={{ borderColor: 'rgba(255,255,255,0.07)' }}
                      >
                        <p className="text-[12px] text-text-ghost">{proj.role}</p>
                        <span className="inline-flex items-center gap-2 text-[13px] font-bold text-violet-light group-hover:text-white transition-colors">
                          View Project
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
