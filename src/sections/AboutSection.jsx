'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp, slideFromLeft, slideFromRight } from '@/lib/motionVariants';

const KV_STATS = [
  { num: '1+', desc: 'Year designing real products at SAN Technovation' },
  { num: '4+', desc: 'End-to-end digital products designed and shipped' },
  { num: 'BBA', desc: 'Business-first foundation behind every design call' },
  { num: 'IBM', desc: 'Certified UX Designer via IBM SkillsBuild, 2026' },
];

const PILLARS = [
  {
    icon: '🧠',
    title: 'Business-aware design thinking',
    text: 'A BBA background and years in retail operations mean design decisions are always evaluated against business objectives — not just aesthetic preferences.',
  },
  {
    icon: '🔧',
    title: 'Developer collaboration mindset',
    text: 'Worked directly alongside developers during implementation — understanding what is buildable while advocating for UX quality within real engineering constraints.',
  },
  {
    icon: '📈',
    title: 'Product scalability thinking',
    text: 'Components and patterns are designed not just for the current sprint, but for the product\'s next phase. Scalability is a design decision, not an afterthought.',
  },
  {
    icon: '🎓',
    title: 'UI/UX mentorship experience',
    text: 'Mentored junior team members on design principles, system thinking, and product-focused UX — demonstrating leadership and communication capability.',
  },
];

const TAGS = [
  'SaaS Product Design', 'UX Strategy', 'Dashboard UX',
  'Onboarding Systems', 'Design Systems', 'Developer Collaboration', 'Human-centered Design',
];

export default function AboutSection() {
  const { ref: leftRef, isVisible: leftVisible } = useReveal();
  const { ref: rightRef, isVisible: rightVisible } = useReveal();
  const { ref: statsRef, isVisible: statsVisible } = useReveal();

  return (
    <section id="about" className="section-wrapper bg-canvas-1">
      <div className="container-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* LEFT */}
          <motion.div
            ref={leftRef}
            variants={staggerContainer(0.1)}
            initial="hidden"
            animate={leftVisible ? 'visible' : 'hidden'}
          >
            <motion.div variants={fadeUp} className="eyebrow mb-4">Background</motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-6"
              style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
            >
              From Business Understanding<br />to Product Design Thinking
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-4 text-[15px] leading-[1.8] text-text-secondary"
            >
              <p>
                Before getting into product design, I spent three years managing retail operations at Udhayam Agencies. I started as a salesman and eventually ran the entire store — staff, accounts, customer relationships, the full thing. That experience gave me something most designers don't have: a real understanding of how businesses actually work and what drives customer decisions.
              </p>
              <p>
                The transition into UI/UX wasn't overnight. I completed a formal UI/UX course at Fortune Innovatives in January 2024, then strengthened fundamentals through IBM SkillsBuild and Accenture's UX program. Multiple opportunities came up afterward, but I chose to build my career closer to home — which is how I landed at SAN Technovation in July 2025.
              </p>
              <p>
                That business perspective now shapes how I design. Not just visually polished interfaces, but systems that reduce friction, simplify complex workflows, and hold up when a product actually scales.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mt-8">
              {TAGS.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Pillars */}
          <motion.div
            ref={rightRef}
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate={rightVisible ? 'visible' : 'hidden'}
            className="flex flex-col gap-4"
          >
            {PILLARS.map((p) => (
              <motion.div
                key={p.title}
                variants={slideFromRight}
                className="glass-card glass-lift rounded-2xl p-6 cursor-default group"
              >
                <div className="text-xl mb-3">{p.icon}</div>
                <h3 className="font-display font-bold text-[15px] mb-2">{p.title}</h3>
                <p className="text-[13px] text-text-muted leading-[1.65]">{p.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* KV Stats */}
        <motion.div
          ref={statsRef}
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate={statsVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {KV_STATS.map((s) => (
            <motion.div
              key={s.num}
              variants={fadeUp}
              className="glass-card glass-lift rounded-2xl p-6 cursor-default"
            >
              <p
                className="font-display font-extrabold text-[32px] tracking-tight leading-none mb-2"
                style={{ color: '#A78BFA' }}
              >
                {s.num}
              </p>
              <p className="text-[12.5px] text-text-ghost leading-[1.5]">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
