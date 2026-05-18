'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';
import { PHILOSOPHY, PERSONAL } from '@/data/portfolio';

export function PhilosophySection() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="section-wrapper bg-canvas-1">
      <div className="container-lg">
        <div className="eyebrow mb-4">Design Thinking</div>
        <h2
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
          style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
        >
          Designing With Clarity,<br />Scalability & Product Intent
        </h2>
        <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[620px] mb-16">
          Good product design is not just about aesthetics. It is about building systems that
          simplify complexity, support business growth, and improve user confidence at every
          touchpoint.
        </p>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {PHILOSOPHY.map((p) => (
            <motion.div
              key={p.num}
              variants={fadeUp}
              className="glass-card glass-lift rounded-[22px] p-8 cursor-default"
            >
              <p className="font-mono text-[10.5px] font-medium text-text-ghost tracking-[0.1em] uppercase mb-5">
                {p.num} · {p.category}
              </p>
              <h3 className="font-display font-bold text-[17px] mb-2.5">{p.title}</h3>
              <p className="text-[13.5px] text-text-muted leading-[1.7]">{p.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ContactCTASection() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="section-wrapper relative overflow-hidden">
      {/* Orb */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '640px',
          height: '640px',
          background: 'radial-gradient(circle, rgba(124,92,255,0.12) 0%, transparent 65%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <motion.div
        ref={ref}
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        className="container-lg relative z-10 text-center max-w-[720px]"
        style={{ margin: '0 auto' }}
      >
        <motion.div variants={fadeUp} className="eyebrow mb-4 justify-center">
          Get in Touch
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-5"
          style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}
        >
          Let's Build Meaningful<br />Digital Experiences Together.
        </motion.h2>
        <motion.p variants={fadeUp} className="text-[17px] text-text-secondary leading-[1.8] mb-12">
          Open to UI/UX Designer, Product Designer, and SaaS Product Designer roles with product
          companies, MNCs, and AI startups globally.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3 mb-10">
          <a
            href={`mailto:${PERSONAL.email}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-white bg-violet hover:bg-violet-mid transition-all hover:-translate-y-0.5 hover:shadow-glow-md"
          >
            Send an Email
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={`https://${PERSONAL.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-text-secondary border hover:bg-white/[0.09] hover:border-white/20 hover:text-white transition-all hover:-translate-y-0.5"
            style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
          >
            LinkedIn Profile
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14px] text-text-secondary border hover:bg-white/[0.09] hover:border-white/20 hover:text-white transition-all hover:-translate-y-0.5"
            style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
          >
            View Resume
          </Link>
        </motion.div>
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
          {[
            { label: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
            { label: '+91 95146 98072', href: `tel:${PERSONAL.phone}` },
            { label: 'Behance Portfolio', href: `https://${PERSONAL.behance}`, external: true },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium text-text-secondary hover:text-violet-light hover:border-violet/30 hover:-translate-y-0.5 transition-all"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
