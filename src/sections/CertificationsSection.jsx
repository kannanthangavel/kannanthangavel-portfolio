'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';
import { CERTIFICATIONS } from '@/data/portfolio';

export default function CertificationsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="section-wrapper">
      <div className="container-lg">
        <div className="eyebrow mb-4">Credentials</div>
        <h2
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
          style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
        >
          Continuous Learning
        </h2>
        <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[600px] mb-12">
          Strengthening product thinking, UX fundamentals, and interaction system design through
          verified certification and real implementation practice.
        </p>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.id}
              variants={fadeUp}
              className="glass-card glass-lift rounded-3xl p-8 relative overflow-hidden cursor-default"
            >
              {/* Glow effect */}
              <div
                className="absolute top-[-60px] right-[-60px] w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(124,92,255,0.1), transparent)',
                  transition: 'transform 0.6s',
                }}
              />
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5 text-[10.5px] font-bold uppercase tracking-[0.08em]"
                style={{
                  background: 'rgba(34,197,94,0.12)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  color: '#22C55E',
                }}
              >
                ✓ {cert.badge}
              </span>
              <h3 className="font-display font-bold text-[18px] mb-2 leading-snug">
                {cert.title}
              </h3>
              <p
                className="text-[13px] font-semibold mb-1.5"
                style={{ color: '#A78BFA' }}
              >
                {cert.issuer}
              </p>
              <p className="text-[12px] text-text-ghost mb-5">{cert.date}</p>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((s) => (
                  <span key={s} className="chip text-[11px]">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
