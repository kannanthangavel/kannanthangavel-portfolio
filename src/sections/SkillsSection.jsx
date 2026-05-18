'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';
import { SKILLS } from '@/data/portfolio';

const BENTO_ITEMS = [
  {
    id: 'ux',
    icon: '🧠',
    label: 'UX Design',
    items: SKILLS.ux,
    span: 'md:col-span-2',
  },
  {
    id: 'ui',
    icon: '🎨',
    label: 'UI & Visual Design',
    items: SKILLS.ui,
    span: 'md:col-span-2',
  },
  {
    id: 'tools',
    icon: '🛠',
    label: 'Core Tools',
    items: SKILLS.tools,
    span: 'md:col-span-1',
  },
  {
    id: 'frontend',
    icon: '💻',
    label: 'Frontend Awareness',
    items: SKILLS.frontend,
    span: 'md:col-span-1',
  },
  {
    id: 'product',
    icon: '📊',
    label: 'Product Mindset',
    items: SKILLS.product,
    span: 'md:col-span-2',
  },
];

export default function SkillsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="section-wrapper bg-canvas-1">
      <div className="container-lg">
        <div className="eyebrow mb-4">Capabilities</div>
        <h2
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
          style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
        >
          Skills & Toolkit
        </h2>
        <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[600px] mb-16">
          A full-spectrum design toolkit — from discovery and strategy through visual execution
          and implementation awareness.
        </p>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.07)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {BENTO_ITEMS.map((b) => (
            <motion.div
              key={b.id}
              variants={fadeUp}
              className={`glass-card glass-lift rounded-3xl p-7 relative overflow-hidden cursor-default ${b.span}`}
            >
              {/* Subtle glow accent */}
              <div
                className="absolute top-[-60px] right-[-60px] w-40 h-40 rounded-full pointer-events-none transition-transform duration-700"
                style={{ background: 'radial-gradient(circle, rgba(124,92,255,0.08), transparent)' }}
              />
              <div className="text-[22px] mb-4">{b.icon}</div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-text-ghost mb-4">
                {b.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {b.items.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
